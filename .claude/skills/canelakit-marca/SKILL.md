---
name: canelakit-marca
description: Marca de CanelaKit (la empresa) y su relación con Cheka (el producto). Úsala antes de diseñar o escribir cualquier pieza de CanelaKit (web, logo, presentación, firma, pie de página), al decidir qué dice CanelaKit y qué dice Cheka, y al elegir colores, letra o ilustraciones.
---

# CanelaKit: marca en una página

**Fuente de verdad:** el documento «CanelaKit: base de la empresa» (https://claude.ai/artifact/HGzGLLtviN99RFm6QfAvQS). Si algo de aquí lo contradice, manda el documento; avisa al usuario de la diferencia.

## Quién es quién
- **CanelaKit** es la empresa peruana; vende un kit de apps para mypes y emprendedores que se conectan entre sí.
- **Cheka** es su primer producto (cobros con voz). Se escribe «Cheka, de CanelaKit». Keka es la voz de Cheka, no de la empresa. Audios: solo la voz de Keka (sus piezas grabadas, como en la app); **la voz Celeste de Cloudflare ya no se usa en nada** (decisión del usuario, 2026-12-23).
- Los módulos que vienen: **Tesoro** (antes «Tesorería»; app aparte como Cheka, decisión del 2026-12-23: cobros a clientes, pagos a trabajadores, cuadre y la Contabilidad que hoy está en el panel de Cheka), **Catálogo**, **Almacén** (productos e insumos) y **Reparto**. Cada uno con un nombre que dice lo que hace. Fuera de la web de CanelaKit (tiendas de apps, redes, la web de cada producto) se acompaña de «de CanelaKit»; dentro de la web de CanelaKit no, porque la página ya es CanelaKit (decisión del usuario, 2026-12-23). En la web, lo que no funciona lleva la etiqueta «En construcción» (decisión del usuario, 2026-12-23).
- **La Configuración general es de CanelaKit** (pedido del usuario, 2026-12-23): solo el contenido de Configuración, en el panel de Cheka, lleva ese estilo: tarjeta celeste con la caja 3D, Rubik, botones canela e íconos amarillos y celestes. El fondo y las tarjetas son los del tema del dueño (blanco u oscuro), nunca crema, para que el cambio no sea brusco. La barra y el panel siguen con los colores de Cheka. La cuenta es una sola: quien se va de una app se va de todas.
- **Todas las apps ocupan el mismo espacio y se mueven igual** (pedido del usuario, 2026-12-23): barra de arriba de 64 px, panel lateral de 256 (80 plegado) debajo, contenido encima con esquina de 26; en el celular, barra de 60, cajón de 304 y accesos flotantes de 68. Entre páginas, los mismos morphs (400 ms; botón que se abre en ventana, 460). De cada app es solo el color. Una app nueva copia estas medidas, y `canelakit/herramientas/mismo-marco.mjs` comprueba que coincidan.
- **Sin abusar de las tarjetas** (pedido del usuario, 2026-12-24): un listado son filas planas, no una tarjeta por fila ni tarjetas dentro de tarjetas. La tarjeta es para un resumen, lo elegido o un formulario.
- **La ayuda guía paso a paso** (mismo pedido): una ventana ilumina cada parte de la pantalla y sale sola la primera vez, como en Cheka. El «?» la vuelve a abrir.
- **La barra de arriba es la misma en todas las apps** (pedido del usuario, 2026-12-24): buscador, pendientes, ojo, claro u oscuro, Tus apps y cuenta. Cambian el color y lo que busca. Para salir dice «Cerrar sesión», en rojo suave, sin el nombre de la app.
- **La cuenta es una sola y es igual en todas las apps** (pedido del usuario, 24-dic): perfil, configuración, guías, novedades y comunidad van al tocar tu nombre, con los mismos nombres, orden e íconos que en Cheka. El panel lateral es solo de módulos.
- Tesoro tiene colores propios (aprobados el 2026-12-23): verde botella #0B3D2E, menta #BFF0D0, papel #F1F7F3 y coral #FF9A73 solo para lo que se debe o falta. No usa los de CanelaKit. Idea: «tu cuaderno de fiados, bien llevado».
- «Tesoro» es el nombre de trabajo y está por confirmar en Indecopi (clase 42 sin revisar). «Cuenta» no se puede: está registrada (clase 9). Si Tesoro no pasa, las opciones son «Cuadre» o «Tesorería». Caja chica se queda en Cheka.
- Mientras opere con RUC 10 no se presenta como S.A.C. No se ponen razón social, RUC ni textos legales sin que el usuario los dé.
- En videos y redes de Cheka se habla solo de Cheka, salvo que el usuario diga otra cosa.

## Carácter
Inspirada en Canela, una pitbull «tosca» por fuera y cariñosa en casa. Canela **no se dibuja**: sin perro, patas, huesos ni ramas de canela.
- Tosca → color fuerte, titulares grandes, frases cortas.
- Cariñosa → bordes suaves, colores cálidos, ayuda antes que venta.
- Familiar → acabado de agencia sin verse caro, trato de «tú».
- Idea central: «La tecnología parece brava. La nuestra es de la casa».

## Diseño (lo que ya usa la web publicada)
| Color | Hex | Uso |
|---|---|---|
| Canela oscura | #35160A | Titulares, botones, texto; logo a una tinta |
| Canela | #8F3413 | Acentos |
| Canela tostada | #6B2A12 / #7A2B0F | Relieves |
| Crema | #FFE9D6 | Fondos |
| Amarillo | #FFC52E | Detalles (broches, monedas) |
| Celeste | #BFE3FF | Fondo del inicio |
| Rosado | #FFC4D0 | Catálogo |
| Verde | #1DD382 | **Solo Cheka**; nunca en el logo de CanelaKit |

- Letra: Rubik 700 en titulares y marca (espaciado −0,04 a −0,055 em), Rubik 600 en textos. En la web va dentro del sitio, no desde Google Fonts.
- Esquinas redondeadas de 16 a 36 px. CanelaKit va en 3D y las pantallas de cada producto van planas. Ilustraciones 3D de acabado plastilina: la caja canela con broches amarillos, las piezas de cada app, monedas con «S/».
- **Logo: todavía no existe.** Hasta entonces, la palabra «CanelaKit» en Rubik 700. Guía: firme y suave a la vez, legible a 32 px, a una tinta, distinto de la burbuja verde de Cheka. Ideas en el documento: la caja de frente, tres piezas que encajan, la «K» como broche.

## Direcciones (decisión del 2026-12-22, tarea w-25 de la Ruta Cheka)
`canelakit.com` empresa · `cheka.canelakit.com` web de Cheka · `app.canelakit.com` panel con todos los módulos · `admin.canelakit.com` admin. Mientras no haya dominio: https://canelakit-web.wilmeran12438.workers.dev. Todo en Cloudflare (misma cuenta).

## Firma
Pies de página: «© {año} CanelaKit · Cheka es un producto de CanelaKit». El id de la app (`com.uwil.cheka`) no se toca sin orden del usuario.
