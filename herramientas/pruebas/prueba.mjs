import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const raiz = process.argv[2];
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.wav': 'audio/wav', '.mp3': 'audio/mpeg' };
const pedidos = [];
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  if (p.startsWith('/audio/')) pedidos.push(p);
  const f = path.join(raiz, p);
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(4357);
const b = await chromium.launch({ channel: 'msedge', args: ['--autoplay-policy=document-user-activation-required'] });
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p = await c.newPage();
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
await p.goto('http://localhost:4357/', { waitUntil: 'networkidle' });
await p.waitForTimeout(3000);
const barra = () => p.evaluate(() => document.querySelector('[data-barra]').classList.contains('ver'));
console.log('barra arriba (debe ser false):', await barra());
await p.evaluate(() => scrollTo({ top: 1600, behavior: 'instant' })); await p.waitForTimeout(500);
console.log('barra a mitad (debe ser true):', await barra());
await p.evaluate(() => document.querySelector('[data-fin]').scrollIntoView({ behavior: 'instant' })); await p.waitForTimeout(500);
console.log('barra en el cierre (debe ser false):', await barra());
await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(400);
// voz
await p.tap('button[data-escuchar][data-texto="Escuchar"]');
await p.waitForTimeout(400);
const txt = await p.textContent('button[data-escuchar][data-texto="Escuchar"] [data-escuchar-txt]');
console.log('texto al sonar:', txt, '| sonando:', await p.evaluate(() => document.querySelector('[data-escuchar]').classList.contains('sonando')));
await p.waitForTimeout(6000);
console.log('audios pedidos:', [...new Set(pedidos)].join(', '));
// segundo toque detiene
await p.tap('button[data-escuchar][data-texto="Escuchar"]'); await p.waitForTimeout(200);
console.log('tras detener:', await p.textContent('button[data-escuchar][data-texto="Escuchar"] [data-escuchar-txt]'));
// pista del kit
console.log('pista visible antes:', await p.isVisible('[data-si="g0"]'));
await p.evaluate(() => document.querySelector('[data-ver="2"]').click()); await p.waitForTimeout(300);
console.log('pista tras tocar:', await p.isVisible('[data-si="g0"]'), '| globo:', await p.textContent('[data-si="g2"]'));
// demo sola
await p.evaluate(() => document.querySelector('#demo').scrollIntoView({ behavior: 'instant' }));
const pasoActivo = () => p.evaluate(() => document.querySelector('[data-paso][aria-pressed="true"]').dataset.paso);
const a = await pasoActivo(); await p.waitForTimeout(3500); const d = await pasoActivo();
console.log('demo avanza sola:', a, '→', d);
await p.evaluate(() => document.querySelector('[data-paso="1"]').click()); await p.waitForTimeout(3600);
console.log('tras tocar paso 1 se queda en:', await pasoActivo());
// menú
await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
await p.tap('button.cel[data-menu]'); await p.waitForTimeout(200);
console.log('menú abierto:', await p.isVisible('#menu'));
// ancho: nada se sale
console.log('desborde horizontal:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
console.log('errores:', errores.length ? errores : 'ninguno');
await b.close(); srv.close();
