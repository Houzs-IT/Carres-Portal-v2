-- Carres engine database: each delivery region can have a default lorry, and every order in that region starts with
-- it (owner, 11 Dec 2026: "Delivery region 我要可以 set default transport 的车牌，然后全部 default 给那个人，我再自己更改").
--
-- WHY. A lorry is chosen per order on Delivery Planning (scm.carres_so_crew_plan, migration 2015). With one 3PL per
-- region that is the same pick on every row; the region now says it once, and the 3PL sees those orders on its own
-- Deliveries page because the lorry is its own.
--
-- WHAT.
--   1 scm.carres_region_default_lorry: one row per region CODE that has a default lorry (the board groups regions
--     by code: lib/delivery-board-regions.ts dedupes the same code across companies). Removing the default deletes
--     the row; orders already filled keep their lorry. An order belongs to its primary region, the first one its
--     state maps to, as on the board (primaryRegion in lib/delivery-board-so-rows.ts).
--   2 scm.carres_so_lorry_defaulted: one row per Sales Order the default was ever written to, so the fill happens
--     once per order. A lorry staff change or clear afterwards is never put back, even when clearing it deletes the
--     plan row. Deleted with its Sales Order.
--   3 Row level security ON with no policy; anon and authenticated lose their grants. The Worker (scm_engine) is
--     the only reader and writer (scripts/carres-db/engine-owns-all.sql runs after every apply).
--
-- The fill itself is code (src/carres/region-default-lorry.ts): it runs when a default is saved and on the 15-minute
-- schedule, and only touches an order with no live delivery order and no plan row.
--
-- RE-RUN: safe; every statement is "if not exists". No row count is asserted.
-- REVERSAL: drop table scm.carres_so_lorry_defaulted; drop table scm.carres_region_default_lorry.

do $guard$ begin
  if not exists (select 1 from public.companies where code = 'HOUZS') then
    raise exception 'Carres region default lorry: the engine company (code HOUZS) is missing; nothing was changed';
  end if;
end $guard$;

-- 1 . The default per region
create table if not exists scm.carres_region_default_lorry (
  region_code text primary key check (region_code = upper(region_code) and region_code <> ''),
  lorry_id   uuid not null references scm.lorries (id) on delete cascade,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

-- 2 . The orders it was written to, once each
create table if not exists scm.carres_so_lorry_defaulted (
  so_doc_no  text primary key references scm.mfg_sales_orders (doc_no) on delete cascade on update cascade,
  region_code text,
  lorry_id   uuid,
  filled_at  timestamptz not null default now()
);

-- 3 . Locked to the Worker
alter table scm.carres_region_default_lorry enable row level security;
alter table scm.carres_so_lorry_defaulted enable row level security;
revoke all on scm.carres_region_default_lorry from public;
revoke all on scm.carres_so_lorry_defaulted from public;
do $grants$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on scm.carres_region_default_lorry from anon';
    execute 'revoke all on scm.carres_so_lorry_defaulted from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on scm.carres_region_default_lorry from authenticated';
    execute 'revoke all on scm.carres_so_lorry_defaulted from authenticated';
  end if;
end $grants$;
