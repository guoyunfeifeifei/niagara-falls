import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FPS, DURATION, TOTAL_FRAMES, SHOT_META, frameState } from './film-timeline.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const FULL = args.includes('--full');
const TEMP = process.env.FILM_TEMP || path.join(os.tmpdir(), 'niagara-film');
const outArg = args.find(a => a.startsWith('--out='));
const timesArg = args.find(a => a.startsWith('--times='));
const outDir = outArg ? outArg.slice(6) : (FULL ? path.join(TEMP, 'frames') : path.join(TEMP, 'preview'));
fs.mkdirSync(outDir, { recursive: true });

const DEFAULT_PREVIEW_TIMES = [
  0.35, 1.9, 3.45, 4.45, 6.2, 7.46, 7.72, 8.5, 10.6,
  11.5, 12.2, 13.6, 14.5, 15.2, 16.6, 18.0, 18.8, 20.6,
  22.2, 24.4, 25.6, 26.5, 27.7,
];
const previewTimes = timesArg ? timesArg.slice(8).split(',').map(Number) : DEFAULT_PREVIEW_TIMES;
const frames = FULL
  ? Array.from({ length: TOTAL_FRAMES }, (_, i) => i)
  : previewTimes.map(t => Math.min(TOTAL_FRAMES - 1, Math.round(t * FPS)));

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: false,
  args: [
    '--window-size=1936,1120', '--window-position=0,0', '--force-device-scale-factor=1',
    '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio',
  ],
});
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 300)));

const tLoad = Date.now();
await page.goto('http://127.0.0.1:5174/?capture=1', { waitUntil: 'load' });
await page.waitForFunction(() => !!window.__niagara && !!window.__niagara.director, null, { timeout: 120000 });
await page.waitForFunction(() => getComputedStyle(document.getElementById('loader')).display === 'none', null, { timeout: 30000 }).catch(() => {});
await page.evaluate(() => { const l = document.getElementById('loader'); if (l) l.style.display = 'none'; });
await page.addStyleTag({ path: path.join(ROOT, 'scripts', 'film', 'overlay.css') });
await page.addScriptTag({ path: path.join(ROOT, 'scripts', 'film', 'overlay.js') });
await page.evaluate(async (meta) => {
  await document.fonts.ready;
  window.__film.init(meta);
}, SHOT_META);
const info = await page.evaluate(() => ({ w: innerWidth, h: innerHeight, canvas: [document.getElementById('scene').width, document.getElementById('scene').height], root: !!document.getElementById('film-root') }));
console.log('READY', ((Date.now() - tLoad) / 1000).toFixed(1) + 's', JSON.stringify(info), 'mode=' + (FULL ? 'full' : 'preview'), 'frames=' + frames.length);
if (info.w !== 1920 || info.h !== 1080) console.warn('WARNING: unexpected viewport', info);

const t0 = Date.now();
for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  const fakeFrame = FULL ? f : { ...frameState(f), frame: f };
  const st = frameState(f);
  await page.evaluate(({ state, t, black }) => {
    window.__niagara.director.set(state);
    window.__film.apply(t, black);
  }, { state: st.state, t: st.t, black: st.black });
  const name = FULL ? ('f_' + String(f).padStart(4, '0') + '.jpg') : ('t' + st.t.toFixed(2).replace('.', '_') + '_s' + st.shotId + '.jpg');
  await page.screenshot({ path: path.join(outDir, name), type: 'jpeg', quality: FULL ? 94 : 92 });
  if (FULL) {
    if (i % 24 === 0 || i === frames.length - 1) {
      const el = (Date.now() - t0) / 1000;
      const rate = (i + 1) / el;
      const eta = Math.max(0, (frames.length - i - 1) / Math.max(rate, 0.01));
      console.log('frame', i + 1, '/', frames.length, 't=' + st.t.toFixed(2), 'elapsed=' + el.toFixed(0) + 's', 'eta=' + eta.toFixed(0) + 's');
    }
  } else {
    console.log('preview', name, 'black=' + st.black, JSON.stringify(st.state.pos));
  }
}
console.log('DONE', ((Date.now() - t0) / 1000).toFixed(1) + 's', 'errors=' + errors.length, errors.slice(0, 3).join(' | '));
await browser.close();
