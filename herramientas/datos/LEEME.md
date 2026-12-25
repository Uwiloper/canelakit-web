# Datos: cómo se ordenan para crecer

La base de Tesoro (repo `canelakit`, `supabase/migraciones`) ya sigue estas reglas. El 2026-12-25 se probó tal como está, con 10 000 negocios y 6 millones de pagos inventados, y **no hace falta rehacerla**. La propuesta aparte que había aquí se retiró.

## Medido en la base real (sus migraciones, datos inventados, 2 núcleos)

| Pregunta | Negocio normal (590 pagos) | Negocio enorme (100 000 pagos) |
|---|---|---|
| Últimos 50 pagos | 0,1 ms | 0,1 ms |
| El mes en Contabilidad | 0,1 ms | 12 ms |
| Saldo de cada cliente | 0,1 ms | 11 ms |
| Por cobrar | 0,1 ms | 28 ms |
| Pagos sin nombre, contarlos todos | 0,9 ms | 914 ms |

Cada pago ocupa unos 440 bytes con sus índices. En los 500 MB del plan gratis entra cerca de un millón, menos lo demás.

## Qué hacer y cuándo

- **Ahora:** nada más que el respaldo y el latido (README de `canelakit`).
- **Cuando un negocio pase de 20 000 pagos:** «sin nombre» se cuenta por fechas y no entero. Es lo único que se pone lento.
- **Al pasar de unos 10 millones de pagos en total:** separar los pagos por mes.
- **nela admin:** pedir las listas de 50 en 50 y leer totales de un resumen por día. La vista previa trae todo porque son de ejemplo.

## Reglas

1. Cada dato vive en una sola app; otra lo consulta. La copia de pagos de Cheka es la única excepción y no se duplica.
2. Todo lleva su negocio y la base impide ver el de otro.
3. La plata va en céntimos. Nada se borra: se anula.
4. Los temas de noticias son una lista cerrada por app.
5. Un campo o índice nuevo entra con su prueba de velocidad.
