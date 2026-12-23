# canelakit-web

La web de la empresa CanelaKit. Es aparte de la web de Cheka (`cheka-web`), que sigue vendiendo Cheka.

- Sale de la maqueta del artifact «Web de CanelaKit», página «Inicio de CanelaKit».
- Es un sitio estático: `public/index.html`, `public/app.js` (menú, kit y demo) y `public/img/`.
- Se publica en Cloudflare con la misma cuenta del panel: `npx wrangler deploy`.
- Dirección provisional: `canelakit-web.<subdominio>.workers.dev`, hasta comprar el dominio.

## Dominios (cuando se compre)

| Dirección | Qué es |
|---|---|
| `canelakit.com` | Esta web |
| `cheka.canelakit.com` | La web de Cheka |
| `app.canelakit.com` | El panel: una cuenta y adentro los módulos |
| `admin.canelakit.com` | El admin |

## Falta

- Términos, privacidad y Libro de Reclamaciones de CanelaKit (necesitan la razón social y el RUC).
- El texto de «Tesorería» se mantiene como en la maqueta; en la arquitectura nueva pasa a ser «Clientes y cuentas por cobrar» dentro de Cheka.
