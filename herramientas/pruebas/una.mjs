import { chromium } from 'playwright-core';
const [url, out, sel, W = 1366, H = 768, M = 0, off = 90] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge' });
const p = await (await b.newContext({ viewport: { width: +W, height: +H }, isMobile: !!+M, hasTouch: !!+M })).newPage();
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
await p.evaluate(([sel, off]) => { const e = document.querySelectorAll(sel); const x = e[e.length > 1 ? 1 : 0]; scrollTo(0, x.getBoundingClientRect().top + scrollY - off); }, [sel, +off]);
await p.waitForTimeout(1600);
await p.screenshot({ path: out });
await b.close();
