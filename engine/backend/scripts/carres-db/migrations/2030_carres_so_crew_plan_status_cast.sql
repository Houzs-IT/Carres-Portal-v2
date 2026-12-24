-- Carres engine database: FIX — every Delivery Order with a Sales Order failed to save (24 Dec 2026).
--
-- WHAT BROKE. 2015_carres_so_crew_plan.sql's trigger function scm.carres_so_crew_plan_to_do() runs after every
-- delivery order insert. Its first line read `upper(coalesce(new.status, ''))`. new.status is the scm.do_status ENUM,
-- so the '' literal is read AS a do_status label, and '' is not one: Postgres raises
-- `22P02 invalid input value for enum do_status: ""` and the whole insert rolls back. Seen on 24 Dec 2026 22:28 when
-- opening a Delivery Order for CR-SO-2610-039 (both "Create Delivery Order" and "Save as Draft"). Same defect, same fix
-- as Houzs migration 0155 (fn_reconcile_dropship_batch).
--
-- THE FIX. Cast to text before COALESCE: `upper(coalesce(new.status::text, ''))`. new.status is NOT NULL, so the
-- predicate means exactly what it was meant to. The rest of the function is byte-for-byte 2015's. No data change.
--
-- RE-RUN: safe ("or replace"). Never edit 2015 itself; this file replaces the function.

create or replace function scm.carres_so_crew_plan_to_do() returns trigger
language plpgsql security definer set search_path = scm, public as $fn$
declare
  p  scm.carres_so_crew_plan%rowtype;
  d1 record; d2 record; h1 record; h2 record;
  plate text;
begin
  if new.so_doc_no is null or upper(coalesce(new.status::text, '')) = 'CANCELLED' then
    return null;
  end if;
  select * into p from scm.carres_so_crew_plan where so_doc_no = new.so_doc_no;
  if not found then
    return null;
  end if;
  if not exists (select 1 from scm.delivery_order_crew where do_id = new.id) then
    select name, ic_number, phone, vehicle into d1 from scm.drivers where id = p.driver_1_id;
    select name, ic_number, phone into d2 from scm.drivers where id = p.driver_2_id;
    select name, contact into h1 from scm.helpers where id = p.helper_1_id;
    select name, contact into h2 from scm.helpers where id = p.helper_2_id;
    select l.plate into plate from scm.lorries l where l.id = p.lorry_id;
    insert into scm.delivery_order_crew (
      company_id, do_id, driver_1_id, driver_2_id, helper_1_id, helper_2_id, lorry_id,
      driver_1_name, driver_1_ic, driver_1_contact, driver_2_name, driver_2_ic, driver_2_contact,
      helper_1_name, helper_1_contact, helper_2_name, helper_2_contact, lorry_plate, assigned_by)
    values (
      new.company_id, new.id, p.driver_1_id, p.driver_2_id, p.helper_1_id, p.helper_2_id, p.lorry_id,
      d1.name, d1.ic_number, d1.phone, d2.name, d2.ic_number, d2.phone,
      h1.name, h1.contact, h2.name, h2.contact, plate, p.updated_by);
    update scm.delivery_orders
       set driver_id = p.driver_1_id, driver_name = d1.name, vehicle = coalesce(d1.vehicle, plate)
     where id = new.id;
  end if;
  delete from scm.carres_so_crew_plan where so_doc_no = new.so_doc_no;
  return null;
end $fn$;
