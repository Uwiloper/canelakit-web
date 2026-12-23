import { chromium } from 'playwright-core';
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
const errores = []; p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
const audios = []; p.on('request', r => { if (r.url().includes('/audio/')) audios.push(r.url().split('/').pop()); });
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(3000);
for (let i = 0; i < 8; i++) {
  await p.click('[data-ver="2"]'); await p.waitForTimeout(500);
  console.log(i + 1, await p.textContent('[data-si="g2"]'), '| visible', await p.isVisible('[data-si="g2"]'));
  if (i === 0) { await p.waitForTimeout(4500); console.log('   pista tras la 1ra:', await p.isVisible('[data-si="g0"]') ? await p.textContent('[data-si="g0"]') : 'oculta'); await p.screenshot({ path: out + '-otravez.png' }); }
}
console.log('audios:', [...new Set(audios)].join(', '));
await p.evaluate(() => document.querySelector('.cheka').scrollIntoView({ block: 'center' })); await p.waitForTimeout(1600);
await p.screenshot({ path: out + '-cheka.png' });
console.log('celular canta:', await p.evaluate(() => [document.querySelector('.cel-cheka').classList.contains('suena'), document.querySelector('[data-canta-txt]').textContent]));
for (const [n, sel] of [['vienen', '#apps .vienen'], ['pasos', '#empezar'], ['seguro', '.seguro'], ['dudas', '#dudas']]) {
  await p.evaluate((sel) => { const e = document.querySelector(sel); scrollTo(0, e.getBoundingClientRect().top + scrollY - 90); }, sel); await p.waitForTimeout(1300);
  await p.screenshot({ path: `${out}-${n}.png` });
}
console.log('errores:', errores.length ? errores : 'ninguno');
await b.close();
