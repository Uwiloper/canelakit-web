---
name: canelakit-marca
description: Marca de Nela Apps (la empresa, antes Nela Apps) y su relación con Cheka y Tesoro. Úsala antes de diseñar o escribir cualquier pieza de Nela Apps (web, logo, presentación, firma, pie de página), al decidir qué dice la empresa y qué dice cada app, y al elegir colores, letra o ilustraciones.
---

# Nela Apps: marca en una página

La empresa se llamaba CanelaKit. Ese nombre nunca se promocionó: no se menciona al público. Los nombres internos de repos y proyectos se quedan.

**Fuente de verdad:** el documento «Nela Apps: base de la empresa» (https://claude.ai/artifact/HGzGLLtviN99RFm6QfAvQS). Si algo de aquí lo contradice, manda el documento; avisa al usuario de la diferencia.

## Quién es quién
- **Nela Apps** es la empresa peruana; vende un kit de apps para mypes y emprendedores que se conectan entre sí.
- **Cheka** es su primer producto (cobros con voz). Se escribe «Cheka, de Nela Apps». Keka es la voz de Cheka, no de la empresa. Audios: solo la voz de Keka (sus piezas grabadas, como en la app); **la voz Celeste de Cloudflare ya no se usa en nada** (decisión del usuario, 2026-12-23).
- Los módulos que vienen: **Tesoro** (antes «Tesorería»; app aparte como Cheka, decisión del 2026-12-23: cobros a clientes, pagos a trabajadores, cuadre y la Contabilidad que hoy está en el panel de Cheka), **Catálogo**, **Almacén** (productos e insumos) y **Reparto**. Cada uno con un nombre que dice lo que hace. Fuera de la web de Nela Apps (tiendas de apps, redes, la web de cada producto) se acompaña de «de Nela Apps»; dentro de la web de Nela Apps no, porque la página ya es Nela Apps (decisión del usuario, 2026-12-23). En la web, lo que no funciona lleva la etiqueta «En construcción» (decisión del usuario, 2026-12-23).
- **Toda la cuenta es de Nela** (pedido del usuario, 2026-12-25; antes solo Configuración): entrar, crear cuenta, perfil, seguridad, configuración, apariencia, guías, novedades y comunidad llevan su logo, Fredoka en los títulos y botones canela. Sin sesión, fondo blanco, campos crema y un lado celeste con la caja 3D, igual en Cheka y en Tesoro. Dentro del panel, el fondo y las tarjetas son los del tema del dueño, y la barra y el menú siguen siendo de cada app. Novedades y noticias se separan por app, cada una con su logo. La cuenta es una sola: quien se va de una app se va de todas.
- **Todas las apps ocupan el mismo espacio y se mueven igual** (pedido del usuario, 2026-12-23): barra de arriba de 64 px, panel lateral de 256 (80 plegado) debajo, contenido encima con esquina de 26; en el celular, barra de 60, cajón de 304 y accesos flotantes de 68. Entre páginas, los mismos morphs (400 ms; botón que se abre en ventana, 460). De cada app es solo el color. Una app nueva copia estas medidas, y `canelakit/herramientas/mismo-marco.mjs` comprueba que coincidan.
- **Sin abusar de las tarjetas** (pedido del usuario, 2026-12-24): un listado son filas planas, no una tarjeta por fila ni tarjetas dentro de tarjetas. La tarjeta es para un resumen, lo elegido o un formulario.
- **La ayuda guía paso a paso** (mismo pedido): una ventana ilumina cada parte de la pantalla y sale sola la primera vez, como en Cheka. El «?» la vuelve a abrir.
- **La barra de arriba es la misma en todas las apps** (pedido del usuario, 2026-12-24): buscador, pendientes, ojo, claro u oscuro, Tus apps y cuenta. Cambian el color y lo que busca. Para salir dice «Cerrar sesión», en rojo suave, sin el nombre de la app.
- **La cuenta es una sola y es igual en todas las apps** (pedido del usuario, 24-dic): perfil, configuración, guías, novedades y comunidad van al tocar tu nombre, con los mismos nombres, orden e íconos que en Cheka. El panel lateral es solo de módulos.
- **Tesoro es amarillo** (decisión del usuario, 2026-12-25; reemplaza al verde botella): amarillo #FFC52E, suave #FFE08A, campo #FFF1C2, papel #FFFBEF, letra #3D2A00 y rojo ladrillo #B3300F solo para lo que se debe o falta. Encima del amarillo nunca va letra blanca. Paleta clara y oscura: `herramientas/tesoro/colores.css`. Idea: «tu cuaderno de fiados, bien llevado».
- **Las noticias son de Nela: un solo periódico** (decisión del usuario, 2026-12-26; reemplaza a «cada app tiene sus noticias», del 25). Se llama nela noticias y se lee en `nelaapps.com/noticias`. Cada nota lleva la app de la que habla (Cheka, Tesoro o Nela) y un tema: son sus secciones. Diseño de periódico: cabecera grande, líneas canela, una nota principal y dos columnas como máximo; el color de cada app solo marca su sección. Keka comenta solo en las de Cheka. Lo construye `cheka-web` (`src/pages/periodico`) y se escribe en nela admin.
- **Una sola página de error** (2026-12-26): 403, 404, 500 y 503 con la caja 3D en lugar del 0, contador de 10 segundos para volver y «Quedarme aquí». Es la misma en el panel, Tesoro, la web de Cheka, el periódico y la web de Nela.
- «Tesoro» es el nombre de trabajo y está por confirmar en Indecopi (clase 42 sin revisar). «Cuenta» no se puede: está registrada (clase 9). Si Tesoro no pasa, las opciones son «Cuadre» o «Tesorería». Caja chica se queda en Cheka.
- Mientras opere con RUC 10 no se presenta como S.A.C. No se ponen razón social, RUC ni textos legales sin que el usuario los dé.
- En videos y redes de Cheka se habla solo de Cheka, salvo que el usuario diga otra cosa.

## Carácter
Inspirada en Canela, una pitbull «tosca» por fuera y cariñosa en casa. Canela **no se dibuja**: sin perro, patas, huesos ni ramas de canela.
- Tosca → color fuerte, titulares grandes, frases cortas.
- Cariñosa → bordes suaves, colores cálidos, ayuda antes que venta.
- Familiar → acabado de agencia sin verse caro, trato de «tú».
- Idea central: «La tecnología asusta de lejos. La nuestra es de la casa». Nunca se usa «brava»: Canela no lo fue.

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
| Verde | #1DD382 | **Solo Cheka**; nunca en el logo de Nela Apps |

- Letra: Fredoka en titulares, Rubik en textos. En la web van dentro del sitio, no desde Google Fonts.
- Esquinas redondeadas de 16 a 36 px. Nela Apps va en 3D y las pantallas de cada producto van planas. Ilustraciones 3D de acabado plastilina: la caja canela con broches amarillos, las piezas de cada app, monedas con «S/».
- **Logo** (aprobado el 2026-12-25): «nela» con la n que baja y subraya en amarillo #FFD00F. La segunda palabra cambia según el lugar: apps (web), noticias, panel (dueño del negocio) y admin (superadmin); va más delgada y en otro color. Archivos: `public/img/nela-claro.svg` (fondo claro), `nela-oscuro.svg` (fondo oscuro) y `nela-icono.svg`.

## Temporadas (2026-12-26)
Las cinco: Navidad (focos y copos de seis brazos, **nunca puntitos**), Año Nuevo (banderines amarillos y uvas), verano (soles, sandías, sombrillas), San Valentín (corazones) y Fiestas Patrias (banderines y escarapelas). Una guirnalda bajo la cabecera y pocas figuras que caen, sin tapar títulos ni botones. En noticias y en la app, solo la guirnalda. Son las mismas en todas las apps; con «reducir movimiento» queda quieta.

## Direcciones (decisión del 2026-12-22, tarea w-25 de la Ruta Cheka)
`nelaapps.com` empresa · `nelaapps.com/legal` términos, privacidad y Libro de Reclamaciones, de Nela para todas las apps (2026-12-28) · `nelaapps.com/cheka` web de Cheka · `cheka.nelaapps.com` panel con todos los módulos (la cuenta es de Nela) · `tesoro.nelaapps.com` Tesoro · `admin.nelaapps.com` admin. Dominio comprado en Cloudflare el 2026-12-25. Las direcciones anteriores siguen vivas. Todo corre en Cloudflare. **Regla del usuario (2026-12-26): la web pública de cada app va en `nelaapps.com/<app>` (hoy `/cheka`; `/tesoro` y las demás, cuando se construyan) y la app misma en `<app>.nelaapps.com`.**

## Firma
Pies de página: «© {año} Nela Apps · Cheka es un producto de Nela Apps». El id de la app (`com.uwil.cheka`) no se toca sin orden del usuario.
