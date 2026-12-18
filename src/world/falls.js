import * as THREE from 'three';
import {
  CREST_H, CREST_A, CREST_BV, IMPACT, POOL_Y, crestHeight, crestOutDist, crestDrop, mulberry32,
} from './geo.js';
import { GLSL_FLOOD } from './themes.js';

const SLOPE_K = 2.3;

function buildCurtainGeometry(crest, kind, nU, nS, sMin) {
  const cols = nU + 1, rows = nS + 1;
  const count = cols * rows;
  const pos = new Float32Array(count * 3);
  const out = new Float32Array(count * 2);
  const uv = new Float32Array(count * 2);
  let p = 0, o = 0, v = 0;
  for (let j = 0; j < rows; j++) {
    const sv = j / nS;
    const s = sMin + (1 - sMin) * sv;
    for (let i = 0; i < cols; i++) {
      const u = i / nU;
      const c = crest.at(u);
      const topY = crestHeight(kind, u);
      pos[p++] = c.x; pos[p++] = topY; pos[p++] = c.z;
      out[o++] = c.nx; out[o++] = c.nz;
      uv[v++] = u; uv[v++] = s;
    }
  }
  const idx = new Uint32Array(nU * nS * 6);
  let q = 0;
  for (let j = 0; j < nS; j++) for (let i = 0; i < nU; i++) {
    const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
    idx[q++] = a; idx[q++] = c; idx[q++] = b;
    idx[q++] = b; idx[q++] = c; idx[q++] = d;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aOut', new THREE.BufferAttribute(out, 2));
  geo.setAttribute('aUv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 60;
  return geo;
}

function curtainVertexShader() {
  return /* glsl */`
    uniform float uTime, uDrop, uOutDist, uSMin, uLipLen, uSeed, uTurb;
    attribute vec2 aOut;
    attribute vec2 aUv;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec2 vFace;
    void main() {
      float u = aUv.x, s = aUv.y;
      vec3 base = position;
      vec2 N = normalize(aOut);
      vec2 xz;
      float y;
      float uN = u * 6.2831853;
      float localOut = uOutDist * (1.0 + 0.06 * sin(u * 23.0 + uSeed) + 0.035 * sin(u * 57.0 + uSeed * 2.0));
      float edge = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);
      if (s < 0.0) {
        float k = clamp(-s / max(0.0001, -uSMin), 0.0, 1.0);
        float h = -uLipLen * k;
        xz = base.xz + N * h;
        y = base.y + 0.14 * pow(k, 1.35) + 0.03 * sin(u * 41.0 + uSeed);
      } else {
        float sd = clamp(s, 0.0, 1.0);
        float shape = 1.0 - pow(1.0 - sd, ${SLOPE_K});
        float h = localOut * shape;
        // travelling sheet turbulence (bigger toward the base)
        float amp = uTurb * (0.25 + 0.75 * smoothstep(0.0, 0.55, sd)) * (0.25 + 0.75 * sd);
        float t1 = sin(u * 49.0 + sd * 12.0 - uTime * 5.2 + uSeed) * 0.50;
        float t2 = sin(u * 117.0 - sd * 19.0 + uTime * 3.6 + uSeed * 1.7) * 0.30;
        float t3 = sin(sd * 31.0 - uTime * 8.5 + u * 33.0 + uSeed * 0.5) * 0.42;
        h += (t1 + t2 + t3) * amp;
        // broad breathing of the curtain
        h += sin(u * 15.0 + 1.3 + uSeed) * 1.25 * sin(sd * 3.14159) * (0.5 + 0.5 * uTurb);
        y = base.y - uDrop * pow(sd, 1.055);
        y += sin(u * 61.0 + sd * 24.0 - uTime * 7.0) * 0.36 * sd * (0.4 + 0.6 * uTurb);
        xz = base.xz + N * h;
      }
      vec3 wp = vec3(xz.x, y, xz.y);
      vWorldPos = wp; vUv = aUv; vFace = N;
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }
  `;
}

function curtainFragmentShader() {
  return /* glsl */`
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec2 vFace;
    uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
    uniform float uArcLen, uSMin, uDrop, uSpeed, uSeed, uAeration, uWashStart, uWashSpan, uWashMinX, uWashSpanX;
    uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
    uniform vec3 uSkyZenith, uSkyHorizon, uWaterDeep, uWaterMid, uWaterLight, uFoamColor;
    uniform sampler2D uNoise;
    ${GLSL_FLOOD}

    void main() {
      float u = vUv.x, s = vUv.y;
      float t = uTime;
      float sPos = max(s, 0.0);
      float X = u * uArcLen;

      // ---- flowing texture layers (advected down the sheet) -----------------
      float big = texture2D(uNoise, vec2(X * 0.0030 + uSeed * 0.7, s * 0.21 - t * 0.045 * uSpeed + 0.15)).r;
      float colN = texture2D(uNoise, vec2(X * 0.0102 + uSeed * 1.9, s * 0.40 - t * 0.085 * uSpeed + (big - 0.5) * 0.16)).g;
      float warpA = texture2D(uNoise, vec2(X * 0.0050 + 0.3 + uSeed, s * 0.32 - t * 0.064 * uSpeed)).r - 0.5;
      float warpB = texture2D(uNoise, vec2(X * 0.0040 + 0.6 - uSeed, s * 0.38 - t * 0.074 * uSpeed)).r - 0.5;
      float X1 = X + warpA * 13.0 * (0.25 + 0.75 * sPos) + (big - 0.5) * 9.0;
      float X2 = X + warpB * 22.0 * (0.20 + 0.80 * sPos) + (colN - 0.5) * 10.0;
      // strongly elongated along the fall direction: sheets, ropes, threads, filaments
      float rope1 = texture2D(uNoise, vec2(X1 * 0.0190 + uSeed * 1.3, s * 0.26 - t * 0.070 * uSpeed)).b;
      float rope2 = texture2D(uNoise, vec2(X2 * 0.0500 + 0.37, s * 0.55 - t * 0.160 * uSpeed)).b;
      float rope3 = texture2D(uNoise, vec2(X2 * 0.1150 + 0.71, s * 1.10 - t * 0.340 * uSpeed)).b;
      float rope4 = texture2D(uNoise, vec2(X2 * 0.2600 + 0.19, s * 2.20 - t * 0.720 * uSpeed)).a;
      float rope = rope1 * 0.30 + rope2 * 0.29 + rope3 * 0.25 + rope4 * 0.16;
      float threads = smoothstep(0.635, 0.75, rope3 * 0.50 + rope4 * 0.50 + (rope2 - 0.5) * 0.30);
      float fineShift = (texture2D(uNoise, vec2(X * 0.085 + 0.2, s * 1.5 - t * 0.45 * uSpeed)).a - 0.5);

      // ---- lighting ---------------------------------------------------------
      vec3 amb = mix(uAmbientGround, uAmbientSky, 0.82) * uAmbientIntensity;
      vec3 faceN = normalize(vec3(vFace.x, 0.10, vFace.y));
      float ndl = max(dot(faceN, uSunDir), 0.0);
      float sunFill = 0.36 + 0.16 * ndl;

      // ---- glassy green water on the lip and upper sheet ---------------------
      vec3 glass = mix(uWaterDeep * 1.40, uWaterMid * 1.38, smoothstep(0.26, 0.68, big * 0.55 + colN * 0.45 + sPos * 0.24));
      glass = mix(glass, uWaterLight * 1.20, smoothstep(0.38, 0.82, rope1 * 0.42 + rope2 * 0.30 + colN * 0.28 + fineShift * 0.2));
      glass *= (amb * 0.98 + uSunColor * uSunIntensity * (0.22 + 0.18 * ndl));
      vec3 skyTint = mix(uSkyHorizon, uSkyZenith, 0.5) * 0.82;
      glass = mix(glass, skyTint, 0.08 + 0.14 * smoothstep(0.55, 0.85, colN));
      // sun glitter on the glassy crest
      float gl = pow(max(0.0, sin(X * 0.42 + s * 120.0 + t * 3.0 + colN * 8.0)), 18.0);
      glass += uSunColor * uSunIntensity * gl * 0.10 * (1.0 - smoothstep(0.02, 0.20, sPos));
      // white threads and lace already forming on the lip
      float lipThreads = smoothstep(0.595, 0.725, rope2 * 0.36 + rope3 * 0.36 + rope4 * 0.28 + (colN - 0.5) * 0.22);
      lipThreads *= smoothstep(-0.005, 0.03, s) * (0.56 + 0.38 * smoothstep(0.02, 0.20, sPos));

      // ---- aerated white water ------------------------------------------------
      float flowShift = (big - 0.5) * 0.15 + (colN - 0.5) * 0.10 + (rope1 - 0.5) * 0.09;
      float aer = smoothstep(0.010, 0.22 + uAeration, sPos + flowShift + (rope2 - 0.5) * 0.08);
      // occasional translucent windows where thick green water still shows through
      float glassWin = smoothstep(0.58, 0.84, colN * 0.55 + big * 0.45) * (1.0 - smoothstep(0.22, 0.56, sPos));
      aer *= 1.0 - glassWin * 0.36;
      // ragged curtains: streaks of thinner water allow darker blue-green gaps
      float gap = smoothstep(0.52, 0.76, colN) * (1.0 - smoothstep(0.24, 0.64, sPos)) * 0.34;
      aer *= 1.0 - gap;

      float pattern = rope1 * 0.29 + rope2 * 0.29 + rope3 * 0.26 + rope4 * 0.16 + fineShift * 0.06;
      float shade = smoothstep(0.575, 0.705, pattern + (big - 0.5) * 0.12 + (colN - 0.5) * 0.08);
      vec3 whiteBase = mix(uFoamColor, vec3(1.0), 0.32);
      vec3 sunWhite = mix(uSunColor, vec3(1.0), 0.48);
      vec3 foamLight = whiteBase * (amb * 0.94 + sunWhite * uSunIntensity * (0.34 + 0.15 * ndl));
      vec3 groove = mix(uWaterMid * 1.28, uWaterLight * 0.95, 0.28 + 0.36 * smoothstep(0.40, 0.70, rope2))
        * (amb * 0.86 + uSunColor * uSunIntensity * (0.10 + 0.06 * ndl));
      vec3 foam = mix(groove, foamLight, 0.08 + 0.92 * shade);
      // broad vertical folding gives the curtain volume
      foam *= 0.78 + 0.34 * smoothstep(0.30, 0.78, rope1 + (colN - 0.5) * 0.25);
      foam += foamLight * threads * 0.32;
      // brighter aerated mist near the bottom
      foam += foamLight * smoothstep(0.72, 1.0, sPos) * 0.13 * (0.5 + 0.5 * shade);

      vec3 col = mix(glass, foam, clamp(aer, 0.0, 1.0));
      // lace of white water streaming over the glassy crest
      col = mix(col, foamLight * (0.84 + 0.22 * shade), lipThreads * (1.0 - aer) * 0.95);

      // subtle blue shadowing low on the sheet
      col = mix(col, col * vec3(0.92, 0.96, 1.04), smoothstep(0.55, 1.0, sPos) * 0.5);

      // ---- night floodlights --------------------------------------------------
      float phase = uWashStart + u * uWashSpan;
      vec3 wash = floodWash(phase, 0.55, t, 1.0);
      float washAmt = uNight * uFlood;
      vec3 floodLit = col * wash * 0.92 + wash * 0.028;
      col = mix(col, floodLit, washAmt);
      // floodlight energy scattered by the aerated foam (keeps coloured, unclipped highlights)
      col += foamLight * wash * washAmt * (0.15 + 0.25 * shade) * smoothstep(0.0, 0.14, sPos);
      col += glass * wash * washAmt * (0.22 + 0.30 * smoothstep(0.0, 0.06, -s));

      // ---- atmospheric fog ------------------------------------------------------
      float dist = length(cameraPosition - vWorldPos);
      float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
      col = mix(col, uFogColor, fogF);

      float alpha = smoothstep(uSMin, uSMin + 0.030, s) * smoothstep(0.0, 0.007, u) * smoothstep(1.0, 0.993, u);
      gl_FragColor = vec4(col, alpha);
    }
  `;
}

function veilVertexShader() {
  return /* glsl */`
    uniform float uTime, uDrop, uOutDist, uSeed, uOffset, uSMin;
    attribute vec2 aOut;
    attribute vec2 aUv;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      float u = aUv.x, s = aUv.y;
      vec3 base = position;
      vec2 N = normalize(aOut);
      float sd = clamp(s, 0.0, 1.0);
      float localOut = uOutDist * (1.0 + 0.06 * sin(u * 23.0 + uSeed) + 0.035 * sin(u * 57.0 + uSeed * 2.0));
      float h = localOut * (1.0 - pow(1.0 - sd, ${SLOPE_K}));
      // billowing spray cloud hanging in front of the curtain
      float off = uOffset * (0.06 + 0.94 * pow(sd, 0.78));
      off += sin(u * 31.0 + sd * 9.0 - uTime * 2.1 + uSeed) * 2.4 * smoothstep(0.1, 0.6, sd);
      off += sin(u * 73.0 - sd * 15.0 + uTime * 3.3) * 1.1 * sd;
      h += off;
      float y = base.y - uDrop * pow(sd, 1.055) - 0.5;
      y += sin(u * 43.0 + sd * 14.0 - uTime * 2.7 + uSeed) * 1.1 * smoothstep(0.15, 0.8, sd);
      vec2 xz = base.xz + N * h;
      vec3 wp = vec3(xz.x, y, xz.y);
      vWorldPos = wp; vUv = aUv;
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }
  `;
}

function veilFragmentShader() {
  return /* glsl */`
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
    uniform float uArcLen, uSpeed, uSeed, uOpacity, uWashStart, uWashSpan, uWashMinX, uWashSpanX;
    uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uSkyZenith, uSkyHorizon, uFogColor, uFoamColor, uWaterLight;
    uniform sampler2D uNoise;
    ${GLSL_FLOOD}
    void main() {
      float u = vUv.x, s = vUv.y, t = uTime;
      float X = u * uArcLen;
      float big = texture2D(uNoise, vec2(X * 0.0075 + uSeed, s * 0.42 - t * 0.085 * uSpeed + 0.4)).r;
      float w1 = texture2D(uNoise, vec2(X * 0.026 + (big - 0.5) * 0.55 + uSeed, s * 0.80 - t * 0.23 * uSpeed)).b;
      float w2 = texture2D(uNoise, vec2(X * 0.070 + 0.3 - uSeed, s * 1.28 - t * 0.36 * uSpeed + (w1 - 0.5) * 0.25)).g;
      float w3 = texture2D(uNoise, vec2(X * 0.145 + 0.7, s * 1.9 - t * 0.52 * uSpeed)).a;
      float pat = w1 * 0.50 + w2 * 0.34 + w3 * 0.16 + (big - 0.5) * 0.50;
      float fade = smoothstep(0.05, 0.26, s) * smoothstep(1.02, 0.82, s) * smoothstep(0.0, 0.05, u) * smoothstep(1.0, 0.95, u);
      float alpha = smoothstep(0.46, 0.78, pat) * fade * uOpacity;
      if (alpha < 0.004) discard;

      vec3 amb = mix(uAmbientGround * 0.8 + vec3(0.02), uAmbientSky, 0.72) * uAmbientIntensity;
      vec3 sunW = mix(uSunColor, vec3(1.0), 0.42);
      vec3 col = mix(uFoamColor, vec3(1.0), 0.22) * (amb * 0.86 + sunW * uSunIntensity * 0.29);
      col = mix(col, uWaterLight * 0.95, 0.22 * (1.0 - smoothstep(0.45, 0.8, w2)));
      col *= 0.82 + 0.30 * smoothstep(0.35, 0.8, pat);

      float phase = uWashStart + u * uWashSpan;
      vec3 wash = floodWash(phase, 0.55, t, 1.0);
      col = mix(col, col * wash * 0.96 + wash * 0.025, uNight * uFlood);
      col += wash * uNight * uFlood * 0.065 * smoothstep(0.35, 0.8, pat);

      float dist = length(cameraPosition - vWorldPos);
      float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
      col = mix(col, uFogColor, fogF);
      gl_FragColor = vec4(col, alpha);
    }
  `;
}

export function createCurtain(shared, noiseTex, kind, crest, opts = {}) {
  const cfg = {
    H: { nU: 420, nS: 84, sMin: -0.16, lipLen: 26, drop: 49, outDist: 27.5, speed: 1.0, aeration: 0.02, washStart: 0.0, washSpan: 3.05, washMinX: -365, washSpanX: 610, turb: 1.9, arcLen: crest.length, seed: 1.7 },
    A: { nU: 250, nS: 62, sMin: -0.13, lipLen: 16, drop: 34.5, outDist: 16.5, speed: 1.22, aeration: 0.03, washStart: 0.04, washSpan: 0.92, washMinX: 625, washSpanX: 400, turb: 1.7, arcLen: crest.length, seed: 4.2 },
    BV: { nU: 44, nS: 46, sMin: -0.12, lipLen: 12, drop: 29, outDist: 8.5, speed: 1.35, aeration: 0.02, washStart: 0.20, washSpan: 0.60, washMinX: 545, washSpanX: 90, turb: 1.3, arcLen: crest.length, seed: 7.4 },
  }[kind];
  const c = { ...cfg, ...opts };
  const isH = kind === 'H';
  const actualDrop = isH ? 49.3 : (kind === 'A' ? 34.5 : 29.0);

  const geo = buildCurtainGeometry(crest, kind, c.nU, c.nS, c.sMin);
  const uniforms = {
    ...shared, uNoise: { value: noiseTex },
    uArcLen: { value: c.arcLen }, uSMin: { value: c.sMin }, uDrop: { value: actualDrop / Math.pow(1, 1.055) },
    uOutDist: { value: c.outDist }, uLipLen: { value: c.lipLen }, uSpeed: { value: c.speed },
    uSeed: { value: c.seed }, uAeration: { value: c.aeration }, uTurb: { value: c.turb },
    uWashStart: { value: c.washStart }, uWashSpan: { value: c.washSpan },
    uWashMinX: { value: c.washMinX }, uWashSpanX: { value: c.washSpanX },
  };
  // Make the sheet end exactly at the designed depth
  uniforms.uDrop.value = actualDrop;
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: curtainVertexShader(),
    fragmentShader: curtainFragmentShader(),
    transparent: true, depthWrite: true, depthTest: true, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10;
  return { mesh, material: mat };
}

export function createVeil(shared, noiseTex, kind, crest, opts = {}) {
  const base = {
    H: { nU: 200, nS: 40, drop: 49.3, outDist: 27.5, speed: 1.0, washStart: 0.0, washSpan: 3.05, washMinX: -365, washSpanX: 610, seed: 9.1, offset: 8.0, opacity: 0.52 },
    A: { nU: 130, nS: 32, drop: 34.5, outDist: 16.5, speed: 1.22, washStart: 0.04, washSpan: 0.92, washMinX: 625, washSpanX: 400, seed: 12.7, offset: 6.0, opacity: 0.46 },
    BV: { nU: 34, nS: 26, drop: 29.0, outDist: 8.5, speed: 1.35, washStart: 0.20, washSpan: 0.60, washMinX: 545, washSpanX: 90, seed: 15.2, offset: 3.0, opacity: 0.35 },
  }[kind];
  const c = { ...base, ...opts };
  const geo = buildCurtainGeometry(crest, kind, c.nU, c.nS, 0.03);
  // Geometry helper built sMin=0.03; s spans 0.03..1 directly which is fine for veil fade
  const uniforms = {
    ...shared, uNoise: { value: noiseTex },
    uArcLen: { value: crest.length }, uSMin: { value: 0.03 }, uDrop: { value: c.drop },
    uOutDist: { value: c.outDist }, uSpeed: { value: c.speed }, uSeed: { value: c.seed },
    uOffset: { value: c.offset }, uOpacity: { value: c.opacity },
    uWashStart: { value: c.washStart }, uWashSpan: { value: c.washSpan },
    uWashMinX: { value: c.washMinX }, uWashSpanX: { value: c.washSpanX },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: veilVertexShader(),
    fragmentShader: veilFragmentShader(),
    transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 12;
  return { mesh, material: mat };
}

// ===========================================================================
// Ballistic spray bursts around the impact line (GPU points)
// ===========================================================================
export function createSpray(shared, sprayTex, impacts, kind = 'H') {
  const rnd = mulberry32(kind === 'H' ? 1337 : 7331);
  const count = kind === 'H' ? 1900 : 700;
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const data = new Float32Array(count * 4);
  const G = 11.0;
  for (let i = 0; i < count; i++) {
    const isl = impacts[Math.floor(rnd() * impacts.length)];
    const tx = -isl.nz, tz = isl.nx; // tangent
    const tanJ = (rnd() - 0.5) * 26;
    const outJ = (rnd() - 0.35) * 14;
    const bx = isl.x + tx * tanJ + isl.nx * outJ;
    const bz = isl.z + tz * tanJ + isl.nz * outJ;
    pos[i * 3] = bx; pos[i * 3 + 1] = POOL_Y + 0.3 + rnd() * 2.5; pos[i * 3 + 2] = bz;
    const upFrac = Math.pow(rnd(), 2.1);
    const vy = (kind === 'H' ? 9 : 7) + upFrac * (kind === 'H' ? 26 : 18);
    const outV = 1.0 + rnd() * (kind === 'H' ? 9 : 6) + upFrac * 3.0;
    const tanV = (rnd() - 0.5) * 9;
    vel[i * 3] = isl.nx * outV + tx * tanV;
    vel[i * 3 + 1] = vy;
    vel[i * 3 + 2] = isl.nz * outV + tz * tanV;
    const life = 2.0 * vy / G;
    data[i * 4] = rnd();                              // phase
    data[i * 4 + 1] = life;                           // lifetime
    data[i * 4 + 2] = (3.0 + rnd() * 7.0) * (kind === 'H' ? 1.0 : 0.8); // world size
    data[i * 4 + 3] = 0.14 + rnd() * 0.20;            // alpha
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aVel', new THREE.BufferAttribute(vel, 3));
  geo.setAttribute('aData', new THREE.BufferAttribute(data, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(-60, 40, -180), 3000);
  const uniforms = {
    ...shared,
    uSprite: { value: sprayTex },
    uPixelScale: { value: 800 },
    uGravity: { value: G },
    uWashStart: 0.0,
    uWashSpan: 1.0,
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime, uPixelScale, uGravity;
      attribute vec3 aVel;
      attribute vec4 aData;
      varying float vAlpha;
      varying float vWashX;
      void main() {
        vWashX = clamp((position.x + 420.0) / 1420.0, 0.02, 0.98);
        float phase = aData.x, life = aData.y, size = aData.z, alpha = aData.w;
        float lf = fract(uTime / life + phase);
        float T = lf * life;
        vec3 p = position + aVel * T + vec3(0.0, -0.5 * uGravity * T * T, 0.0);
        // wind and turbulence
        float sd = phase * 37.0;
        p.x += sin(T * 1.1 + sd) * (1.2 + lf * 2.5) + lf * 4.0;
        p.z += cos(T * 0.9 + sd * 1.3) * (1.2 + lf * 2.5) - lf * 7.0;
        float fade = smoothstep(0.0, 0.08, lf) * (1.0 - smoothstep(0.50, 1.0, lf));
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = -mv.z;
        // soften both near and far particles: spray should read as mist, not dots
        vAlpha = alpha * fade * smoothstep(14.0, 75.0, dist) * (1.0 - smoothstep(750.0, 1400.0, dist) * 0.65);
        gl_Position = projectionMatrix * mv;
        float ps = size * (0.5 + 0.9 * lf) * uPixelScale / max(1.0, dist);
        gl_PointSize = clamp(ps, 0.0, 190.0);
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      uniform sampler2D uSprite;
      uniform vec3 uMistLit, uMistShadow, uFoamColor, uSunColor, uAmbientSky;
      uniform float uTime, uWashStart, uWashSpan, uSunIntensity, uAmbientIntensity;
      varying float vAlpha;
      varying float vWashX;
      ${GLSL_FLOOD}
      void main() {
        vec4 tex = texture2D(uSprite, gl_PointCoord);
        if (tex.a < 0.01) discard;
        vec3 base = mix(uMistShadow, uFoamColor, 0.78);
        base *= (0.42 + 0.42 * uAmbientIntensity + 0.14 * uSunIntensity * 0.35);
        vec3 wash = floodWash(vWashX, 0.55, uTime, 1.0);
        base = mix(base, base * wash * 0.98 + wash * 0.02, uNight * uFlood * 0.9);
        float a = tex.a * tex.a * vAlpha;
        gl_FragColor = vec4(base, a);
      }
    `,
    transparent: true, depthWrite: false, depthTest: true, blending: THREE.NormalBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 14;
  return { points, material: mat, uniforms };
}

export function createAllFalls(shared, noiseTex, sprayTex) {
  const group = new THREE.Group();
  const curtains = [];
  const veils = [];
  const sprays = [];

  const H = createCurtain(shared, noiseTex, 'H', CREST_H);
  const A = createCurtain(shared, noiseTex, 'A', CREST_A);
  const BV = createCurtain(shared, noiseTex, 'BV', CREST_BV, { seed: 6.1 });
  group.add(H.mesh, A.mesh, BV.mesh);
  curtains.push(H, A, BV);

  const veilDefs = [
    ['H', CREST_H, { offset: 6.5, opacity: 0.50, seed: 9.1, nU: 190 }],
    ['H', CREST_H, { offset: 14.5, opacity: 0.36, seed: 14.3, nU: 150, speed: 1.12 }],
    ['A', CREST_A, { offset: 5.0, opacity: 0.44, seed: 12.7, nU: 120 }],
    ['A', CREST_A, { offset: 10.5, opacity: 0.30, seed: 18.9, nU: 100, speed: 1.1 }],
  ];
  for (const [kind, crest, opts] of veilDefs) {
    const crestObj = kind === 'H' ? CREST_H : CREST_A;
    const v = createVeil(shared, noiseTex, kind, crestObj, opts);
    group.add(v.mesh); veils.push(v);
  }

  const sprayH = createSpray(shared, sprayTex, IMPACT.H, 'H');
  const sprayA = createSpray(shared, sprayTex, IMPACT.A, 'A');
  group.add(sprayH.points, sprayA.points);
  sprays.push(sprayH, sprayA);

  return { group, curtains, veils, sprays };
}
