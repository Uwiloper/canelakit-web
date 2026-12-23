// Mide el inicio en varias pantallas: dónde queda la caja y si se ve sin bajar.
// Uso: node ck-tamanos.mjs <url> <carpeta> <etiqueta>
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [url, dir, et] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const tamanos = [
  [1280, 720, 0], [1366, 768, 0], [1536, 864, 0], [1440, 900, 0], [1920, 1080, 0], [2560, 1440, 0],
  [1024, 768, 0], [820, 1180, 1], [768, 1024, 1], [412, 915, 1], [390, 844, 1], [375, 667, 1], [360, 640, 1],
];
const b = await chromium.launch({ channel: 'msedge' });
for (const [w, h, m] of tamanos) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!m, hasTouch: !!m });
  const p = await c.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3300);
  const d = await p.evaluate(() => {
    const kit = document.querySelector('.kit').getBoundingClientRect();
    const btn = document.querySelector('[data-inicio-cta]').getBoundingClientRect();
    const h1 = document.querySelector('h1').getBoundingClientRect();
    return { kitTop: Math.round(kit.top), kitBottom: Math.round(kit.bottom), kitAlto: Math.round(kit.height), btnBottom: Math.round(btn.bottom), h1Alto: Math.round(h1.height), desborde: document.documentElement.scrollWidth - innerWidth };
  });
  // cuánto de la caja se ve sin bajar (la caja de color empieza ~40% del alto del kit)
  const visible = Math.max(0, Math.min(h, d.kitBottom) - Math.max(0, d.kitTop));
  console.log(`${w}x${h}`.padEnd(10), `kit ${d.kitTop}→${d.kitBottom} (se ve ${Math.round(100 * visible / d.kitAlto)}%)`, `botón termina ${d.btnBottom}`, `h1 ${d.h1Alto}`, d.desborde ? `DESBORDE ${d.desborde}` : '');
  await p.screenshot({ path: `${dir}/${et}-${w}x${h}.png` });
  await c.close();
}
await b.close();
