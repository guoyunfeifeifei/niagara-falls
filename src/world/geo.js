// Geographic definition of the Niagara world. Units are metres.
export const RIM_Y = 52.0;
export const POOL_Y = 3.0;

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const mix = lerp;

// ---------------------------------------------------------------------------
// Deterministic random + cheap value noise
// ---------------------------------------------------------------------------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix, iz) {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
export function vnoise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm2(x, z, oct = 4, lac = 2.03, gain = 0.5) {
  let amp = 0.5, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x, z);
    norm += amp;
    x = x * lac + 17.13; z = z * lac - 9.71; amp *= gain;
  }
  return sum / norm;
}

// ---------------------------------------------------------------------------
// 1D monotone-ish cubic Hermite curve x(z)
// ---------------------------------------------------------------------------
function makeCurve1D(points) {
  const pts = [...points].sort((a, b) => a[0] - b[0]);
  const n = pts.length;
  const zs = pts.map(p => p[0]), xs = pts.map(p => p[1]);
  const m = new Array(n);
  for (let i = 0; i < n; i++) {
    if (i === 0) m[i] = (xs[1] - xs[0]) / (zs[1] - zs[0]);
    else if (i === n - 1) m[i] = (xs[n - 1] - xs[n - 2]) / (zs[n - 1] - zs[n - 2]);
    else {
      const d0 = (xs[i] - xs[i - 1]) / (zs[i] - zs[i - 1]);
      const d1 = (xs[i + 1] - xs[i]) / (zs[i + 1] - zs[i]);
      const w0 = zs[i + 1] - zs[i], w1 = zs[i] - zs[i - 1];
      m[i] = (d0 * w0 + d1 * w1) / (w0 + w1);
    }
  }
  return function (z) {
    if (z <= zs[0]) return xs[0] + m[0] * (z - zs[0]);
    if (z >= zs[n - 1]) return xs[n - 1] + m[n - 1] * (z - zs[n - 1]);
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (zs[mid] <= z) lo = mid; else hi = mid; }
    const h = zs[hi] - zs[lo], t = (z - zs[lo]) / h, t2 = t * t, t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
    return h00 * xs[lo] + h10 * h * m[lo] + h01 * xs[hi] + h11 * h * m[hi];
  };
}

// West (Canadian) bank line: land exists where x < bankW(z)
export const bankW = makeCurve1D([
  [-5200, 950], [-3600, 520], [-2800, 180], [-2200, 50], [-1800, 30], [-1400, 45], [-1100, 25],
  [-900, 5], [-800, 15], [-710, 34], [-650, 16], [-600, 0], [-555, -32], [-505, -86], [-450, -148],
  [-395, -212], [-340, -290], [-285, -362], [-235, -420], [-185, -460], [-130, -474], [-75, -470],
  [-30, -426], [6, -382], [24, -345], [80, -346], [300, -360], [700, -385], [1200, -415],
  [1800, -442], [2400, -460], [3600, -480], [5200, -500],
]);
// East (American) bank line: land exists where x > bankE(z)
export const bankE = makeCurve1D([
  [-5200, 620], [-3600, 470], [-2800, 390], [-2200, 335], [-1800, 320], [-1400, 305], [-1150, 298],
  [-980, 314], [-860, 350], [-760, 396], [-680, 436], [-620, 472], [-560, 532], [-500, 596],
  [-440, 666], [-380, 746], [-320, 830], [-260, 900], [-200, 965], [-140, 1010], [-80, 1042],
  [-30, 1052], [25, 1052], [120, 1054], [400, 1066], [900, 1092], [1500, 1120], [2100, 1145],
  [2400, 1150], [3600, 1180], [5200, 1220],
]);

// ---------------------------------------------------------------------------
// Crest curves. Outward normal N = (tz, -tx): it points downstream / into the gorge.
// ---------------------------------------------------------------------------
function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
export function makeCrest(ctrl, samples = 360) {
  const ext = [[2 * ctrl[0][0] - ctrl[1][0], 2 * ctrl[0][1] - ctrl[1][1]], ...ctrl,
    [2 * ctrl[ctrl.length - 1][0] - ctrl[ctrl.length - 2][0], 2 * ctrl[ctrl.length - 1][1] - ctrl[ctrl.length - 2][1]]];
  const raw = [];
  const sub = 48;
  for (let i = 1; i < ext.length - 2; i++) {
    for (let j = 0; j < sub; j++) {
      const t = j / sub;
      raw.push([catmull(ext[i - 1][0], ext[i][0], ext[i + 1][0], ext[i + 2][0], t),
        catmull(ext[i - 1][1], ext[i][1], ext[i + 1][1], ext[i + 2][1], t)]);
    }
  }
  raw.push([...ctrl[ctrl.length - 1]]);
  const cum = [0];
  for (let i = 1; i < raw.length; i++) cum.push(cum[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const total = cum[cum.length - 1];
  const pts = [];
  let k = 0;
  for (let i = 0; i < samples; i++) {
    const target = total * i / (samples - 1);
    while (k < raw.length - 2 && cum[k + 1] < target) k++;
    const span = cum[k + 1] - cum[k] || 1;
    const f = (target - cum[k]) / span;
    pts.push([raw[k][0] + (raw[k + 1][0] - raw[k][0]) * f, raw[k][1] + (raw[k + 1][1] - raw[k][1]) * f]);
  }
  const out = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(samples - 1, i + 1)];
    let tx = b[0] - a[0], tz = b[1] - a[1];
    const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    return { x: p[0], z: p[1], tx, tz, nx: tz, nz: -tx, t: i / (samples - 1) };
  });
  return {
    pts: out, length: total, samples,
    at(t) {
      const f = clamp(t) * (samples - 1); const i = Math.min(samples - 2, Math.floor(f)); const a = out[i], b = out[i + 1]; const u = f - i;
      const tx = lerp(a.tx, b.tx, u), tz = lerp(a.tz, b.tz, u), l = Math.hypot(tx, tz) || 1;
      return { x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u), tx: tx / l, tz: tz / l, nx: tz / l, nz: -tx / l };
    }
  };
}

// The great Horseshoe (Canadian) Falls
export const CREST_H = makeCrest([
  [-300, 38], [-352, -2], [-386, -70], [-389, -148], [-358, -220], [-300, -272],
  [-222, -300], [-132, -304], [-42, -280], [42, -230], [108, -158], [152, -74],
  [178, 14], [191, 92],
], 420);
// Bridal Veil Falls (thin ribbon between Goat Island and Luna Island)
export const CREST_BV = makeCrest([[551, 82], [563, 86], [580, 87], [603, 83]], 60);
// American Falls
export const CREST_A = makeCrest([
  [652, 76], [710, 69], [780, 59], [850, 47], [915, 35], [965, 24], [992, 13],
], 260);

// Height of the lip along a crest (subtle irregularity)
export function crestHeight(kind, t) {
  if (kind === 'H') return RIM_Y + 0.22 * Math.sin(t * 41 + 0.8) + 0.12 * Math.sin(t * 117);
  if (kind === 'A') return RIM_Y + 0.15 * Math.sin(t * 37 + 2.1) + 0.1 * Math.sin(t * 91);
  return RIM_Y;
}
// How far the falling water shoots outward by the time it reaches the bottom
export function crestOutDist(kind, t) {
  if (kind === 'H') return 25.5 + 4.2 * Math.sin(t * Math.PI) + 1.8 * Math.sin(t * 23 + 1.0) + 0.9 * Math.sin(t * 57);
  if (kind === 'A') return 15.5 + 3.0 * Math.sin(t * Math.PI) + 1.1 * Math.sin(t * 29 + 0.3);
  return 8.0;
}
export function crestDrop(kind, t) {
  if (kind === 'H') return 49.0 + 0.5 * Math.sin(t * 17);
  if (kind === 'A') return 33.5 + 2.0 * Math.sin(t * 9 + 0.5);
  return 28.0;
}

// Base impact points (where sheets meet plunge pool)
export function makeImpactPoints() {
  const H = [], A = [];
  for (let i = 0; i < 28; i++) {
    const t = i / 27, c = CREST_H.at(t), od = crestOutDist('H', t) * 1.02;
    H.push({ x: c.x + c.nx * od, z: c.z + c.nz * od, nx: c.nx, nz: c.nz, tx: c.tx, tz: c.tz, t, kind: 'H', y: POOL_Y });
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 7, c = CREST_A.at(t), od = crestOutDist('A', t) * 1.02;
    A.push({ x: c.x + c.nx * od, z: c.z + c.nz * od, nx: c.nx, nz: c.nz, tx: c.tx, tz: c.tz, t, kind: 'A', y: POOL_Y });
  }
  for (let i = 0; i < 4; i++) {
    const t = i / 3, c = CREST_BV.at(t), od = crestOutDist('BV', t);
    A.push({ x: c.x + c.nx * od, z: c.z + c.nz * od, nx: c.nx, nz: c.nz, tx: c.tx, tz: c.tz, t, kind: 'A', y: POOL_Y });
  }
  return { H, A };
}
export const IMPACT = makeImpactPoints();

// ---------------------------------------------------------------------------
// Islands and land masks
// ---------------------------------------------------------------------------
export const GOAT_POLY = [
  [204, 96], [255, 78], [330, 68], [420, 62], [500, 73], [552, 90], [586, 140], [612, 260],
  [628, 420], [620, 580], [582, 730], [508, 846], [424, 896], [350, 872], [294, 774],
  [260, 628], [236, 452], [214, 290], [202, 178],
];
export const LUNA_POLY = [
  [607, 80], [618, 65], [634, 61], [649, 71], [655, 85], [647, 99], [629, 103], [612, 94],
];
export const SMALL_ISLANDS = [
  { x: -196, z: 640, rx: 52, rz: 96, top: 54.2, seed: 11 },
  { x: 808, z: 470, rx: 58, rz: 126, top: 54.6, seed: 23 },
  { x: 862, z: 860, rx: 80, rz: 142, top: 55.0, seed: 37 },
  { x: -98, z: 1130, rx: 46, rz: 78, top: 54.0, seed: 41 },
  { x: 940, z: 1330, rx: 86, rz: 112, top: 54.8, seed: 53 },
  { x: 165, z: 1190, rx: 38, rz: 62, top: 53.8, seed: 61 },
];

export function pointInPoly(px, pz, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if (((zi > pz) !== (zj > pz)) && (px < (xj - xi) * (pz - zi) / (zj - zi) + xi)) inside = !inside;
  }
  return inside;
}
export function polygonSDF(px, pz, poly) {
  let inside = false, minD = 1e9;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if (((zi > pz) !== (zj > pz)) && (px < (xj - xi) * (pz - zi) / (zj - zi) + xi)) inside = !inside;
    const ex = xj - xi, ez = zj - zi, wx = px - xi, wz = pz - zi;
    const t = clamp((wx * ex + wz * ez) / (ex * ex + ez * ez));
    const dx = wx - ex * t, dz = wz - ez * t, d = Math.hypot(dx, dz);
    if (d < minD) minD = d;
  }
  return inside ? minD : -minD;
}
for (const isl of SMALL_ISLANDS) {
  const pts = [];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    const wob = 1 + 0.16 * Math.sin(a * 3 + isl.seed) + 0.09 * Math.sin(a * 5 + isl.seed * 1.7);
    pts.push([isl.x + Math.cos(a) * isl.rx * wob, isl.z + Math.sin(a) * isl.rz * wob]);
  }
  isl.poly = pts;
}

export const PROMENADE = { zMin: -330, zMax: 118, dIn: 1.5, dOut: 48 };
// d = bankW(z) - x  (distance inland, westward, from the cliff edge)
export function promenadeMask(x, z) {
  if (z < PROMENADE.zMin - 15 || z > PROMENADE.zMax + 15) return 0;
  const d = bankW(z) - x;
  const zFade = smoothstep(PROMENADE.zMin - 12, PROMENADE.zMin + 36, z) * smoothstep(PROMENADE.zMax + 14, PROMENADE.zMax - 26, z);
  const dFade = smoothstep(0.5, 5.0, d) * smoothstep(54, 44, d);
  return zFade * dFade;
}
export function isPromenadeZone(x, z, margin = 0) {
  if (z < PROMENADE.zMin - margin || z > PROMENADE.zMax + margin) return false;
  const d = bankW(z) - x;
  return d > -2 && d < 58 + margin;
}

export function landSDF(x, z) {
  // Canadian bank
  const roughW = clamp(smoothstep(-315, -400, z) + smoothstep(100, 160, z));
  const sW = bankW(z) - x + (fbm2(x * 0.013 + 4.2, z * 0.013 - 2.7, 2) - 0.5) * 15 * roughW;
  // American bank
  const roughE = clamp(smoothstep(20, -40, z) + smoothstep(80, 150, z));
  const sE = x - bankE(z) + (fbm2(x * 0.015 - 6.1, z * 0.015 + 3.3, 2) - 0.5) * 13 * roughE;
  // Goat Island
  let sG = polygonSDF(x, z, GOAT_POLY) + (fbm2(x * 0.022 + 1.1, z * 0.022 + 7.2, 2) - 0.5) * 9;
  let sL = polygonSDF(x, z, LUNA_POLY) + (fbm2(x * 0.05, z * 0.05, 2) - 0.5) * 4;
  let s = Math.max(sW, sE, sG, sL);
  for (const isl of SMALL_ISLANDS) {
    const sd = polygonSDF(x, z, isl.poly) + (fbm2(x * 0.03 + isl.seed, z * 0.03 - isl.seed, 2) - 0.5) * 5;
    if (sd > s) s = sd;
  }
  // River closes against rolling land far upstream
  const sSouth = z - 1750 + (fbm2(x * 0.006, 2.3, 2) - 0.5) * 130 * smoothstep(1200, 1650, z);
  if (sSouth > s) s = sSouth;
  return s;
}

// ---------------------------------------------------------------------------
// Terrain elevation
// ---------------------------------------------------------------------------
export function terrainHeight(x, z) {
  const s = landSDF(x, z);
  const zUp = smoothstep(-60, 120, z);
  const bed = lerp(-9.0, 40.5, zUp);
  const edge = Math.max(s, 0);
  let plateau = 53.15 + 2.4 * smoothstep(0, 22, edge);
  // rolling hills, stronger away from the water
  const hillMask = smoothstep(10, 190, edge);
  const hills = (fbm2(x * 0.0028 + 3.1, z * 0.0028 - 1.7, 3) - 0.34) * 26;
  plateau += hills * hillMask;
  // Promenade shelf (Queen Victoria Park / Table Rock)
  const pm = promenadeMask(x, z);
  if (pm > 0.001) plateau = lerp(plateau, 53.62, pm);
  // Outer distant highlands
  const rx = Math.abs(x - 250), rz = Math.abs(z + 200);
  const far = smoothstep(1500, 4000, Math.max(rx, rz));
  if (far > 0) {
    plateau += far * (70 + 190 * fbm2(x * 0.0011 + 9.2, z * 0.0011 + 4.4, 3));
  }
  // cliff half-width (deterministic crinkle)
  const crag = fbm2(x * 0.02 + 11.3, z * 0.02 - 4.8, 2);
  let w = 6.2 + 3.0 * (crag - 0.5);
  // gentler, wider shelf where the promenade meets the cliff
  const pmw = promenadeMask(x, z);
  w = lerp(w, 4.2, pmw * 0.8);
  // ragged cliff face: vertical fractures and ledges
  let sP = s;
  if (edge < 40) {
    const strata = Math.sin((bed + (plateau - bed) * smoothstep(-w, w, s)) * 0.34 + x * 0.021 + z * 0.017);
    sP += strata * 2.6 * smoothstep(0, 10, -Math.abs(s) + 12) * (1 - pmw);
    sP += (fbm2(x * 0.07 + 2.2, z * 0.07 - 8.8, 2) - 0.5) * 4.0 * (1 - pmw);
  }
  const t = smoothstep(-w, w, sP);
  let h = lerp(bed, plateau, t);
  // flatten open water beds
  if (s < -w) h = bed;
  return h;
}

export function terrainNormalY(x, z, e = 2.0) {
  const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z);
  const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e);
  return { nx: -hx / (2 * e), ny: 1, nz: -hz / (2 * e) };
}

// ---------------------------------------------------------------------------
// Upstream-mask tests (which side of the falls a point lies on)
// ---------------------------------------------------------------------------
function makeNearest(crest, stride = 5) {
  const P = crest.pts;
  return function (x, z) {
    let best = 1e18, bi = 0;
    for (let i = 0; i < P.length; i += stride) {
      const dx = x - P[i].x, dz = z - P[i].z, d = dx * dx + dz * dz;
      if (d < best) { best = d; bi = i; }
    }
    const lo = Math.max(0, bi - stride), hi = Math.min(P.length - 1, bi + stride);
    for (let i = lo; i <= hi; i++) {
      const dx = x - P[i].x, dz = z - P[i].z, d = dx * dx + dz * dz;
      if (d < best) { best = d; bi = i; }
    }
    const p = P[bi], dx = x - p.x, dz = z - p.z;
    return { out: dx * p.nx + dz * p.nz, dist: Math.sqrt(best), x: p.x, z: p.z, nx: p.nx, nz: p.nz, t: p.t };
  };
}
export const nearestH = makeNearest(CREST_H, 5);
export const nearestAm = makeNearest({ pts: [...CREST_BV.pts, ...CREST_A.pts] }, 4);

export const WATER_MASK_BOUNDS = { x0: -620, x1: 1400, z0: -380, z1: 1780 };
export function isUpstreamWater(x, z) {
  const b = WATER_MASK_BOUNDS;
  if (x <= b.x0 || x >= b.x1 || z <= b.z0 || z >= b.z1) return 0;
  if (x <= bankW(z) + 1 || x >= bankE(z) - 1) return 0;
  if (x >= 552) {
    return nearestAm(x, z).out < 0.5 ? 1 : 0;
  }
  if (x >= 185 && x < 552) {
    return z > 86 ? 1 : 0;
  }
  if (z > 110) return 1;
  return nearestH(x, z).out < 0 ? 1 : 0;
}

// A few helpful sample points used by other modules
export const LANDMARKS = {
  tableRock: (() => { const z = 44; return { x: bankW(z) - 15, y: 53.62, z }; })(),
  horseshoeCentre: { x: -112, y: 18, z: -252 },
  americanCentre: { x: 828, y: 25, z: 58 },
  luna: { x: 630, z: 90 },
  goatCentre: { x: 418, z: 452 },
};
