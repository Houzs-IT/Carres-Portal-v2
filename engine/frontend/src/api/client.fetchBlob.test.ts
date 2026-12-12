import { beforeEach, describe, expect, test, vi } from "vitest";
import { AUTH_TOKEN_KEY } from "../lib/authToken";
import { api } from "./client";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(AUTH_TOKEN_KEY, "test-token");
  vi.restoreAllMocks();
});

function serveUntyped() {
  vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
    new Response("<script>alert(1)</script>", { status: 200, headers: { "Content-Type": "application/octet-stream" } }),
  );
}

describe("fetchBlob type hint", () => {
  test("re-types an untyped blob to a safe inline type", async () => {
    serveUntyped();
    expect((await api.fetchBlob("/api/x", "application/pdf")).type).toBe("application/pdf");
  });

  test.each(["text/html", "image/svg+xml", "application/xhtml+xml", "text/xml"])(
    "never re-types an untyped blob to %s",
    async (hint) => {
      serveUntyped();
      expect((await api.fetchBlob("/api/x", hint)).type).toBe("application/octet-stream");
    },
  );

  test("a blob the server sent with no type and an unsafe hint downloads", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
      new Response(new TextEncoder().encode("<script>alert(1)</script>"), { status: 200 }),
    );
    expect((await api.fetchBlob("/api/x", "text/html")).type).toBe("application/octet-stream");
  });
});
