import { describe, it, expect, beforeEach, afterEach, afterAll, vi } from "vitest";
import { signTestJwt, useTestJwks } from "../../test/jwt";
import app from "../../index";
import { _setJwksForTesting } from "../../middleware/auth";

const USER = "11111111-1111-1111-1111-000000000997";
const baseEnv = {
  SUPABASE_URL: "https://test.supabase.co",
  SUPABASE_ANON_KEY: "test-anon",
  SUPABASE_SERVICE_ROLE_KEY: "test-service",
  SUPABASE_JWT_SECRET: "unused",
  STAFF_SESSION_SECRET: "test-staff-secret-0240-abcdef",
};
const engineEnv = { ...baseEnv, SCM_ENGINE_API: "https://engine.test/", SCM_ENGINE_SITE: "https://scm.test/", SCM_ENGINE_SSO_SECRET: "s".repeat(32) };
const REQUEST = "mcpa_abcdefghijklmnopqrstuvwx";

async function post(env: object, body: unknown, role = "operation") {
  const jwt = await signTestJwt(USER, { email: "ops@carres.com", app_metadata: { role } });
  return app.fetch(
    new Request("http://t/api/operation/scm-engine/mcp-consent", { method: "POST", headers: { Authorization: `Bearer ${jwt}`, "content-type": "application/json" }, body: JSON.stringify(body) }),
    env,
  );
}

beforeEach(() => useTestJwks());
afterEach(() => vi.restoreAllMocks());
afterAll(() => _setJwksForTesting(null));

describe("POST /api/operation/scm-engine/mcp-consent (the AI Connector's Allow screen)", () => {
  it("501 when the engine is not set up", async () => {
    expect((await post(baseEnv, { request: REQUEST, decision: "describe" })).status).toBe(501);
  });

  it("403 for a role that does not open Supply Chain", async () => {
    expect((await post(engineEnv, { request: REQUEST, decision: "allow" }, "dealer")).status).toBe(403);
  });

  it("400 for a malformed request id or decision, without calling the engine", async () => {
    const spy = vi.spyOn(globalThis, "fetch");
    expect((await post(engineEnv, { request: "../etc", decision: "allow" })).status).toBe(400);
    expect((await post(engineEnv, { request: REQUEST, decision: "write" })).status).toBe(400);
    expect(spy).not.toHaveBeenCalled();
  });

  it("answers for the signed-in person with a statement signed for this one request", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ redirect: "https://claude.ai/cb?code=x" }), { status: 200 }));
    const res = await post(engineEnv, { request: REQUEST, decision: "allow" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ redirect: "https://claude.ai/cb?code=x" });
    const [url, init] = spy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://engine.test/api/mcp/oauth/consent");
    const sent = JSON.parse(String(init.body)) as { assertion: string; request: string; decision: string };
    expect(sent).toMatchObject({ request: REQUEST, decision: "allow" });
    const claims = JSON.parse(atob(sent.assertion.split(".")[0].replace(/-/g, "+").replace(/_/g, "/")));
    expect(claims).toMatchObject({ email: "ops@carres.com", role: "operation", purpose: "mcp-consent", request: REQUEST });
  });

  it("passes an expired request through as 410 with the engine's words", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ error: "This link has expired" }), { status: 410 }));
    const res = await post(engineEnv, { request: REQUEST, decision: "describe" });
    expect(res.status).toBe(410);
    expect(await res.json()).toMatchObject({ error: "expired", message: "This link has expired" });
  });

  it("502 when the engine cannot be reached", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("down"));
    expect((await post(engineEnv, { request: REQUEST, decision: "deny" })).status).toBe(502);
  });
});
