-- =============================================================================
-- 0784 · The portal counts its own faults and its size
--
-- The Houzs IT Hub rates every system on speed, load, errors and capacity. The portal keeps no record of a request
-- that failed, and its API reaches the database only through PostgREST, which cannot read a database's size. So the
-- hub could show neither errors nor capacity for it.
--
-- WHAT THIS CHANGES
--   One table of failed requests: when, which address (ids masked by the API) and the status. No person, order or
--   message. One function that returns the size of this database. Both are for the service key only.
--
-- WHAT IT DOES NOT DO
--   No existing table, row, policy, grant or function changes. Until this is applied the API reports both as
--   "not measured" and works as before (apps/api/src/lib/health-hub.ts).
-- =============================================================================

create table if not exists public.api_faults (
  id     bigint generated always as identity primary key,
  at     timestamptz not null default now(),
  method text not null,
  path   text not null,
  status int  not null check (status between 500 and 599)
);
create index if not exists api_faults_at_idx on public.api_faults (at desc);

comment on table public.api_faults is
  'Portal API requests that ended in a server error. Ids in the address are masked. Kept 30 days (apps/api/src/lib/health-hub.ts).';

alter table public.api_faults enable row level security;
revoke all on public.api_faults from public, anon, authenticated;
grant select, insert, delete on public.api_faults to service_role;

create or replace function public.health_database_bytes()
returns bigint
language sql
stable
security invoker
set search_path = pg_catalog
as $function$
  select pg_database_size(current_database());
$function$;

comment on function public.health_database_bytes() is 'The size of this database in bytes, for the IT Hub health report.';

revoke all on function public.health_database_bytes() from public, anon, authenticated;
grant execute on function public.health_database_bytes() to service_role;
