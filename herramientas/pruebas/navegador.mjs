import { spawn } from 'node:child_process'; import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { createHmac } from 'node:crypto';
export async function abrir(puerto = 9333) {
  const dir = mkdtempSync(`${tmpdir()}/cdp-`);
  const c = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let t; for (let i = 0; i < 60; i++) { try { t = (await (await fetch(`http://127.0.0.1:${puerto}/json`)).json()).find((x) => x.type === 'page'); if (t) break; } catch {} await new Promise((r) => setTimeout(r, 200)); }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let n = 0; const esp = new Map(), errores = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { esp.get(m.id)?.(m); esp.delete(m.id); } if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description?.slice(0, 200) ?? m.params.exceptionDetails.text); };
  const cmd = (method, params = {}) => new Promise((r) => { esp.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await cmd('Page.enable'); await cmd('Runtime.enable'); await cmd('Network.enable');
  const js = async (x) => { const r = await cmd('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); return r.result?.result?.value ?? r.result?.exceptionDetails?.exception?.description; };
  const tam = (w, h, m = false) => cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: m });
  const ir = async (u, ms = 1200) => { await cmd('Page.navigate', { url: u }); for (let i = 0; i < 80; i++) { await new Promise((r) => setTimeout(r, 150)); if (await js('document.readyState') === 'complete') break; } await new Promise((r) => setTimeout(r, ms)); };
  const foto = async (f) => writeFileSync(f, Buffer.from((await cmd('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
  const hasta = async (x, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await js(x)) return true; await new Promise((r) => setTimeout(r, 200)); } return false; };
  return { cmd, js, ir, foto, tam, hasta, errores, cerrar: () => { ws.close(); c.kill(); } };
}
export function sesion(archivo) { const k = /PASE_ADMIN_SECRET=(\w+)/.exec(readFileSync(archivo, 'utf8'))[1], b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'), t = Math.floor(Date.now() / 1000);
  const x = `${b({ alg: 'HS256' })}.${b({ adm: true, roles: ['dueno'], cor: 'prueba@example.com', sub: 'prueba-local', aud: 'cheka-admin-sesion', iat: t, exp: t + 3600 })}`; return `${x}.${createHmac('sha256', k).update(x).digest('base64url')}`; }
