import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  landSDF, terrainHeight, isPromenadeZone, fbm2, mulberry32, clamp, bankW,
} from './geo.js';
import { GLSL_FLOOD } from './themes.js';

// ---------------------------------------------------------------------------
// small helpers for 3D canopy construction
// ---------------------------------------------------------------------------
function hash3(x, y, z) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const c = (dx, dy, dz) => hash3(ix + dx, iy + dy, iz + dz);
  const x00 = c(0, 0, 0) + (c(1, 0, 0) - c(0, 0, 0)) * u;
  const x10 = c(0, 1, 0) + (c(1, 1, 0) - c(0, 1, 0)) * u;
  const x01 = c(0, 0, 1) + (c(1, 0, 1) - c(0, 0, 1)) * u;
  const x11 = c(0, 1, 1) + (c(1, 1, 1) - c(0, 1, 1)) * u;
  return (x00 + (x10 - x00) * v) + ((x01 + (x11 - x01) * v) - (x00 + (x10 - x00) * v)) * w;
}
function fbm3(x, y, z, oct = 2) {
  let amp = 0.5, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) { sum += amp * noise3(x, y, z); norm += amp; x = x * 2.07 + 5.3; y = y * 2.07 - 3.1; z = z * 2.07 + 1.7; amp *= 0.5; }
  return sum / norm;
}

function mergeIndexed(parts) {
  let vTotal = 0, iTotal = 0;
  for (const p of parts) { vTotal += p.attributes.position.count; iTotal += p.index.count; }
  const pos = new Float32Array(vTotal * 3), norm = new Float32Array(vTotal * 3);
  const idx = vTotal > 65535 ? new Uint32Array(iTotal) : new Uint16Array(iTotal);
  let vo = 0, io = 0;
  for (const p of parts) {
    pos.set(p.attributes.position.array, vo * 3);
    norm.set(p.attributes.normal.array, vo * 3);
    const pi = p.index.array;
    for (let k = 0; k < pi.length; k++) idx[io + k] = pi[k] + vo;
    vo += p.attributes.position.count; io += pi.length;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

function makeBlob(cx, cy, cz, rx, ry, rz, seed, detail, rough = 0.24) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g = mergeVertices(g, 0.0001);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    const n = 1.0 + (fbm3(x * 1.65 + seed, y * 1.65 - seed * 0.7, z * 1.65 + seed * 1.3, 2) - 0.5) * 2 * rough
      + (fbm3(x * 3.6 - seed, y * 3.6 + seed, z * 3.6 + seed * 0.5, 1) - 0.5) * rough * 0.65;
    p.setXYZ(i, cx + x * n * rx, cy + y * n * ry, cz + z * n * rz);
  }
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}

// A broadleaf crown: cluster of billowing leaf masses, local coords x/z in [-.55,.55], y in [.2,1.08]
function makeDeciduousGeometry(detail = 1, tall = 1.0) {
  const defs = detail > 1 ? [
    [0.00, 0.64 * tall, 0.00, 0.36, 0.34, 0.36],
    [-0.23, 0.56 * tall, 0.06, 0.27, 0.26, 0.28],
    [0.24, 0.59 * tall, -0.04, 0.28, 0.27, 0.26],
    [0.02, 0.53 * tall, 0.24, 0.26, 0.24, 0.25],
    [-0.05, 0.61 * tall, -0.24, 0.27, 0.26, 0.23],
    [0.03, 0.86 * tall, 0.01, 0.25, 0.23, 0.25],
    [-0.18, 0.76 * tall, -0.14, 0.22, 0.21, 0.22],
    [0.19, 0.79 * tall, 0.12, 0.21, 0.21, 0.22],
  ] : [
    [0.00, 0.64 * tall, 0.00, 0.38, 0.35, 0.37],
    [-0.24, 0.55 * tall, 0.06, 0.28, 0.27, 0.29],
    [0.25, 0.58 * tall, -0.04, 0.29, 0.28, 0.27],
    [0.02, 0.52 * tall, 0.25, 0.27, 0.25, 0.26],
    [-0.05, 0.61 * tall, -0.25, 0.28, 0.27, 0.24],
    [0.03, 0.86 * tall, 0.01, 0.27, 0.25, 0.27],
  ];
  const parts = defs.map((d, i) => makeBlob(d[0], d[1], d[2], d[3], d[4], d[5], 3.17 + i * 2.31, detail, detail > 1 ? 0.24 : 0.32));
  return mergeIndexed(parts);
}

// Conifer: stacked, ragged skirts of branches around a central leader
function makeConiferGeometry(seed = 4.2) {
  const parts = [];
  const tiers = 5;
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1);
    const yBase = 0.18 + f * 0.66;
    const h = 0.34 - f * 0.14;
    const rad = 0.30 * (1 - f * 0.76);
    const g = new THREE.ConeGeometry(rad, h, 11, 2, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const a = Math.atan2(z, x), rr = Math.hypot(x, z);
      if (rr > 0.001) {
        const jag = 1.0 + 0.20 * Math.sin(a * 5.0 + t * 1.7 + seed) + 0.12 * Math.sin(a * 9.0 - t * 2.3 + seed * 2.0);
        x *= jag; z *= jag;
        const droop = (1.0 - (y / h + 0.5)) * 0.06 * (t > 0 ? 1 : 0.4);
        y -= droop * (rr / rad);
      }
      p.setXYZ(i, x, y + 0.14 + f * 0.68 + h * 0.5, z);
    }
    g.deleteAttribute('uv');
    g.computeVertexNormals();
    parts.push(g);
  }
  // leader tip
  const tip = new THREE.ConeGeometry(0.035, 0.18, 6, 1, true);
  tip.translate(0, 0.99, 0);
  tip.deleteAttribute('uv'); tip.computeVertexNormals();
  parts.push(tip);
  return mergeIndexed(parts);
}

// ---------------------------------------------------------------------------
// Foliage shader
// ---------------------------------------------------------------------------
function makeFoliageMaterial(shared, noiseTex, opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      uNoise: { value: noiseTex },
      uDetail: { value: opts.detail || 1.0 },
      uCanopyKind: { value: opts.kind === 'conifer' ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */`
      attribute vec3 aTint;
      attribute float aPhase;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      varying vec3 vTint;
      varying float vPhase;
      void main() {
        vec3 local = position;
        float hh = clamp(position.y + 0.05, 0.0, 1.2);
        float swPh = aPhase * 6.2831 + instanceMatrix[3].x * 0.09 + instanceMatrix[3].z * 0.07;
        float gust = 0.68 + 0.32 * sin(uTime * 0.37 + swPh * 0.4);
        local.x += (sin(uTime * 1.05 + swPh) + 0.35 * sin(uTime * 2.31 + swPh * 1.7)) * 0.021 * pow(hh, 1.8) * gust;
        local.z += cos(uTime * 0.83 + swPh * 1.3) * 0.013 * pow(hh, 1.8) * gust;
        vec4 wp = modelMatrix * instanceMatrix * vec4(local, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vLocal = position;
        vTint = aTint;
        vPhase = aPhase;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocal;
      varying vec3 vTint;
      varying float vPhase;
      uniform sampler2D uNoise;
      uniform float uTime, uSunIntensity, uAmbientIntensity, uFogDensity, uDetail, uCanopyKind;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor, uFoliageTint;
      ${GLSL_FLOOD}
      float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        // procedural leaf-clump detail in tree-local space (stable on every tree)
        vec3 lp = vLocal * 3.4 + vec3(vPhase * 5.1, vPhase * 2.3, vPhase * 7.7);
        vec4 nA = texture2D(uNoise, lp.xz * 0.42 + lp.y * 0.21);
        vec4 nB = texture2D(uNoise, vec2(lp.x + lp.z * 0.7, lp.y * 1.3 + lp.x * 0.2) * 0.86 + 0.37);
        vec4 nC = texture2D(uNoise, vec2(lp.x * 2.3 - lp.y * 0.5, lp.z * 2.1 + lp.y * 0.7) + 0.11);
        float clump = nA.r * 0.52 + nB.g * 0.30 + nC.g * 0.18;
        float leaf = nB.b * 0.6 + nC.b * 0.4;
        // micro normal perturbation for lively foliage shading
        vec3 bump = vec3(nA.g - 0.5, (nA.r - 0.5) * 0.6, nB.a - 0.5);
        vec3 Np = normalize(N + bump * mix(0.55, 0.78, uCanopyKind));
        float ndl = max(dot(Np, uSunDir), 0.0);
        float wrap = max(dot(Np, normalize(uSunDir + N * 0.55)), 0.0);
        float backlit = pow(max(dot(-V, uSunDir), 0.0), 2.5);
        // ambient occlusion inside the crown
        float ao = smoothstep(0.16, 0.62, vLocal.y + (clump - 0.5) * 0.26);
        ao *= 0.70 + 0.30 * smoothstep(-0.75, 0.55, N.y);
        float lum = 0.56 + 0.42 * smoothstep(0.30, 0.72, clump) + 0.18 * (leaf - 0.5);
        vec3 base = vTint * uFoliageTint;
        vec3 warm = base * vec3(1.13, 1.04, 0.72);
        vec3 cool = base * vec3(0.55, 0.77, 0.86);
        vec3 albedo = mix(cool, warm, clamp(0.18 + ndl * 0.52 + (clump - 0.5) * 0.75, 0.0, 1.0)) * lum * 0.9;
        vec3 sun = uSunColor * uSunIntensity * (ndl * 0.62 + wrap * 0.22 + backlit * 0.16 + 0.03);
        vec3 amb = mix(uAmbientGround, uAmbientSky, N.y * 0.5 + 0.5) * uAmbientIntensity;
        vec3 col = albedo * (amb * ao * 1.12 + sun * (0.30 + 0.52 * ao));
        // sky rim on leaf tips
        float rim = pow(1.0 - max(dot(Np, V), 0.0), 3.0) * smoothstep(0.38, 0.82, clump);
        col += mix(uAmbientSky, uSunColor, 0.45) * rim * (0.09 + 0.14 * uAmbientIntensity);
        // deep shade inside the crown
        col *= 0.72 + 0.28 * smoothstep(0.12, 0.58, vLocal.y + (clump - 0.5) * 0.15);
        // night floodlight spill from the falls
        float gH = exp(-length(vec2(vWorldPos.x + 110.0, (vWorldPos.z + 230.0) * 0.9)) / 430.0);
        float gA = exp(-length(vec2(vWorldPos.x - 830.0, (vWorldPos.z - 45.0) * 0.95)) / 310.0);
        float glow = gH + gA * 0.8;
        vec3 flood = floodWash(clamp((vWorldPos.x + 200.0) / 1150.0 + 0.02 * sin(vWorldPos.z * 0.01), 0.02, 0.98), 0.55, uTime, 1.0);
        col += albedo * flood * uNight * uFlood * glow * 1.4;
        col += albedo * amb * (1.0 + uNight * 0.5) * glow * 0.25;
        // atmospheric fog
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function forestShade(shared, noiseTex) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, uNoise: { value: noiseTex } },
    vertexShader: /* glsl */`
      varying vec3 vWorldPos; varying vec3 vNormalW;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz; vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorldPos; varying vec3 vNormalW;
      uniform float uSunIntensity, uAmbientIntensity, uFogDensity, uNight;
      uniform vec3 uSunDir, uSunColor, uAmbientSky, uAmbientGround, uFogColor;
      void main() {
        vec3 n = normalize(vNormalW);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 alb = vec3(0.055, 0.042, 0.032);
        vec3 col = alb * (mix(uAmbientGround, uAmbientSky, n.y * 0.5 + 0.5) * uAmbientIntensity + uSunColor * uSunIntensity * ndl * 0.7);
        float dist = length(cameraPosition - vWorldPos);
        float fogF = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// ---------------------------------------------------------------------------
// Placement
// ---------------------------------------------------------------------------
const DEC_PALETTE = ['#4f7434', '#466b30', '#587f3a', '#3e632d', '#64883c', '#527736', '#375a2b', '#5e7e3a', '#6f8c40', '#4a6f32'];
const CON_PALETTE = ['#335438', '#2d4c33', '#3a5c3e', '#29462f', '#426549', '#36563a'];
const AUTUMN_PALETTE = ['#9c6c2e', '#a87f35', '#8f5a27', '#a57e32'];

function growForest(shared, noiseTex, masterSeed, target, outerShare = 0.12) {
  const rnd = mulberry32(masterSeed);
  const list = [];
  let tries = 0;
  while (list.length < target && tries < target * 60) {
    tries++;
    let x, z, outer = rnd() < outerShare;
    if (outer) {
      x = -1400 + rnd() * 3800; z = -1200 + rnd() * 3600;
      if (x > -1000 && x < 1720 && z > -1400 && z < 1520) outer = false;
    }
    if (!outer) { x = -990 + rnd() * 2690; z = -920 + rnd() * 2420; }
    const sdf = landSDF(x, z);
    if (sdf < (outer ? 24 : 11.5)) continue;
    if (!outer && isPromenadeZone(x, z, 12)) continue;
    if (!outer && x > 1085 && x < 1392 && z > 85 && z < 472) continue;
    const h = terrainHeight(x, z);
    if (h < 53.3) continue;
    const hx = terrainHeight(x + 9, z) - terrainHeight(x - 9, z);
    const hz = terrainHeight(x, z + 9) - terrainHeight(x, z - 9);
    if (Math.hypot(hx, hz) > 7.5) continue;
    const grove = fbm2(x * 0.0058 + 13.1 + masterSeed * 0.01, z * 0.0058 - 7.7, 3);
    const edge = clamp((sdf - 11.5) / 26, 0, 1);
    const waterside = (1 - clamp(sdf / 70, 0, 1)) * 0.10;
    const dens = clamp((grove - 0.32) * 3.3 + 0.52 + waterside, 0.10, 1);
    if (rnd() > dens * (0.60 + 0.40 * edge)) continue;
    const coniferBias = (1 - clamp(sdf / 85, 0, 1)) * 0.14 + clamp((h - 57) / 22, 0, 1) * 0.20 + (outer ? 0.12 : 0);
    const conifer = rnd() < 0.20 + coniferBias;
    list.push({ x, z, y: h, r: rnd(), r2: rnd(), conifer, outer });
  }
  return list;
}

// ---------------------------------------------------------------------------
export function createVegetation(shared, noiseTex) {
  const group = new THREE.Group();

  const decGeoA = makeDeciduousGeometry(1, 1.0);
  const decGeoB = makeDeciduousGeometry(1, 1.08);
  const conGeo = makeConiferGeometry(4.2);
  const heroGeo = makeDeciduousGeometry(2, 1.0);

  const matDecA = makeFoliageMaterial(shared, noiseTex, { kind: 'deciduous', detail: 1 });
  const matDecB = makeFoliageMaterial(shared, noiseTex, { kind: 'deciduous', detail: 1 });
  const matCon = makeFoliageMaterial(shared, noiseTex, { kind: 'conifer', detail: 1 });
  const matHero = makeFoliageMaterial(shared, noiseTex, { kind: 'deciduous', detail: 2 });
  const shadeMat = forestShade(shared, noiseTex);

  const all = growForest(shared, noiseTex, 4242, 7400, 0.14);
  // a belt of trees along Goat Island's north-east shore (frames the American Falls)
  const belt = [[566, 96], [582, 118], [594, 142], [602, 166], [578, 76], [606, 190], [612, 218], [590, 162], [558, 118], [572, 146], [620, 246], [600, 270], [624, 300]];
  belt.forEach(([x, z], i) => {
    if (landSDF(x, z) > 5) all.push({ x, z, y: terrainHeight(x, z), r: 0.25 + (i % 5) * 0.14, r2: (i * 0.37) % 1, conifer: i % 4 === 1, outer: false });
  });
  const decs = all.filter(t => !t.conifer);
  const cons = all.filter(t => t.conifer);
  const half = Math.ceil(decs.length / 2);
  const groups = [
    { geo: decGeoA, mat: matDecA, list: decs.slice(0, half), kind: 'd' },
    { geo: decGeoB, mat: matDecB, list: decs.slice(half), kind: 'd' },
    { geo: conGeo, mat: matCon, list: cons, kind: 'c' },
  ];

  const tintCol = new THREE.Color();
  const trunkList = [];
  const dummy = new THREE.Object3D();
  const tintArr = [];
  const phaseArr = [];

  for (const grp of groups) {
    const n = grp.list.length;
    const mesh = new THREE.InstancedMesh(grp.geo, grp.mat, n);
    mesh.frustumCulled = false;
    const tints = new Float32Array(n * 3), phases = new Float32Array(n);
    grp.list.forEach((t, i) => {
      let height, width;
      if (grp.kind === 'd') {
        height = (t.outer ? 15 : 11.8) + t.r * (t.outer ? 11 : 10.4);
        width = height * (0.82 + t.r2 * 0.26);
      } else {
        height = (t.outer ? 18 : 14) + t.r * (t.outer ? 13 : 11);
        width = height * (0.60 + t.r2 * 0.15);
      }
      dummy.position.set(t.x, t.y - 0.35, t.z);
      dummy.rotation.set(0, t.r2 * Math.PI * 2, 0);
      dummy.scale.set(width, height, width);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      // tint
      let pal = grp.kind === 'd' ? DEC_PALETTE : CON_PALETTE;
      const roll = (t.r * 7.13 + t.r2 * 3.7) % 1;
      if (grp.kind === 'd' && roll > 0.955) pal = AUTUMN_PALETTE;
      tintCol.set(pal[Math.floor(t.r2 * 97 % pal.length)]);
      tintCol.offsetHSL((t.r - 0.5) * 0.03, (t.r2 - 0.5) * 0.10, (t.r - 0.5) * 0.08);
      tints[i * 3] = tintCol.r; tints[i * 3 + 1] = tintCol.g; tints[i * 3 + 2] = tintCol.b;
      phases[i] = (t.r * 13.7 + t.r2 * 5.3) % 1;
      trunkList.push({ x: t.x, y: t.y - 0.6, z: t.z, h: height * (grp.kind === 'd' ? 0.46 : 0.42), w: height * (grp.kind === 'd' ? 0.032 : 0.026) });
    });
    grp.geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3));
    grp.geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
    mesh.instanceMatrix.needsUpdate = true;
    group.add(mesh);
    tintArr.push(mesh);
  }

  // ---- hero trees along the promenade -----------------------------------------
  const heroDefs = [];
  const hr = mulberry32(1997);
  for (const z of [-300, -268, -230, -190, -150, -108, -66, -24, 14, 54, 94, 124, 142]) {
    const d = 66 + hr() * 24;
    const x = bankW(z) - d;
    heroDefs.push({ x, z, y: terrainHeight(x, z), h: 17 + hr() * 7, w: 0.88 + hr() * 0.22, r: hr(), r2: hr() });
  }
  // a few specimens in the park lawns just beyond the paving
  for (const [z, d] of [[112, 52], [132, 40], [124, 70], [146, 58], [-318, 56], [-306, 30]]) {
    const x = bankW(z) - d;
    if (landSDF(x, z) > 8) heroDefs.push({ x, z, y: terrainHeight(x, z), h: 19 + hr() * 5, w: 0.9 + hr() * 0.2, r: hr(), r2: hr() });
  }
  {
    const n = heroDefs.length;
    const mesh = new THREE.InstancedMesh(heroGeo, matHero, n);
    mesh.frustumCulled = false;
    const tints = new Float32Array(n * 3), phases = new Float32Array(n);
    heroDefs.forEach((t, i) => {
      dummy.position.set(t.x, t.y - 0.4, t.z);
      dummy.rotation.set(0, t.r2 * Math.PI * 2, 0);
      dummy.scale.set(t.h * t.w, t.h, t.h * t.w);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      tintCol.set(DEC_PALETTE[Math.floor((t.r * 5.3 % 1) * (DEC_PALETTE.length - 1))]);
      tintCol.offsetHSL((t.r2 - 0.5) * 0.03, 0.03, 0.07);
      tints[i * 3] = tintCol.r; tints[i * 3 + 1] = tintCol.g; tints[i * 3 + 2] = tintCol.b;
      phases[i] = (t.r * 9.1 + t.r2 * 4.7) % 1;
      trunkList.push({ x: t.x, y: t.y - 0.6, z: t.z, h: t.h * 0.45, w: t.h * 0.032 });
    });
    heroGeo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3));
    heroGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
    mesh.instanceMatrix.needsUpdate = true;
    group.add(mesh);
  }

  // ---- trunks (instanced cylinders) --------------------------------------------
  const trunkGeo = new THREE.CylinderGeometry(0.7, 1.0, 1, 6);
  trunkGeo.translate(0, 0.5, 0);
  const trunks = new THREE.InstancedMesh(trunkGeo, shadeMat, trunkList.length);
  trunks.frustumCulled = false;
  trunkList.forEach((t, i) => {
    dummy.position.set(t.x, t.y, t.z);
    dummy.rotation.set(0, (i * 1.37) % 6.28, 0);
    dummy.scale.set(t.w, t.h, t.w);
    dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
  });
  trunks.instanceMatrix.needsUpdate = true;
  group.add(trunks);

  return { group, total: all.length + heroDefs.length };
}

export function createFeatureTrees() { return new THREE.Group(); }
