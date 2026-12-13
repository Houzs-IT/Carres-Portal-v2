import { env } from "cloudflare:test";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { app } from "../src/index";
import { pkceS256 } from "../src/carres/mcp/store";
import type { Env } from "../src/types";

// The Carres AI Connector end to end, on the real assembled engine: an AI app registers, the person allows it on
// the portal (a signed consent statement), the app swaps the code for a token, and every tool call reads AS THE
// PERSON. A role without a page is refused through the connector exactly as on the page (owner, 12 Dec 2026:
// "员工在系统里看不到的，MCP 也不能给").

const SECRET = "c".repeat(40);
const liveEnv = { ...env, CARRES_SSO_SECRET: SECRET, ENGINE_PUBLIC_URL: "https://engine.test", CARRES_PORTAL_SITE: "https://portal.test" } as unknown as Env;
const REDIRECT = "https://claude.ai/api/mcp/auth_callback";
const madeUsers: number[] = [];
const madeRoles: number[] = [];
let plainEmail = "";
let rolesReaderEmail = "";

const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** The portal's statement (apps/api scm-engine.ts engineAssertion), signed with the shared secret. */
async function assertion(claims: Record<string, unknown>): Promise<string> {
  const enc = new TextEncoder();
  const body = b64url(enc.encode(JSON.stringify({ exp: Date.now() + 45_000, ...claims })));
  const key = await crypto.subtle.importKey("raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return `${body}.${b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body))))}`;
}

async function role(perms: string[]): Promise<number> {
  const r = await env.DB.prepare(`INSERT INTO roles (name, description, permissions, scope_to_pic) VALUES (?, 'mcp test', ?, 0)`)
    .bind(`mcp-${crypto.randomUUID()}`, JSON.stringify(perms))
    .run();
  const id = Number(r.meta.last_row_id);
  madeRoles.push(id);
  return id;
}

async function user(roleId: number): Promise<string> {
  const email = `mcp-${crypto.randomUUID().slice(0, 8)}@test.local`;
  const r = await env.DB.prepare(`INSERT INTO users (email, name, password_hash, role_id, status, joined_at) VALUES (?, ?, 'unused', ?, 'active', datetime('now'))`)
    .bind(email, `MCP ${email.slice(4, 8)}`, roleId)
    .run();
  madeUsers.push(Number(r.meta.last_row_id));
  return email;
}

const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  app.request(path, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }, liveEnv);

/** The whole connect flow for one person; returns their access token. */
async function connect(email: string): Promise<string> {
  const reg = await post("/api/mcp/oauth/register", { client_name: "Claude", redirect_uris: [REDIRECT] });
  expect(reg.status).toBe(201);
  const { client_id } = (await reg.json()) as { client_id: string };
  const verifier = "v".repeat(20) + crypto.randomUUID().replace(/-/g, "");
  const challenge = await pkceS256(verifier);
  const auth = await app.request(
    `/api/mcp/oauth/authorize?response_type=code&client_id=${client_id}&redirect_uri=${encodeURIComponent(REDIRECT)}&state=s1&code_challenge=${challenge}&code_challenge_method=S256`,
    {},
    liveEnv,
  );
  expect(auth.status).toBe(302);
  const to = new URL(auth.headers.get("location") ?? "");
  expect(to.origin + to.pathname).toBe("https://portal.test/connect-ai");
  const request = to.searchParams.get("request") ?? "";

  const said = await assertion({ email, role: "operation", purpose: "mcp-consent", request });
  const described = await post("/api/mcp/oauth/consent", { assertion: said, request, decision: "describe" });
  expect(described.status).toBe(200);
  expect(await described.json()).toMatchObject({ app: "Claude", redirectHost: "claude.ai", allowed: true });

  const allowed = await post("/api/mcp/oauth/consent", { assertion: said, request, decision: "allow" });
  expect(allowed.status).toBe(200);
  const back = new URL(((await allowed.json()) as { redirect: string }).redirect);
  expect(back.searchParams.get("state")).toBe("s1");
  const code = back.searchParams.get("code") ?? "";

  const tok = await app.request(
    "/api/mcp/oauth/token",
    { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "authorization_code", code, code_verifier: verifier, client_id, redirect_uri: REDIRECT }).toString() },
    liveEnv,
  );
  expect(tok.status).toBe(200);
  const t = (await tok.json()) as { access_token: string; refresh_token: string };
  expect(t.access_token.startsWith("crmcp_")).toBe(true);
  return t.access_token;
}

async function tool(token: string, name: string, args: Record<string, unknown> = {}) {
  const res = await post("/api/mcp", { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }, { authorization: `Bearer ${token}` });
  expect(res.status).toBe(200);
  return ((await res.json()) as { result: { content: Array<{ type: string; text: string }>; isError?: boolean } }).result;
}

beforeAll(async () => {
  const ddl = [
    `CREATE TABLE IF NOT EXISTS mcp_oauth_clients (client_id TEXT PRIMARY KEY, client_name TEXT, redirect_uris TEXT NOT NULL, created_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS mcp_auth_requests (id TEXT PRIMARY KEY, client_id TEXT NOT NULL, redirect_uri TEXT NOT NULL, state TEXT, code_challenge TEXT NOT NULL, expires_at TEXT NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS mcp_oauth_codes (code_hash TEXT PRIMARY KEY, client_id TEXT NOT NULL, user_id INTEGER NOT NULL, redirect_uri TEXT NOT NULL, code_challenge TEXT NOT NULL, expires_at TEXT NOT NULL, used INTEGER NOT NULL DEFAULT 0)`,
    `CREATE TABLE IF NOT EXISTS mcp_tokens (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, client_id TEXT NOT NULL, access_hash TEXT NOT NULL, access_expires_at TEXT NOT NULL, refresh_hash TEXT NOT NULL, refresh_expires_at TEXT NOT NULL, created_at TEXT, last_used_at TEXT, revoked_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS mcp_calls (id TEXT PRIMARY KEY, token_id TEXT, user_id INTEGER NOT NULL, client_id TEXT, tool TEXT NOT NULL, target TEXT, status INTEGER, ok INTEGER NOT NULL, note TEXT, ms INTEGER, created_at TEXT)`,
  ];
  for (const s of ddl) await env.DB.prepare(s).run();
  plainEmail = await user(await role(["dashboard.read"]));
  rolesReaderEmail = await user(await role(["roles.read"]));
});

afterAll(async () => {
  for (const t of ["mcp_calls", "mcp_tokens", "mcp_oauth_codes", "mcp_auth_requests", "mcp_oauth_clients"]) await env.DB.exec(`DELETE FROM ${t}`);
  for (const id of madeUsers) await env.DB.prepare(`DELETE FROM users WHERE id = ?`).bind(id).run();
  for (const id of madeRoles) await env.DB.prepare(`DELETE FROM roles WHERE id = ?`).bind(id).run();
});

describe("Carres AI Connector, end to end on the engine", () => {
  test("no token: 401 with the discovery pointer an AI app follows", async () => {
    const res = await post("/api/mcp", { jsonrpc: "2.0", id: 1, method: "tools/list" });
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toContain('resource_metadata="https://engine.test/.well-known/oauth-protected-resource/api/mcp"');
    const meta = await app.request("/.well-known/oauth-authorization-server", {}, liveEnv);
    expect(await meta.json()).toMatchObject({ issuer: "https://engine.test", token_endpoint: "https://engine.test/api/mcp/oauth/token" });
  });

  test("a role without the page is refused through the connector, and the refusal is logged", async () => {
    const token = await connect(plainEmail);
    const r = await tool(token, "erp_get", { path: "/api/roles/permissions" });
    expect(r.isError).toBe(true);
    expect(r.content[0].text).toContain("Not available to your role");
    const row = await env.DB.prepare(`SELECT tool, status, ok, target FROM mcp_calls WHERE tool = 'erp_get' AND status = 403 ORDER BY created_at DESC LIMIT 1`).first<Record<string, unknown>>();
    expect(row).toMatchObject({ tool: "erp_get", status: 403, ok: 0, target: "/api/roles/permissions" });
  });

  test("the same read succeeds for a role that has the page", async () => {
    const token = await connect(rolesReaderEmail);
    const r = await tool(token, "erp_get", { path: "/api/roles/permissions" });
    expect(r.isError).toBeUndefined();
    expect(r.content[0].text.length).toBeGreaterThan(2);
    const who = JSON.parse((await tool(token, "whoami")).content[0].text) as { email: string; readOnly: boolean };
    expect(who).toMatchObject({ email: rolesReaderEmail, readOnly: true });
  });

  test("the token is not an API key: refused on a direct call, and refused for any write", async () => {
    const token = await connect(rolesReaderEmail);
    const direct = await app.request("/api/roles/permissions", { headers: { authorization: `Bearer ${token}` } }, liveEnv);
    expect(direct.status).toBe(403);
    const write = await app.request("/api/roles", { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: "{}" }, liveEnv);
    expect(write.status).toBe(403);
  });

  test("tools/list carries only read tools; the connector paths and sign-in are not readable through erp_get", async () => {
    const token = await connect(rolesReaderEmail);
    const res = await post("/api/mcp", { jsonrpc: "2.0", id: 1, method: "tools/list" }, { authorization: `Bearer ${token}` });
    const tools = ((await res.json()) as { result: { tools: Array<{ name: string; description: string; inputSchema: { properties: Record<string, unknown> }; annotations: { readOnlyHint: boolean } }> } }).result.tools;
    expect(tools.map((t) => t.name).sort()).toEqual(["erp_get", "fetch", "get_document", "get_file", "list_endpoints", "list_modules", "search", "whoami"]);
    expect(tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
    for (const t of tools.filter((x) => x.name === "get_file" || x.name === "get_document")) {
      expect(Object.keys(t.inputSchema.properties)).toContain("part");
      expect(t.description).not.toMatch(/download link|15 minutes|15-minute/i);
    }
    for (const path of ["/api/mcp/export/x", "/api/auth/me", "/api/carres-sso"]) {
      expect((await tool(token, "erp_get", { path })).isError).toBe(true);
    }
  });

  test("a consent statement never signs anyone in, and a sign-on statement never answers a consent", async () => {
    const sso = await post("/api/carres-sso", { assertion: await assertion({ email: rolesReaderEmail, role: "operation", purpose: "mcp-consent", request: "mcpa_x" }) });
    expect(sso.status).toBe(401);
    const consent = await post("/api/mcp/oauth/consent", { assertion: await assertion({ email: rolesReaderEmail, role: "operation" }), request: "mcpa_x", decision: "allow" });
    expect(consent.status).toBe(401);
  });

  test("a role outside the engine roles cannot allow", async () => {
    const reg = await post("/api/mcp/oauth/register", { client_name: "ChatGPT", redirect_uris: [REDIRECT] });
    const { client_id } = (await reg.json()) as { client_id: string };
    const auth = await app.request(`/api/mcp/oauth/authorize?response_type=code&client_id=${client_id}&redirect_uri=${encodeURIComponent(REDIRECT)}&code_challenge=abc&code_challenge_method=S256`, {}, liveEnv);
    const request = new URL(auth.headers.get("location") ?? "").searchParams.get("request") ?? "";
    const said = await assertion({ email: rolesReaderEmail, role: "dealer", purpose: "mcp-consent", request });
    const r = await post("/api/mcp/oauth/consent", { assertion: said, request, decision: "allow" });
    const back = new URL(((await r.json()) as { redirect: string }).redirect);
    expect(back.searchParams.get("error")).toBe("access_denied");
    expect(back.searchParams.get("code")).toBeNull();
  });
});
