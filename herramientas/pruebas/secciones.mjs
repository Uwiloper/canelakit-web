// Cada sección en una pantalla: la lleva justo bajo la barra (como al usar el menú) y mide si entra.
// Uso: node ck-secciones.mjs <url> <carpeta> <etiqueta> [w h movil]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [url, dir, et, W = 1280, H = 720, M = 0] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ channel: 'msedge' });
const c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: !!+M, hasTouch: !!+M });
const p = await c.newPage();
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(3300);
const n = await p.evaluate(() => document.querySelectorAll('main > section, main > div > section').length);
for (let i = 0; i < n; i++) {
  const d = await p.evaluate(async (i) => {
    const s = [...document.querySelectorAll('main > section, main > div > section')][i];
    const barra = document.querySelector('header nav').getBoundingClientRect().bottom;
    const cs = getComputedStyle(s);
    scrollTo(0, s.getBoundingClientRect().top + scrollY - (parseFloat(cs.scrollMarginTop) || 0));
    await new Promise(r => setTimeout(r, 900));
    const r = s.getBoundingClientRect();
    // el título visible debajo de la barra
    const t = s.querySelector('h1,h2');
    const tr = t ? t.getBoundingClientRect() : r;
    return { id: s.id || s.getAttribute('aria-labelledby') || 'sin-id', alto: Math.round(r.height), top: Math.round(r.top), barra: Math.round(barra), tituloTop: Math.round(tr.top), libre: innerHeight - Math.round(barra) };
  }, i);
  const tapado = d.tituloTop < d.barra + 8 ? ' TÍTULO TAPADO' : '';
  console.log(`${i} ${d.id}`.padEnd(16), `alto ${d.alto}`, `espacio ${d.libre}`, d.alto > d.libre + 40 ? `NO ENTRA (+${d.alto - d.libre})` : 'entra', `título ${d.tituloTop}`, tapado);
  await p.screenshot({ path: `${dir}/${et}-${i}.png` });
}
await b.close();
