# Herramientas de la web de CanelaKit

Todo lo que se usa para probar la web y hacer sus imágenes vive aquí, no en carpetas temporales, para que funcione igual en las dos computadoras.

Instalar una vez (dentro de `herramientas/`): `npm install`. Las pruebas usan Microsoft Edge sin ventana.

## Ver la web en local

```
cd public && python -m http.server 4370
```

Abre http://localhost:4370. Apágalo al terminar.

## Pruebas (`pruebas/`)

Se corren desde la raíz del repo, con la web prendida en local o contra la dirección publicada.

| Prueba | Qué revisa | Uso |
| --- | --- | --- |
| `prueba.mjs` | Botón Escuchar (voz de Keka), barra del celular, pista «Toca una pieza», demo que avanza sola, menú, desborde y errores | `node herramientas/pruebas/prueba.mjs D:/proyectos/canelakit-web/public` |
| `ciclo.mjs` | Tocar a Cheka 8 veces: las 7 frases y la vuelta, el celular que canta | `node herramientas/pruebas/ciclo.mjs <url> <carpeta>/ciclo` |
| `recorrido.mjs` | Los 5 pasos de la demo (globo e imágenes), logo de Cheka en el menú | `node herramientas/pruebas/recorrido.mjs <url> <carpeta>/r [ancho alto celular]` |
| `secciones.mjs` | Que cada sección entre bajo la barra y su título no quede tapado | `node herramientas/pruebas/secciones.mjs <url> <carpeta> e720 1280 720` |
| `tamanos.mjs` | Cuánto de la caja del inicio se ve al entrar, de monitores a celulares chicos | `node herramientas/pruebas/tamanos.mjs <url> <carpeta> t` |
| `dudas.mjs` | Que las dudas se abran y se cierren | `node herramientas/pruebas/dudas.mjs <url> <carpeta>` |
| `una.mjs` | Una captura de un bloque | `node herramientas/pruebas/una.mjs <url> salida.png ".selector" 1280 720 0 90` |

Antes de publicar, como mínimo: `prueba`, `recorrido` (computadora y celular `390 844 1`), `secciones` en 1280×720 y 1366×768, y `tamanos`. Después de publicar, `recorrido` y `ciclo` contra https://canelakit-web.wilmeran12438.workers.dev.

## Imágenes 3D (`3d/`)

Plastilina con Three.js. Solo lo de CanelaKit va en 3D (la caja, las piezas, los íconos de cada módulo); el logo y las pantallas de cada producto van planos.

- `escena.html`: el logo de Cheka en 3D (burbuja blanca, «chek» verde, «a» azul oscuro) a partir de `logo.svg`.
- `iconos.html`: íconos de módulos. `?modelo=almacen|reparto`, `color` (principal), `c2` (detalles), `c3` (acento: carrete o pin), `gx`/`gy` (giro).
- `exportar.mjs`: renderiza en transparente, recorta y guarda WebP en varios anchos.

```
PAGINA=iconos.html ANCHO=1400 ALTO=1400 node herramientas/3d/exportar.mjs <carpeta> demo-reparto 720,400 "modelo=reparto&gx=0.4&gy=-0.62&color=d9904f&c2=fff0e0&c3=ff6f93"
```

Las imágenes de la demo son cuadradas (720 y 400): si el render sale alargado, se completa a cuadrado con fondo transparente (ffmpeg `pad`). Colores: solo los de la guía de marca.

## Voz (`voz/`)

Solo la voz de Keka; Celeste no se usa en nada.

- Lo mejor: grabar la frase entera con la voz local de Keka (`D:\voz-keka`, en la otra computadora). Suena más natural.
- Si no la tienes: `bash herramientas/voz/armar.sh` une las piezas grabadas de Keka (las de la app). Edita la lista `frases` del archivo. Deja los MP3 en `voz/`; cópialos a `public/audio/` **con un nombre nuevo**, porque Cloudflare guarda los audios 30 días y la gente seguiría oyendo el anterior.

## Imagen para compartir

`compartir.html` arma la imagen que sale al compartir el enlace.
