#!/bin/bash
# Prueba la propuesta en una base de usar y tirar. Uso: bash herramientas/datos/prueba.sh   (Linux con PostgreSQL 16)
set -e; B=/usr/lib/postgresql/16/bin; T=$(mktemp -d); A=$(cd "$(dirname "$0")" && pwd); cp "$A"/*.sql "$T"; chown -R postgres "$T"; S="$T/s"; mkdir "$S"; chown postgres "$S"
R() { su postgres -c "$1"; }; trap 'R "$B/pg_ctl -D $T/d -m immediate stop >/dev/null" || true; rm -rf "$T"' EXIT
R "$B/initdb -D $T/d -E UTF8 --locale=C.UTF-8 >/dev/null; $B/pg_ctl -D $T/d -o \"-k $S -c listen_addresses='' -c shared_buffers=256MB -c max_wal_size=4GB -c fsync=off -c jit=off\" -w start >/dev/null"
P="$B/psql -h $S -v ON_ERROR_STOP=1 -qAt"; R "$P -f $T/propuesta.sql"; time R "$P -f $T/carga.sql"
M() { local n=$1 q=$2 pre=$3; R "$P" <<< "$pre $q; $q; $q; explain (analyze, summary) $q;" | grep 'Execution Time' | awk -v n="$n" '{print n": "$3" ms"}'; }
U="set role app_negocio; set app.negocio='4321';"; D="fecha>='2026-12-01' and fecha<'2027-01-01'"
echo "— Dueño: sus últimos 50 cobros"; M "  sin orden" "select * from public.sin_orden where negocio_id=4321 order by fecha desc limit 50"; M "  ordenado, con aislamiento" "select * from cobros.pago where $D order by fecha desc,id desc limit 50" "$U"
echo "— Dueño: total del mes"; M "  sin orden" "select sum(centimos) from public.sin_orden where negocio_id=4321 and $D"; M "  resumen" "select sum(centimos) from medicion.negocio_dia where dia>='2026-12-01'" "$U"
echo "— Admin: cobros leídos por día, 30 días"; M "  sin orden" "select fecha::date,count(*) from public.sin_orden where fecha>='2026-12-01' group by 1"; M "  resumen" "select dia,valor from medicion.total_dia where metrica='cobros' and dia>='2026-12-01'"
echo "— Admin: página 9 000 de la actividad"; M "  saltando" "select * from sistema.actividad order by cuando desc,id desc offset 450000 limit 50"; M "  desde la última vista" "select * from sistema.actividad where (cuando,id)<('2026-02-04 16:00+00',50000) order by cuando desc,id desc limit 50"
echo "— Admin: 50 negocios de un rubro"; M "  ordenado" "select * from nucleo.negocio where rubro='Ropa' order by id limit 50"
echo "— Tamaño"; R "$P" <<< "select '  cobros: '||pg_size_pretty(sum(pg_total_relation_size(inhrelid)))||', '||round(sum(pg_total_relation_size(inhrelid))/6000000)||' bytes por cobro' from pg_inherits where inhparent='cobros.pago'::regclass; select '  resumen por negocio y día: '||pg_size_pretty(pg_total_relation_size('medicion.negocio_dia'));"
echo "— Aislamiento"; R "$P" <<< "$U select '  negocios que ve: '||count(distinct negocio_id) from cobros.pago; reset app.negocio; select '  sin identificarse ve: '||count(*) from cobros.pago;"
echo "— Noticias"; R "$P" <<< "insert into contenido.tema values ('cheka','estafas','Estafas',1),('tesoro','cuadre','Tu cuadre',1);"; R "$P" <<< "insert into contenido.noticia (sitio,tema,ruta,titular,resumen,cuerpo) values ('tesoro','estafas','x-y-z','Un titular de prueba','r','c');" 2>&1 | grep -q 'violates foreign key' && echo "  la base rechaza un tema de otra app"
