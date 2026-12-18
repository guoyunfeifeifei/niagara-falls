import * as THREE from 'three';

export function createSky(shared, wispTex) {
  const geo = new THREE.SphereGeometry(1, 64, 40);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      uWisp: { value: wispTex },
    },
    depthWrite: false,
    depthTest: false,
    side: THREE.BackSide,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * viewMatrix * vec4(position * 100.0 + cameraPosition, 1.0);
        gl_Position = p.xyww;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vDir;
      uniform sampler2D uWisp;
      uniform float uTime;
      uniform vec3 uSunDir, uSunColor, uSkyZenith, uSkyHorizon, uSkyGlow, uHaze;
      uniform vec3 uCloudLit, uCloudShadow;
      uniform float uCloudCoverage, uStars, uNight;

      float cloudNoise(vec2 p) {
        vec4 a = texture2D(uWisp, p);
        vec4 b = texture2D(uWisp, p * 2.07 + vec2(0.31, 0.17));
        vec4 c = texture2D(uWisp, p * 4.3 + vec2(0.71, 0.53));
        return a.r * 0.56 + b.g * 0.28 + c.a * 0.16;
      }
      float hash13(vec3 p3) {
        p3 = fract(p3 * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      vec3 hash33(vec3 p3) {
        p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yxz + 33.33);
        return fract((p3.xxy + p3.yxx) * p3.zyx);
      }
      void main() {
        vec3 dir = normalize(vDir);
        float y = dir.y;
        float hy = max(y, 0.0);

        // ---- atmospheric gradient -----------------------------------------
        float hz = pow(1.0 - hy, 4.2);
        vec3 col = mix(uSkyZenith, uSkyHorizon, hz);
        // subtle secondary scattering band above the horizon
        col = mix(col, uSkyHorizon, exp(-hy * 13.0) * 0.34);
        if (y < 0.0) {
          col = mix(uSkyHorizon, uHaze * 0.82, smoothstep(0.0, -0.12, y));
        }
        float sd = max(dot(dir, uSunDir), 0.0);

        // ---- sun / moon glow ----------------------------------------------
        float lowSun = 1.0 - uNight;
        float glowWide = pow(sd, 5.0) * (0.22 + 0.55 * hz);
        float glowMid = pow(sd, 26.0) * 0.42;
        float glowTight = pow(sd, 160.0) * 0.55;
        col += uSkyGlow * (glowWide + glowMid) * (0.55 + 0.7 * lowSun);
        col += uSunColor * glowTight * (1.0 + 1.6 * lowSun);
        // horizon belt of warm light toward the sun azimuth
        float az = max(dot(normalize(vec2(dir.x, dir.z) + 1e-5), normalize(uSunDir.xz + 1e-5)), 0.0);
        col += uSkyGlow * pow(az, 3.0) * exp(-hy * 7.5) * 0.36 * (1.0 - uNight * 0.6);

        // ---- stars & moon --------------------------------------------------
        if (uStars > 0.01 && y > -0.02) {
          vec3 sp = dir * 260.0;
          vec3 ip = floor(sp);
          vec3 fp = fract(sp) - 0.5;
          float rnd = hash13(ip);
          vec3 off = hash33(ip) - 0.5;
          float d = length(fp - off * 0.55);
          float tw = 0.72 + 0.28 * sin(uTime * (1.3 + rnd * 3.0) + rnd * 40.0);
          float star = smoothstep(0.10, 0.0, d) * step(0.982, rnd) * (0.45 + 0.55 * hash13(ip + 7.0));
          vec3 starCol = mix(vec3(0.75, 0.84, 1.0), vec3(1.0, 0.9, 0.78), hash13(ip + 3.0));
          float starFade = smoothstep(-0.02, 0.18, y);
          col += starCol * star * tw * starFade * uStars * 4.2;
        }
        float sunDisk = smoothstep(0.99972, 0.99990, sd);
        vec3 discCol = mix(uSunColor * 26.0, vec3(0.82, 0.9, 1.0) * 9.0, uNight);
        col += discCol * sunDisk * smoothstep(-0.02, 0.03, y);
        // soft lunar halo at night
        col += vec3(0.42, 0.52, 0.85) * pow(sd, 420.0) * 1.1 * uNight;

        // ---- clouds --------------------------------------------------------
        if (y > -0.015) {
          // large cumulus deck
          vec2 uv = dir.xz / (y + 0.52);
          vec2 wind = vec2(uTime * 0.0032, uTime * 0.0011);
          vec2 cuv = uv * 0.50 + wind;
          // domain warp for organic billows
          float w1 = cloudNoise(cuv * 0.55 + vec2(0.13, 0.47));
          float w2 = cloudNoise(cuv * 0.55 + vec2(0.63, 0.21));
          vec2 wuv = cuv + (vec2(w1, w2) - 0.5) * 0.26;
          float big = cloudNoise(wuv * 0.78);
          float med = cloudNoise(wuv * 1.9 + vec2(0.27, 0.61));
          float fine = cloudNoise(wuv * 4.6 + vec2(0.53, 0.19));
          float shape = big * 0.66 + med * 0.26 + fine * 0.08;
          float cov = uCloudCoverage;
          float lo = 0.634 - cov * 0.105;
          float hi = lo + 0.115;
          float dens = smoothstep(lo, hi, shape);
          // detail erosion at edges
          dens *= mix(1.0, smoothstep(0.28, 0.70, med * 0.62 + fine * 0.38), 0.42 * (1.0 - dens));
          // lighting: sample toward the sun to estimate self-shadowing
          vec2 ld = normalize(uSunDir.xz + 1e-4) * 0.065;
          float toward = cloudNoise((wuv + ld) * 0.78);
          float side = cloudNoise((wuv + vec2(ld.y, -ld.x) * 0.42) * 0.78);
          float litVal = clamp(0.58 + (shape - toward) * 6.2 + (shape - side) * 1.5 + (1.0 - dens) * 0.24, 0.0, 1.0);
          vec3 cloudCol = mix(uCloudShadow, uCloudLit, smoothstep(0.14, 0.90, litVal));
          // warm sun-kissed rim
          cloudCol += uSkyGlow * pow(sd, 4.0) * 0.36 * smoothstep(0.18, 0.88, litVal) * (1.0 - uNight * 0.75);
          cloudCol += uSunColor * pow(sd, 30.0) * 0.38 * (1.0 - dens * 0.5) * (1.0 - uNight);
          float cloudFade = smoothstep(-0.01, 0.10, y) * (1.0 - smoothstep(0.72, 0.98, y) * 0.30);
          float cloudA = smoothstep(0.0, 0.88, dens) * cloudFade * 0.95;
          col = mix(col, cloudCol, cloudA);

          // (short wispy cirrus removed: it produced distracting streaks near the zenith at night)
        }

        // subtle dithering to avoid banding
        float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        col += (dither - 0.5) / 255.0;
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  return { mesh, material: mat };
}
