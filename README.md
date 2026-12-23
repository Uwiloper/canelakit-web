# canelakit-web

La web de la empresa CanelaKit. Es aparte de la web de Cheka (`cheka-web`), que sigue vendiendo Cheka.

- Sale de la maqueta del artifact «Web de CanelaKit», página «Inicio de CanelaKit».
- Sitio estático, sin compilar: `public/index.html`, `public/app.js` (menú, kit y demo), `public/img/`, `public/fuentes/`.
- Pruebas, imágenes 3D y voz: `herramientas/` (ver `herramientas/README.md`). Reglas de trabajo: `CLAUDE.md` › «Cómo avanzar».
- Se publica en Cloudflare con la misma cuenta del panel, como proyecto aparte: `npx wrangler deploy`.
- Dirección provisional: https://canelakit-web.wilmeran12438.workers.dev (hasta comprar el dominio).

## Reglas de la web

- Imágenes en WEBP, con `width`/`height` y, si se muestran más chicas que su tamaño, una versión chica en `srcset` (`nombre-700.webp`).
- La letra Rubik va dentro del sitio (`public/fuentes/`), no desde Google Fonts.
- **Tesoro** (antes «Tesorería» y, por un día, «Tesoro») es una app aparte de CanelaKit, como Cheka (decisión del usuario, 2026-12-23): quién te pagó, quién te debe, pagos a trabajadores y el cuadre; se lleva Contabilidad del panel de Cheka y Caja chica se queda en Cheka. El nombre está por confirmar en Indecopi. Sus imágenes siguen llamándose `*-clientes.webp`.
- Cada módulo lleva un nombre que dice lo que hace. En esta web no se les pone «de CanelaKit» al lado (la página ya es CanelaKit; decisión del usuario, 2026-12-23): solo el pie dice «Cheka es un producto de CanelaKit». En construcción, en tarjetas chicas bajo «Lo que viene»: Tesoro, Catálogo, Almacén (productos e insumos, sirve también al taller) y Reparto.
- La demo («Un pedido, de principio a fin») recorre las cinco apps: Catálogo (Rosa pide) → Cheka (paga y lo dice en voz alta) → Tesoro (queda a su nombre) → Almacén (se descuenta) → Reparto (sale y avisa por WhatsApp). Cada paso tiene su imagen 3D en `img/demo-*.webp`; si se suma una app, se agrega un botón `data-paso`, una imagen `data-d` y un globo `data-si="vN"` con el mismo número.
- CanelaKit se dibuja en 3D de plastilina (la caja, las piezas, los íconos de cada módulo); las pantallas de cada producto van planas. Los íconos 3D nuevos salen de una escena de three.js (`app-almacen`, `app-reparto`).
- `cheka-celular.webp` es la maqueta del celular de la web de Cheka.
- Voz: solo **Keka**. Los audios `public/audio/keka-*.mp3` se arman uniendo sus piezas grabadas (las mismas que usa la app, del Worker `voz-keka-cheka`: p. ej. `q/juan-yapeo` + `s/25`). **No se usa la voz Celeste de Cloudflare en nada.** Las monedas son sonidos de la web de Cheka.
- No se agregan términos, privacidad ni Libro de Reclamaciones sin la razón social y el RUC de CanelaKit.

## SEO (revisado 2026-12-23 con Lighthouse 12)

Celular y computadora: rendimiento 97, accesibilidad 100, buenas prácticas 100, SEO 100.

Tiene: título y descripción, `canonical`, Open Graph con `compartir.jpg` (1200×630), datos estructurados
(Organization, WebSite y la app Cheka), `robots.txt`, `sitemap.xml`, íconos, manifiesto, `lang="es-PE"`,
cabeceras de seguridad y caché (`public/_headers`) y página 404 con `noindex`.

La imagen para compartir se vuelve a sacar abriendo `herramientas/compartir.html` con Edge sin pantalla:

```
msedge --headless=new --window-size=1200,630 --screenshot=compartir.png herramientas/compartir.html
```

## Al comprar el dominio

Cambiar `https://canelakit-web.wilmeran12438.workers.dev` por el dominio en: `public/index.html`
(canonical, og:url, og:image y datos estructurados), `public/robots.txt` y `public/sitemap.xml`.
Luego: conectar el dominio en Cloudflare, registrarlo en Google Search Console y enviar el sitemap.

| Dirección | Qué es |
|---|---|
| `canelakit.com` | Esta web |
| `cheka.canelakit.com` | La web de Cheka |
| `app.canelakit.com` | El panel: una cuenta y adentro los módulos |
| `admin.canelakit.com` | El admin |
