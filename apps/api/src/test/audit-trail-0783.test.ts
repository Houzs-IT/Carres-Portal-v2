import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

/* 0783 runs whole on a real Postgres: the trail is written by a trigger, the masking and the
 * actor rules are SQL, so only the database can prove them. The tables are fixtures with the
 * columns these rules read; every function and trigger comes from the committed file. */

const MIGRATION = readFileSync(
  new URL("../../../../supabase/migrations/0783_every_change_names_who_made_it_and_what_it_was_before.sql", import.meta.url),
  "utf8",
).replace(/\r\n/g, "\n");

const OPERATION = "11111111-1111-4111-8111-000000000001";
const STORE = "11111111-1111-4111-8111-000000000002";
const SELLER = "22222222-2222-4222-8222-000000000001";
const ORDER = "33333333-3333-4333-8333-000000000001";
const APPROVAL = "44444444-4444-4444-8444-000000000001";

type Trail = {
  actor_id: string | null;
  actor_role: string | null;
  on_behalf_of_id: string | null;
  source: string;
  action: string;
  table_name: string;
  record_id: string;
  record_no: string | null;
  parent_table: string | null;
  parent_id: string | null;
  changed_fields: string[] | null;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  detail: Record<string, unknown> | null;
  route: string | null;
};

let db: PGlite;

async function asPerson(sub: string, role: string, sql: string, headers: Record<string, string> = {}) {
  await db.exec("begin");
  await db.query("select set_config('request.jwt.claims', $1, true)", [
    JSON.stringify({ role: "authenticated", sub, app_metadata: { role } }),
  ]);
  await db.query("select set_config('request.headers', $1, true)", [JSON.stringify(headers)]);
  await db.exec(sql);
  await db.exec("commit");
}

async function asServer(sql: string, headers: Record<string, string>) {
  await db.exec("begin");
  await db.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ role: "service_role" })]);
  await db.query("select set_config('request.headers', $1, true)", [JSON.stringify(headers)]);
  await db.exec(sql);
  await db.exec("commit");
}

async function trail(table: string, recordId: string): Promise<Trail[]> {
  const r = await db.query<Trail>(
    "select * from public.audit_trail where table_name = $1 and record_id = $2 order by id",
    [table, recordId],
  );
  return r.rows;
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role; create role supabase_auth_admin;
    create schema auth;
    create table public.app_users (
      id uuid primary key, email text, name text, role text, status text not null default 'active',
      dealer_id uuid, outlet_id uuid, supplier_id uuid, partner_id uuid, warehouse_id uuid,
      last_seen_at timestamptz, updated_at timestamptz not null default now());
    create table public.orders (
      id uuid primary key, so int not null, status text not null, customer_name text,
      paid numeric not null default 0, updated_at timestamptz not null default now());
    create table public.order_lines (id uuid primary key default gen_random_uuid(), order_id uuid, sku text, qty int);
    create table public.approvals (id uuid primary key, kind text, status text not null, decided_by uuid, amount numeric);
    create table public.salespersons (id uuid primary key, name text, dealer_id uuid);
    create table public.salesperson_pins (salesperson_id uuid primary key, pin_hash text, failed_attempts int not null default 0);
    create table public.payment_requests (id uuid primary key, request_no text, payee_name text,
      bank_account_no text, amount numeric, status text not null default 'pending', meta jsonb);
    create table public.order_history (id bigserial primary key, order_id uuid, note text);
  `);
  await db.exec(MIGRATION);
  await db.exec(`
    insert into public.app_users (id, email, name, role) values
      ('${OPERATION}', 'ops@carres.test', 'Ops Person', 'operation'),
      ('${STORE}', 'store@carres.test', 'Store Login', 'dealer');
  `);
});

describe("0783 · the audit trail", () => {
  it("records a create with the actor and the document number", async () => {
    await asPerson(OPERATION, "operation", `insert into public.orders (id, so, status, customer_name) values ('${ORDER}', 1329, 'place', 'Tan')`);
    const [row] = await trail("orders", ORDER);
    expect(row).toMatchObject({
      action: "create", source: "person", actor_id: OPERATION, actor_role: "operation",
      record_no: "SO-1329", before: null,
    });
    expect(row!.after).toMatchObject({ so: 1329, status: "place", customer_name: "Tan" });
  });

  it("an update records the actor and only the changed fields, before and after", async () => {
    await asPerson(OPERATION, "operation", `update public.orders set customer_name = 'Tan Ah Kow', updated_at = now() + interval '1 minute' where id = '${ORDER}'`,
      { "x-carres-route": "PATCH /api/operation/orders/x" });
    const row = (await trail("orders", ORDER)).at(-1)!;
    expect(row).toMatchObject({
      action: "update", actor_id: OPERATION, changed_fields: ["customer_name"],
      before: { customer_name: "Tan" }, after: { customer_name: "Tan Ah Kow" },
      route: "PATCH /api/operation/orders/x",
    });
  });

  it("an update that changes nothing but the clock is not recorded", async () => {
    const before = (await trail("orders", ORDER)).length;
    await asPerson(OPERATION, "operation", `update public.orders set updated_at = now() + interval '2 minutes' where id = '${ORDER}'`);
    expect(await trail("orders", ORDER)).toHaveLength(before);
  });

  it("a status change is recorded as one", async () => {
    await asPerson(OPERATION, "operation", `update public.orders set status = 'proceed' where id = '${ORDER}'`);
    const row = (await trail("orders", ORDER)).at(-1)!;
    expect(row).toMatchObject({ action: "status_change", before: { status: "place" }, after: { status: "proceed" } });
  });

  it("an approval is recorded with who decided", async () => {
    await asPerson(OPERATION, "operation", `insert into public.approvals (id, kind, status, amount) values ('${APPROVAL}', 'discount', 'pending', 50)`);
    await asPerson(OPERATION, "operation", `update public.approvals set status = 'approved', decided_by = '${OPERATION}' where id = '${APPROVAL}'`);
    const row = (await trail("approvals", APPROVAL)).at(-1)!;
    expect(row).toMatchObject({
      action: "approval", actor_id: OPERATION,
      before: { status: "pending", decided_by: null }, after: { status: "approved", decided_by: OPERATION },
    });
  });

  it("a line is filed under its order, and a delete records what was there", async () => {
    const line = "55555555-5555-4555-8555-000000000001";
    await asPerson(OPERATION, "operation", `insert into public.order_lines (id, order_id, sku, qty) values ('${line}', '${ORDER}', 'BED-1', 2)`);
    await asPerson(OPERATION, "operation", `delete from public.order_lines where id = '${line}'`);
    const rows = await trail("order_lines", line);
    expect(rows.map((r) => r.action)).toEqual(["create", "delete"]);
    expect(rows[1]).toMatchObject({ parent_table: "orders", parent_id: ORDER, after: null });
    expect(rows[1]!.before).toMatchObject({ sku: "BED-1", qty: 2, order_id: ORDER });
  });

  it("a shared store login records the real person behind it", async () => {
    await asPerson(STORE, "dealer", `update public.orders set paid = 100 where id = '${ORDER}'`, { "x-carres-on-behalf-of": SELLER });
    const row = (await trail("orders", ORDER)).at(-1)!;
    expect(row).toMatchObject({ actor_id: STORE, actor_role: "dealer", on_behalf_of_id: SELLER });
  });

  it("a server-key write names the account the API acted for, and only the server key may say so", async () => {
    await asServer(`update public.orders set customer_name = 'By Server' where id = '${ORDER}'`,
      { "x-carres-actor-id": OPERATION, "x-carres-actor-role": "operation" });
    expect((await trail("orders", ORDER)).at(-1)).toMatchObject({ source: "server", actor_id: OPERATION, actor_role: "operation" });

    await asPerson(STORE, "dealer", `update public.orders set customer_name = 'Forged' where id = '${ORDER}'`, { "x-carres-actor-id": OPERATION });
    expect((await trail("orders", ORDER)).at(-1)).toMatchObject({ source: "person", actor_id: STORE });
  });

  it("secrets, PINs and bank account numbers are never stored, only that they changed", async () => {
    const req = "66666666-6666-4666-8666-000000000001";
    await asPerson(OPERATION, "operation", `insert into public.payment_requests (id, request_no, payee_name, bank_account_no, amount, meta)
      values ('${req}', 'PR-0001', 'Ali', '1234567890', 10, '{"stripe": {"api_key": "sk_live_x", "note": "ok"}}')`);
    await asPerson(OPERATION, "operation", `update public.payment_requests set bank_account_no = '999999' where id = '${req}'`);
    const rows = await trail("payment_requests", req);
    expect(rows[0]!.after).toMatchObject({ bank_account_no: "***", payee_name: "Ali", meta: { stripe: { api_key: "***", note: "ok" } } });
    expect(rows[0]!.record_no).toBe("PR-0001");
    expect(rows[1]).toMatchObject({ changed_fields: ["bank_account_no"], before: { bank_account_no: "***" }, after: { bank_account_no: "***" } });
    expect(JSON.stringify(rows)).not.toMatch(/1234567890|999999|sk_live_x/);

    await asServer(`insert into public.salesperson_pins (salesperson_id, pin_hash) values ('${SELLER}', '$2a$hash')`, {});
    const pin = await trail("salesperson_pins", SELLER);
    expect(pin[0]).toMatchObject({ action: "permission_change", parent_table: "salespersons", after: { pin_hash: "***" } });
  });

  it("a role change is a permission change", async () => {
    await asPerson(OPERATION, "principal", `update public.app_users set role = 'finance' where id = '${STORE}'`);
    expect((await trail("app_users", STORE)).at(-1)).toMatchObject({
      action: "permission_change", before: { role: "dealer" }, after: { role: "finance" },
    });
  });

  it("a sign-in is recorded by the sign-in hook; a refreshed token is not", async () => {
    await db.query("select public.custom_access_token_hook($1::jsonb)", [
      JSON.stringify({ user_id: OPERATION, authentication_method: "password", claims: { app_metadata: {} } }),
    ]);
    await db.query("select public.custom_access_token_hook($1::jsonb)", [
      JSON.stringify({ user_id: OPERATION, authentication_method: "token_refresh", claims: { app_metadata: {} } }),
    ]);
    const signIns = (await trail("app_users", OPERATION)).filter((r) => r.source === "sign_in");
    expect(signIns).toHaveLength(1);
    expect(signIns[0]).toMatchObject({ action: "sign_in", actor_id: OPERATION, actor_role: "operation", detail: { method: "password" } });
  });

  it("the hook still puts the role in the token", async () => {
    const r = await db.query<{ t: { claims: { app_metadata: { role: string } } } }>(
      "select public.custom_access_token_hook($1::jsonb) as t",
      [JSON.stringify({ user_id: OPERATION, authentication_method: "password", claims: { app_metadata: {} } })],
    );
    expect(r.rows[0]!.t.claims.app_metadata.role).toBe("operation");
  });

  it("the API records a failed sign-in and a sign-out, masked", async () => {
    await db.query("select public.audit_record_event('sign_in_failed', null, null, null, 'app_users', $1, $2::jsonb, 'POST /public/sign-in-failed', 'r1', '1.2.3.4')",
      [STORE, JSON.stringify({ email: "store@carres.test", password: "guess" })]);
    const row = (await trail("app_users", STORE)).at(-1)!;
    expect(row).toMatchObject({ action: "sign_in_failed", source: "server", detail: { email: "store@carres.test", password: "***" } });
    await expect(db.query("select public.audit_record_event('Bad Action', null, null, null, null, null, null, null, null, null)")).rejects.toThrow();
  });

  it("the trail is append-only", async () => {
    await expect(db.exec("update public.audit_trail set action = 'x'")).rejects.toThrow(/append-only/);
    await expect(db.exec("delete from public.audit_trail")).rejects.toThrow(/append-only/);
  });

  it("logs that are already history are not recorded twice", async () => {
    await asPerson(OPERATION, "operation", `insert into public.order_history (order_id, note) values ('${ORDER}', 'x')`);
    const r = await db.query("select 1 from public.audit_trail where table_name = 'order_history'");
    expect(r.rows).toHaveLength(0);
  });

  it("a failure to record never stops the write", async () => {
    await db.exec("alter table public.audit_trail add constraint audit_probe_refuses check (action <> 'create') not valid");
    await asPerson(OPERATION, "operation", `insert into public.orders (id, so, status) values ('77777777-7777-4777-8777-000000000001', 1400, 'place')`);
    const r = await db.query("select 1 from public.orders where so = 1400");
    expect(r.rows).toHaveLength(1);
    await db.exec("alter table public.audit_trail drop constraint audit_probe_refuses");
  });
});
