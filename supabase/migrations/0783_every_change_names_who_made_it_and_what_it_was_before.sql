-- =============================================================================
-- 0783 · Every change names who made it, when, and what it was before
--
-- Owner, 13 Dec 2026: "Every system must let you see, for every action: who did
-- it, when, and what changed (before and after)." Carres is brought up to the
-- engine's (Houzs's) audit trail.
--
-- WHAT IS TRUE BEFORE THIS FILE
--   `audit_log` (0001) holds a role, a name as text, an action word and a ref.
--   About a hundred functions and five API routes write it; nothing records
--   what a value was before, most table writes record nothing at all, and a
--   sign-in is recorded nowhere. A store login is shared by its staff; the
--   staff PIN (0233) says who is at the till, but no record keeps it.
--
-- WHAT THIS CHANGES
--   1. `audit_trail`: one append-only row per create, update, delete, status
--      change, approval, permission change, sign-in and sign-out. It holds the
--      actor (the signed-in account, or for a server call the account the API
--      acted for), the real person behind a shared store login
--      (`on_behalf_of_id`, the salesperson whose PIN is in use), when, the
--      table and record, the record's document number, and the changed fields
--      with their values before and after.
--   2. One trigger function, `audit_row_change`, is attached to every table in
--      `public` except the logs themselves, counters and telemetry
--      (`audit_skips_table`). It runs inside the same transaction as the
--      write, so a write through a function, a route or the data API is
--      recorded the same way. A later table is attached with
--      `select public.audit_attach('public.<table>')`
--      (apps/api/src/test/audit-trail-coverage.test.ts checks it).
--   3. Passwords, PINs, tokens, secrets, card and bank account numbers and
--      identity card numbers are written as "***" (`audit_mask`): the value is
--      never stored, only that it changed.
--   4. The sign-in hook (0731 body, unchanged) also records each sign-in. A
--      refreshed token is not a sign-in and is not recorded.
--   5. `audit_record_event`: the API records what the database cannot see
--      (a failed sign-in, a sign-out, a staff PIN sign-in). Server key only.
--
-- WHO IS THE ACTOR
--   A request from a signed-in person: the account in its token. The API's
--   server-key requests carry the account the API acted for in the header
--   `x-carres-actor-id`; that header is believed only from the server key,
--   never from a person's token. A direct database session (a migration, a
--   scheduled job inside the database) has no actor and is recorded as
--   source 'database'.
--
-- WHAT IT DOES NOT DO
--   No existing row, policy, grant or function body other than the sign-in
--   hook changes. Nothing is backfilled (Constitution §6). The rows are read
--   only through the API (`GET /api/audit-trail`), which asks the record's own
--   row-level security first; no signed-in account reads or writes the table.
--   No update or delete of an audit row is possible (trigger and grants).
--   Recording never stops the write it records: a failure is a WARNING in the
--   database log and the write goes on.
-- =============================================================================

create table if not exists public.audit_trail (
  id               bigint generated always as identity primary key,
  occurred_at      timestamptz not null default clock_timestamp(),
  actor_id         uuid,
  actor_role       text,
  on_behalf_of_id  uuid,
  on_behalf_of_kind text,
  source           text not null check (source in ('person', 'server', 'database', 'sign_in')),
  action           text not null,
  table_name       text,
  record_id        text,
  record_no        text,
  parent_table     text,
  parent_id        text,
  changed_fields   text[],
  before           jsonb,
  after            jsonb,
  detail           jsonb,
  route            text,
  request_id       text,
  ip               text
);

create index if not exists audit_trail_record_idx on public.audit_trail (table_name, record_id, occurred_at);
create index if not exists audit_trail_record_no_idx on public.audit_trail (record_no) where record_no is not null;
create index if not exists audit_trail_parent_idx on public.audit_trail (parent_table, parent_id, occurred_at) where parent_id is not null;
create index if not exists audit_trail_actor_idx on public.audit_trail (actor_id, occurred_at);
create index if not exists audit_trail_at_idx on public.audit_trail (occurred_at desc);

comment on table public.audit_trail is
  'Append-only: who did what, when, and the changed fields before and after (0783). Written by audit_row_change, the sign-in hook and audit_record_event; read through the API only.';

alter table public.audit_trail enable row level security;
revoke all on table public.audit_trail from public, anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on table public.audit_trail from service_role;
grant select on table public.audit_trail to service_role;

create or replace function public.audit_trail_refuses_change()
returns trigger
language plpgsql
set search_path = pg_catalog, pg_temp
as $function$
begin
  raise exception 'audit_trail is append-only'
    using errcode = '42501', detail = 'audit_trail_append_only';
end;
$function$;

create or replace trigger audit_trail_append_only
  before update or delete on public.audit_trail
  for each row execute function public.audit_trail_refuses_change();

-- ── what is never stored ────────────────────────────────────────────────────

create or replace function public.audit_is_secret_key(p_key text)
returns boolean
language sql
immutable
set search_path = pg_catalog, pg_temp
as $function$
  select lower(coalesce(p_key, '')) ~ '(^|_)(password|passwd|passcode|pin|pins|secret|secrets|token|tokens|api_key|apikey|private_key|otp|cvv|cvc|card_no|card_number|account_no|account_number|iban|nric|ic_no|passport_no)(_|$)'
$function$;

create or replace function public.audit_mask(p_value jsonb)
returns jsonb
language plpgsql
immutable
set search_path = public, pg_catalog, pg_temp
as $function$
declare
  v_out jsonb;
  v_key text;
  v_val jsonb;
begin
  if p_value is null then
    return null;
  end if;
  if jsonb_typeof(p_value) = 'object' then
    v_out := '{}'::jsonb;
    for v_key, v_val in select key, value from jsonb_each(p_value) loop
      if public.audit_is_secret_key(v_key) and v_val <> 'null'::jsonb then
        v_out := v_out || jsonb_build_object(v_key, '***');
      else
        v_out := v_out || jsonb_build_object(v_key, public.audit_mask(v_val));
      end if;
    end loop;
    return v_out;
  end if;
  if jsonb_typeof(p_value) = 'array' then
    return coalesce(
      (select jsonb_agg(public.audit_mask(e.value) order by e.ord)
         from jsonb_array_elements(p_value) with ordinality as e(value, ord)),
      '[]'::jsonb);
  end if;
  return p_value;
end;
$function$;

-- ── who is calling ──────────────────────────────────────────────────────────

create or replace function public.audit_request_header(p_name text)
returns text
language plpgsql
stable
set search_path = pg_catalog, pg_temp
as $function$
declare
  v_raw text := nullif(current_setting('request.headers', true), '');
begin
  if v_raw is null then
    return null;
  end if;
  return nullif(left(btrim(v_raw::jsonb ->> lower(p_name)), 300), '');
exception when others then
  return null;
end;
$function$;

create or replace function public.audit_uuid(p_text text)
returns uuid
language sql
immutable
set search_path = pg_catalog, pg_temp
as $function$
  select case when p_text ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then p_text::uuid end
$function$;

create or replace function public.audit_request_claims()
returns jsonb
language plpgsql
stable
set search_path = pg_catalog, pg_temp
as $function$
begin
  return nullif(current_setting('request.jwt.claims', true), '')::jsonb;
exception when others then
  return null;
end;
$function$;

-- ── which tables are recorded ───────────────────────────────────────────────

create or replace function public.audit_skips_table(p_name text)
returns boolean
language sql
immutable
set search_path = pg_catalog, pg_temp
as $function$
  select p_name in (
           'audit_trail', 'audit_log',
           'fleet_lorry_positions', 'user_nav_seen', 'register_personal_layouts',
           'workspace_assignment_checkpoints', 'issue_timeline', 'project_activity',
           'service_case_seq', 'service_note_seq', 'gl_doc_counters', 'unit_id_series',
           'delivery_document_numbers')
      or p_name ~ '(_events|_history|_changes)$'
$function$;

-- ── the one recorder ────────────────────────────────────────────────────────

create or replace function public.audit_row_change()
returns trigger
language plpgsql
security definer
set search_path = public, pg_catalog, pg_temp
as $function$
declare
  v_old      jsonb;
  v_new      jsonb;
  v_row      jsonb;
  v_fields   text[];
  v_before   jsonb;
  v_after    jsonb;
  v_action   text;
  v_claims   jsonb;
  v_jwt_role text;
  v_actor    uuid;
  v_role     text;
  v_source   text;
  v_behalf   uuid;
  v_record   text;
  v_no       text;
  v_ptable   text;
  v_pid      text;
begin
  begin
    if TG_OP = 'INSERT' then
      v_new := to_jsonb(NEW);
    elsif TG_OP = 'DELETE' then
      v_old := to_jsonb(OLD);
    else
      v_old := to_jsonb(OLD);
      v_new := to_jsonb(NEW);
    end if;
    v_row := coalesce(v_new, v_old);

    if TG_OP = 'UPDATE' then
      select array_agg(n.key order by n.key),
             jsonb_object_agg(n.key, coalesce(o.value, 'null'::jsonb)),
             jsonb_object_agg(n.key, n.value)
        into v_fields, v_before, v_after
        from jsonb_each(v_new) n
        left join jsonb_each(v_old) o on o.key = n.key
       where o.value is distinct from n.value
         and n.key not in ('updated_at', 'last_seen_at');
      if v_fields is null then
        return null;
      end if;
      v_before := public.audit_mask(v_before);
      v_after := public.audit_mask(v_after);
    elsif TG_OP = 'INSERT' then
      v_after := public.audit_mask(v_new);
    else
      v_before := public.audit_mask(v_old);
    end if;

    v_action := case TG_OP when 'INSERT' then 'create' when 'DELETE' then 'delete' else 'update' end;
    if TG_OP = 'UPDATE' and exists (
         select 1 from unnest(v_fields) f where f ~ '(^|_)(status|state|stage|decision)$') then
      v_action := case when TG_TABLE_NAME ~ 'approv' then 'approval' else 'status_change' end;
    end if;
    if TG_TABLE_NAME in ('finance_request_grants', 'warehouse_capability_grants',
                         'settings_section_editors', 'org_position_duties', 'salesperson_pins')
       or (TG_TABLE_NAME = 'app_users' and TG_OP = 'UPDATE' and v_fields && array[
             'role', 'status', 'dealer_id', 'outlet_id', 'supplier_id', 'partner_id',
             'warehouse_id', 'position_id']) then
      v_action := 'permission_change';
    end if;

    v_claims := public.audit_request_claims();
    v_jwt_role := coalesce(v_claims ->> 'role', '');
    if v_jwt_role in ('authenticated', 'anon') then
      v_source := 'person';
      v_actor := public.audit_uuid(v_claims ->> 'sub');
      v_role := coalesce(v_claims -> 'app_metadata' ->> 'role', v_jwt_role);
    elsif v_jwt_role = 'service_role' then
      v_source := 'server';
      v_actor := public.audit_uuid(public.audit_request_header('x-carres-actor-id'));
      v_role := public.audit_request_header('x-carres-actor-role');
    else
      v_source := 'database';
    end if;
    v_behalf := public.audit_uuid(public.audit_request_header('x-carres-on-behalf-of'));

    if v_row ? 'id' then
      v_record := v_row ->> 'id';
    else
      select string_agg(v_row ->> a.attname, '/' order by array_position(i.indkey::int2[], a.attnum))
        into v_record
        from pg_index i
        join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any(i.indkey)
       where i.indrelid = TG_RELID and i.indisprimary;
    end if;

    v_no := case
      when TG_TABLE_NAME = 'orders' and v_row ? 'so' then 'SO-' || (v_row ->> 'so')
      when TG_TABLE_NAME = 'purchase_orders' then v_row ->> 'id'
      else coalesce(v_row ->> 'doc_no', v_row ->> 'invoice_no', v_row ->> 'receipt_no',
                    v_row ->> 'do_number', v_row ->> 'credit_note_no', v_row ->> 'voucher_no',
                    v_row ->> 'bill_no', v_row ->> 'entry_no', v_row ->> 'note_no',
                    v_row ->> 'return_no', v_row ->> 'grn_no', v_row ->> 'move_no',
                    v_row ->> 'agreement_no', v_row ->> 'request_no', v_row ->> 'case_no')
    end;

    if TG_TABLE_NAME <> 'orders' and v_row ->> 'order_id' is not null then
      v_ptable := 'orders';
      v_pid := v_row ->> 'order_id';
    elsif TG_TABLE_NAME <> 'rental_agreements' and coalesce(v_row ->> 'rental_agreement_id', v_row ->> 'agreement_id') is not null then
      v_ptable := 'rental_agreements';
      v_pid := coalesce(v_row ->> 'rental_agreement_id', v_row ->> 'agreement_id');
    elsif TG_TABLE_NAME <> 'invoices' and v_row ->> 'invoice_id' is not null then
      v_ptable := 'invoices';
      v_pid := v_row ->> 'invoice_id';
    elsif TG_TABLE_NAME <> 'purchase_orders' and v_row ->> 'po_id' is not null then
      v_ptable := 'purchase_orders';
      v_pid := v_row ->> 'po_id';
    elsif TG_TABLE_NAME <> 'payment_vouchers' and v_row ->> 'voucher_id' is not null then
      v_ptable := 'payment_vouchers';
      v_pid := v_row ->> 'voucher_id';
    elsif TG_TABLE_NAME <> 'supplier_bills' and v_row ->> 'bill_id' is not null then
      v_ptable := 'supplier_bills';
      v_pid := v_row ->> 'bill_id';
    elsif TG_TABLE_NAME = 'salesperson_pins' then
      v_ptable := 'salespersons';
      v_pid := v_row ->> 'salesperson_id';
    end if;

    insert into public.audit_trail (
      actor_id, actor_role, on_behalf_of_id, on_behalf_of_kind, source, action,
      table_name, record_id, record_no, parent_table, parent_id,
      changed_fields, before, after, route, request_id)
    values (
      v_actor, v_role, v_behalf, case when v_behalf is not null then 'salesperson' end, v_source, v_action,
      TG_TABLE_NAME, v_record, v_no, v_ptable, v_pid,
      v_fields, v_before, v_after,
      public.audit_request_header('x-carres-route'), public.audit_request_header('x-carres-request-id'));
  exception when others then
    raise warning 'audit_trail: % on % was not recorded: %', TG_OP, TG_TABLE_NAME, SQLERRM;
  end;
  return null;
end;
$function$;

revoke all on function public.audit_row_change() from public, anon, authenticated;

create or replace function public.audit_attach(p_table regclass)
returns void
language plpgsql
set search_path = public, pg_catalog, pg_temp
as $function$
begin
  execute format(
    'create or replace trigger audit_trail_row_change after insert or update or delete on %s '
    'for each row execute function public.audit_row_change()', p_table);
end;
$function$;

revoke all on function public.audit_attach(regclass) from public, anon, authenticated, service_role;

do $attach$
declare
  r record;
begin
  for r in
    select c.oid::regclass as rel
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = 'public'
       and c.relkind in ('r', 'p')
       and not c.relispartition
       and not public.audit_skips_table(c.relname)
     order by c.relname
  loop
    perform public.audit_attach(r.rel);
  end loop;
end
$attach$;

-- ── what only the API sees: a failed sign-in, a sign-out, a staff PIN ───────

create or replace function public.audit_record_event(
  p_action          text,
  p_actor_id        uuid,
  p_actor_role      text,
  p_on_behalf_of_id uuid,
  p_table           text,
  p_record_id       text,
  p_detail          jsonb,
  p_route           text,
  p_request_id      text,
  p_ip              text)
returns void
language plpgsql
security definer
set search_path = public, pg_catalog, pg_temp
as $function$
begin
  if coalesce(p_action, '') !~ '^[a-z_]{3,60}$' then
    raise exception 'audit action must be a lower-case word' using errcode = '22023';
  end if;
  insert into public.audit_trail (
    actor_id, actor_role, on_behalf_of_id, on_behalf_of_kind, source, action,
    table_name, record_id, detail, route, request_id, ip)
  values (
    p_actor_id, left(p_actor_role, 40), p_on_behalf_of_id,
    case when p_on_behalf_of_id is not null then 'salesperson' end,
    'server', p_action, left(p_table, 80), left(p_record_id, 200),
    public.audit_mask(p_detail), left(p_route, 300), left(p_request_id, 200), left(p_ip, 80));
end;
$function$;

revoke all on function public.audit_record_event(text, uuid, text, uuid, text, text, jsonb, text, text, text)
  from public, anon, authenticated;
grant execute on function public.audit_record_event(text, uuid, text, uuid, text, text, jsonb, text, text, text)
  to service_role;

-- ── the sign-in hook records each sign-in (0731 body; only the marked block is new) ──

CREATE OR REPLACE FUNCTION public.custom_access_token_hook(event jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  v_user_id    uuid;
  v_user_row   record;
  v_meta       jsonb;
begin
  v_user_id := (event->>'user_id')::uuid;

  select role::text        as role,
         dealer_id::text    as dealer_id,
         supplier_id::text  as supplier_id,
         partner_id::text   as partner_id,
         outlet_id::text    as outlet_id,
         warehouse_id::text as warehouse_id
    into v_user_row
    from public.app_users
    where id = v_user_id
      and status = 'active';

  -- 0783: a sign-in (not a refreshed token) is recorded; recording never stops it.
  if coalesce(event->>'authentication_method', '') <> 'token_refresh' then
    begin
      insert into public.audit_trail (
        actor_id, actor_role, source, action, table_name, record_id, detail)
      values (
        v_user_id, v_user_row.role, 'sign_in',
        case when v_user_row.role is null then 'sign_in_refused' else 'sign_in' end,
        'app_users', v_user_id::text,
        jsonb_strip_nulls(jsonb_build_object(
          'method', event->>'authentication_method',
          'reason', case when v_user_row.role is null then 'no_active_account' end)));
    exception when others then
      raise warning 'audit_trail: sign-in of % was not recorded: %', v_user_id, SQLERRM;
    end;
  end if;

  -- 0731: no active row → remove what createUser seeded, never pass it through.
  if v_user_row.role is null then
    return jsonb_set(
      event,
      '{claims, app_metadata}',
      coalesce(event #> '{claims, app_metadata}', '{}'::jsonb)
        - 'role' - 'dealer_id' - 'supplier_id' - 'partner_id' - 'outlet_id' - 'warehouse_id',
      true
    );
  end if;

  v_meta := jsonb_strip_nulls(jsonb_build_object(
    'role',         v_user_row.role,
    'dealer_id',    v_user_row.dealer_id,
    'supplier_id',  v_user_row.supplier_id,
    'partner_id',   v_user_row.partner_id,
    'outlet_id',    v_user_row.outlet_id,
    'warehouse_id', v_user_row.warehouse_id
  ));

  return jsonb_set(
    event,
    '{claims, app_metadata}',
    coalesce(event #> '{claims, app_metadata}', '{}'::jsonb) || v_meta,
    true
  );
end;
$function$;

grant execute on function public.custom_access_token_hook to supabase_auth_admin;
revoke execute on function public.custom_access_token_hook from public, anon, authenticated;

-- REVERSAL: for every table, drop trigger audit_trail_row_change on public.<table>;
--           re-create custom_access_token_hook from 0731;
--           drop function audit_record_event, audit_attach, audit_row_change,
--           audit_skips_table, audit_request_claims, audit_uuid,
--           audit_request_header, audit_mask, audit_is_secret_key,
--           audit_trail_refuses_change; the table audit_trail is kept (it is
--           the record), or dropped only on the owner's word.
