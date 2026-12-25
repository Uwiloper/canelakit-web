// Comprueba que los colores de Tesoro se lean. Uso: node herramientas/tesoro/revisar.mjs [carpeta del código de Tesoro]
// Con carpeta, además lista dónde quedan los verdes de antes.
import { readFileSync, readdirSync } from 'node:fs'; import { join } from 'node:path';
const css = readFileSync(new URL('colores.css', import.meta.url), 'utf8'), lee = (s) => Object.fromEntries([...s.matchAll(/--te-([\w-]+):(#\w{6})/g)].map((m) => [m[1], m[2]]));
const L = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((t, c, i) => t + c * [0.2126, 0.7152, 0.0722][i], 0), C = (a, b) => (Math.max(L(a), L(b)) + 0.05) / (Math.min(L(a), L(b)) + 0.05);
const PARES = [['sobre-marca', 'marca'], ['sobre-marca', 'marca-toque'], ['texto', 'suave'], ['texto', 'campo'], ['texto', 'papel'], ['texto', 'tarjeta'], ['texto-suave', 'papel'], ['texto-suave', 'tarjeta'], ['texto-suave', 'campo'], ['enlace', 'papel'], ['enlace', 'tarjeta'], ['enlace', 'campo'], ['debe', 'papel'], ['debe', 'tarjeta'], ['debe', 'debe-fondo']];
let mal = 0; for (const [n, s] of [['Claro', css.split('[data-tema')[0]], ['Oscuro', css.split('[data-tema')[1]]]) { const v = lee(s); for (const [a, b] of PARES) { const c = C(v[a], v[b]); if (c < 4.5) mal++; console.log(c < 4.5 ? 'MAL' : 'ok ', n, `${a} sobre ${b}`, c.toFixed(1)); } }
const dir = process.argv[2], V = /#(0B3D2E|BFF0D0|F1F7F3|FF9A73)\b/gi;
if (dir) for (const f of readdirSync(dir, { recursive: true })) if (!/node_modules|dist|\.git\//.test(f) && /\.(css|js|jsx|ts|tsx|html|json|webmanifest|svg|xml|kt)$/.test(f)) readFileSync(join(dir, f), 'utf8').split('\n').forEach((l, i) => { const m = l.match(V); if (m) { mal++; console.log('VERDE', `${f}:${i + 1}`, m.join(' ')); } });
process.exit(mal ? 1 : 0);
