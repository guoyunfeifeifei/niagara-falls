import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const spec = JSON.parse(args[0] || '[]');
const outDir = args[1] || path.join(os.tmpdir(), 'niagara-shots');
fs.mkdirSync(outDir, { recursive: true });
const width = Number(process.env.SHOT_W || 1440), height = Number(process.env.SHOT_H || 900);
const url = process.env.SHOT_URL || 'http://127.0.0.1:5174/';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
  args: process.env.SHOT_SW ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--hide-scrollbars'] : ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--hide-scrollbars'],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(m.type() + ': ' + m.text().slice(0, 400)); });
page.on('pageerror', (e) => logs.push('PAGEERROR: ' + String(e).slice(0, 400)));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => !!window.__niagara, null, { timeout: 120000 }).catch(() => {});
if (process.env.SHOT_WAIT) await page.waitForTimeout(Number(process.env.SHOT_WAIT));
for (const step of spec) {
  await page.evaluate((s) => {
    const n = window.__niagara;
    if (!n) return;
    if (s.ui === false) document.body.classList.add('ui-hidden');
    if (s.ui === true) document.body.classList.remove('ui-hidden');
    if (s.theme) n.theme(s.theme);
    if (s.view) n.view(s.view);
    if (s.look) n.look(...s.look);
    if (s.hide) for (const k of s.hide) { const o = n.objects[k]; if (o) { if (o.mesh) o.mesh.visible = false; if (o.group) o.group.visible = false; if (o.points) o.points.visible = false; if (o.isObject3D) o.visible = false; } }
    if (s.show) for (const k of s.show) { const o = n.objects[k]; if (o) { if (o.mesh) o.mesh.visible = true; if (o.group) o.group.visible = true; if (o.points) o.points.visible = true; if (o.isObject3D) o.visible = true; } }
    if (s.eval) { (0, eval)(s.eval); }
  }, step);
  await page.waitForTimeout(step.wait ?? 1500);
  if (step.out) {
    const p = path.join(outDir, step.out);
    await page.screenshot({ path: p, timeout: 120000 });
    console.log('SHOT', p);
  }
}
const info = await page.evaluate(() => ({ fps: document.getElementById('fpsLabel')?.textContent, state: window.__niagara?.state?.(), logs: window.__logs?.slice(0, 6) }));
console.log(JSON.stringify({ info, logs: logs.slice(0, 12) }));
await browser.close();
