// Recorrido de la demo: los 5 pasos, el logo de Cheka en el menú y que no quede la firma.
import { chromium } from 'playwright-core';
const [url, out, W = 1280, H = 720, M = 0] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: +W, height: +H }, isMobile: !!+M, hasTouch: !!+M })).newPage();
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.evaluate(() => { const e = document.querySelector('#demo'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 78); });
await p.waitForTimeout(1200);
for (let k = 1; k <= 5; k++) {
  await p.click(`[data-paso="${k}"]`);
  await p.waitForTimeout(1000);
  const d = await p.evaluate((k) => {
    const g = document.querySelector(`[data-si="v${k}"]`);
    const vis = [...document.querySelectorAll('[data-d]')].filter((i) => getComputedStyle(i).opacity > 0.5).map((i) => i.dataset.d);
    const det = document.querySelector(`[data-paso="${k}"] .det`).getBoundingClientRect().height;
    return { globo: g.hidden ? 'OCULTO' : g.textContent, imagenes: vis.join(','), detalle: Math.round(det) };
  }, k);
  console.log('paso', k, JSON.stringify(d));
  await p.screenshot({ path: `${out}-paso${k}.png` });
}
console.log('menú Cheka:', await p.evaluate(() => document.querySelector('#menu img').getAttribute('src')));
console.log('firmas «de CanelaKit»:', await p.evaluate(() => document.body.innerText.includes('de CanelaKit')));
console.log('desborde horizontal:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
console.log('errores:', errores.length ? errores : 'ninguno');
await b.close();
