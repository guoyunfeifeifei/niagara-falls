import * as THREE from 'three';
import { mulberry32, isUpstreamWater, WATER_MASK_BOUNDS } from './geo.js';

// ---------------------------------------------------------------------------
// Tileable noise (periodic lattice) baked into 8-bit data textures
// ---------------------------------------------------------------------------
function hashP(ix, iy, px, py, seed) {
  ix = ((ix % px) + px) % px; iy = ((iy % py) + py) % py;
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 144665) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
function pnoise(x, y, f, seed) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hashP(ix, iy, f, f, seed), b = hashP(ix + 1, iy, f, f, seed);
  const c = hashP(ix, iy + 1, f, f, seed), d = hashP(ix + 1, iy + 1, f, f, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function pfbm(x, y, freq, oct, gain, seed, ridged = false) {
  let amp = 0.5, sum = 0, norm = 0, f = freq;
  for (let o = 0; o < oct; o++) {
    let n = pnoise(x * f, y * f, f, seed + o * 17);
    if (ridged) n = 1 - Math.abs(2 * n - 1);
    sum += amp * n; norm += amp; amp *= gain; f *= 2;
  }
  return sum / norm;
}

export function createNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = (y * size + x) * 4;
      const r = pfbm(u, v, 4, 4, 0.52, 11);                   // soft billows
      const g = pfbm(u, v, 7, 4, 0.55, 37);                   // mid detail
      const b = pfbm(u, v, 6, 4, 0.55, 59, true);             // ridged filaments
      const a = pfbm(u, v, 14, 3, 0.55, 83);                  // fine grain
      data[i] = Math.round(Math.min(1, Math.max(0, r)) * 255);
      data[i + 1] = Math.round(Math.min(1, Math.max(0, g)) * 255);
      data[i + 2] = Math.round(Math.min(1, Math.max(0, b)) * 255);
      data[i + 3] = Math.round(Math.min(1, Math.max(0, a)) * 255);
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createWispTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = (y * size + x) * 4;
      const warp = pfbm(u, v, 3, 3, 0.5, 7) - 0.5;
      const r = pfbm(u + warp * 0.16, v + warp * 0.10, 4, 5, 0.55, 101);
      const g = pfbm(u + warp * 0.22, v * 1.0, 8, 4, 0.55, 131, true);
      const b = pfbm(u, v, 16, 3, 0.55, 157);
      const a = pfbm(u + warp * 0.08, v + warp * 0.14, 5, 5, 0.58, 181, true);
      data[i] = Math.round(r * 255);
      data[i + 1] = Math.round(g * 255);
      data[i + 2] = Math.round(b * 255);
      data[i + 3] = Math.round(a * 255);
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Top-down binary mask: 1 inside upstream river surface, 0 elsewhere.
export function createWaterMaskTexture(size = 512) {
  const b = WATER_MASK_BOUNDS;
  const data = new Uint8Array(size * size);
  for (let j = 0; j < size; j++) {
    const z = b.z0 + (j + 0.5) / size * (b.z1 - b.z0);
    for (let i = 0; i < size; i++) {
      const x = b.x0 + (i + 0.5) / size * (b.x1 - b.x0);
      data[j * size + i] = isUpstreamWater(x, z) ? 255 : 0;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RedFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Canvas textures for foliage, bark and paving
// ---------------------------------------------------------------------------
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function drawLeaf(ctx, x, y, len, wid, ang, light, hue = 92, sat = 34) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -wid, 0, wid);
  g.addColorStop(0, 'hsl(' + hue + ',' + sat + '%,' + Math.round(light * 100) + '%)');
  g.addColorStop(0.55, 'hsl(' + (hue + 6) + ',' + (sat - 6) + '%,' + Math.round(light * 92) + '%)');
  g.addColorStop(1, 'hsl(' + (hue - 8) + ',' + (sat + 4) + '%,' + Math.round(light * 72) + '%)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-len * 0.5, 0);
  ctx.quadraticCurveTo(0, -wid * 1.35, len * 0.5, 0);
  ctx.quadraticCurveTo(0, wid * 1.35, -len * 0.5, 0);
  ctx.fill();
  ctx.strokeStyle = 'hsla(' + hue + ', 25%, ' + Math.min(96, Math.round(light * 100 + 8)) + '%, 0.55)';
  ctx.lineWidth = Math.max(0.8, wid * 0.16);
  ctx.beginPath(); ctx.moveTo(-len * 0.45, 0); ctx.lineTo(len * 0.42, 0); ctx.stroke();
  ctx.restore();
}

// Deciduous canopy card. Kept bright/desaturated so instance colours tint it.
export function createDeciduousTexture(seed = 5, variant = 0) {
  const S = 512, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.clearRect(0, 0, S, S);
  ctx.lineCap = 'round';
  const stems = 9;
  const tips = [];
  for (let s = 0; s < stems; s++) {
    const baseX = S * (0.5 + (rnd() - 0.5) * 0.16), baseY = S * 0.96;
    const ang = -Math.PI / 2 + (s - (stems - 1) / 2) * 0.25 + (rnd() - 0.5) * 0.22 + (variant ? 0.06 : 0);
    const len = S * (0.46 + rnd() * 0.36);
    const ex = baseX + Math.cos(ang) * len, ey = baseY + Math.sin(ang) * len;
    ctx.strokeStyle = 'rgba(78,64,48,0.85)';
    ctx.lineWidth = 13 - s * 0.4;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(baseX + Math.cos(ang) * len * 0.5 + (rnd() - 0.5) * 60, baseY + Math.sin(ang) * len * 0.55, ex, ey);
    ctx.stroke();
    tips.push([ex, ey, ang]);
    for (let k = 0; k < 5; k++) {
      const t = 0.32 + rnd() * 0.58, bx = baseX + (ex - baseX) * t, by = baseY + (ey - baseY) * t;
      const a2 = ang + (rnd() > 0.5 ? 1 : -1) * (0.5 + rnd() * 0.55), l2 = S * (0.1 + rnd() * 0.15);
      const tx = bx + Math.cos(a2) * l2, ty = by + Math.sin(a2) * l2;
      ctx.strokeStyle = 'rgba(82,68,50,0.72)';
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + (tx - bx) * 0.5 + (rnd() - 0.5) * 14, by + (ty - by) * 0.5, tx, ty); ctx.stroke();
      tips.push([tx, ty, a2]);
    }
  }
  for (let pass = 0; pass < 2; pass++) {
    for (const [tx, ty, ta] of tips) {
      const count = pass === 0 ? 46 : 28;
      for (let k = 0; k < count; k++) {
        const r = (rnd() - rnd()) * (pass === 0 ? 78 : 58);
        const a = rnd() * Math.PI * 2;
        const px = Math.max(22, Math.min(S - 22, tx + Math.cos(a) * r * 1.05));
        const py = Math.max(20, Math.min(S - 8, ty + Math.sin(a) * r * 0.88 - 12));
        const len = 17 + rnd() * 17, wid = len * (0.28 + rnd() * 0.12);
        const ang = ta + (rnd() - 0.5) * 2.4 + (pass === 0 ? 0.3 : -0.2);
        const light = pass === 0 ? 0.56 + rnd() * 0.28 : 0.7 + rnd() * 0.3;
        drawLeaf(ctx, px, py, len, wid, ang, light, 86 + rnd() * 20, 30 + rnd() * 14);
      }
    }
  }
  for (let k = 0; k < 260; k++) {
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * S * 0.37;
    const px = S * 0.5 + Math.cos(a) * rr, py = S * 0.45 + Math.sin(a) * rr * 0.92;
    const len = 15 + rnd() * 17;
    drawLeaf(ctx, px, py, len, len * 0.34, rnd() * 6.28, 0.66 + rnd() * 0.3, 88 + rnd() * 16, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// Conifer silhouette card
export function createConiferTexture(seed = 9) {
  const S = 512, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.clearRect(0, 0, S, S);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(72,58,44,0.95)';
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(S * 0.5, S * 0.98); ctx.lineTo(S * 0.5, S * 0.07); ctx.stroke();
  const tiers = 17;
  for (let tier = 0; tier < tiers; tier++) {
    const ty = S * (0.075 + (tier / tiers) * 0.83) + (rnd() - 0.5) * 10;
    const halfW = S * (0.035 + Math.pow((tier + 1) / tiers, 0.82) * 0.415) * (0.88 + rnd() * 0.22);
    const branches = 2 + Math.floor(rnd() * 2);
    for (let b = 0; b < branches; b++) {
      for (const side of [-1, 1]) {
        const bx = S * 0.5 + side * halfW * (0.72 + rnd() * 0.28);
        const by = ty + S * 0.07 + rnd() * 26;
        ctx.strokeStyle = 'rgba(66,58,44,0.8)';
        ctx.lineWidth = 5.5 - tier * 0.12;
        ctx.beginPath();
        ctx.moveTo(S * 0.5, ty - 8);
        ctx.quadraticCurveTo((S * 0.5 + bx) / 2, ty + 12, bx, by);
        ctx.stroke();
        const nLen = 58 + rnd() * 44;
        const nCount = Math.round(24 + (tier / tiers) * 24);
        for (let k = 0; k < nCount; k++) {
          const t = 0.15 + rnd() * 0.92;
          const px = S * 0.5 + (bx - S * 0.5) * t + (rnd() - 0.5) * 22;
          const py = ty - 8 + (by - ty + 8) * t + (rnd() - 0.5) * 20 + 10;
          const ang = Math.atan2(by - ty, bx - S * 0.5) + (rnd() - 0.5) * 1.9;
          const len = nLen * (0.5 + rnd() * 0.5);
          const light = 0.5 + rnd() * 0.42 + (tier / tiers) * 0.04;
          ctx.strokeStyle = 'hsl(' + (96 + rnd() * 22) + ', ' + (28 + rnd() * 14) + '%, ' + Math.round(light * 100) + '%)';
          ctx.lineWidth = 3.0 + rnd() * 3.6;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len); ctx.stroke();
        }
      }
    }
  }
  ctx.fillStyle = 'hsl(100, 30%, 78%)';
  ctx.beginPath(); ctx.ellipse(S * 0.5, S * 0.085, 9, 36, 0, 0, Math.PI * 2); ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// Flagstone paving for Table Rock promenade
export function createPavingTexture() {
  const S = 512, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rnd = mulberry32(123);
  ctx.fillStyle = '#3c3a36'; ctx.fillRect(0, 0, S, S);
  const rows = 8, cols = 6;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * cw * 0.5 + (rnd() - 0.5) * 8;
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + off + 2, y = r * rh + 2, w = cw - 4, h = rh - 4;
      const l = 43 + rnd() * 12;
      ctx.fillStyle = 'hsl(' + (34 + rnd() * 16) + ', ' + (5 + rnd() * 5) + '%, ' + l + '%)';
      ctx.fillRect(x, y, w, h);
      for (let k = 0; k < 26; k++) {
        ctx.fillStyle = 'hsla(' + (30 + rnd() * 20) + ', 8%, ' + (l + (rnd() - 0.5) * 16) + '%, 0.22)';
        ctx.beginPath(); ctx.arc(x + rnd() * w, y + rnd() * h, 2 + rnd() * 12, 0, 6.29); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// Soft procedural sprite for spray / droplets (radial gaussian)
export function createSprayTexture(size = 64) {
  const c = makeCanvas(size, size), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.78)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

// Text decal for the tour boat (painted navy on transparent)
export function createBoatLabelTexture(text = 'MAID OF THE MIST') {
  const c = makeCanvas(1024, 128), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 128);
  ctx.font = '700 78px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#123a68';
  ctx.fillText(text, 512, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
