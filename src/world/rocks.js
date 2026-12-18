import * as THREE from 'three';
import {
  CREST_A, CREST_BV, CREST_H, crestOutDist, POOL_Y, fbm2, mulberry32,
} from './geo.js';
import { GLSL_FLOOD } from './themes.js';

function makeRockGeometry(seed) {
  const g = new THREE.SphereGeometry(1, 22, 16);
  const pos = g.attributes.position;
  const sx = 1.0 + (seed % 3) * 0.14, sy = 0.74 + (seed % 2) * 0.12, sz = 0.92 + ((seed + 1) % 3) * 0.1;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const len = Math.hypot(x, y, z) || 1;
    x /= len; y /= len; z /= len;
    const n1 = fbm2(x * 1.45 + seed * 3.7, z * 1.45 + y * 1.2 - seed * 1.3, 3);
    const n2 = fbm2(x * 3.4 - y * 2.1 + seed, z * 3.4 + y * 2.7 + seed * 0.7, 2);
    const d = 1.0 + (n1 - 0.5) * 0.58 + (n2 - 0.5) * 0.20;
    x *= d * sx; y *= d * sy; z *= d * sz;
    if (y < -0.55) y = -0.55 + (y + 0.55) * 0.15;
    pos.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

export function createRocks(shared, noiseTex) {
  const rnd = mulberry32(5150);
  const variants = [makeRockGeometry(1), makeRockGeometry(2), makeRockGeometry(3)];
  const instances = [[], [], []];
  function addRock(x, y, z, rx, ry, rz, seed) {
    instances[seed % 3].push({ x, y, z, rx, ry, rz, rotY: rnd() * 6.28, rotX: (rnd() - 0.5) * 0.5, rotZ: (rnd() - 0.5) * 0.5 });
  }

  // ---- boulder pile at the base of the American Falls ------------------------
  for (let i = 0; i < 58; i++) {
    const u = 0.015 + rnd() * 0.97;
    const c = CREST_A.at(u), od = crestOutDist('A', u);
    // sit just downstream (in front) of the falling sheet so the pile hides its foot
    const fwd = od * (1.02 + rnd() * 0.08) + 0.5 + rnd() * 8;
    const tan = (rnd() - 0.5) * 22;
    const r = 2.9 + rnd() * 3.2;
    const x = c.x + c.nx * fwd - c.nz * tan;
    const z = c.z + c.nz * fwd + c.nx * tan;
    const y = 7.6 + rnd() * 6.0;
    addRock(x, y, z, r * (0.88 + rnd() * 0.22), r * (0.82 + rnd() * 0.24), r * (0.82 + rnd() * 0.22), Math.floor(rnd() * 3));
  }
  for (let i = 0; i < 40; i++) {
    const u = 0.01 + rnd() * 0.98;
    const c = CREST_A.at(u), od = crestOutDist('A', u);
    const fwd = od * 1.04 + 5 + rnd() * 16;
    const tan = (rnd() - 0.5) * 24;
    const r = 3.0 + rnd() * 4.2;
    const x = c.x + c.nx * fwd - c.nz * tan;
    const z = c.z + c.nz * fwd + c.nx * tan;
    addRock(x, 4.5 + rnd() * 7.0, z, r * (1.0 + rnd() * 0.4), r * (0.8 + rnd() * 0.4), r * (0.9 + rnd() * 0.4), Math.floor(rnd() * 3));
  }
  for (let i = 0; i < 66; i++) {
    const u = rnd();
    const c = CREST_A.at(u), od = crestOutDist('A', u);
    const fwd = od * 1.02 + 3 + rnd() * 40;
    const tan = (rnd() - 0.5) * 28;
    const r = 1.8 + rnd() * 4.4;
    const x = c.x + c.nx * fwd - c.nz * tan;
    const z = c.z + c.nz * fwd + c.nx * tan;
    const y = POOL_Y - 0.8 + rnd() * 4.6;
    addRock(x, y, z, r * (1.0 + rnd() * 0.5), r * (0.7 + rnd() * 0.45), r * (0.9 + rnd() * 0.45), Math.floor(rnd() * 3));
  }
  for (let i = 0; i < 46; i++) {
    const u = rnd();
    const c = CREST_A.at(u), od = crestOutDist('A', u);
    const fwd = od * 1.04 + 34 + rnd() * 70;
    const tan = (rnd() - 0.5) * 70;
    const r = 0.9 + rnd() * 2.7;
    addRock(c.x + c.nx * fwd - c.nz * tan, POOL_Y - 0.35 + rnd() * 1.4, c.z + c.nz * fwd + c.nx * tan,
      r * (1 + rnd() * 0.4), r * (0.65 + rnd() * 0.3), r * (0.9 + rnd() * 0.4), Math.floor(rnd() * 3));
  }
  // ---- Bridal Veil pile ------------------------------------------------------
  for (let i = 0; i < 38; i++) {
    const u = rnd();
    const c = CREST_BV.at(u), od = crestOutDist('BV', u);
    const fwd = od * (1.02 + rnd() * 0.22) + rnd() * 18;
    const tan = (rnd() - 0.5) * 36;
    const r = 2.6 + rnd() * 4.2;
    addRock(c.x + c.nx * fwd - c.nz * tan, 5.5 + rnd() * 8.5, c.z + c.nz * fwd + c.nx * tan,
      r * (1 + rnd() * 0.4), r * (0.8 + rnd() * 0.4), r * (0.9 + rnd() * 0.35), Math.floor(rnd() * 3));
  }
  // ---- rocks at the two ends of the Horseshoe --------------------------------
  for (let k = 0; k < 2; k++) {
    for (let i = 0; i < 24; i++) {
      const u = k === 0 ? rnd() * 0.06 : 0.94 + rnd() * 0.06;
      const c = CREST_H.at(u), od = crestOutDist('H', u);
      const fwd = od * (0.96 + rnd() * 0.15) + rnd() * 14;
      const tan = (rnd() - 0.5) * 30;
      const r = 2.4 + rnd() * 4.8;
      addRock(c.x + c.nx * fwd - c.nz * tan, 4.0 + rnd() * 6.5, c.z + c.nz * fwd + c.nx * tan,
        r * (1 + rnd() * 0.45), r * (0.75 + rnd() * 0.4), r * (0.9 + rnd() * 0.4), Math.floor(rnd() * 3));
    }
  }

  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared, uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying float vSeed;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vSeed = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.07;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying float vSeed;
      uniform sampler2D uNoise;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uTime;
      ${GLSL_FLOOD}
      vec4 tri(sampler2D tex, vec3 p, vec3 n, float s) {
        vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z + 1e-5);
        return texture2D(tex, p.zy * s) * w.x + texture2D(tex, p.xz * s) * w.y + texture2D(tex, p.xy * s) * w.z;
      }
      void main() {
        vec3 wp = vWorldPos;
        vec3 n = normalize(vNormalW);
        vec3 p = wp * 0.055 + vec3(vSeed);
        vec4 n1 = tri(uNoise, p, n, 1.0);
        vec4 n2 = tri(uNoise, p * 3.1 + 0.27, n, 1.0);
        float strata = wp.y * 0.36 + (n1.r - 0.5) * 4.5 + (wp.x + wp.z) * 0.035 + vSeed;
        float band = sin(strata) * 0.5 + 0.5;
        vec3 dark = vec3(0.065, 0.063, 0.060);
        vec3 warm = vec3(0.22, 0.195, 0.16);
        vec3 pale = vec3(0.36, 0.325, 0.27);
        vec3 alb = mix(dark, warm, smoothstep(0.15, 0.8, band * 0.65 + n1.g * 0.45));
        alb = mix(alb, pale, smoothstep(0.62, 0.92, band * 0.4 + n2.b * 0.6) * 0.24);
        alb *= 0.62 + 0.55 * n1.a + 0.24 * n2.g;
        // cracks
        alb *= 1.0 - 0.45 * smoothstep(0.62, 0.86, n2.b) * smoothstep(0.3, 0.7, n2.r);
        // wet + moss at/under spray level
        float wet = smoothstep(21.0, 7.0, wp.y);
        alb *= 1.0 - 0.42 * wet;
        alb = mix(alb, alb * vec3(0.78, 0.9, 0.84), wet * 0.4);
        float moss = smoothstep(0.55, 0.9, n.y) * smoothstep(9.0, 18.0, wp.y) * smoothstep(0.5, 0.75, n1.g) * 0.16;
        alb = mix(alb, vec3(0.07, 0.10, 0.045), moss);
        // lighting
        vec3 L = normalize(uSunDir);
        float ndl = max(dot(n, L), 0.0);
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.82 + max(dot(n, normalize(L + vec3(0, 0.25, 0))), 0.0) * 0.18);
        vec3 amb = mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity;
        // cave-like occlusion in crevices
        float ao = 0.72 + 0.28 * smoothstep(0.25, 0.65, n1.g);
        vec3 col = alb * (amb * ao + sun * (0.62 + 0.38 * ao));
        // wet sheen
        vec3 V = normalize(cameraPosition - wp);
        vec3 H = normalize(L + V);
        col += uSunColor * uSunIntensity * pow(max(dot(n, H), 0.0), 42.0) * wet * 0.22;
        // flood glow at night
        float dH = length(vec2(wp.x + 120.0, (wp.z + 240.0) * 0.85));
        float dA = length(vec2(wp.x - 830.0, (wp.z - 30.0) * 0.9));
        float glow = exp(-dH / 330.0) * 0.9 + exp(-dA / 160.0) * 0.7;
        vec3 flood = floodWash(clamp((wp.x + 360.0) / 1050.0, 0.02, 0.98), 0.55, uTime, 1.0);
        col += alb * flood * uNight * uFlood * glow * 1.9;
        col += alb * amb * uNight * glow * 0.5;
        // fog
        float dist = length(cameraPosition - wp);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const group = new THREE.Group();
  const dummy = new THREE.Object3D();
  for (let v = 0; v < 3; v++) {
    const list = instances[v];
    const mesh = new THREE.InstancedMesh(variants[v], mat, list.length);
    mesh.frustumCulled = false;
    list.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(r.rotX, r.rotY, r.rotZ);
      dummy.scale.set(r.rx, r.ry, r.rz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    group.add(mesh);
  }
  return { group };
}
