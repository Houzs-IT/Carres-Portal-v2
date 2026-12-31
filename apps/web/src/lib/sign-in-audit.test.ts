import { afterEach, describe, expect, it, vi } from "vitest";
import { isRefusedPassword, reportSignInRefused, reportSignOut } from "./sign-in-audit";

afterEach(() => vi.unstubAllGlobals());

describe("sign-in and sign-out reach the audit trail (0783)", () => {
  it("a refused password is reported with the email only", () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    reportSignInRefused("a@carres.test");
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(String(url)).toMatch(/\/public\/sign-in-failed$/);
    expect(JSON.parse(String((init as RequestInit).body))).toEqual({ email: "a@carres.test" });
  });

  it("a sign-out is reported with the session it ends, and never without one", () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    reportSignOut(undefined);
    expect(fetchMock).not.toHaveBeenCalled();
    reportSignOut("token-1");
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(String(url)).toMatch(/\/api\/audit-trail\/sign-out$/);
    expect((init as RequestInit).headers).toEqual({ Authorization: "Bearer token-1" });
  });

  it("a failing report never throws", () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(() => reportSignInRefused("a@carres.test")).not.toThrow();
    expect(() => reportSignOut("t")).not.toThrow();
  });

  it("only a refused email and password counts, not a network error", () => {
    expect(isRefusedPassword({ status: 400, code: "invalid_credentials" })).toBe(true);
    expect(isRefusedPassword({ status: 0 })).toBe(false);
    expect(isRefusedPassword(null)).toBe(false);
  });
});
