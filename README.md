# canelakit-web

La web de **Nela Apps**, la empresa dueña de Cheka y Tesoro. El repo y el proyecto de Cloudflare conservan su nombre interno; el nombre CanelaKit no se menciona al público.

- Sale de la maqueta «Web de Nela Apps» (artifact). Una copia vive en `herramientas/paginas/maqueta/`.
- `node herramientas/paginas/armar.mjs` arma las nueve páginas, `estilos.css`, `sitemap.xml` y `robots.txt` dentro de `public/`. **Esos archivos no se editan a mano.**
- A mano: `public/app.js` (menú, caja, voz, pedido, noticias y animaciones), `public/_headers` y `herramientas/paginas/datos.mjs` (dirección, título y descripción de cada página).
- **Publicar**, solo con el sí del usuario: `git push origin main:publicar`. Cloudflare arma y publica lo que llega a la rama `publicar` (Workers › canelakit-web › Builds); subir a `main` no publica. Desde la PC también sirve `npx wrangler deploy`.
- Dirección: https://nelaapps.com (la anterior, canelakit-web.wilmeran12438.workers.dev, sigue viva)

## Páginas

| Dirección | Qué es |
|---|---|
| `/` | Inicio |
| `/apps` | Cheka, Tesoro (prueba abierta para usuarios de Cheka) y las tres en construcción |
| `/llms.txt` | El resumen de Nela para las IA; lo arma `armar.mjs` |
| `/empezar` | Tres pasos para probar Cheka |
| `/nosotros` | La historia |
| `/noticias` | nela noticias: no se arma aquí, la sirve `cheka-web` en esta misma dirección |
| `/ayuda` | Dudas |
| `404.html` | Página no encontrada |

## Cómo se cambia

1. Cambia la maqueta, baja la página y reemplázala en `herramientas/paginas/maqueta/`.
2. Si trae una imagen nueva, `armar.mjs` avisa cuál falta: guárdala en `public/img/` con un nombre que diga qué es y anótala en `imagenes.json` (ruta, ancho, alto).
3. Si trae comportamiento nuevo, pásalo a `public/app.js`: `data-b` cambia atributos, `data-t` textos y `data-on` atiende eventos, siempre con los valores de `renderVals()`.
4. Arma, corre las pruebas y muestra en local.

## Reglas

- **Tesoro está en prueba abierta para usuarios de Cheka** (decisión del usuario, 2026-12-26). Se dice así en toda la web, con «pídela»: todavía se prende a mano por cuenta. Si cambia, se corrige en Inicio, Apps, Ayuda, `armar.mjs`, las notas de `cheka-web` y la entrada del panel y de Tesoro.
- **La web no muestra ningún plan de pago ni cobro futuro** (decisión del usuario, 2026-12-26): ni nombres, ni precios, ni «cuando haya planes». Solo «gratis mientras está en prueba». Vale también para el asistente, las notas y `llms.txt`.
- **Temporadas** (2026-12-26): una sola decoración por fechas para todo Nela. Aquí solo se carga `/cheka/temporada.js`, que vive en `cheka-web`; las fechas y frases se cambian en el admin. Ese archivo se publica primero.
- **Que las IA nos recomienden, además del SEO** (pedido del usuario, 2026-12-26): `llms.txt`, los datos de las apps y las preguntas de Ayuda salen de `armar.mjs`. Una sola empresa: Nela Apps. Solo datos ciertos, también lo que Cheka aún no tiene. La lista de bancos sale de la guía `preguntas-frecuentes.md` de `cheka-web`.
- **Microsoft Clarity, solo con permiso** (pedido del usuario, 2026-12-28): aquí solo se carga `/cheka/clarity.js`, que vive en `cheka-web`, muestra el aviso y mide a quien acepta. Nunca se pega el código suelto. Ese archivo se publica primero. Verlo en local: `?aviso=prueba`.
- Prueba de las dos cosas: `node herramientas/pruebas/temporadas.mjs [dirección] [carpeta-de-fotos]`.

- Todo el texto está en el HTML: se lee sin JavaScript.
- **Las noticias son de Nela: un solo periódico** (decisión del usuario, 2026-12-26; reemplaza a «cada app tiene sus noticias», del 25). Se llama nela noticias y se lee en `nelaapps.com/noticias`. Cada nota lleva la app de la que habla (Cheka, Tesoro o Nela) y un tema: son sus secciones. Diseño de periódico: cabecera grande, líneas canela, una nota principal y dos columnas como máximo; el color de cada app solo marca su sección. Keka comenta solo en las de Cheka. Lo construye `cheka-web` (`src/pages/periodico`) y se escribe en nela admin.
- **Una sola página de error** (2026-12-26): 403, 404, 500 y 503 con la caja 3D en lugar del 0, contador de 10 segundos para volver y «Quedarme aquí». Es la misma en el panel, Tesoro, la web de Cheka, el periódico y la web de Nela.
- La apertura completa se ve una vez por visita y solo en Inicio. La barra nunca entra animada. Se respeta «reducir movimiento».
- Lo que no funciona dice «En construcción». Máximo dos columnas.
- Letras propias (`public/fuentes/`): Fredoka en titulares, Rubik en textos.
- Voz: solo Keka (`public/audio/keka-*.mp3`). Celeste no se usa.
- No se agregan términos, privacidad ni Libro de Reclamaciones sin los datos legales del usuario.

## Velocidad

- **Pantallas bajas** (hasta 800 px de alto; pedido del usuario, 2026-12-26): en 720p y laptops cada bloque entra entero debajo del menú. Las medidas compactas están juntas en `estilos.css`, «Pantallas bajas» (se editan en las maquetas, iguales en todas). Un bloque nuevo se revisa a 1280×585.
- `python herramientas/pruebas/velocidad.py <dirección>` mide cada página como en un celular lento y **falla** si lo principal tarda más de 2,5 s, si la página salta o si pesa más de 450 KB al entrar. Se corre antes de cada publicación.
- Cada equipo baja la imagen del tamaño que muestra. Al agregar o cambiar una imagen: `armar.mjs`, luego `python herramientas/paginas/medir.py <dirección local>` y otra vez `armar.mjs`.
- Cómo se ordenan los datos para crecer: `herramientas/datos/LEEME.md`.

## Íconos e imagen para compartir

`python herramientas/paginas/iconos.py` los saca del logo (`public/img/nela-icono.svg`) y de `herramientas/compartir.html`.

## Direcciones

Dominio comprado en Cloudflare el 2026-12-25. La lista completa de apps, páginas y pasos está en `cheka-panel/docs/9-mapa.md` y `3-tecnica.md` 3.2.0. Falta registrarlo en Google Search Console y enviar el sitemap.

| Dirección | Qué es |
|---|---|
| `nelaapps.com` | Esta web |
| `nelaapps.com/cheka` | La web de Cheka (repo `cheka-web`, que también construye `/noticias` y `/legal`) |
| `nelaapps.com/legal` | Términos, privacidad, Libro de Reclamaciones y promociones de Nela, para todas las apps (desde el 2026-12-28; antes en `/cheka`). Se editan en `cheka-web`, `src/pages/nela-legal` |
| `nelaapps.com/tesoro`, `/catalogo`, `/almacen`, `/reparto` | La web de cada app, cuando exista. Hoy llevan a `/apps` (`public/_redirects`) |
| `tesoro.nelaapps.com` | Tesoro |
| `cheka.nelaapps.com` | El panel de Cheka y la cuenta de Nela |
| `admin.nelaapps.com` | nela admin |

## Tesoro en amarillo

La paleta, la tabla de cambios y el revisor están en `herramientas/tesoro/`. Aplicado en la rama `tesoro-amarillo` de `canelakit` y `cheka-panel`.
