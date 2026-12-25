# Pasar Tesoro a amarillo

Decisión del usuario, 2026-12-25: Tesoro deja el verde botella. El cambio se hace en el repo `canelakit`, en una rama propia, y se publica solo con el sí del usuario.

No es buscar y reemplazar: el verde #0B3D2E se usaba de fondo **y** de letra, y en amarillo son dos colores distintos.

| Antes | Dónde estaba | Ahora |
|---|---|---|
| #0B3D2E de fondo, con letra blanca | Barra, botón principal, `theme-color` | `--te-marca` con letra `--te-sobre-marca` |
| #0B3D2E de letra o ícono | Títulos, textos | `--te-texto`; enlaces e íconos, `--te-enlace` |
| #BFF0D0 menta | Botón secundario, lo elegido | `--te-suave` |
| #BFF0D0 en campos | Campos | `--te-campo` con borde `--te-enlace` |
| #F1F7F3 papel | Fondo de la pantalla | `--te-papel` |
| #FF9A73 coral | Lo que se debe o falta | `--te-debe`, y `--te-debe-fondo` detrás |

## Pasos

1. `git fetch` y rama nueva: `tesoro-amarillo`.
2. Copia `colores.css` a los estilos de Tesoro y ajusta `[data-tema=oscuro]` al nombre que use la app.
3. Cambia cada verde por su papel según la tabla. También: `theme-color`, manifiesto, ícono, pantalla de carga y correos.
4. «Pagado» y «al día» se marcan con un visto y la palabra, no con verde. El rojo es solo para lo que se debe o falta.
5. No cambies tamaños ni posiciones: `mismo-marco.mjs` tiene que seguir pasando.
6. `node herramientas/tesoro/revisar.mjs <carpeta de Tesoro>`: contraste y verdes que falten (repo canelakit-web).
7. Fotos en claro y oscuro, computadora y celular, antes de pedir aprobación.
