// Renderiza en transparente, recorta al contenido y guarda WebP en varios anchos.
// Uso: node herramientas/3d/exportar.mjs <carpeta salida> <nombre> <ancho1,ancho2>
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const [dir, nombre, anchos = '640,320', extra = ''] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  p = p.startsWith('/node_modules/') ? path.join(raiz, p) : path.join(raiz, '3d', p);
  if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': tipos[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
}).listen(4361);
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
await p.goto('http://localhost:4361/' + (process.env.PAGINA || 'escena.html') + '?w=' + (process.env.ANCHO || 2400) + '&h=' + (process.env.ALTO || 1500) + '&' + extra);
await p.waitForFunction(() => window.listo === true, null, { timeout: 60000 });
const salidas = await p.evaluate((anchos) => {
  const gl = document.querySelector('canvas');
  const c = document.createElement('canvas'); c.width = gl.width; c.height = gl.height;
  const x = c.getContext('2d'); x.drawImage(gl, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) {
    if (d[(y * c.width + i) * 4 + 3] > 6) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const m = 8; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(c.width - 1, x1 + m); y1 = Math.min(c.height - 1, y1 + m);
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  return anchos.map((a) => {
    const o = document.createElement('canvas'); o.width = a; o.height = Math.round(h * a / w);
    const ox = o.getContext('2d'); ox.imageSmoothingQuality = 'high';
    ox.drawImage(c, x0, y0, w, h, 0, 0, o.width, o.height);
    return { a, h: o.height, url: o.toDataURL('image/webp', 0.9) };
  });
}, anchos.split(',').map(Number));
for (const s of salidas) {
  const f = path.join(dir, s.a === Math.max(...salidas.map((z) => z.a)) ? `${nombre}.webp` : `${nombre}-${s.a}.webp`);
  fs.writeFileSync(f, Buffer.from(s.url.split(',')[1], 'base64'));
  console.log(f, s.a + 'x' + s.h, fs.statSync(f).size, 'bytes');
}
await b.close(); srv.close();
