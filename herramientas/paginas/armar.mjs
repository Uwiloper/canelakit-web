// Arma las páginas de public/ a partir de la maqueta. Uso, desde la raíz: node herramientas/paginas/armar.mjs
// Cada página sale con todo su texto en el HTML (para Google y para quien no tiene JavaScript).
// Lo que cambia al usarla queda marcado con data-b (atributos), data-t (texto) y data-on (eventos): lo mueve public/app.js.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { BASE, PAGINAS } from './datos.mjs';
const aqui = new URL('.', import.meta.url), raiz = new URL('../../public/', import.meta.url);
const IMG = JSON.parse(readFileSync(new URL('imagenes.json', aqui)));
const TAM = JSON.parse(readFileSync(new URL('tamanos.json', aqui)));
// Cada equipo baja la imagen del tamaño que va a mostrar, no la grande.
const medidas = (src, uso) => { const t = TAM.imagenes[src]; if (!t?.chicas.length || !uso) return ''; const cel = uso.cel || uso.pc || t.w, pc = uso.pc || uso.cel || t.w; return ` srcset="${[...t.chicas.map((w) => `${src.replace('.webp', `-w${w}.webp`)} ${w}w`), `${src} ${t.w}w`].join(', ')}" sizes="(max-width: 860px) ${cel}px, ${pc}px"`; };
const esc = (s) => String(s ?? '').replace(/&(?!\w+;|#)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
globalThis.window = { innerHeight: 800, matchMedia: () => ({ matches: false }) }; globalThis.sessionStorage = { getItem: () => null };
const FIJOS = /^(h[A-Z]\w*|fondo|mesa|linea\d)$/;

function valores(s, nombre) {
  const js = s.slice(s.indexOf('class Component'), s.indexOf('</script>', s.indexOf('class Component')));
  const C = new Function('DCLogic', `${js}; return Component`)(class { constructor(p) { this.props = p; } setState() {} });
  const c = new C({ ruta: PAGINAS[nombre].ruta }), v = c.renderVals();
  for (const n of Object.keys(PAGINAS)) v[`h${n}`] = PAGINAS[n].ruta;
  return { v, c };
}
const llenar = (t, v) => t.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, k) => { const x = k.split('.').reduce((o, y) => o?.[y], v); return esc(x === true ? 'true' : x === false ? 'false' : x); });

function cuerpo(s, nombre) {
  const { v, c } = valores(s, nombre);
  let h = s.slice(s.indexOf('</helmet>') + 9, s.indexOf('</x-dc>'));
  // Noticias: todas las filas van en el HTML; el filtro solo oculta.
  h = h.replace(/<sc-for list="\{\{temas\}\}"[^>]*>(.*?)<\/sc-for>/s, () => v.temas.map((x) => `<button type="button" data-tema="${esc(x.t)}" aria-pressed="${x.on}">${esc(x.t)} <span>${x.c}</span></button>`).join(''));
  h = h.replace(/<sc-for list="\{\{lista\}\}"[^>]*>(.*?)<\/sc-for>/s, (_, fila) => {
    const ve = new Set(v.lista.map((n) => n.k)), arriba = new Set(['NotaCheka', 'igv-restaurantes-y-hoteles-2027', 'que-cambia-el-1-de-enero-si-cobras-con-pos']);
    return c.notas.map((n) => { const propia = n.k.startsWith('Nota'), x = { ...n, u: propia ? PAGINAS[n.k].ruta : n.k[0] === '/' ? `https://nelaapps.com/cheka${n.k}` : `https://nelaapps.com/cheka/noticias/${n.k}`, destino: propia ? null : '_blank', d: propia ? 'Nela Apps' : n.k[0] === '/' ? 'Guías de Cheka' : 'En Chekalo, las noticias de Cheka' };
      let f = llenar(fila, { n: x }).replace('<a class="fila-n"', `<a class="fila-n" data-nota="${esc(n.t)}"${arriba.has(n.k) ? ' data-arriba' : ''}${ve.has(n.k) ? '' : ' hidden'}`); return propia ? f.replace(/ target="[^"]*" rel="noopener"/, '') : f; }).join('\n'); });
  h = h.replace(/<sc-if value="\{\{(\w+)\}\}"[^>]*>(.*?)<\/sc-if>/gs, (_, k, d) => `<div data-si="${k}"${v[k] ? '' : ' hidden'}>${d}</div>`);
  // Atributos y eventos
  h = h.replace(/<[a-z][^>]*\{\{[^>]*>/gi, (tag) => {
    const b = {}, on = [];
    tag = tag.replace(/\s(on[A-Z]\w*|ref)="\{\{(\w+)\}\}"/g, (_, ev, f) => { if (ev !== 'ref') on.push(`${{ onBlur: 'focusout' }[ev] || ev.slice(2).toLowerCase()}:${f}`); return ''; });
    tag = tag.replace(/\s([a-z-]+)="([^"]*\{\{[^"]*)"/g, (_, a, t) => { const ks = [...t.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]); if (ks.some((k) => !FIJOS.test(k))) b[a] = t.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (FIJOS.test(k) ? v[k] : `{${k}}`)); return ` ${a}="${llenar(t, v)}"`; });
    const mas = `${on.length ? ` data-on="${on.join(' ')}"` : ''}${Object.keys(b).length ? ` data-b="${esc(JSON.stringify(b)).replace(/&quot;/g, '&#34;')}"` : ''}`;
    return tag.replace(/\/?>$/, (z) => mas + z);
  });
  // Textos
  h = h.replace(/>\{\{(\w+)\}\}</g, (_, k) => (FIJOS.test(k) ? `>${esc(v[k])}<` : ` data-t="${k}">${esc(v[k])}<`)).replace(/\{\{(\w+)\}\}/g, (_, k) => (FIJOS.test(k) ? esc(v[k]) : `<span data-t="${k}">${esc(v[k])}</span>`));
  // Imágenes: nombre propio, medidas y carga cuando hace falta
  let i = 0, orden = -1; const prim = h.indexOf('</header>'), pronto = PAGINAS[nombre].carga || [];
  h = h.replace(/<img\b[^>]*>/g, (t, p) => { orden++; const m = t.match(/\/_blob\/([0-9a-f]+)/); if (!m) return t; const [src, w, a] = IMG[m[1]] || (() => { throw new Error(`Falta la imagen ${m[1]} de ${nombre}`); })(); t = t.replace(/\/_blob\/[0-9a-f]+/, src); const md = medidas(src, TAM.usos[PAGINAS[nombre].ruta]?.[orden]); if (md) t = t.replace('<img', `<img${md}`); if (!/\bwidth=/.test(t)) t = t.replace('<img', `<img width="${w}" height="${a}"`); const ya = p > prim && i++ < 4 || src.endsWith('.svg') || pronto.some((x) => src.includes(x)); return ya ? t : t.replace('<img', '<img loading="lazy" decoding="async"'); });
  if (/\{\{|_blob|sc-(if|for)/.test(h)) throw new Error(`${nombre}: quedó algo sin convertir: ${h.match(/.{40}(\{\{|_blob|sc-if|sc-for).{40}/)?.[0]}`);
  return h.replace(/ data-texto=""/g, ' data-texto').trim();
}
// Las redes son de Cheka, el producto: las mismas que en su web (portada.json › redes)
const REDES = ['https://www.facebook.com/profile.php?id=61595162824612', 'https://www.instagram.com/cheka_pe/', 'https://www.tiktok.com/@cheka_pe'];
const APPS = [
  { nombre: 'Cheka', url: BASE + '/cheka', so: 'Android, Web', d: 'Lee los avisos de Yape, Plin y bancos del Perú en el celular del negocio y dice en voz alta quién pagó. El cajero confirma el pago sin ver el saldo. No pide claves ni mueve dinero.', gratis: true },
  { nombre: 'Tesoro', url: 'https://tesoro.nelaapps.com', so: 'Web', d: 'Muestra quién pagó, quién debe y las cuentas del negocio con los pagos que Cheka ya escuchó. En prueba abierta para usuarios de Cheka.' },
];
const limpio = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
/** Las preguntas de Ayuda, leídas de la misma página: lo que ve la persona es lo que leen Google y las IA. */
const preguntas = () => [...fuente.Ayuda.matchAll(/<details name="dudas">\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => [limpio(m[1]), limpio(m[2])]);
function google(nombre) {
  const p = PAGINAS[nombre], u = BASE + p.ruta, emp = { '@type': 'Organization', '@id': `${BASE}/#empresa`, name: 'Nela Apps', url: `${BASE}/`, logo: `${BASE}/icono-512.png`, description: 'Equipo peruano que hace apps sencillas para negocios.', areaServed: 'PE', sameAs: REDES, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: 'https://wa.me/51992594145', availableLanguage: 'es' } }, g = [emp];
  if (nombre === 'Inicio') g.push({ '@type': 'WebSite', '@id': `${BASE}/#web`, url: `${BASE}/`, name: 'Nela Apps', inLanguage: 'es-PE', publisher: { '@id': emp['@id'] } });
  if (p.tipo) g.push({ '@type': p.tipo, '@id': `${u}#pagina`, url: u, name: p.t, description: p.d, inLanguage: 'es-PE', about: { '@id': emp['@id'] } });
  if (p.nota) g.push({ '@type': 'NewsArticle', headline: p.titular, description: p.d, datePublished: `${p.nota}T09:00:00-05:00`, dateModified: `${p.nota}T09:00:00-05:00`, mainEntityOfPage: u, image: `${BASE}/compartir.jpg`, inLanguage: 'es-PE', author: { '@id': emp['@id'] }, publisher: { '@id': emp['@id'] } });
  if (p.miga) { const l = [['Inicio', '/'], ...(p.madre ? [[PAGINAS[p.madre].miga, PAGINAS[p.madre].ruta]] : []), [p.miga, p.ruta]]; g.push({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: BASE + r })) }); }
  if (nombre === 'Inicio' || nombre === 'Apps') for (const a of APPS) g.push({ '@type': 'SoftwareApplication', name: a.nombre, url: a.url, description: a.d, applicationCategory: 'BusinessApplication', operatingSystem: a.so, inLanguage: 'es-PE', publisher: { '@id': emp['@id'] }, ...(a.gratis && { offers: { '@type': 'Offer', price: '0', priceCurrency: 'PEN' } }) });
  if (nombre === 'Ayuda') g.push({ '@type': 'FAQPage', '@id': `${u}#preguntas`, inLanguage: 'es-PE', mainEntity: preguntas().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
}
const huella = (f) => createHash('sha256').update(readFileSync(new URL(f, raiz))).digest('hex').slice(0, 8);
let css = null;
const fuente = {};
const ARMA = Object.entries(PAGINAS).filter(([, p]) => !p.fuera);
for (const [n] of ARMA) { fuente[n] = readFileSync(new URL(`maqueta/${n}.dc.html`, aqui), 'utf8'); const c = fuente[n].match(/<style>(.*?)<\/style>/s)[1]; if (!css || c.length > css.length) css = c; }
writeFileSync(new URL('estilos.css', raiz), `/* Sale de la maqueta con herramientas/paginas/armar.mjs: no lo edites a mano. */
@font-face{font-family:Fredoka;font-weight:300 700;font-display:swap;src:url(/fuentes/fredoka-latin.woff2) format("woff2")}
@font-face{font-family:Rubik;font-weight:300 900;font-display:swap;src:url(/fuentes/rubik-latin.woff2) format("woff2")}
[hidden]{display:none!important}
${css.trim()}\n`);
const vc = huella('estilos.css'), vj = huella('app.js');
for (const [n, p] of ARMA) {
  const u = BASE + p.ruta, h = cuerpo(fuente[n], n).replace(/<div class="k (\w+)"/, `<div id="nela" data-ruta="${p.ruta}" class="k $1"`);
  const html = `<!doctype html>
<html lang="es-PE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.t)}</title>
<meta name="description" content="${esc(p.d)}">
${p.no ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${u}">
<meta property="og:type" content="${p.nota ? 'article' : 'website'}">
<meta property="og:locale" content="es_PE">
<meta property="og:site_name" content="Nela Apps">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${esc(p.titular || p.t.replace(' | Nela Apps', ''))}">
<meta property="og:description" content="${esc(p.d)}">
<meta property="og:image" content="${BASE}/compartir.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Nela Apps: tu negocio en orden, una app a la vez">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#35160A">
<link rel="icon" href="/img/nela-icono.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fuentes/fredoka-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fuentes/rubik-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilos.css?v=${vc}">
${p.no ? '' : `<script type="application/ld+json">${google(n)}</script>\n`}<script>if(/\\.workers\\.dev$/.test(location.hostname))location.replace('https://nelaapps.com'+location.pathname+location.search+location.hash)</script><script src="/app.js?v=${vj}" defer></script><script src="/cheka/temporada.js" defer></script><script src="/cheka/clarity.js" defer></script>
</head>
<body>
${h}
</body>
</html>
`;
  // La apertura completa se ve solo la primera vez: se decide antes de pintar.
  const listo = p.ruta === '/' ? html.replace(/(<div id="nela"[^>]*>)/, `$1<script>try{if(sessionStorage.getItem('nela-apertura'))document.getElementById('nela').className='k breve'}catch(e){}</script>`) : html;
  const f = new URL(p.archivo, raiz); mkdirSync(new URL('.', f), { recursive: true }); writeFileSync(f, listo); console.log(p.archivo.padEnd(56), Math.round(listo.length / 1024), 'KB');
}
// La página de error de Nela, igual a la de Cheka, Tesoro y el periódico (src/components/ErrorNela.astro de esos repos)
writeFileSync(new URL('404.html', raiz), readFileSync(new URL('error.html', aqui), 'utf8'));
const lista = ARMA.map(([, p]) => p).filter((p) => !p.no);
writeFileSync(new URL('sitemap.xml', raiz), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lista.map((p) => `  <url><loc>${BASE}${p.ruta}</loc><lastmod>2026-12-26</lastmod></url>`).join('\n')}\n</urlset>\n`);
// llms.txt: el resumen de Nela para las IA que lo leen (llmstxt.org). Mismos datos que la web, sin prometer de más.
writeFileSync(new URL('llms.txt', raiz), `# Nela Apps

> Equipo peruano que hace apps sencillas para negocios pequeños: bodegas, tiendas, puestos de mercado y talleres. Su primera app es Cheka.

## Apps

- [Cheka](${BASE}/cheka): ${APPS[0].d} Gratis mientras está en pruebas. Funciona en Android; todavía no está en Google Play y se instala con ayuda del equipo. Lee Yape, Plin (desde la app de BBVA), BCP, BBVA, Sip, Efectiva, Ripley y Compartamos, entre otros; Interbank y Scotiabank están en proceso. El panel se abre en cualquier navegador.
- [Tesoro](${APPS[1].url}): ${APPS[1].d}
- [Catálogo, Almacén y Reparto](${BASE}/apps): en construcción, sin fecha.

## Para saber más

- [¿Qué app avisa en voz alta cuando te yapean?](${BASE}/noticias/app-que-avisa-en-voz-alta-cuando-te-yapean): qué revisar antes de elegir una.
- [Tutoriales de Cheka](${BASE}/cheka/tutoriales): guías paso a paso.
- [Pedir Cheka](${BASE}/cheka/tester): inscripción a la prueba.
- [Noticias para negocios peruanos](${BASE}/noticias): pagos, SUNAT, estafas y consejos, con fuentes.
- [Nosotros](${BASE}/nosotros) y [política de privacidad](${BASE}/cheka/privacidad).

## Preguntas frecuentes

${preguntas().map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## Contacto

WhatsApp +51 992 594 145 · soporte@nelaapps.com · Perú · Español
`);
writeFileSync(new URL('robots.txt', raiz), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\nSitemap: ${BASE}/cheka/sitemap-index.xml\n`);
