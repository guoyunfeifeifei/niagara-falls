import * as THREE from 'three';
import { terrainHeight } from './geo.js';
import { GLSL_FLOOD } from './themes.js';

export function createTerrain(shared, noiseTex) {
  const xs = [], zs = [];
  for (let x = -5200; x < -1000; x += 160) xs.push(x);
  for (let x = -1000; x <= 1720; x += 8) xs.push(x);
  for (let x = 1880; x <= 5520; x += 160) xs.push(x);
  for (let z = -5200; z < -1400; z += 160) zs.push(z);
  for (let z = -1400; z <= 1520; z += 8) zs.push(z);
  for (let z = 1680; z <= 5520; z += 160) zs.push(z);
  const nx = xs.length, nz = zs.length;
  const positions = new Float32Array(nx * nz * 3);
  let p = 0;
  for (let j = 0; j < nz; j++) {
    const z = zs[j];
    for (let i = 0; i < nx; i++) {
      const x = xs[i];
      positions[p++] = x; positions[p++] = terrainHeight(x, z); positions[p++] = z;
    }
  }
  const indices = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let q = 0;
  for (let j = 0; j < nz - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      indices[q++] = a; indices[q++] = c; indices[q++] = b;
      indices[q++] = b; indices[q++] = c; indices[q++] = d;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();

  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared, uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      uniform sampler2D uNoise;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uTime;
      ${GLSL_FLOOD}

      vec4 tri(sampler2D tex, vec3 p, vec3 n, float s) {
        vec3 w = pow(abs(n), vec3(4.0));
        w /= (w.x + w.y + w.z + 1e-5);
        vec4 a = texture2D(tex, p.zy * s);
        vec4 b = texture2D(tex, p.xz * s);
        vec4 c = texture2D(tex, p.xy * s);
        return a * w.x + b * w.y + c * w.z;
      }
      void main() {
        vec3 wp = vWorldPos;
        vec3 n = normalize(vNormalW);
        float slope = 1.0 - clamp(n.y, 0.0, 1.0);

        // ---- material masks ------------------------------------------------
        vec2 wpRot = vec2(wp.x * 0.8 - wp.z * 0.6, wp.x * 0.6 + wp.z * 0.8);
        float nLow = texture2D(uNoise, wp.xz * 0.0034).r;
        float nMid = texture2D(uNoise, wpRot * 0.019 + 0.3).g;
        float nHi  = texture2D(uNoise, wpRot * 0.082 + 0.7).a;
        float micro = texture2D(uNoise, wp.xz * 0.27 + wpRot * 0.11).a;

        float rockMask = smoothstep(0.16, 0.40, slope + (nMid - 0.5) * 0.24);
        // rock also appears on the water-polished shelves at the shoreline
        float shoreBand = smoothstep(54.2, 52.8, wp.y) * smoothstep(49.6, 51.6, wp.y);
        rockMask = max(rockMask, shoreBand * smoothstep(0.35, 0.65, nLow + (nMid - 0.5) * 0.4));

        // ---- grass / forest floor (muted understory greens & earth) ---------
        vec3 grassA = vec3(0.022, 0.040, 0.014);
        vec3 grassB = vec3(0.044, 0.068, 0.022);
        vec3 grassC = vec3(0.074, 0.084, 0.032);
        vec3 soil   = vec3(0.052, 0.041, 0.028);
        vec3 grass = mix(grassA, grassB, smoothstep(0.28, 0.72, nLow));
        grass = mix(grass, grassC, smoothstep(0.52, 0.82, nMid) * 0.5);
        grass = mix(grass, soil, smoothstep(0.60, 0.82, texture2D(uNoise, wpRot * 0.006 + 0.61).b) * 0.42);
        grass *= 0.80 + 0.36 * nHi;
        grass *= 0.88 + 0.22 * micro;
        // far hills read as continuous forest canopy under the haze
        float farK = smoothstep(1500.0, 2500.0, distance(wp.xz, vec2(300.0, -60.0)));
        grass = mix(grass, vec3(0.022, 0.038, 0.018) * (0.75 + 0.5 * nLow), farK * 0.8);

        // ---- cliff rock: layered dolomite with dark seep stains ------------
        vec3 tp = tri(uNoise, wp, n, 0.011).rgb;
        vec3 tp2 = tri(uNoise, wp, n, 0.047).rgb;
        float strata = wp.y * 0.44 + (tp.r - 0.5) * 10.0 + (tp2.g - 0.5) * 4.2 + wp.x * 0.024 + wp.z * 0.029;
        float band = sin(strata) * 0.5 + 0.5;
        float band2 = sin(strata * 2.9 + 1.7 + tp.g * 2.5) * 0.5 + 0.5;
        float thin = smoothstep(0.55, 0.92, band2) * 0.5 + 0.2;
        vec3 rockDark = vec3(0.034, 0.034, 0.036);
        vec3 rockCool = vec3(0.075, 0.079, 0.083);
        vec3 rockWarm = vec3(0.128, 0.114, 0.096);
        vec3 rockPale = vec3(0.205, 0.186, 0.155);
        vec3 rock = mix(rockDark, rockCool, smoothstep(0.15, 0.75, nLow * 0.6 + tp.g * 0.5));
        rock = mix(rock, rockWarm, smoothstep(0.25, 0.85, band * 0.35 + tp.r * 0.62) * 0.8);
        rock = mix(rock, rockPale, smoothstep(0.62, 0.96, thin + tp2.b * 0.35) * 0.38);
        // fractures and vertical seep stains
        float frac = smoothstep(0.55, 0.84, tp2.b) * smoothstep(0.25, 0.7, tp.b);
        rock *= 0.62 + 0.42 * tp2.g + 0.22 * micro;
        float crack = smoothstep(0.62, 0.86, tp.b * 0.7 + tp2.r * 0.4);
        rock = mix(rock, rockDark * 0.6, clamp(frac * 0.55 + crack * 0.35, 0.0, 0.8));
        vec3 sp = vec3(wp.x + wp.z * 0.37, wp.y * 0.075, wp.x * 0.13 - wp.z);
        float seep = tri(uNoise, sp, n, 0.018).r;
        rock *= 1.0 - 0.44 * smoothstep(0.50, 0.76, seep) * smoothstep(0.30, 0.68, slope);
        // moss and grass on ledges
        float ledge = smoothstep(0.36, 0.16, slope) * smoothstep(0.42, 0.7, tp.g);
        rock = mix(rock, grassB * 0.85, ledge * 0.5);

        vec3 albedo = mix(grass, rock, clamp(rockMask, 0.0, 1.0));

        // ---- wetness, mist darkening and ambient occlusion ------------------
        float wet = smoothstep(13.0, 2.5, wp.y);
        albedo *= 1.0 - 0.44 * wet;
        albedo = mix(albedo, albedo * vec3(0.68, 0.82, 0.80), wet * 0.55);
        float ao = mix(0.58, 1.0, smoothstep(2.0, 38.0, wp.y));
        if (wp.y < 53.0) ao *= 0.93;
        albedo *= 0.86 + 0.26 * smoothstep(0.2, 0.8, texture2D(uNoise, wp.xz * 0.0017 + 0.13).g);

        // ---- lighting -------------------------------------------------------
        vec3 L = normalize(uSunDir);
        float ndl = max(dot(n, L), 0.0);
        float wrap = max(dot(n, normalize(L + vec3(0.0, 0.22, 0.0))), 0.0);
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.80 + wrap * 0.20);
        vec3 amb = mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity;
        vec3 col = albedo * (amb * ao * 1.1 + sun * (0.44 + 0.56 * ao));

        // wet rock sheen from the sun
        vec3 V = normalize(cameraPosition - wp);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(n, H), 0.0), 48.0) * wet * rockMask;
        col += uSunColor * uSunIntensity * spec * 0.22;

        // night-time wash from the illuminated falls
        float dH = length(vec2(wp.x + 120.0, (wp.z + 235.0) * 0.85));
        float dA = length(vec2(wp.x - 830.0, (wp.z - 35.0) * 0.9));
        float glow = exp(-dH / 310.0) * 0.9 + exp(-dA / 210.0) * 0.6;
        vec3 flood = floodWash(clamp((wp.x + 360.0) / 1050.0 + 0.025 * sin(wp.z * 0.01), 0.02, 0.98), 0.55 + 0.2 * sin(wp.z * 0.007 + 1.0), uTime, 1.0);
        col += albedo * flood * uNight * uFlood * glow * 1.35;
        // cool ambient bounce near lights
        col += amb * glow * uNight * 0.3 * albedo;

        // ---- atmospheric fog -------------------------------------------------
        float dist = length(cameraPosition - wp);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        fogF = clamp(fogF, 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.matrixAutoUpdate = false;
  return { mesh, material: mat };
}
