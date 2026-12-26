// Las cinco temporadas y los datos para buscadores e IA, en computadora y celular.
//   node herramientas/pruebas/temporadas.mjs [dirección] [carpeta-de-fotos]
import { mkdirSync } from 'node:fs';
import { abrir } from './navegador.mjs';
const [, , base = 'https://nelaapps.com', fotos] = process.argv;
if (fotos) mkdirSync(fotos, { recursive: true });
let mal = 0;
const revisa = (ok, texto) => { if (!ok) mal++; console.log(ok ? 'ok ' : 'MAL', texto); };
const b = await abrir(9395);
for (const e of ['nieve', 'confeti', 'verano', 'corazones', 'patrias', 'ninguno']) for (const [ruta, ancho, alto, movil] of [['/', 1280, 720, false], ['/noticias', 390, 844, true]]) {
  await b.tam(ancho, alto, movil); await b.ir(`${base}${ruta}?efecto=${e}`, 1500);
  const piezas = await b.js('document.querySelectorAll(".tp-pieza").length');
  revisa(e === 'ninguno' ? piezas === 0 : piezas > 0, `${ruta} ${e}: ${piezas} piezas`);
  revisa(await b.js('document.documentElement.scrollWidth') <= ancho, `${ruta} ${e}: sin desborde`);
  if (fotos) await b.foto(`${fotos}/${e}-${movil ? 'celular' : 'computadora'}.png`);
}
for (const [ruta, tipos] of [['/', ['Organization', 'SoftwareApplication']], ['/ayuda', ['FAQPage']], ['/cheka', ['SoftwareApplication', 'FAQPage']]]) {
  const datos = [...(await (await fetch(base + ruta)).text()).matchAll(/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return Array.isArray(j) ? j : j['@graph'] ?? [j]; });
  for (const t of tipos) revisa(datos.some((x) => x['@type'] === t), `${ruta} tiene ${t}`);
  revisa(datos.filter((x) => x['@type'] === 'Organization').every((x) => x.name === 'Nela Apps'), `${ruta}: la única empresa es Nela Apps`);
}
revisa((await (await fetch(`${base}/llms.txt`)).text()).startsWith('# Nela Apps'), 'llms.txt');
revisa(!b.errores.length, `sin errores ${b.errores.join(' ')}`);
b.cerrar(); process.exit(mal ? 1 : 0);
