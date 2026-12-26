# Herramientas de la web de Nela Apps

Todo lo que se usa para probar la web y hacer sus imágenes vive aquí, no en carpetas temporales, para que funcione igual en las dos computadoras.

Instalar una vez (dentro de `herramientas/`): `npm install`. Sirve para las imágenes 3D.

## Páginas (`paginas/`)

`armar.mjs` arma la web desde la maqueta; `datos.mjs` tiene los títulos y direcciones; `iconos.py` saca los íconos y la imagen para compartir. Ver el `README.md` de la raíz.

## Ver la web en local

Con las direcciones reales y comprimida: `python herramientas/pruebas/servir.py`, desde la raíz (http://localhost:4370). Apágalo al terminar.

## Pruebas (`pruebas/`)

`node herramientas/pruebas/temporadas.mjs [dirección] [carpeta-de-fotos]`: las cinco temporadas, los datos para buscadores e IA y `llms.txt` (usa Chrome, sin instalar nada).

`python herramientas/pruebas/paginas.py <dirección> [carpeta-de-fotos]` (una vez: `pip install playwright` y `playwright install chromium`).

En 1280×585 y 1366×633 (720p y laptop con la barra del navegador) comprueba que cada bloque entre entero en la pantalla. Recorre las nueve páginas en 1280×900, 1280×720, 390 y 320 px: errores, enlaces, anclas, imágenes, descripciones, desbordes, títulos y que no se nombre CanelaKit. También prueba el menú, los cinco pasos del pedido, Escuchar, los temas de Noticias, que la apertura no se repita y que se lea sin JavaScript. Se corre antes de pedir aprobación y otra vez contra la dirección publicada.

## Imágenes 3D (`3d/`)

Plastilina con Three.js. Solo lo de Nela Apps va en 3D (la caja, las piezas, los íconos de cada módulo); el logo y las pantallas de cada producto van planos.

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
