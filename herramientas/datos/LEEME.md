# Datos: cómo se ordenan para crecer

Propuesta del 2026-12-25, probada en una base de prueba. **No está aplicada**: falta compararla con las migraciones 0001 a 0005 que ya corren en Supabase (repo `canelakit`).

- `propuesta.sql`: los grupos de datos y sus candados.
- `prueba.sh`: crea una base de usar y tirar con 10 000 negocios y 6 millones de cobros, y mide.

## Dónde vive cada dato

| Grupo | Qué guarda | Cuánto crece | Cuánto se guarda |
|---|---|---|---|
| nucleo | Negocios, personas, qué apps usan | Poco | Mientras exista la cuenta |
| cobros | Cada pago recibido | Mucho | Separado por mes |
| tesoro | Clientes, deudas, pagos a trabajadores | Medio | Mientras exista la cuenta |
| contenido | Temas, noticias y páginas de cada web | Poco | Siempre |
| crecimiento | Un renglón por anuncio y día | Poco | Siempre |
| medicion | Resúmenes por día | Medio | Siempre; el detalle de visitas, 90 días |
| sistema | Actividad, reglas, tareas | Medio | Actividad, 2 años (por confirmar) |

## Reglas

1. Cada dato vive en un solo grupo. Otra app lo consulta; no lo copia. La copia de cobros de Cheka a Supabase es la única excepción y tiene llave para no duplicar.
2. Todo dato de un negocio lleva su negocio, y la base impide ver el de otro aunque la app se equivoque.
3. Las listas se piden de 50 en 50 y siguen desde la última vista. Nunca «salta 10 000».
4. Los totales y gráficos se leen del resumen del día, no sumando cobros.
5. La plata va en céntimos. Nada se borra: se anula. Las horas se guardan completas y el día se calcula en hora de Lima.
6. Los temas son una lista cerrada por app. La base rechaza el tema de otra.
7. Un campo o índice nuevo entra con su prueba de velocidad.
8. El panel no trae a todos los negocios al navegador: pide páginas. La vista previa sí los trae porque son de ejemplo.

## Medido (6 millones de cobros, 2 núcleos, datos en memoria)

| Pregunta | Sin orden | Con la propuesta |
|---|---|---|
| Últimos 50 cobros de un negocio | 213 ms | 0,1 ms |
| Total del mes de un negocio | 259 ms | 0,1 ms |
| Cobros por día, 30 días, todos los negocios | 342 ms | 0,05 ms |
| Una página muy atrás de la actividad | 69 ms | 0,04 ms |

Es el tiempo dentro de la base. En la práctica se suma el viaje por internet, que es casi todo. Cada cobro ocupa unos 200 bytes con sus índices.
