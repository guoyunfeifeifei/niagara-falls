// Deterministic 28-second, 24 fps cinema timeline for the Niagara Falls film.
export const FPS = 24;
export const DURATION = 28.0;
export const TOTAL_FRAMES = Math.round(FPS * DURATION); // 672

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeInOut = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// Each shot: camera A -> B, target A -> B, fov A -> B, lighting theme and animation clock offset.
export const SHOTS = [
  {
    id: 1, start: 0.0, end: 4.0, slug: 'EXTREME WIDE', badge: 'EXTREME WIDE · GOLDEN HOUR', theme: 'golden',
    kicker: '', title: '', sub: '',
    posA: [-622, 161, -214], posB: [-548, 123, -170],
    tgtA: [2, 27, -148], tgtB: [10, 24, -148], fovA: 55, fovB: 55, animOffset: 18.0,
  },
  {
    id: 2, start: 4.0, end: 7.6, slug: 'WIDE', badge: 'WIDE · GOLDEN HOUR', theme: 'golden',
    kicker: 'TABLE ROCK · HORSESHOE FALLS', title: 'At the Edge', sub: 'Horseshoe Falls from the promenade',
    posA: [-432.5, 59.6, -6.0], posB: [-426.5, 55.36, -22.0],
    tgtA: [-138, 32, -222], tgtB: [-140, 34, -232], fovA: 58, fovB: 62, animOffset: 20.0,
  },
  {
    id: 3, start: 7.6, end: 11.2, slug: 'MEDIUM', badge: 'MEDIUM · MIDDAY', theme: 'midday',
    kicker: 'AMERICAN FALLS · BRIDAL VEIL', title: 'The Rock Pile', sub: 'Sunlit water over the American channel',
    posA: [730, 54, -368], posB: [668, 41, -350],
    tgtA: [852, 28, 26], tgtB: [838, 25, 16], fovA: 52, fovB: 50, animOffset: 26.0,
  },
  {
    id: 4, start: 11.2, end: 14.6, slug: 'CLOSE-UP', badge: 'CLOSE-UP · MIDDAY', theme: 'midday',
    kicker: 'HORSESHOE FALLS · THE BRINK', title: 'Where Water Breaks', sub: 'The lip of the cataract, caught in close-up',
    posA: [-434, 58.5, -80], posB: [-420, 54.2, -102],
    tgtA: [-388, 45, -106], tgtB: [-385, 42, -120], fovA: 40, fovB: 36, animOffset: 20.0,
  },
  {
    id: 5, start: 14.6, end: 18.4, slug: 'MEDIUM CLOSE-UP', badge: 'MEDIUM CLOSE-UP · GOLDEN HOUR', theme: 'golden',
    kicker: 'MAID OF THE MIST · WATER LEVEL', title: 'Into the Mist', sub: 'Beneath the Horseshoe curtain at water level',
    posA: [-118, 21, -458], posB: [-100, 17.5, -441],
    tgtA: [-54, 23, -282], tgtB: [-44, 25, -272], fovA: 56, fovB: 56, animOffset: 20.6,
  },
  {
    id: 6, start: 18.4, end: 21.6, slug: 'WIDE', badge: 'WIDE · GOLDEN HOUR', theme: 'golden',
    kicker: 'RAINBOW BRIDGE · NIAGARA GORGE', title: 'The Gorge', sub: 'Steel across the river between two nations',
    posA: [-312, 140, -340], posB: [-252, 120, -380],
    tgtA: [220, 86, -650], tgtB: [235, 82, -655], fovA: 48, fovB: 46, animOffset: 30.0,
  },
  {
    id: 7, start: 21.6, end: 28.0, slug: 'WIDE · NIGHT', badge: 'WIDE · NIGHT LIGHTS', theme: 'night',
    kicker: 'HORSESHOE FALLS AFTER DARK', title: 'Night Illumination', sub: 'Colour, mist and city lights over the cataract',
    capIn: 22.05, capOut: 25.1,
    posA: [-574, 136, -188], posB: [-526, 117, -160],
    tgtA: [10, 25, -146], tgtB: [8, 24, -146], fovA: 56, fovB: 55, animOffset: 34.0,
  },
];

export const SHOT_META = SHOTS.map(s => ({
  id: s.id, start: s.start, end: s.end, badge: s.badge, kicker: s.kicker, title: s.title, sub: s.sub,
  ...(s.capIn !== undefined ? { capIn: s.capIn, capOut: s.capOut } : {}),
}));

// Dip-to-black transitions are used on lighting changes (golden -> midday -> golden -> night).
const DIPS = [7.6, 14.6, 21.6];
export function blackAt(t) {
  let b = 0;
  if (t < 0.95) b = Math.max(b, 1 - smooth(t / 0.95));
  for (const cut of DIPS) {
    if (t > cut - 0.24 && t < cut) b = Math.max(b, smooth((t - (cut - 0.24)) / 0.24));
    else if (t >= cut && t < cut + 0.30) b = Math.max(b, 1 - smooth((t - cut) / 0.30));
  }
  if (t > 25.2) b = Math.max(b, smooth((t - 25.2) / 0.75));
  return b;
}

export function shotAt(t) {
  let s = SHOTS[0];
  for (const shot of SHOTS) if (t >= shot.start) s = shot;
  return s;
}

export function frameState(frame) {
  const t = frame / FPS;
  const shot = shotAt(t);
  const u = clamp((t - shot.start) / (shot.end - shot.start));
  const e = easeInOut(u);
  const pos = mix(shot.posA, shot.posB, e).map(v => +v.toFixed(3));
  const target = mix(shot.tgtA, shot.tgtB, e).map(v => +v.toFixed(3));
  const fov = +(shot.fovA + (shot.fovB - shot.fovA) * e).toFixed(3);
  return {
    frame, t: +t.toFixed(4), shotId: shot.id,
    state: { t: +(t + shot.animOffset).toFixed(4), theme: shot.theme, pos, target, fov },
    black: +blackAt(t).toFixed(4),
  };
}
