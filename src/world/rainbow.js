import * as THREE from 'three';

export function createRainbow(shared, noiseTex, anchor = new THREE.Vector3(-108, 86, -304)) {
  const geo = new THREE.PlaneGeometry(2, 2, 1, 1);
  const uniforms = {
    ...shared,
    uNoise: { value: noiseTex },
    uAnchor: { value: anchor.clone() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      varying vec3 vWorldDir;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldDir;
      varying vec3 vWorldPos;
      uniform sampler2D uNoise;
      uniform float uTime, uRainbow;
      uniform vec3 uSunDir, uAnchor, uSkyHorizon, uFogColor;
      uniform float uNight;

      vec3 spectral(float t) {
        t = clamp(t, 0.0, 1.0);
        vec3 c = vec3(0.0);
        c += vec3(0.46, 0.24, 0.95) * smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.10, 0.26, t));
        c += vec3(0.18, 0.45, 1.00) * smoothstep(0.10, 0.24, t) * (1.0 - smoothstep(0.30, 0.46, t));
        c += vec3(0.18, 0.95, 0.72) * smoothstep(0.27, 0.43, t) * (1.0 - smoothstep(0.46, 0.62, t));
        c += vec3(1.00, 0.94, 0.28) * smoothstep(0.44, 0.59, t) * (1.0 - smoothstep(0.62, 0.78, t));
        c += vec3(1.00, 0.43, 0.16) * smoothstep(0.60, 0.76, t) * (1.0 - smoothstep(0.80, 0.93, t));
        c += vec3(1.00, 0.18, 0.16) * smoothstep(0.80, 0.93, t) * (1.0 - smoothstep(0.95, 1.0, t));
        return c;
      }

      float noiseAt(vec2 p) {
        vec4 a = texture2D(uNoise, p);
        vec4 b = texture2D(uNoise, p * 2.1 + vec2(0.31, 0.17));
        return a.r * 0.58 + b.g * 0.42;
      }

      void main() {
        vec3 rd = normalize(vWorldDir);
        float sunElev = uSunDir.y;
        float bowActive = uRainbow * smoothstep(0.03, 0.22, sunElev) * (1.0 - uNight);
        if (bowActive < 0.01) discard;

        vec3 anti = -uSunDir;
        float cosA = clamp(dot(rd, anti), -1.0, 1.0);
        float ang = acos(cosA);

        // ---- mist envelope around the Horseshoe plume -------------------------
        vec3 dirA = normalize(uAnchor - cameraPosition);
        vec3 rightA = normalize(cross(dirA, vec3(0.0, 1.0, 0.0)));
        vec3 upA = cross(rightA, dirA);
        vec3 dd = rd - dirA * dot(rd, dirA);
        float ax = dot(dd, rightA), ay = dot(dd, upA);
        float ell = length(vec2(ax / 0.54, ay / 0.40));
        float zone = 1.0 - smoothstep(0.68, 1.08, ell);
        // wispy modulation so the bow lives inside the moving mist
        vec2 np = vec2(rd.x / (rd.y + 0.42), rd.z / (rd.y + 0.42)) * 0.55 + vec2(uTime * 0.003, 0.11);
        float n1 = noiseAt(np);
        float n2 = noiseAt(np * 2.2 + vec2(0.4, 0.7));
        float wisp = smoothstep(0.38, 0.70, n1 * 0.62 + n2 * 0.38);
        float core = 1.0 - smoothstep(0.0, 0.85, ell);
        float mask = zone * (0.18 + 0.50 * wisp + 0.38 * core);
        mask *= smoothstep(0.02, 0.13, rd.y);
        if (mask < 0.004) discard;

        // ---- primary bow (~40.2° - 42.4°) -------------------------------------
        float t1 = (ang - 0.700) / (0.742 - 0.700);
        float band1 = smoothstep(0.0, 0.16, t1) * (1.0 - smoothstep(0.86, 1.0, t1));
        float rays = 0.72 + 0.28 * noiseAt(np * 5.0 + vec2(0.2, 0.6));
        vec3 col = spectral(t1) * band1 * rays;
        // brighter warm outer edge, slightly stronger than the violet inner edge
        col *= 0.62 + 0.5 * smoothstep(0.25, 0.9, t1);
        // supernumeraries (faint pale fringes inside the violet edge)
        float sn = sin((ang - 0.672) / 0.012 * 6.2831) * 0.5 + 0.5;
        col += vec3(0.55, 0.72, 0.95) * smoothstep(0.680, 0.700, ang) * (1.0 - smoothstep(0.700, 0.716, ang)) * sn * 0.16;

        // ---- faint secondary bow (50.4° - 53.4°), colours reversed --------------
        float t2 = (ang - 0.880) / (0.932 - 0.880);
        float band2 = smoothstep(0.0, 0.2, t2) * (1.0 - smoothstep(0.8, 1.0, t2));
        col += spectral(1.0 - t2) * band2 * 0.075 * rays;
        // subtle glow around the primary bow
        col += vec3(0.55, 0.72, 1.0) * exp(-pow((ang - 0.72) / 0.07, 2.0)) * 0.025;

        // warm tint in golden light
        col *= mix(vec3(1.0), vec3(1.06, 0.97, 0.90), 1.0 - smoothstep(0.12, 0.5, sunElev));
        col *= mask * bowActive * 0.46;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 30;
  const k = Math.tan(THREE.MathUtils.degToRad(68));
  function update(camera) {
    const dist = camera.position.distanceTo(anchor);
    mesh.position.copy(anchor);
    mesh.quaternion.copy(camera.quaternion);
    mesh.scale.setScalar(dist * k);
  }
  return { mesh, material: mat, update, anchor };
}
