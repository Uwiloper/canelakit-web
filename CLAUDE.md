# canelakit-web

Web de la empresa Nela Apps (antes CanelaKit; ese nombre no se menciona al público). Antes de diseñar o escribir, lee la skill `canelakit-marca` (`.claude/skills/canelakit-marca/SKILL.md`); las reglas técnicas, el SEO y los pasos para el dominio están en `README.md`; las pruebas y las imágenes, en `herramientas/README.md`.

- `public/*.html` y `estilos.css` se arman con `node herramientas/paginas/armar.mjs`: no se editan a mano.
- Sitio estático en `public/`, se publica con `git push origin main:publicar` (Cloudflare lo toma de ahí) o `npx wrangler deploy`. Dirección: https://nelaapps.com (la anterior, canelakit-web.wilmeran12438.workers.dev, sigue viva)
- Responder al usuario en español, sin tecnicismos.

## Cómo avanzar (reglas del usuario, 2026-12-23)

1. **Primero mira GitHub.** El usuario trabaja en dos computadoras. Antes de tocar un repo (este, `cheka-web`, el panel o la app), `git fetch` y compara con `origin`. Si GitHub va adelante, trae eso primero y lee sus commits: puede que el pedido ya esté hecho (pasó con la voz de Keka en la web de Cheka). Nunca rehacer encima de algo más nuevo.
2. **Una rama por pedido**, con nombre que diga qué es. Se muestra en local (`npx wrangler dev --port 4370`) y a `main` solo entra con el «dale» o «publícalo» del usuario.
3. **Probar antes y después.** Antes de pedir aprobación: las pruebas de `herramientas/pruebas` (computadora, 720p y celular). Después de publicar: las mismas contra la dirección real. Si algo falla, se dice con el resultado.
4. **Nada importante en carpetas temporales.** Scripts, escenas 3D y pruebas van a `herramientas/`; la carpeta temporal de cada sesión se borra.
5. **Documentar al cerrar**, en el mismo commit o justo después:
   - `README.md`: qué tiene la web hoy y cómo se cambia.
   - La guía de marca (skill `canelakit-marca`) si cambió una regla de marca.
   - Artifact «Nela Apps: base de la empresa» si cambió un producto o una regla.
   - Artifact «Nela Apps: auditoría de la web e ideas de apps»: tachar lo hecho y anotar lo que queda.
6. **Menos texto.** La página ya es Nela Apps: sin «de Nela Apps» junto a cada app (solo en el pie). Lo que aún no funciona va chico y con «En construcción».
7. **Voz solo de Keka.** Celeste no se usa en nada. Frases enteras con la voz local de Keka cuando se pueda; si no, piezas (`herramientas/voz`) y archivo con nombre nuevo.
8. **3D para Nela Apps, plano para cada producto.** Imágenes nuevas con `herramientas/3d` y los colores de la guía; Canela nunca se dibuja.
