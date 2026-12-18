import * as THREE from 'three';
import {
  CREST_H, CREST_A, CREST_BV, crestOutDist, POOL_Y, mulberry32,
} from './geo.js';
import { GLSL_FLOOD } from './themes.js';

function makePuffGeometry(puffs) {
  const n = puffs.length;
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
    -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0,
  ]), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const aBase = new Float32Array(n * 3), aData = new Float32Array(n * 4), aMotion = new Float32Array(n * 4), aOptions = new Float32Array(n * 4);
  puffs.forEach((p, i) => {
    aBase.set(p.base, i * 3);
    aData.set([p.phase, p.rate, p.size, p.seed], i * 4);
    aMotion.set([p.rise, p.driftX, p.driftZ, p.rot], i * 4);
    aOptions.set([p.alpha, p.washX, p.aspect, p.spread], i * 4);
  });
  geo.setAttribute('aBase', new THREE.InstancedBufferAttribute(aBase, 3));
  geo.setAttribute('aData', new THREE.InstancedBufferAttribute(aData, 4));
  geo.setAttribute('aMotion', new THREE.InstancedBufferAttribute(aMotion, 4));
  geo.setAttribute('aOptions', new THREE.InstancedBufferAttribute(aOptions, 4));
  geo.instanceCount = n;
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 80, -100), 6000);
  return geo;
}

function curtainBase(crest, kind, t, extra = 0) {
  const c = crest.at(t), od = crestOutDist(kind, t) * 1.03 + extra;
  return { x: c.x + c.nx * od, z: c.z + c.nz * od, nx: c.nx, nz: c.nz, tx: -c.nz, tz: c.nx };
}

export function createMist(shared, wispTex) {
  const rnd = mulberry32(90210);
  const puffs = [];
  function add(p) {
    p.phase = rnd(); p.seed = rnd(); p.rot = (rnd() - 0.5) * 0.10;
    puffs.push(p);
  }
  function curtainPuff(crest, kind, t, opts) {
    const b = curtainBase(crest, kind, t, opts.extraOut || 0);
    const outJ = (opts.outMin ?? -2) + rnd() * (opts.outRange ?? 24);
    const tanJ = (rnd() - 0.5) * (opts.tanJ ?? 28);
    const rise = opts.riseMin + rnd() * opts.riseRange;
    const driftScale = (opts.driftMin ?? 0.3) + rnd() * (opts.driftRange ?? 0.35);
    const drift = rise * driftScale;
    add({
      base: [b.x + b.nx * outJ + b.tx * tanJ, POOL_Y + (opts.yMin ?? 2) + rnd() * (opts.yRange ?? 10), b.z + b.nz * outJ + b.tz * tanJ],
      size: opts.sizeMin + rnd() * opts.sizeRange, rate: opts.rateMin + rnd() * opts.rateRange, rise,
      driftX: drift * (0.18 + rnd() * 0.3), driftZ: -drift * (0.5 + rnd() * 0.38),
      alpha: opts.alphaMin + rnd() * opts.alphaRange, washX: opts.washStart + t * opts.washSpan,
      aspect: (opts.aspectMin ?? 0.86) + rnd() * 0.34, spread: (opts.spreadMin ?? 4) + rnd() * (opts.spreadRange ?? 10),
    });
  }

  // ------------------------- Horseshoe Falls ---------------------------------
  for (let i = 0; i < 40; i++) {
    const t = 0.035 + rnd() * 0.93;
    curtainPuff(CREST_H, 'H', t, {
      sizeMin: 86, sizeRange: 102, rateMin: 0.038, rateRange: 0.034, riseMin: 75, riseRange: 110,
      driftMin: 0.34, driftRange: 0.44, alphaMin: 0.046, alphaRange: 0.055,
      washStart: 0.02, washSpan: 0.95, outMin: 8, outRange: 38, tanJ: 46, yMin: 3, yRange: 12, spreadMin: 8, spreadRange: 16,
    });
  }
  for (let i = 0; i < 78; i++) {
    const t = 0.03 + rnd() * 0.94;
    curtainPuff(CREST_H, 'H', t, {
      sizeMin: 30, sizeRange: 42, rateMin: 0.075, rateRange: 0.065, riseMin: 32, riseRange: 58,
      driftMin: 0.26, driftRange: 0.38, alphaMin: 0.066, alphaRange: 0.070,
      washStart: 0.02, washSpan: 0.95, outMin: 1, outRange: 26, tanJ: 34, yMin: 2, yRange: 8, spreadMin: 5, spreadRange: 10,
    });
  }
  for (let i = 0; i < 116; i++) {
    const t = 0.025 + rnd() * 0.95;
    curtainPuff(CREST_H, 'H', t, {
      sizeMin: 13, sizeRange: 22, rateMin: 0.125, rateRange: 0.105, riseMin: 6, riseRange: 28,
      driftMin: 0.2, driftRange: 0.35, alphaMin: 0.10, alphaRange: 0.095,
      washStart: 0.02, washSpan: 0.95, outMin: -2, outRange: 18, tanJ: 22, yMin: 1, yRange: 4, spreadMin: 2, spreadRange: 6,
      aspectMin: 0.82, aspectRange: 0.3,
    });
  }
  // towering crown of the plume
  for (let i = 0; i < 18; i++) {
    const t = 0.16 + rnd() * 0.68;
    const b = curtainBase(CREST_H, 'H', t, 30 + rnd() * 55);
    add({
      base: [b.x + 12 + rnd() * 55, 80 + rnd() * 80, b.z - 25 - rnd() * 55], size: 115 + rnd() * 90,
      rate: 0.024 + rnd() * 0.018, rise: 65 + rnd() * 80,
      driftX: 28 + rnd() * 48, driftZ: -55 - rnd() * 80,
      alpha: 0.032 + rnd() * 0.036, washX: 0.04 + t * 0.90, aspect: 0.78 + rnd() * 0.3, spread: 14 + rnd() * 16,
    });
  }

  // ------------------------- American + Bridal Veil --------------------------
  for (let i = 0; i < 22; i++) {
    const t = rnd(); const useA = rnd() > 0.16;
    if (useA) curtainPuff(CREST_A, 'A', t, {
      sizeMin: 54, sizeRange: 66, rateMin: 0.045, rateRange: 0.04, riseMin: 40, riseRange: 66,
      driftMin: 0.28, driftRange: 0.34, alphaMin: 0.055, alphaRange: 0.062,
      washStart: 0.04, washSpan: 0.92, outMin: 2, outRange: 26, tanJ: 30, yMin: 3, yRange: 10, spreadMin: 5, spreadRange: 10,
    });
    else curtainPuff(CREST_BV, 'BV', t, {
      sizeMin: 38, sizeRange: 40, rateMin: 0.06, rateRange: 0.05, riseMin: 35, riseRange: 55,
      alphaMin: 0.075, alphaRange: 0.07, washStart: 0.20, washSpan: 0.58, outMin: 0, outRange: 16, tanJ: 16, yMin: 2, yRange: 8, spreadMin: 3, spreadRange: 6,
    });
  }
  for (let i = 0; i < 44; i++) {
    const t = rnd(); const useA = rnd() > 0.14;
    if (useA) curtainPuff(CREST_A, 'A', t, {
      sizeMin: 22, sizeRange: 32, rateMin: 0.08, rateRange: 0.07, riseMin: 20, riseRange: 40,
      alphaMin: 0.075, alphaRange: 0.075, washStart: 0.04, washSpan: 0.92, outMin: 0, outRange: 20, tanJ: 24, yMin: 2, yRange: 6, spreadMin: 3, spreadRange: 7,
    });
    else curtainPuff(CREST_BV, 'BV', t, {
      sizeMin: 20, sizeRange: 26, rateMin: 0.09, rateRange: 0.07, riseMin: 18, riseRange: 32,
      alphaMin: 0.10, alphaRange: 0.08, washStart: 0.20, washSpan: 0.58, outMin: 0, outRange: 14, tanJ: 14, yMin: 2, yRange: 6, spreadMin: 2, spreadRange: 5,
    });
  }
  for (let i = 0; i < 78; i++) {
    const t = rnd(); const useA = rnd() > 0.14;
    const cfg = {
      sizeMin: 11, sizeRange: 18, rateMin: 0.13, rateRange: 0.11, riseMin: 6, riseRange: 22,
      alphaMin: 0.105, alphaRange: 0.10, washStart: useA ? 0.04 : 0.20, washSpan: useA ? 0.92 : 0.58,
      outMin: -2, outRange: 14, tanJ: 18, yMin: 1, yRange: 4, spreadMin: 2, spreadRange: 5,
    };
    if (useA) curtainPuff(CREST_A, 'A', t, cfg); else curtainPuff(CREST_BV, 'BV', t, cfg);
  }

  // ------------------------- low veil drifting down the gorge -----------------
  for (let i = 0; i < 14; i++) {
    add({
      base: [10 + rnd() * 360, POOL_Y + 8 + rnd() * 24, -370 - rnd() * 520],
      size: 100 + rnd() * 95, rate: 0.022 + rnd() * 0.018, rise: 18 + rnd() * 40,
      driftX: 10 + rnd() * 22, driftZ: -55 - rnd() * 85,
      alpha: 0.035 + rnd() * 0.04, washX: 0.05 + rnd() * 0.90, aspect: 0.52 + rnd() * 0.22, spread: 12 + rnd() * 16,
    });
  }

  const geo = makePuffGeometry(puffs);
  const uniforms = { ...shared, uWisp: { value: wispTex } };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime;
      attribute vec3 aBase;
      attribute vec4 aData;    // phase, rate, size, seed
      attribute vec4 aMotion;  // rise, driftX, driftZ, rotSpeed
      attribute vec4 aOptions; // alpha, washX, aspect, spread
      varying vec2 vUv;
      varying float vAlpha, vSeed, vWashX, vLife, vDist, vSize;
      void main() {
        float phase = aData.x, rate = aData.y, size = aData.z, seed = aData.w;
        float life = fract(uTime * rate + phase);
        vec3 c = aBase;
        c.y += aMotion.x * pow(life, 0.74);
        float dt = pow(life, 1.05);
        c.x += aMotion.y * dt + sin(life * 5.0 + seed * 23.0) * aOptions.w * (0.2 + life) * 1.9;
        c.z += aMotion.z * dt + cos(life * 4.2 + seed * 19.0) * aOptions.w * (0.2 + life) * 1.9;
        float grow = 0.30 + 0.96 * pow(life, 0.58);
        float w = size * grow;
        float h = w * aOptions.z;
        float ang = seed * 6.2831 + aMotion.w * uTime * 6.0 + sin(life * 3.0 + seed * 11.0) * 0.22;
        vec4 mv = viewMatrix * vec4(c, 1.0);
        float cs = cos(ang), sn = sin(ang);
        vec2 q = position.xy;
        vec2 r = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
        mv.xy += r * vec2(w, h);
        gl_Position = projectionMatrix * mv;
        vUv = uv; vSeed = seed; vWashX = aOptions.y; vLife = life; vDist = -mv.z; vSize = size;
        float fadeIn = smoothstep(0.0, 0.12, life);
        float fadeOut = 1.0 - smoothstep(0.42, 1.0, life);
        vAlpha = aOptions.x * fadeIn * fadeOut * 2.55;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec2 vUv;
      varying float vAlpha, vSeed, vWashX, vLife, vDist, vSize;
      uniform sampler2D uWisp;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity;
      uniform vec3 uMistLit, uMistShadow, uFogColor, uSunColor;
      ${GLSL_FLOOD}
      mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() {
        vec2 uv = vUv * 2.0 - 1.0;
        float r = length(uv);
        // rotate + evolve each puff so billboard orientation never shows
        vec2 p = rot(vSeed * 19.0 + vLife * 0.55) * uv;
        vec2 q = p * 0.33 + vec2(vSeed * 3.7, vSeed * 1.9);
        vec2 drift = vec2(0.0, -uTime * 0.0038 * (0.6 + vSeed));
        float nA = texture2D(uWisp, q + drift + vec2(0.0, vLife * 0.045)).r;
        float nB = texture2D(uWisp, rot(2.1) * q * 1.85 + vec2(0.37, 0.51) + drift * 1.5).g;
        float nC = texture2D(uWisp, rot(-1.2) * q * 0.78 + vec2(0.71, 0.23) - drift * 0.5).r;
        float nD = texture2D(uWisp, q * 3.2 + vec2(0.13, 0.83) + drift * 2.2).a;
        float dens = nA * 0.42 + nB * 0.26 + nC * 0.22 + nD * 0.10;
        // union of two lobes for a billowing, non-circular silhouette
        float r2 = length(uv - vec2(sin(vSeed * 31.0) * 0.22, cos(vSeed * 17.0) * 0.16));
        float envelope = smoothstep(1.0, 0.28, r + (nB - 0.5) * 0.32) * 0.75 + smoothstep(0.86, 0.18, r2 + (nC - 0.5) * 0.3) * 0.25;
        float thr = 0.385 - 0.025 * smoothstep(40.0, 140.0, vSize);
        float body = smoothstep(thr, thr + 0.24, dens);
        float alpha = body * envelope * vAlpha * 1.0;
        // near-camera fade prevents giant bokeh blobs
        alpha *= smoothstep(18.0, 88.0, vDist);
        if (alpha < 0.0025) discard;

        float lum = clamp(0.52 + smoothstep(0.34, 0.72, dens) * 0.46 + (vUv.y - 0.5) * 0.42 + (nD - 0.5) * 0.20, 0.0, 1.0);
        vec3 col = mix(uMistShadow, uMistLit, lum);
        // warm glow where the low sun catches the plume edge
        col += uSunColor * (uSunIntensity * 0.075) * smoothstep(0.56, 0.86, nA) * lum;
        col = mix(col, uMistShadow * 0.96, (1.0 - smoothstep(0.0, 0.45, vUv.y)) * 0.18);

        vec3 wash = floodWash(vWashX, 0.55, uTime, 1.0);
        float washAmt = uNight * uFlood;
        col = mix(col, col * wash * 0.94 + wash * 0.03, washAmt);
        col += wash * washAmt * 0.055 * smoothstep(0.55, 0.86, nA) * (1.0 - vUv.y * 0.35);

        float fogF = clamp(1.0 - exp(-pow(vDist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF * 0.84);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 20;
  return { mesh, material: mat, count: puffs.length };
}
