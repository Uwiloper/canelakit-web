-- Volumen inventado para probar: 10 000 negocios y 6 millones de cobros en un año.
insert into nucleo.app values ('cheka','Cheka',true),('tesoro','Tesoro',false),('nela','Nela Apps',true);
insert into nucleo.negocio (cuenta,nombre,rubro,ciudad,creado,ultimo) select 'u'||i,(array['Bodega','Polos','Menú','Librería'])[1+i%4]||' '||i,(array['Bodega','Ropa','Comida','Librería'])[1+i%4],(array['Lima','Arequipa','Trujillo'])[1+i%3],'2026-01-01'::timestamptz+i*interval '50 min','2026-12-31'::timestamptz-(i%90)*interval '1 day' from generate_series(1,10000) i;
do $$ begin for m in 0..11 loop execute format('create table cobros.pago_%s partition of cobros.pago for values from (%L) to (%L)', to_char('2026-01-01'::date+m*interval '1 month','YYYY_MM'),'2026-01-01'::date+m*interval '1 month','2026-01-01'::date+(m+1)*interval '1 month'); end loop; end $$;
create table public.sin_orden as select 1+(random()*9999)::int as negocio_id,'2026-01-01'::timestamptz+random()*interval '364 days' as fecha,md5(i::text) as id,100+(random()*9000)::int as centimos,(i%4)::smallint as medio,'Cliente '||(i%5000) as pagador from generate_series(1,6000000) i;
insert into cobros.pago select negocio_id,fecha,id,centimos,medio,pagador from public.sin_orden;
insert into medicion.negocio_dia select negocio_id,(fecha at time zone 'America/Lima')::date,count(*),sum(centimos) from cobros.pago group by 1,2;
insert into medicion.total_dia select dia,'cobros',sum(cobros) from medicion.negocio_dia group by 1;
insert into sistema.actividad (cuando,quien,area,que) select '2026-01-01'::timestamptz+i*interval '1 min','Uwil','Contenido','Cambio '||i from generate_series(1,500000) i;
create role app_negocio; grant usage on schema cobros,medicion to app_negocio; grant select on all tables in schema cobros,medicion to app_negocio;
analyze;
