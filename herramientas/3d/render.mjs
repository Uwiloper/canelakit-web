// Uso: node herramientas/3d/render.mjs <salida.png|webp> [query extra]
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const [salida, extra = ''] = process.argv.slice(2);
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.startsWith('/node_modules/')) p = path.join(raiz, p); else p = path.join(raiz, '3d', p);
  if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': tipos[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
}).listen(4360);
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
await p.goto('http://localhost:4360/escena.html?' + extra);
await p.waitForFunction(() => window.listo === true, null, { timeout: 60000 }).catch(() => {});
const tipo = salida.endsWith('.webp') ? 'image/webp' : 'image/png';
const url = await p.evaluate((t) => document.querySelector('canvas').toDataURL(t, 0.9), tipo);
fs.writeFileSync(salida, Buffer.from(url.split(',')[1], 'base64'));
console.log('listo', salida, fs.statSync(salida).size, 'bytes', errores.length ? errores : 'sin errores');
await b.close(); srv.close();
