// Procedural soundtrack for the 28-second Niagara Falls film: waterfall ambience + ambient score + soft piano motif.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SR = 48000, DUR = 28.0, N = Math.round(SR * DUR);
const OUT = process.argv[2] || path.join(os.tmpdir(), 'niagara-film', 'audio.wav');
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20261218);

const mixL = new Float64Array(N), mixR = new Float64Array(N);

// ---------------------------------------------------------------------------
// 1. Waterfall ambience — layered brown / pink / white noise, slightly different per ear.
// ---------------------------------------------------------------------------
const SHOT_LEVELS = [0.62, 0.84, 0.74, 1.02, 1.18, 0.62, 0.82]; // shots 1..7
const CUTS = [0, 4.0, 7.6, 11.2, 14.6, 18.4, 21.6, 28.0];
function shotIndexAt(t) {
  if (t < 4.0) return 0; if (t < 7.6) return 1; if (t < 11.2) return 2; if (t < 14.6) return 3;
  if (t < 18.4) return 4; if (t < 21.6) return 5; return 6;
}
function fallsLevelAt(t) {
  const i = shotIndexAt(t);
  let lvl = SHOT_LEVELS[i];
  // smooth transitions across cuts
  for (let k = 1; k < CUTS.length - 1; k++) {
    const c = CUTS[k];
    if (t > c - 0.28 && t < c + 0.28) {
      const f = smooth((t - (c - 0.28)) / 0.56);
      lvl = lerp(SHOT_LEVELS[k - 1], SHOT_LEVELS[k], f);
    }
  }
  const fin = smooth(t / 1.2), fout = 1 - smooth((t - 26.7) / 1.3);
  return lvl * fin * fout;
}

function makeFallsChannel(seed) {
  const r = mulberry32(seed);
  const out = new Float64Array(N);
  const pink = { b0: 0, b1: 0, b2: 0, b3: 0, b4: 0, b5: 0, b6: 0 };
  let brown = 0, lpLow = 0, hpMid = 0, lpLowState = 0, lpMid = 0, hpHigh = 0, lpHigh = 0, hpForMid = 0, lpForMid = 0;
  const aLow = 1 - Math.exp(-2 * Math.PI * 110 / SR);
  const aMidHP = Math.exp(-2 * Math.PI * 170 / SR);
  const aMidLP = 1 - Math.exp(-2 * Math.PI * 2100 / SR);
  const aHighHP = Math.exp(-2 * Math.PI * 3200 / SR);
  const aRum = 1 - Math.exp(-2 * Math.PI * 70 / SR);
  for (let n = 0; n < N; n++) {
    const t = n / SR;
    const w = r() * 2 - 1;
    // Paul Kellet pink filter
    pink.b0 = 0.99886 * pink.b0 + w * 0.0555179;
    pink.b1 = 0.99332 * pink.b1 + w * 0.0750759;
    pink.b2 = 0.96900 * pink.b2 + w * 0.1538520;
    pink.b3 = 0.86650 * pink.b3 + w * 0.3104856;
    pink.b4 = 0.55000 * pink.b4 + w * 0.5329522;
    pink.b5 = -0.7616 * pink.b5 - w * 0.0168980;
    const pk = (pink.b0 + pink.b1 + pink.b2 + pink.b3 + pink.b4 + pink.b5 + pink.b6 + w * 0.5362) * 0.11;
    pink.b6 = w * 0.115926;
    // brown
    brown = (brown + 0.018 * w) / 1.018;
    // layers
    lpLow += aLow * (brown * 3.2 - lpLow);                    // deep rumble
    lpLowState += aRum * (lpLow - lpLowState);
    // mid rush: pink, high-pass ~170, low-pass ~2100
    hpForMid = aMidHP * (hpForMid + pk - hpForMid);           // quick one-pole lowpass used to derive highpass
    const pkHigh = pk - hpForMid;
    lpForMid += aMidLP * (pkHigh - lpForMid);
    // high spray
    hpHigh = aHighHP * (hpHigh + w - hpHigh);
    const hiss = w - hpHigh;
    lpHigh += (1 - Math.exp(-2 * Math.PI * 9000 / SR)) * (hiss - lpHigh);
    const lvl = fallsLevelAt(t);
    const swell = 0.86 + 0.10 * Math.sin(2 * Math.PI * 0.083 * t + seed) + 0.05 * Math.sin(2 * Math.PI * 0.21 * t + seed * 1.7);
    out[n] = lvl * swell * (lpLowState * 1.25 + lpForMid * 0.90 + lpHigh * 0.072);
  }
  return out;
}
const fallsL = makeFallsChannel(101), fallsR = makeFallsChannel(733);
// gentle stereo coupling & common low end so it feels like one vast body of water
const WF_GAIN = 0.55;
for (let n = 0; n < N; n++) {
  const t = n / SR;
  const pan = 0.06 * Math.sin(2 * Math.PI * 0.045 * t);
  const l = fallsL[n] * (1 - pan) + fallsR[n] * 0.12;
  const r = fallsR[n] * (1 + pan) + fallsL[n] * 0.12;
  mixL[n] += l * WF_GAIN;
  mixR[n] += r * WF_GAIN;
}

// ---------------------------------------------------------------------------
// 2. Ambient score — slow, evolving D major / G major / A major / D major pad.
// ---------------------------------------------------------------------------
const SECTIONS = [
  { start: 0.0, end: 7.6, notes: [[73.42, 0.115, 0], [110.0, 0.075, -0.35], [146.83, 0.060, 0.3], [185.0, 0.050, -0.15], [220.0, 0.040, 0.45], [329.63, 0.028, -0.5]] },
  { start: 7.6, end: 14.6, notes: [[98.0, 0.10, 0], [146.83, 0.065, 0.3], [196.0, 0.055, -0.35], [246.94, 0.045, 0.15], [293.66, 0.040, -0.45], [369.99, 0.028, 0.5]] },
  { start: 14.6, end: 21.6, notes: [[110.0, 0.10, 0], [164.81, 0.06, -0.3], [220.0, 0.05, 0.35], [277.18, 0.045, -0.2], [329.63, 0.036, 0.5], [246.94, 0.030, -0.55]] },
  { start: 21.6, end: 28.4, notes: [[73.42, 0.115, 0], [110.0, 0.075, 0.3], [146.83, 0.06, -0.35], [185.0, 0.05, 0.2], [220.0, 0.042, -0.5], [293.66, 0.034, 0.45], [329.63, 0.026, -0.15]] },
];
const PAD_GAIN = 1.05;
for (const sec of SECTIONS) {
  const envAt = (t) => smooth((t - (sec.start - 0.65)) / 1.5) * (1 - smooth((t - (sec.end - 0.65)) / 1.5));
  for (const [f, gain, pan] of sec.notes) {
    const detL = f * Math.pow(2, -3.5 / 1200), detR = f * Math.pow(2, 3.5 / 1200);
    const lfoRate = 0.07 + rnd() * 0.06, lfoPh = rnd() * 6.28;
    for (let n = 0; n < N; n++) {
      const t = n / SR;
      if (t < sec.start - 0.8 || t > sec.end + 0.9) continue;
      const env = envAt(t);
      if (env < 1e-4) continue;
      const lfo = 0.78 + 0.22 * Math.sin(2 * Math.PI * lfoRate * t + lfoPh);
      const phL = 2 * Math.PI * detL * t, phR = 2 * Math.PI * detR * t;
      const sl = Math.sin(phL) + 0.16 * Math.sin(2 * phL + 0.4) + 0.06 * Math.sin(3 * phL);
      const sr = Math.sin(phR) + 0.16 * Math.sin(2 * phR + 1.1) + 0.06 * Math.sin(3 * phR);
      const g = gain * env * lfo * PAD_GAIN;
      const pl = Math.sqrt(0.5 * (1 - pan)), pr = Math.sqrt(0.5 * (1 + pan));
      // three voices spread across the stereo field
      const c = Math.sin(2 * Math.PI * f * t + 0.3) * 0.55;
      mixL[n] += g * (sl * pl * 0.62 + c * 0.42);
      mixR[n] += g * (sr * pr * 0.62 + c * 0.42);
    }
  }
}

// soft one-pole lowpass on the pad+bells bus would be ideal; instead apply gentle global tone tilt later.

// ---------------------------------------------------------------------------
// 3. Soft felt-piano / bell motif with ping-pong echoes.
// ---------------------------------------------------------------------------
function addNote(t0, freq, gain = 0.085, pan = 0.0, dur = 5.0) {
  const i0 = Math.floor(t0 * SR), len = Math.floor((dur + 1.2) * SR);
  const bufL = new Float64Array(len), bufR = new Float64Array(len);
  const tau = dur / 4.2, tau2 = tau * 0.45;
  const pl = Math.sqrt(0.5 * (1 - pan)), pr = Math.sqrt(0.5 * (1 + pan));
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const att = Math.min(1, t / 0.012);
    const env = att * Math.exp(-t / tau);
    const s = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t / tau)
      + 0.34 * Math.sin(2 * Math.PI * freq * 2.002 * t + 0.5) * Math.exp(-t / tau2)
      + 0.13 * Math.sin(2 * Math.PI * freq * 3.0 * t + 1.1) * Math.exp(-t / (tau2 * 0.8))
      + 0.055 * Math.sin(2 * Math.PI * freq * 4.01 * t + 0.2) * Math.exp(-t / (tau2 * 0.55));
    const v = gain * env * s * 0.92;
    bufL[i] += v * pl; bufR[i] += v * pr;
  }
  // ping-pong echoes
  const taps = [[0.42, 0.30, 0.65], [0.84, 0.16, 0.3], [1.26, 0.08, 0.7]];
  for (const [d, g, p] of taps) {
    const off = Math.floor(d * SR);
    const l2 = Math.sqrt(0.5 * (1 - p)), r2 = Math.sqrt(0.5 * (1 + p));
    for (let i = 0; i + off < N && i < len; i++) {
      const s = (bufL[i] + bufR[i]) * 0.5 * g;
      mixL[i0 + off + i] += s * l2;
      mixR[i0 + off + i] += s * r2;
    }
  }
  for (let i = 0; i < len && i0 + i < N; i++) {
    mixL[i0 + i] += bufL[i]; mixR[i0 + i] += bufR[i];
  }
}
const D4 = 293.66, E4 = 329.63, Fs4 = 369.99, A4 = 440.0, B4 = 493.88, Cs5 = 554.37, D5 = 587.33, E5 = 659.25, Fs5 = 739.99, G5 = 783.99, A5 = 880.0, B5 = 987.77;
const NOTES = [
  // opening — gentle D major rise
  [0.95, D5, 0.075, -0.15, 5.5], [1.65, A4, 0.062, 0.2, 5.0], [2.35, Fs5, 0.070, 0.05, 5.5], [3.15, E5, 0.060, -0.25, 5.0],
  // Table Rock
  [4.42, A4, 0.062, 0.2, 4.5], [5.12, D5, 0.070, -0.1, 4.5], [5.98, Fs5, 0.062, 0.3, 4.5],
  // American Falls (G major)
  [8.0, B4, 0.064, -0.2, 4.5], [8.72, D5, 0.070, 0.15, 4.5], [9.5, G5, 0.062, 0.25, 4.5], [10.3, Fs5, 0.056, -0.3, 4.0],
  // close-up
  [11.6, E5, 0.056, 0.15, 4.0], [12.35, B4, 0.054, -0.2, 4.0], [13.1, D5, 0.052, 0.05, 4.0],
  // Maid of the Mist (A major)
  [15.0, Cs5, 0.064, -0.15, 4.5], [15.7, E5, 0.070, 0.2, 4.5], [16.4, A4, 0.060, -0.25, 4.5], [17.25, B4, 0.058, 0.25, 4.0],
  // The Gorge
  [18.78, A4, 0.060, 0.2, 4.0], [19.48, E5, 0.064, -0.15, 4.0], [20.2, Cs5, 0.058, 0.25, 4.0],
  // Night Illumination
  [21.95, D5, 0.070, -0.2, 5.5], [22.7, Fs5, 0.070, 0.25, 5.5], [23.4, A5, 0.062, 0.05, 5.5], [24.15, E5, 0.060, -0.3, 5.0], [24.9, D5, 0.056, 0.2, 5.0],
  // End card — resolve
  [26.05, D4, 0.072, -0.2, 6.0], [26.38, A4, 0.068, 0.15, 6.0], [26.68, D5, 0.066, -0.1, 6.0], [26.98, Fs5, 0.060, 0.2, 6.0], [27.3, A5, 0.046, 0.0, 6.0],
];
for (const [t0, f, g, p, d] of NOTES) addNote(t0, f, g, p, d);

// ---------------------------------------------------------------------------
// 4. Master: soft saturation, fades, normalisation, 16-bit WAV.
// ---------------------------------------------------------------------------
let peak = 0, sumSq = 0;
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let n = 0; n < N; n++) {
  const t = n / SR;
  const master = smooth(t / 0.7) * (1 - smooth((t - 27.15) / 0.85));
  // gentle high-shelf roll-off by mixing a tiny delayed average to soften hiss
  let l = mixL[n], r = mixR[n];
  const sl = Math.tanh(l * 1.25) / 1.25;
  const sr = Math.tanh(r * 1.25) / 1.25;
  outL[n] = sl * master; outR[n] = sr * master;
  peak = Math.max(peak, Math.abs(outL[n]), Math.abs(outR[n]));
  sumSq += outL[n] * outL[n] + outR[n] * outR[n];
}
const norm = 0.92 / (peak || 1);
const rms = Math.sqrt(sumSq / (2 * N)) * norm;
for (let n = 0; n < N; n++) { outL[n] *= norm; outR[n] *= norm; }

// 16-bit PCM WAV
const bytesPerSample = 2, dataSize = N * 2 * bytesPerSample;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataSize, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write('data', 36); buf.writeUInt32LE(dataSize, 40);
for (let n = 0; n < N; n++) {
  const l = clamp(outL[n], -1, 1), r = clamp(outR[n], -1, 1);
  buf.writeInt16LE(Math.round(l * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(r * 32767), 46 + n * 4);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, buf);
console.log('wrote', OUT, 'samples', N, 'peak', (peak * norm).toFixed(3), 'rms', rms.toFixed(4), 'size', (buf.length / 1048576).toFixed(2), 'MB');
