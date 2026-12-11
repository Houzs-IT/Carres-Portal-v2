-- Carres only. The Delivery Order opens by itself 2 days before the delivery date (owner, 11 Dec 2026).
--
-- One row per Sales Order the automatic job has looked at, for the delivery date it looked at it for:
--   result = 'opening'  the job holds it right now (a claim, so the 15-minute run and the date-save trigger never
--                       open two Delivery Orders for one order)
--            'opened'   the job opened a Delivery Order for this date. It never opens another for the SAME date, so a
--                       Delivery Order a person cancels stays cancelled. A new delivery date may open one again.
--            'waiting'  it could not open one yet (goods not ready, short stock, sofa set incomplete...); `reason` is
--                       the refusal the Delivery Order door gave, and the next run tries again.
-- Nothing else reads or writes this table: it is the job's own memory, not a second record of the Delivery Order.
--
-- Re-run safe. Reversal:
--   drop table if exists scm.carres_auto_do;

create table if not exists scm.carres_auto_do (
  so_doc_no     text primary key references scm.mfg_sales_orders (doc_no) on delete cascade on update cascade,
  delivery_date date not null,
  result        text not null check (result in ('opening', 'opened', 'waiting')),
  reason        text,
  do_id         uuid,
  do_number     text,
  tried_at      timestamptz not null default now()
);

alter table scm.carres_auto_do enable row level security;
revoke all on scm.carres_auto_do from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then execute 'revoke all on scm.carres_auto_do from anon'; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then execute 'revoke all on scm.carres_auto_do from authenticated'; end if;
end $$;
