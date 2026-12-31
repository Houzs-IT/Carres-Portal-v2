import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { http, HttpResponse } from "msw";
import app from "../index";
import { runAuditTrailTool } from "../lib/audit-trail-tool";
import { mintStaffToken } from "../lib/staff-token";
import { _setJwksForTesting } from "../middleware/auth";
import { signTestJwt, useTestJwks } from "../test/jwt";
import { server } from "../test/server";
import type { AuthContext, Bindings } from "../types";
import { _resetSignInFailedLimitForTesting } from "./public/sign-in-failed";

const SUPABASE_URL = "https://test.supabase.co";
const env = {
  SUPABASE_URL,
  SUPABASE_ANON_KEY: "test-anon",
  SUPABASE_SERVICE_ROLE_KEY: "test-service",
  SUPABASE_JWT_SECRET: "unused",
  STAFF_SESSION_SECRET: "test-staff-secret-0783-abcdefgh",
} as Bindings;

const DEALER_A = "00000000-0000-4000-8000-00000000da01";
const DEALER_B = "00000000-0000-4000-8000-00000000db01";
const STORE_A = "11111111-1111-4111-8111-0000000000a1";
const STORE_B = "11111111-1111-4111-8111-0000000000b1";
const OPS = "11111111-1111-4111-8111-000000000001";
const SELLER = "22222222-2222-4222-8222-000000000001";
const ORDER = "33333333-3333-4333-8333-000000000001";
const LINE = "55555555-5555-4555-8555-000000000001";

const TRAIL = [
  {
    occurred_at: "2026-12-13T02:00:00Z", actor_id: STORE_A, actor_role: "dealer", on_behalf_of_id: SELLER, source: "person",
    action: "update", table_name: "orders", record_id: ORDER, record_no: "SO-1329", parent_table: null, parent_id: null,
    changed_fields: ["customer_name", "line_cost"], before: { customer_name: "Tan", line_cost: 100 }, after: { customer_name: "Tan Ah Kow", line_cost: 120 },
    detail: null, route: "PATCH /api/orders/x",
  },
  {
    occurred_at: "2026-12-13T01:00:00Z", actor_id: OPS, actor_role: "operation", on_behalf_of_id: null, source: "person",
    action: "create", table_name: "orders", record_id: ORDER, record_no: "SO-1329", parent_table: null, parent_id: null,
    changed_fields: null, before: null, after: { so: 1329, status: "place", customer_name: "Tan" }, detail: null, route: null,
  },
];
const CHILDREN = [
  {
    occurred_at: "2026-12-13T03:00:00Z", actor_id: OPS, actor_role: "operation", on_behalf_of_id: null, source: "person",
    action: "delete", table_name: "order_lines", record_id: LINE, record_no: null, parent_table: "orders", parent_id: ORDER,
    changed_fields: null, before: { sku: "BED-1", qty: 2 }, after: null, detail: null, route: null,
  },
];

type Seen = { auditEvents: Array<Record<string, unknown>>; headers: Array<Record<string, string>> };
let seen: Seen;

function headersOf(req: { headers: { forEach: (cb: (value: string, key: string) => void) => void } }) {
  const out: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

function bearerRole(req: { headers: { get: (name: string) => string | null } }): string {
  const auth = req.headers.get("authorization") ?? "";
  if (auth.endsWith("test-service")) return "service";
  const payload = JSON.parse(Buffer.from(auth.split(".")[1] ?? "", "base64url").toString("utf8")) as { sub: string };
  return payload.sub;
}

function fakeDatabase() {
  server.use(
    http.get(`${SUPABASE_URL}/rest/v1/:table`, ({ request, params }) => {
      const url = new URL(request.url);
      const who = bearerRole(request);
      seen.headers.push(headersOf(request));
      const table = String(params.table);
      if (table === "audit_trail") {
        if (who !== "service") return HttpResponse.json([]);
        if (url.searchParams.get("record_no") === "eq.SO-1329") return HttpResponse.json([{ table_name: "orders", record_id: ORDER, record_no: "SO-1329" }]);
        if (url.searchParams.get("table_name") === "eq.orders" && url.searchParams.get("record_id") === `eq.${ORDER}`) return HttpResponse.json(TRAIL);
        if (url.searchParams.get("parent_table") === "eq.orders" && url.searchParams.get("parent_id") === `eq.${ORDER}`) return HttpResponse.json(CHILDREN);
        return HttpResponse.json([]);
      }
      if (table === "orders") {
        const mine = who === STORE_A || who === OPS || who === "service";
        const asked = url.searchParams.get("id") === `eq.${ORDER}` || url.searchParams.get("so") === "eq.1329";
        return HttpResponse.json(mine && asked ? [{ id: ORDER }] : []);
      }
      if (table === "order_lines") return HttpResponse.json([]);
      if (table === "salespersons") return HttpResponse.json(who === STORE_A ? [{ id: SELLER, name: "Mei Ling", user_id: null }] : []);
      if (table === "app_users") {
        return HttpResponse.json(url.searchParams.get("email") === "eq.store@carres.test" ? [{ id: STORE_A }] : []);
      }
      return HttpResponse.json([]);
    }),
    http.post(`${SUPABASE_URL}/rest/v1/rpc/:fn`, async ({ request, params }) => {
      seen.headers.push(headersOf(request));
      if (params.fn === "audit_record_event") {
        seen.auditEvents.push((await request.json()) as Record<string, unknown>);
        return new HttpResponse(null, { status: 204 });
      }
      if (params.fn === "actor_display_names") return HttpResponse.json([{ id: OPS, name: "Ops Person" }, { id: STORE_A, name: "Store A" }]);
      if (params.fn === "actor_identities") {
        return HttpResponse.json([
          { id: OPS, name: "Ops Person", role: "operation", is_person: true },
          { id: STORE_A, name: "Store A", role: "dealer", is_person: false },
        ]);
      }
      return HttpResponse.json(null);
    }),
  );
}

async function jwtFor(sub: string, role: string, dealerId: string | null) {
  return signTestJwt(sub, { email: `${role}@carres.test`, app_metadata: { role, ...(dealerId ? { dealer_id: dealerId } : {}) } });
}

beforeEach(() => {
  useTestJwks();
  seen = { auditEvents: [], headers: [] };
  _resetSignInFailedLimitForTesting();
  fakeDatabase();
});
afterAll(() => _setJwksForTesting(null));

describe("GET /api/audit-trail", () => {
  it("returns who, when and before/after for a record the store may see, naming the person behind the store login", async () => {
    const res = await app.fetch(
      new Request("http://t/api/audit-trail?number=so%201329", { headers: { Authorization: `Bearer ${await jwtFor(STORE_A, "dealer", DEALER_A)}` } }),
      env,
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { records: unknown[]; events: Array<Record<string, any>> };
    expect(body.records).toEqual([{ table: "orders", id: ORDER, number: "SO-1329", deleted: false }]);
    expect(body.events.map((e) => e.action)).toEqual(["create", "update"]);
    const update = body.events[1]!;
    expect(update.who).toMatchObject({ id: STORE_A, name: "Store A", isPerson: false });
    expect(update.onBehalfOf).toEqual({ id: SELLER, name: "Mei Ling" });
    expect(update.changes).toEqual([{ field: "customer_name", before: "Tan", after: "Tan Ah Kow" }]);
    expect(JSON.stringify(body)).not.toContain("line_cost");
  });

  it("refuses a record the caller may not see, without saying whether it exists", async () => {
    const res = await app.fetch(
      new Request("http://t/api/audit-trail?number=SO-1329", { headers: { Authorization: `Bearer ${await jwtFor(STORE_B, "dealer", DEALER_B)}` } }),
      env,
    );
    expect(res.status).toBe(404);
    const body = (await res.json()) as Record<string, unknown>;
    expect(JSON.stringify(body)).not.toContain("Tan");
  });

  it("operation sees cost fields, and a deleted line of the order with what it was", async () => {
    const res = await app.fetch(
      new Request("http://t/api/audit-trail?number=SO-1329", { headers: { Authorization: `Bearer ${await jwtFor(OPS, "operation", null)}` } }),
      env,
    );
    const body = (await res.json()) as { events: Array<Record<string, any>> };
    expect(body.events.map((e) => e.action)).toEqual(["create", "update", "delete"]);
    expect(body.events[1]!.changes).toContainEqual({ field: "line_cost", before: 100, after: 120 });
    expect(body.events[2]).toMatchObject({ table: "order_lines", changes: [{ field: "sku", before: "BED-1", after: null }, { field: "qty", before: 2, after: null }] });
  });

  it("asks for a number or an id", async () => {
    const res = await app.fetch(new Request("http://t/api/audit-trail", { headers: { Authorization: `Bearer ${await jwtFor(OPS, "operation", null)}` } }), env);
    expect(res.status).toBe(400);
  });

  it("has no door that changes the trail", async () => {
    const jwt = await jwtFor(OPS, "principal", null);
    for (const method of ["PUT", "PATCH", "DELETE"]) {
      const res = await app.fetch(new Request("http://t/api/audit-trail", { method, headers: { Authorization: `Bearer ${jwt}` } }), env);
      expect(res.status).toBe(404);
    }
  });
});

describe("the AI connector's audit_trail tool", () => {
  const auth = (sub: string, dealerId: string): AuthContext => ({
    id: sub, email: "d@carres.test", role: "dealer", dealerId, supplierId: null, partnerId: null, outletId: null, warehouseId: null, jwt: "",
  });

  it("returns the history of a record the person may see", async () => {
    const a = auth(STORE_A, DEALER_A);
    a.jwt = await jwtFor(STORE_A, "dealer", DEALER_A);
    const out = (await runAuditTrailTool(env, a, { number: "SO-1329" })) as { isError?: boolean; structuredContent?: { events: unknown[] } };
    expect(out.isError).toBeUndefined();
    expect(out.structuredContent?.events).toHaveLength(2);
  });

  it("refuses a record the person may not see", async () => {
    const b = auth(STORE_B, DEALER_B);
    b.jwt = await jwtFor(STORE_B, "dealer", DEALER_B);
    const out = (await runAuditTrailTool(env, b, { number: "SO-1329" })) as { isError?: boolean; content: Array<{ text: string }> };
    expect(out.isError).toBe(true);
    expect(out.content[0]!.text).not.toContain("Tan");
  });
});

describe("who the database is told acted", () => {
  it("every Supabase request carries the account, and a store's requests the person whose PIN is in use", async () => {
    const token = await mintStaffToken(env, { sid: SELLER, did: DEALER_A, oid: null, tier: "salesperson" });
    await app.fetch(
      new Request("http://t/api/audit-trail?number=SO-1329", {
        headers: { Authorization: `Bearer ${await jwtFor(STORE_A, "dealer", DEALER_A)}`, "X-Staff-Token": token },
      }),
      env,
    );
    expect(seen.headers.length).toBeGreaterThan(0);
    for (const h of seen.headers) {
      expect(h["x-carres-actor-id"]).toBe(STORE_A);
      expect(h["x-carres-on-behalf-of"]).toBe(SELLER);
      expect(h["x-carres-route"]).toBe("GET /api/audit-trail");
    }
  });
});

describe("sign-in and sign-out events", () => {
  it("a sign-out is recorded with the person", async () => {
    const res = await app.fetch(
      new Request("http://t/api/audit-trail/sign-out", { method: "POST", headers: { Authorization: `Bearer ${await jwtFor(OPS, "operation", null)}` } }),
      env,
    );
    expect(res.status).toBe(204);
    expect(seen.auditEvents).toEqual([expect.objectContaining({ p_action: "sign_out", p_actor_id: OPS, p_record_id: OPS, p_table: "app_users" })]);
  });

  it("a refused password on an account that exists is recorded; an unknown email records nothing and answers the same", async () => {
    const post = (email: string) =>
      app.fetch(new Request("http://t/public/sign-in-failed", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }), env);
    expect((await post("Store@Carres.test")).status).toBe(204);
    expect((await post("nobody@carres.test")).status).toBe(204);
    expect(seen.auditEvents).toEqual([
      expect.objectContaining({ p_action: "sign_in_failed", p_actor_id: null, p_record_id: STORE_A, p_detail: { email: "store@carres.test" } }),
    ]);
  });
});
