-- PROPUESTA para ordenar los datos de Nela Apps. No es una migración: antes hay que compararla con las 0001 a 0005 que ya corren en Supabase.
-- Reglas: cada dato vive en un solo grupo; todo dato de un negocio lleva negocio_id; la plata va en céntimos; nada se borra, se anula.
create schema nucleo; create schema cobros; create schema tesoro; create schema contenido; create schema crecimiento; create schema medicion; create schema sistema;

-- NÚCLEO: quién es quién. Pequeño y muy consultado. Todas las apps lo comparten.
create table nucleo.negocio (id int generated always as identity primary key, cuenta text not null unique, nombre text not null check (length(nombre) between 2 and 60), rubro text not null, ciudad text not null, zona text not null default 'America/Lima', estado text not null default 'activo' check (estado in ('activo','suspendido','baja')), creado timestamptz not null default now(), ultimo timestamptz);
create index on nucleo.negocio (creado desc, id desc); create index on nucleo.negocio (ultimo); create index on nucleo.negocio (rubro, id);
create table nucleo.app (clave text primary key, nombre text not null, abierta boolean not null default false);
create table nucleo.negocio_app (negocio_id int not null references nucleo.negocio, app text not null references nucleo.app, desde timestamptz not null default now(), hasta timestamptz, primary key (negocio_id, app)); create index on nucleo.negocio_app (app, hasta);
create table nucleo.persona (id int generated always as identity primary key, negocio_id int not null references nucleo.negocio, nombre text not null, rol text not null check (rol in ('dueno','caja','contador')), unique (negocio_id, id));

-- COBROS: lo que más crece. Solo se agrega. La llave empieza por el negocio y la fecha, que es como se pregunta siempre.
create table cobros.pago (negocio_id int not null, fecha timestamptz not null, id text not null, centimos int not null check (centimos > 0), medio smallint not null, pagador text, anulado timestamptz, primary key (negocio_id, fecha, id)) partition by range (fecha);

-- TESORO: solo lo de Tesoro. Apunta a los pagos; no los copia.
create table tesoro.cliente (id int generated always as identity primary key, negocio_id int not null, nombre text not null, celular text, unique (negocio_id, id)); create index on tesoro.cliente (negocio_id, lower(nombre));
create table tesoro.deuda (id bigint generated always as identity primary key, negocio_id int not null, cliente_id int not null, centimos int not null check (centimos > 0), saldo int not null check (saldo between 0 and centimos), vence date not null, foreign key (negocio_id, cliente_id) references tesoro.cliente (negocio_id, id)); create index on tesoro.deuda (negocio_id, vence) where saldo > 0;

-- CONTENIDO: cada web con sus temas y sus noticias. La base impide que una noticia use el tema de otra app.
create table contenido.tema (sitio text not null references nucleo.app, clave text not null, nombre text not null, orden smallint not null, primary key (sitio, clave));
create table contenido.noticia (id int generated always as identity primary key, sitio text not null, tema text not null, ruta text not null check (ruta ~ '^[a-z0-9-]{3,80}$'), titular text not null check (length(titular) between 10 and 75), resumen text not null, cuerpo text not null, fuente text check (fuente ~ '^https://'), publicada timestamptz, foreign key (sitio, tema) references contenido.tema (sitio, clave), unique (sitio, ruta), check (publicada is null or fuente is not null));
create index on contenido.noticia (sitio, publicada desc, id desc) where publicada is not null; create index on contenido.noticia (sitio, tema, publicada desc) where publicada is not null;

-- CRECIMIENTO: un renglón por anuncio y día, nunca por toque.
create table crecimiento.anuncio_dia (dia date not null, anuncio text not null, canal text not null, gasto int not null, vistas int not null, toques int not null, registros int not null, primary key (anuncio, dia));

-- MEDICIÓN: el detalle se guarda poco tiempo; el resumen, para siempre. Las pantallas leen el resumen.
create table medicion.negocio_dia (negocio_id int not null, dia date not null, cobros int not null, centimos bigint not null, primary key (negocio_id, dia)); create index on medicion.negocio_dia (dia) include (cobros);
create table medicion.total_dia (dia date not null, metrica text not null, valor bigint not null, primary key (metrica, dia));

-- SISTEMA: quién hizo qué. No se edita.
create table sistema.actividad (id bigint generated always as identity primary key, cuando timestamptz not null default now(), quien text not null, area text not null, que text not null, negocio_id int); create index on sistema.actividad (cuando desc, id desc); create index on sistema.actividad (area, cuando desc);

-- Un negocio solo ve lo suyo, aunque la app se equivoque.
alter table cobros.pago enable row level security; alter table tesoro.deuda enable row level security; alter table tesoro.cliente enable row level security; alter table medicion.negocio_dia enable row level security;
create policy propio on cobros.pago using (negocio_id = (select nullif(current_setting('app.negocio', true), '')::int)); create policy propio on tesoro.deuda using (negocio_id = (select nullif(current_setting('app.negocio', true), '')::int));
create policy propio on tesoro.cliente using (negocio_id = (select nullif(current_setting('app.negocio', true), '')::int)); create policy propio on medicion.negocio_dia using (negocio_id = (select nullif(current_setting('app.negocio', true), '')::int));
