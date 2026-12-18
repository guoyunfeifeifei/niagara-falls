import * as THREE from 'three';

export const THEMES = {
  golden: {
    key: 'golden', label: 'Golden Hour', tag: '19:20 · Sunlit mist',
    sunDir: [-0.84, 0.31, -0.12],
    sunColor: '#ffd5a8', sunIntensity: 2.2,
    skyZenith: '#2a5aa8', skyHorizon: '#f2c18f', skyGlow: '#ffab66', haze: '#e3bf9d',
    cloudLit: '#fff0dc', cloudShadow: '#7c89ab', cloudCoverage: 0.39, stars: 0.0,
    fogColor: '#cfb59b', fogDensity: 0.00023,
    ambientSky: '#8aa0c8', ambientGround: '#4b3d33', ambientIntensity: 0.64,
    waterDeep: '#0a3b44', waterMid: '#0f6572', waterLight: '#3aa9a2', foam: '#f8f2e8',
    mistLit: '#fff1e1', mistShadow: '#b3bcd6',
    exposure: 0.98, bloom: 0.22, bloomThreshold: 1.06, vignette: 0.3, saturation: 1.07,
    rainbow: 0.9, night: 0.0, flood: 0.0, lamp: 0.35, foliageTint: '#ffffff',
  },
  midday: {
    key: 'midday', label: 'Midday Sun', tag: '13:00 · Clear & bright',
    sunDir: [-0.58, 0.78, -0.22],
    sunColor: '#fff7ea', sunIntensity: 2.25,
    skyZenith: '#1652b4', skyHorizon: '#9ec8f0', skyGlow: '#fff3e0', haze: '#c1daf2',
    cloudLit: '#ffffff', cloudShadow: '#819dc2', cloudCoverage: 0.45, stars: 0.0,
    fogColor: '#b3d0ea', fogDensity: 0.00020,
    ambientSky: '#95bcec', ambientGround: '#4f5848', ambientIntensity: 0.68,
    waterDeep: '#053549', waterMid: '#0c6a84', waterLight: '#3bb6b8', foam: '#ffffff',
    mistLit: '#ffffff', mistShadow: '#c2d4ea',
    exposure: 0.88, bloom: 0.18, bloomThreshold: 1.1, vignette: 0.27, saturation: 1.08,
    rainbow: 0.85, night: 0.0, flood: 0.0, lamp: 0.0, foliageTint: '#ffffff',
  },
  night: {
    key: 'night', label: 'Night Illumination', tag: '21:40 · Falls in colour',
    sunDir: [0.34, 0.58, -0.42],
    sunColor: '#8ea8ec', sunIntensity: 0.5,
    skyZenith: '#07142c', skyHorizon: '#22365f', skyGlow: '#6d4f8f', haze: '#1c2b4f',
    cloudLit: '#3f4f80', cloudShadow: '#0a1228', cloudCoverage: 0.34, stars: 1.0,
    fogColor: '#0f1b3a', fogDensity: 0.00024,
    ambientSky: '#4d67a8', ambientGround: '#0b0f22', ambientIntensity: 0.5,
    waterDeep: '#031221', waterMid: '#082b42', waterLight: '#1e647c', foam: '#c5d1f0',
    mistLit: '#cbd0ff', mistShadow: '#4b5a9e',
    exposure: 0.98, bloom: 0.42, bloomThreshold: 0.86, vignette: 0.4, saturation: 1.05,
    rainbow: 0.0, night: 1.0, flood: 1.0, lamp: 1.0, foliageTint: '#9aa6cc',
  },
};

const COLOR_KEYS = ['sunColor', 'skyZenith', 'skyHorizon', 'skyGlow', 'haze', 'cloudLit', 'cloudShadow',
  'fogColor', 'ambientSky', 'ambientGround', 'waterDeep', 'waterMid', 'waterLight', 'foam',
  'mistLit', 'mistShadow', 'foliageTint'];
const NUM_KEYS = ['sunIntensity', 'cloudCoverage', 'stars', 'fogDensity', 'ambientIntensity', 'exposure',
  'bloom', 'bloomThreshold', 'vignette', 'saturation', 'rainbow', 'night', 'flood', 'lamp'];

export const FLOOD_COLORS = ['#ff5f9e', '#3fd2ff', '#ffc257', '#8a6bff', '#f0f4ff'].map(c => new THREE.Color(c));

function buildState(key) {
  const t = THEMES[key];
  const s = { key, label: t.label, tag: t.tag, sunDir: new THREE.Vector3(...t.sunDir).normalize() };
  for (const k of COLOR_KEYS) s[k] = new THREE.Color(t[k]);
  for (const k of NUM_KEYS) s[k] = t[k];
  return s;
}

export function createEnvState(key = 'golden') {
  return { current: buildState(key), from: null, target: key, elapsed: 0, duration: 0 };
}
export function setEnvTheme(env, key, duration = 2.2) {
  if (!THEMES[key]) return;
  env.target = key;
  env.from = {
    snapshot: { ...env.current,
      colors: COLOR_KEYS.reduce((o, k) => (o[k] = env.current[k].clone(), o), {}),
      nums: NUM_KEYS.reduce((o, k) => (o[k] = env.current[k], o), {}),
      sunDir: env.current.sunDir.clone(), key: env.current.key, label: env.current.label, tag: env.current.tag },
    t: 0, duration,
  };
  env.from.t = 0;
}
export function updateEnvState(env, dt) {
  const c = env.current;
  const tgt = THEMES[env.target];
  if (env.from) {
    const f = env.from;
    f.t = Math.min(1, f.t + dt / f.duration);
    const k = f.t * f.t * (3 - 2 * f.t);
    const s = f.snapshot;
    const tmp = new THREE.Color();
    for (const key of COLOR_KEYS) { tmp.set(tgt[key]); c[key].copy(s.colors[key]).lerp(tmp, k); }
    for (const key of NUM_KEYS) c[key] = THREE.MathUtils.lerp(s.nums[key], tgt[key], k);
    c.sunDir.copy(s.sunDir).lerp(new THREE.Vector3(...tgt.sunDir).normalize(), k).normalize();
    c.key = env.target; c.label = tgt.label; c.tag = tgt.tag;
    if (f.t >= 1) env.from = null;
  } else {
    c.key = env.target; c.label = tgt.label; c.tag = tgt.tag;
  }
  return c;
}

// Shared shader uniforms, referenced by many materials at once.
export function createSharedUniforms() {
  const col = (hex) => ({ value: new THREE.Color(hex) });
  return {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.84, 0.31, -0.12).normalize() },
    uSunColor: col('#ffd2a2'), uSunIntensity: { value: 2.15 },
    uSkyZenith: col('#1f4a8c'), uSkyHorizon: col('#e7b88e'), uSkyGlow: col('#ff9d5c'), uHaze: col('#d9b392'),
    uCloudLit: col('#ffe4c8'), uCloudShadow: col('#7b84a2'), uCloudCoverage: { value: 0.38 }, uStars: { value: 0 },
    uFogColor: col('#c8ae96'), uFogDensity: { value: 0.00025 },
    uAmbientSky: col('#8098c4'), uAmbientGround: col('#4b3d33'), uAmbientIntensity: { value: 0.62 },
    uWaterDeep: col('#0a3941'), uWaterMid: col('#126571'), uWaterLight: col('#3fa9a3'), uFoamColor: col('#f7f0e4'),
    uMistLit: col('#ffeedb'), uMistShadow: col('#8a99bd'),
    uNight: { value: 0 }, uFlood: { value: 0 }, uLamp: { value: 0.35 }, uRainbow: { value: 0.9 },
    uFloodA: { value: FLOOD_COLORS[0].clone() }, uFloodB: { value: FLOOD_COLORS[1].clone() },
    uFloodC: { value: FLOOD_COLORS[2].clone() }, uFloodD: { value: FLOOD_COLORS[3].clone() },
    uFloodE: { value: FLOOD_COLORS[4].clone() },
    uFoliageTint: col('#ffffff'),
  };
}

export function syncSharedUniforms(U, env, time) {
  const c = env.current;
  U.uTime.value = time;
  U.uSunDir.value.copy(c.sunDir);
  U.uSunColor.value.copy(c.sunColor); U.uSunIntensity.value = c.sunIntensity;
  U.uSkyZenith.value.copy(c.skyZenith); U.uSkyHorizon.value.copy(c.skyHorizon);
  U.uSkyGlow.value.copy(c.skyGlow); U.uHaze.value.copy(c.haze);
  U.uCloudLit.value.copy(c.cloudLit); U.uCloudShadow.value.copy(c.cloudShadow);
  U.uCloudCoverage.value = c.cloudCoverage; U.uStars.value = c.stars;
  U.uFogColor.value.copy(c.fogColor); U.uFogDensity.value = c.fogDensity;
  U.uAmbientSky.value.copy(c.ambientSky); U.uAmbientGround.value.copy(c.ambientGround);
  U.uAmbientIntensity.value = c.ambientIntensity;
  U.uWaterDeep.value.copy(c.waterDeep); U.uWaterMid.value.copy(c.waterMid);
  U.uWaterLight.value.copy(c.waterLight); U.uFoamColor.value.copy(c.foam);
  U.uMistLit.value.copy(c.mistLit); U.uMistShadow.value.copy(c.mistShadow);
  U.uNight.value = c.night; U.uFlood.value = c.flood; U.uLamp.value = c.lamp; U.uRainbow.value = c.rainbow;
  U.uFoliageTint.value.copy(c.foliageTint);
}

// GLSL snippet: animated multi-colour floodlight wash for the illuminated falls
export const GLSL_FLOOD = /* glsl */`
uniform float uNight;
uniform float uFlood;
uniform vec3 uFloodA; uniform vec3 uFloodB; uniform vec3 uFloodC; uniform vec3 uFloodD; uniform vec3 uFloodE;
vec3 floodWash(float s, float t, float time, float warm) {
  // s runs 0 (west end) -> 1 (east end); remap so a single cataract sweeps the whole palette
  float w = t * 0.42 + time * 0.011;
  float x = fract(s - w * 0.55);
  vec3 c = uFloodA;
  c = mix(c, uFloodB, smoothstep(0.10, 0.19, x));
  c = mix(c, uFloodC, smoothstep(0.30, 0.39, x));
  c = mix(c, uFloodD, smoothstep(0.50, 0.59, x));
  c = mix(c, uFloodE, smoothstep(0.70, 0.79, x));
  c = mix(c, uFloodA, smoothstep(0.91, 0.99, x));
  // soften chroma a little so foam keeps a white-hot core
  c = mix(c, vec3(1.0), 0.05);
  float pulse = 0.86 + 0.14 * sin(time * 0.55 + s * 9.0 + t * 6.0);
  return mix(vec3(1.0), c * 1.04 * pulse, uNight * uFlood);
}
`;
