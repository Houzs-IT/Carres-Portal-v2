// The Supabase REST edge gives at most 1,000 rows in one answer and says nothing about the rest (complete-reads.ts).
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { http, HttpResponse } from "msw";
import { describe, expect, test } from "vitest";
import { server } from "../test/server";
import type { Bindings } from "../types";
import { completeReads, MOST_TEXT, TOO_LONG } from "./complete-reads";
import { adminClient, userClient } from "./supabase";
import { TABLE_KEYS } from "./table-keys";
// @ts-expect-error a plain script, it has no types
import { tableKeysFile } from "../../scripts/gen-table-keys.mjs";

const SUPABASE = "https://reads.test";
const env = { SUPABASE_URL: SUPABASE, SUPABASE_ANON_KEY: "anon", SUPABASE_SERVICE_ROLE_KEY: "service" } as Bindings;

type Row = Record<string, string | number>;
/** Three orders a day, so a page sorted only by the day can repeat or lose one. */
const ORDERS: Row[] = Array.from({ length: 2500 }, (_, i) => ({ id: 5000 - i, day: `2026-01-0${1 + (i % 3)}`, sen: 100 }));

/** The edge over one table: it sorts, windows and cuts at 1,000 as PostgREST does. Rows that sort the same come back
 *  in a different order on every request, which the database is free to do. */
function edge(table: string, rows: Row[], breakAt = -1) {
  const asked: URLSearchParams[] = [];
  server.use(
    http.get(`${SUPABASE}/rest/v1/${table}`, ({ request }) => {
      const q = new URL(request.url).searchParams;
      asked.push(q);
      const from = Number(q.get("offset") ?? 0);
      if (from === breakAt) return HttpResponse.json({ message: "statement timeout" }, { status: 500 });
      const by = (q.get("order") ?? "").split(",").filter(Boolean).map((o) => o.split("."));
      const turn = (asked.length * 777) % (rows.length || 1);
      const sorted = [...rows.slice(turn), ...rows.slice(0, turn)].sort((a, b) => {
        for (const [k, dir] of by) if (a[k!] !== b[k!]) return (a[k!]! < b[k!]! ? -1 : 1) * (dir === "desc" ? -1 : 1);
        return 0;
      });
      const page = sorted.slice(from, from + Math.min(1000, Number(q.get("limit") ?? 1000)));
      return HttpResponse.json(page, {
        headers: { "content-range": page.length ? `${from}-${from + page.length - 1}/*` : "*/*" },
      });
    }),
  );
  return asked;
}

const ids = (rows: unknown) => new Set((rows as Row[]).map((r) => r.id)).size;

describe("a read past 1,000 rows", () => {
  test.each([
    ["the signed-in client", () => userClient(env, "jwt")],
    ["the service client", () => adminClient(env)],
  ])("%s hands back every row once, in the order asked for", async (_name, client) => {
    edge("orders", ORDERS);
    const { data, error } = await client().from("orders").select("id, day, sen").order("day", { ascending: false });
    expect(error).toBeNull();
    expect([data!.length, ids(data)]).toEqual([2500, 2500]);
    expect(data!.reduce((s, r) => s + r.sen, 0)).toBe(250_000);
    const days = data!.map((r) => r.day as string);
    expect(days).toEqual([...days].sort().reverse());
  });

  test("a list read in pages by hand does not repeat or lose a row that sorts the same", async () => {
    edge("orders", ORDERS);
    const sb = userClient(env, "jwt");
    const all: unknown[] = [];
    for (let from = 0; ; from += 1000) {
      const { data } = await sb.from("orders").select("id").order("day").range(from, from + 999);
      all.push(...data!);
      if (data!.length < 1000) break;
    }
    expect([all.length, ids(all)]).toEqual([2500, 2500]);
  });

  test("a page that cannot be read is an error, never the rows read so far", async () => {
    edge("orders", ORDERS, 2000);
    const { data, error } = await userClient(env, "jwt").from("orders").select("id");
    expect(data).toBeNull();
    expect(error?.message).toBe("statement timeout");
  });

  test("more rows than one read may hold is an error", async () => {
    const full = JSON.stringify(Array.from({ length: 1000 }, () => 0));
    const send = async (input: RequestInfo | URL) => {
      const from = Number(new URL(String(input)).searchParams.get("offset") ?? 0);
      return new Response(full, { headers: { "content-range": `${from}-${from + 999}/*` } });
    };
    const res = await completeReads(send)(`${SUPABASE}/rest/v1/orders?select=id`);
    // Staff read this sentence on the screen, so it names no table.
    expect([res.status, ((await res.json()) as { message: string }).message]).toEqual([500, TOO_LONG]);
  });

  test("wide rows are refused before they fill the Worker's memory", async () => {
    const wide = JSON.stringify(Array.from({ length: 1000 }, () => "x".repeat(1_997)));
    let sent = 0;
    const send = async (input: RequestInfo | URL) => {
      sent += wide.length;
      const from = Number(new URL(String(input)).searchParams.get("offset") ?? 0);
      return new Response(wide, { headers: { "content-range": `${from}-${from + 999}/*` } });
    };
    const res = await completeReads(send)(`${SUPABASE}/rest/v1/orders?select=*`);
    expect([res.status, ((await res.json()) as { message: string }).message]).toEqual([500, TOO_LONG]);
    expect(sent).toBeLessThan(MOST_TEXT * 2);
  });

  test("a short list, and the newest N, is one request as before", async () => {
    const short = edge("orders", ORDERS.slice(0, 999));
    expect((await userClient(env, "jwt").from("orders").select("id")).data).toHaveLength(999);
    expect([short.length, short[0]!.get("order")]).toEqual([1, null]);
    const newest = edge("orders", ORDERS);
    expect((await userClient(env, "jwt").from("orders").select("id").order("day").limit(1000)).data).toHaveLength(1000);
    expect([newest.length, newest[0]!.get("order")]).toEqual([1, "day.asc"]);
  });

  test("a limit over 1,000 is given in full", async () => {
    edge("orders", ORDERS);
    expect((await userClient(env, "jwt").from("orders").select("id").limit(2000)).data).toHaveLength(2000);
  });
});

describe("a database function that answers with rows", () => {
  const answer = (body: unknown, range: string) =>
    server.use(http.post(`${SUPABASE}/rest/v1/rpc/f`, () => HttpResponse.json(body as never, { headers: { "content-range": range } })));
  const thousand = Array.from({ length: 1000 }, (_, i) => ({ id: i }));

  test("a full answer is an error, because the rest was cut", async () => {
    answer(thousand, "0-999/*");
    const { data, error } = await userClient(env, "jwt").rpc("f");
    expect(data).toBeNull();
    expect([error?.code, error?.message]).toEqual(["READ_INCOMPLETE", TOO_LONG]);
  });

  test("one document that holds a long list is one answer, and a short answer stays as it is", async () => {
    answer(thousand, "0-0/*");
    expect((await userClient(env, "jwt").rpc("f")).data).toHaveLength(1000);
    answer(thousand.slice(1), "0-998/*");
    expect((await userClient(env, "jwt").rpc("f")).data).toHaveLength(999);
  });

  test("a function read page by page is left alone", async () => {
    answer(thousand, "0-999/*");
    expect((await userClient(env, "jwt").rpc("f").range(0, 999)).data).toHaveLength(1000);
  });
});

describe("what keeps it so", () => {
  const SRC = path.resolve(__dirname, "..");
  const SHARED = path.resolve(__dirname, "../../../../packages/shared/src");
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) return e.name === "test" ? [] : files(p);
      return /\.ts$/.test(e.name) && !/\.(test|spec|d)\.ts$/.test(e.name) ? [p] : [];
    });
  const code = (p: string) => readFileSync(p, "utf8").replace(/(^|\s)\/\*[\s\S]*?\*\//g, "$1").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
  const api = files(SRC).map((p) => [path.relative(SRC, p).split(path.sep).join("/"), code(p)] as const);

  test("no client is made outside lib/supabase.ts", () => {
    expect(api.length).toBeGreaterThan(100);
    const made = api.filter(([, s]) => /import\s*(?!type\b)\{[^}]*\bcreateClient\b[^}]*\}\s*from\s*["']@supabase\/supabase-js["']/.test(s));
    expect(made.map(([name]) => name)).toEqual(["lib/supabase.ts"]);
  });

  // A limit of 1,000 or more is how a cut list used to be written. These four are meant:
  const MEANT = [
    "routes/operation/order-control.ts 1000", // adds lines: must not reach old orders on its first run
    "routes/operation/orders.ts 1000", // the newest decided amendments
    "routes/operation/staff.ts 1000", // gives orders an owner: must not reach old orders on its first run
    "routes/operation/work.ts 2000", // the newest completed work
  ];
  test("no new limit of 1,000 or more", () => {
    const found = api.flatMap(([name, s]) =>
      [...s.matchAll(/\.limit\(\s*([\d_]+)\s*[),]/g)].map((m) => Number(m[1]!.replace(/_/g, ""))).filter((n) => n >= 1000).map((n) => `${name} ${n}`));
    expect(found.sort()).toEqual(MEANT);
  });

  test("every table and view the API reads has a key to read on by", () => {
    const named = new Map(
      [...files(SHARED).map(code), ...api.map(([, s]) => s)].flatMap((s) =>
        [...s.matchAll(/\bconst ([A-Z][A-Z_]+)\s*(?::[^=;]*)?=\s*["'](\w+)["']/g)].map((m) => [m[1]!, m[2]!] as const)));
    const read = new Set(api.flatMap(([, s]) =>
      [...s.matchAll(/(?<!storage\s*)\.from\(\s*(?:["'](\w+)["']|([A-Z][A-Z_]+))\s*\)/g)].map((m) => m[1] ?? named.get(m[2]!) ?? m[2]!)));
    expect(read.size).toBeGreaterThan(100);
    expect([...read].filter((t) => !(`public.${t}` in TABLE_KEYS)), "run: node apps/api/scripts/gen-table-keys.mjs").toEqual([]);
  });

  test("a key in the list is the key the migrations give that table", () => {
    const now = new Map([...(tableKeysFile() as string).matchAll(/"([\w.]+)": "([\w,]+)"/g)].map((m) => [m[1]!, m[2]!]));
    expect(now.size).toBeGreaterThan(300);
    expect(Object.entries(TABLE_KEYS).filter(([t, key]) => now.get(t) !== key), "run: node apps/api/scripts/gen-table-keys.mjs").toEqual([]);
  });
});
