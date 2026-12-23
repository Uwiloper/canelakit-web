import { chromium } from 'playwright-core';
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
const errores = []; p.on('pageerror', e => errores.push(e.message));
const audios = []; p.on('request', r => { if (r.url().includes('/audio/')) audios.push(r.url().split('/').pop()); });
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(3000);
// tocar a Cheka en la caja
await p.click('[data-ver="2"]'); await p.waitForTimeout(4000);
console.log('globo:', await p.textContent('[data-si="g2"]'), '| audios:', audios.join(','));
await p.click('[data-ver="1"]'); await p.waitForTimeout(400);
console.log('globo catálogo:', await p.textContent('[data-si="g1"]'));
// dudas
await p.evaluate(() => document.querySelector('#dudas').scrollIntoView()); await p.waitForTimeout(900);
const s = p.locator('#dudas summary').nth(1);
await s.click(); await p.waitForTimeout(150);
const medio = await p.evaluate(() => document.querySelectorAll('#dudas details')[1].offsetHeight);
await p.screenshot({ path: out + '-medio.png' });
await p.waitForTimeout(500);
const fin = await p.evaluate(() => [document.querySelectorAll('#dudas details')[1].open, document.querySelectorAll('#dudas details')[1].offsetHeight]);
await p.screenshot({ path: out + '-abierta.png' });
await s.click(); await p.waitForTimeout(500);
const cerr = await p.evaluate(() => [document.querySelectorAll('#dudas details')[1].open, document.querySelectorAll('#dudas details')[1].offsetHeight]);
console.log('a mitad', medio, '| abierta', fin, '| cerrada', cerr, '| errores', errores.length ? errores : 'ninguno');
await b.close();
