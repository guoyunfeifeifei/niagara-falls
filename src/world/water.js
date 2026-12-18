import * as THREE from 'three';
import {
  CREST_H, CREST_A, CREST_BV, IMPACT, RIM_Y, POOL_Y, WATER_MASK_BOUNDS,
} from './geo.js';
import { GLSL_FLOOD } from './themes.js';

function gridGeometry(x0, x1, z0, z1, nx, nz, y) {
  const pos = new Float32Array(nx * nz * 3);
  let p = 0;
  for (let j = 0; j < nz; j++) {
    const z = z0 + (j / (nz - 1)) * (z1 - z0);
    for (let i = 0; i < nx; i++) {
      const x = x0 + (i / (nx - 1)) * (x1 - x0);
      pos[p++] = x; pos[p++] = y; pos[p++] = z;
    }
  }
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let q = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

function sampleCrest(crests, counts) {
  const arr = [];
  crests.forEach((crest, ci) => {
    const n = counts[ci];
    for (let i = 0; i < n; i++) {
      const c = crest.at(i / (n - 1));
      arr.push(new THREE.Vector4(c.x, c.z, c.nx, c.nz));
    }
  });
  return arr;
}

const uCrestH = sampleCrest([CREST_H], [18]);
const uCrestA = sampleCrest([CREST_A, CREST_BV], [7, 3]);

function sampleImpacts(list, n) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const k = Math.round(i / (n - 1) * (list.length - 1));
    const p = list[k];
    arr.push(new THREE.Vector4(p.x, p.z, p.nx, p.nz));
  }
  return arr;
}
const uImpactH = sampleImpacts(IMPACT.H, 16);
const uImpactA = sampleImpacts(IMPACT.A, 12);

// ===========================================================================
// UPSTREAM RIVER  (surface at RIM_Y - 0.22, clipped by the water mask)
// ===========================================================================
export function createUpstreamWater(shared, noiseTex, maskTex) {
  const geo = gridGeometry(-620, 1400, -380, 1780, 130, 150, RIM_Y - 0.22);
  const uniforms = {
    ...shared,
    uNoise: { value: noiseTex },
    uMask: { value: maskTex },
    uMaskBounds: { value: new THREE.Vector4(WATER_MASK_BOUNDS.x0, WATER_MASK_BOUNDS.z0, WATER_MASK_BOUNDS.x1, WATER_MASK_BOUNDS.z1) },
    uCrestH: { value: uCrestH },
    uCrestA: { value: uCrestA },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      void main() {
        vec3 p = position;
        float swell = sin(p.x * 0.024 + uTime * 1.35) * 0.10 + sin(p.z * 0.033 - uTime * 1.9 + p.x * 0.012) * 0.08;
        p.y += swell;
        vWorldPos = p; vXZ = p.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
      uniform sampler2D uNoise, uMask;
      uniform vec4 uMaskBounds;
      uniform vec4 uCrestH[18];
      uniform vec4 uCrestA[10];
      ${GLSL_FLOOD}

      float waveAt(vec2 p, vec2 fdir, float adv, float t) {
        vec2 pa = p - fdir * t * adv;
        float w1 = texture2D(uNoise, vec2(pa.x * 0.0044, pa.y * 0.0019)).r - 0.5;
        float w2 = texture2D(uNoise, vec2(pa.x * 0.0125 + 0.31, pa.y * 0.0052)).g - 0.5;
        float w3 = texture2D(uNoise, vec2(pa.x * 0.036 + 0.11, pa.y * 0.015)).a - 0.5;
        return w1 * 1.0 + w2 * 0.14 + w3 * 0.02;
      }

      void main() {
        vec2 xz = vXZ;
        vec2 muv = (xz - uMaskBounds.xy) / (uMaskBounds.zw - uMaskBounds.xy);
        float mask = texture2D(uMask, muv).r;
        if (mask < 0.46) discard;

        // nearest brink point
        float dC = 1e9; vec2 Cc = vec2(0.0), Nc = vec2(0.0);
        for (int i = 0; i < 18; i++) { vec4 c = uCrestH[i]; float d = length(xz - c.xy); if (d < dC) { dC = d; Cc = c.xy; Nc = c.zw; } }
        for (int i = 0; i < 10; i++) { vec4 c = uCrestA[i]; float d = length(xz - c.xy); if (d < dC) { dC = d; Cc = c.xy; Nc = c.zw; } }
        float rush = exp(-dC / 38.0);
        float bend = smoothstep(40.0, 2.0, dC) * 0.42;
        vec2 toC = normalize(Cc - xz + vec2(1e-4));
        // the river runs north; only right at the brink does it converge over the lip
        vec2 fdir = normalize(mix(vec2(0.0, -1.0), toC, bend));
        float adv = 11.0 + 25.0 * smoothstep(125.0, 0.0, dC);
        float t = uTime;
        // patterns drift straight downstream; foam concentrates at the brink through the masks below
        vec2 pa = xz + vec2(0.0, t * adv);

        // ---- flow-aligned texture fields -----------------------------------
        float big  = texture2D(uNoise, pa * vec2(0.0018, 0.0010) + vec2(0.12, 0.31)).r;
        float big2 = texture2D(uNoise, vec2(pa.x * 0.0040 + 0.52, pa.y * 0.0022 - 0.14)).g;
        float mid  = texture2D(uNoise, pa * vec2(0.0074, 0.0038) + vec2(0.41, 0.07)).g;
        float st1  = texture2D(uNoise, vec2(pa.x * 0.0150 + mid * 0.28, pa.y * 0.0048)).b;
        float st2  = texture2D(uNoise, vec2(pa.x * 0.0380 + big * 0.40 + 0.2, pa.y * 0.0125)).b;
        float fine = texture2D(uNoise, vec2(pa.x * 0.11, pa.y * 0.045) + 0.7).a;
        float streak = st1 * 0.58 + st2 * 0.42;

        // ---- normal from moving wavelets ------------------------------------
        float eps = 1.3;
        vec2 wn = vec2(0.0, -1.0);
        float h0 = waveAt(xz, wn, adv, t);
        float hx = waveAt(xz + vec2(eps, 0.0), wn, adv, t);
        float hz = waveAt(xz + vec2(0.0, eps), wn, adv, t);
        float gx = (hx - h0) / eps, gz = (hz - h0) / eps;
        float rough = smoothstep(0.62, 0.86, streak + mid * 0.22) * 0.5 + rush * 0.5;
        float nStr = 1.1 + 4.0 * rush + 0.6 * rough;
        vec3 N = normalize(vec3(-gx * nStr * 4.6, 1.0, -gz * nStr * 4.6));

        // ---- foam fields -----------------------------------------------------
        float crestFoam = smoothstep(36.0, 0.0, dC);
        float lipFoam = smoothstep(9.0, 0.0, dC) * (0.60 + 0.40 * st2);
        float rapids = smoothstep(0.82, 0.955, streak * 0.82 + mid * 0.26 + (big - 0.5) * 0.30 + crestFoam * 0.10);
        float whitecaps = smoothstep(0.86, 0.97, st2 * 0.55 + st1 * 0.45 + mid * 0.25) * smoothstep(0.45, 0.72, big);
        float foam = rapids * (0.10 + crestFoam * 0.75 + rush * 0.45);
        foam = max(foam, whitecaps * (0.20 + crestFoam * 0.50));
        foam = max(foam, lipFoam);
        foam = max(foam, smoothstep(4.0, 0.0, dC) * 0.95);
        // streaks of foam trailing upstream from the lip
        foam = clamp(foam + smoothstep(0.80, 0.94, streak + rush * 0.10) * crestFoam * 0.55, 0.0, 1.0);
        foam = clamp(foam + smoothstep(18.0, 0.0, dC) * smoothstep(0.70, 0.90, st2) * 0.35, 0.0, 1.0);

        // ---- water body colour ------------------------------------------------
        vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.78) * uAmbientIntensity;
        vec3 body = mix(uWaterDeep, uWaterMid, 0.34 + 0.55 * smoothstep(0.25, 0.72, big * 0.62 + big2 * 0.38));
        body = mix(body, uWaterLight, clamp(smoothstep(0.45, 0.82, mid * 0.5 + big * 0.3 + big2 * 0.2) * 0.56 + rush * 0.32 + crestFoam * 0.14, 0.0, 0.92));
        float ndl = max(dot(N, uSunDir), 0.0);
        vec3 bodyLit = body * (ambient * 1.05 + uSunColor * uSunIntensity * (0.22 + 0.26 * ndl));

        // ---- sky reflection & soft sheen --------------------------------------
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.015;
        float ry = clamp(R.y, 0.0, 1.0);
        vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.58)) * 0.84;
        skyRef = mix(skyRef, uFogColor, exp(-ry * 10.0) * 0.35);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
        fres = min(fres, 0.36) * (1.0 - foam * 0.84);
        vec3 col = mix(bodyLit, skyRef, fres);
        float rs = max(dot(R, uSunDir), 0.0);
        float glint = pow(rs, 110.0) * 0.050 + pow(rs, 24.0) * 0.012;
        col += uSunColor * uSunIntensity * glint * (1.0 - foam * 0.86);

        // ---- foam shading -----------------------------------------------------
        vec3 foamLit = mix(uFoamColor, vec3(1.0), 0.15) * (ambient * 1.05 + mix(uSunColor, vec3(1.0), 0.35) * uSunIntensity * (0.34 + 0.20 * ndl));
        foamLit *= 0.90 + 0.18 * fine;
        col = mix(col, foamLit, foam);

        // ---- night floodlight spill -------------------------------------------
        float washX = clamp((xz.x + 430.0) / 1460.0 + 0.025 * sin(xz.y * 0.007), 0.02, 0.98);
        vec3 wash = floodWash(washX, 0.55, uTime, 1.0);
        float spill = 0.22 + 0.78 * exp(-dC / 310.0);
        vec3 nightCol = col * mix(vec3(0.78), wash, 0.88) + wash * (0.012 * crestFoam + 0.010 * lipFoam);
        nightCol += foamLit * wash * (0.16 * foam + 0.10 * crestFoam * foam) * exp(-dC / 190.0);
        col = mix(col, nightCol, uNight * uFlood * spill);

        // ---- fog ---------------------------------------------------------------
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, material: mat };
}

// ===========================================================================
// PLUNGE POOL + GORGE RAPIDS (surface at POOL_Y)
// ===========================================================================
export function createPlungeWater(shared, noiseTex) {
  const geo = gridGeometry(-560, 1320, -3600, 140, 150, 150, POOL_Y);
  const uniforms = {
    ...shared,
    uNoise: { value: noiseTex },
    uImpactH: { value: uImpactH },
    uImpactA: { value: uImpactA },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * 0.031 + uTime * 1.8) * 0.14 + sin(p.z * 0.042 - uTime * 2.4 + p.x * 0.02) * 0.12;
        vWorldPos = p; vXZ = p.xz;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec2 vXZ;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
      uniform sampler2D uNoise;
      uniform vec4 uImpactH[16];
      uniform vec4 uImpactA[12];
      ${GLSL_FLOOD}

      float waveAt(vec2 p, float t) {
        float w1 = texture2D(uNoise, vec2(p.x * 0.0070, (p.y + t * 10.0) * 0.0036)).r - 0.5;
        float w2 = texture2D(uNoise, vec2(p.x * 0.020 + 0.27, (p.y + t * 16.0) * 0.010)).g - 0.5;
        float w3 = texture2D(uNoise, vec2(p.x * 0.055 + 0.51, (p.y + t * 24.0) * 0.028)).b - 0.5;
        return w1 * 1.0 + w2 * 0.24 + w3 * 0.045;
      }

      void main() {
        vec2 xz = vXZ;
        float t = uTime;

        // nearest impact point along the falling sheets
        float dImp = 1e9; vec2 Ci = vec2(0.0), Ni = vec2(0.0);
        for (int i = 0; i < 16; i++) { vec4 c = uImpactH[i]; float d = length(xz - c.xy); if (d < dImp) { dImp = d; Ci = c.xy; Ni = c.zw; } }
        for (int i = 0; i < 12; i++) { vec4 c = uImpactA[i]; float d = length(xz - c.xy); if (d < dImp) { dImp = d; Ci = c.xy; Ni = c.zw; } }
        float along = dot(xz - Ci, Ni);      // positive = downstream of the curtain
        float collar = exp(-pow(dImp / 24.0, 2.0));
        float trailGate = smoothstep(-16.0, 10.0, along);
        float plumeW = trailGate * exp(-max(along, 0.0) / 255.0) * exp(-pow(dImp / 185.0, 2.0));
        float nearFoam = clamp(collar * 0.72 + plumeW * 0.62, 0.0, 1.0);

        // ---- advected flow fields (long streaks aligned with the current) -------
        float big  = texture2D(uNoise, vec2(xz.x * 0.0022, (xz.y + t * 4.5) * 0.0016) + 0.17).r;
        float big2 = texture2D(uNoise, vec2(xz.x * 0.0042 + 0.41, (xz.y + t * 6.0) * 0.0031) - 0.23).g;
        vec2 pa = xz + vec2(0.0, t * 20.0);
        pa.x += (big - 0.5) * 46.0 + (big2 - 0.5) * 18.0 + sin(xz.y * 0.008 + t * 0.22) * 12.0;
        float mid  = texture2D(uNoise, pa * vec2(0.0062, 0.0045) + 0.43).g;
        float sA   = texture2D(uNoise, vec2(pa.x * 0.0200 + mid * 0.22, pa.y * 0.0052) + 0.11).b;   // ~190 m long
        float sB   = texture2D(uNoise, vec2(pa.x * 0.0500 + big * 0.25 + 0.37, pa.y * 0.0125)).b;  // ~80 m long
        float sC   = texture2D(uNoise, vec2(pa.x * 0.1100 + 0.71, pa.y * 0.0300)).a;
        float fil  = sA * 0.44 + sB * 0.36 + sC * 0.20;
        float fine = texture2D(uNoise, vec2(pa.x * 0.105, pa.y * 0.055)).a;
        float boil = texture2D(uNoise, vec2(xz.x * 0.024 + (mid - 0.5) * 0.5, (xz.y + t * 22.0) * 0.019)).r;

        // gorge rapids downstream
        float rapidZone = smoothstep(-300.0, -470.0, xz.y) * (1.0 - smoothstep(-1000.0, -1400.0, xz.y));
        float rapidLane = smoothstep(0.40, 0.62, big * 0.5 + mid * 0.5 + 0.15 * sin(xz.x * 0.011 + xz.y * 0.004));
        float rapids = rapidZone * rapidLane * smoothstep(0.52, 0.73, fil + (boil - 0.5) * 0.22);

        // ---- normals ----------------------------------------------------------
        float eps = 1.4;
        float h0 = waveAt(xz, t);
        float hx = waveAt(xz + vec2(eps, 0.0), t);
        float hz = waveAt(xz + vec2(0.0, eps), t);
        float gx = (hx - h0) / eps, gz = (hz - h0) / eps;
        float nStr = 1.6 + 5.6 * collar + 2.4 * plumeW + 2.0 * rapids + 0.9 * rapidZone;
        vec3 N = normalize(vec3(-gx * nStr * 4.3, 1.0, -gz * nStr * 4.3));

        // ---- foam: a dense collar under the sheets, unravelling into long streaks
        float filMask = smoothstep(0.50, 0.80, fil + (mid - 0.5) * 0.18 + (big2 - 0.5) * 0.10);
        float longStrands = smoothstep(0.55, 0.76, sB * 0.58 + sA * 0.42 + (mid - 0.5) * 0.16);
        float foamField = collar * 1.32 + plumeW * (0.44 + 0.56 * filMask) + plumeW * longStrands * 0.30;
        foamField += rapids * (0.50 + 0.50 * filMask) + collar * 0.22 * smoothstep(0.35, 0.70, boil);
        float foam = smoothstep(0.26, 0.74, foamField + (sC - 0.5) * 0.07);
        foam = max(foam, smoothstep(9.0, 2.2, dImp) * (0.90 + 0.10 * fine));

        // ---- colour ------------------------------------------------------------
        vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.78) * uAmbientIntensity;
        vec3 body = mix(uWaterDeep, uWaterMid, 0.35 + 0.52 * smoothstep(0.25, 0.72, big * 0.55 + big2 * 0.45));
        body = mix(body, uWaterLight, clamp(0.42 + 0.28 * plumeW + 0.24 * rapidZone + 0.14 * smoothstep(0.45, 0.80, mid) + 0.10 * collar, 0.0, 0.95));
        body = mix(body, uFoamColor * vec3(0.52, 0.76, 0.78), 0.07 + 0.10 * plumeW + 0.12 * collar);
        float ndl = max(dot(N, uSunDir), 0.0);
        vec3 bodyLit = body * (ambient * 1.02 + uSunColor * uSunIntensity * (0.20 + 0.25 * ndl));
        bodyLit += uWaterLight * (0.05 + 0.10 * plumeW) * uAmbientIntensity;

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.015;
        float ry = clamp(R.y, 0.0, 1.0);
        vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.58)) * 0.86;
        skyRef = mix(skyRef, uFogColor, exp(-ry * 10.0) * 0.35);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
        fres = min(fres, 0.52) * (1.0 - foam * 0.86) * (1.0 - plumeW * 0.35);
        vec3 col = mix(bodyLit, skyRef, fres);
        float rs = max(dot(R, uSunDir), 0.0);
        float glint = pow(rs, 110.0) * 0.075 + pow(rs, 24.0) * 0.016;
        col += uSunColor * uSunIntensity * glint * (1.0 - foam * 0.88);

        vec3 foamLit = mix(uFoamColor, vec3(1.0), 0.15) * (ambient * 1.05 + mix(uSunColor, vec3(1.0), 0.35) * uSunIntensity * (0.34 + 0.20 * ndl));
        foamLit *= (0.88 + 0.17 * smoothstep(0.40, 0.80, fil)) * (0.93 + 0.12 * fine);
        col = mix(col, foamLit, foam);

        // ---- night illumination wash --------------------------------------------
        float washX = clamp((xz.x + 420.0) / 1500.0 + 0.025 * sin(xz.y * 0.006), 0.02, 0.98);
        vec3 wash = floodWash(washX, 0.58, uTime, 1.0);
        float zone = clamp(exp(-dImp / 400.0) * 0.88 + 0.22, 0.0, 1.0);
        vec3 nightCol = col * mix(vec3(0.70), wash, 0.90) + wash * (0.018 + 0.028 * plumeW + 0.030 * collar);
        nightCol += foamLit * wash * (0.25 * foam * (0.35 + 0.65 * plumeW) + 0.12 * collar);
        col = mix(col, nightCol, uNight * uFlood * zone);

        // ---- fog ---------------------------------------------------------------
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, material: mat };
}
