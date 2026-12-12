// @vitest-project light
import { describe, expect, it } from "vitest";
import { classifyPath, redactMoney, redactSecrets } from "../src/carres/mcp/access";
import { ALL_PAGES_MAX_PAGES, ALL_PAGES_MAX_ROWS, joinedReply, pagingOf, readAllPages, type PageRead } from "../src/carres/mcp/all-pages";
import { FILE_EMBED_MAX_BYTES, fileIdOf, parseFileId, pickDocumentHit, runGetDocument, runGetFile, type DocRead, type GetDocumentDeps } from "../src/carres/mcp/documents";
import { rateDecision, RATE_PER_DAY, RATE_PER_MINUTE } from "../src/carres/mcp/ratelimit";
import { parseFetchId, portalLink, searchResults } from "../src/carres/mcp/shape";
import { validRedirectUri, validVerifier } from "../src/carres/mcp/store";

// The AI Connector's pure parts (src/carres/mcp). The end-to-end flow on the real engine, including a role refused
// through the connector, is tests/carresMcpConnector.test.ts.

describe("paths the connector may read", () => {
  it("refuses sign-in, the connector itself, the sign-on door and the supplier API", () => {
    for (const p of ["/api/auth/me", "/api/mcp/export/x", "/api/carres-sso", "/api/carres-supplier/orders", "/api/mail-center/threads"]) {
      expect(classifyPath(p).ok).toBe(false);
    }
  });
  it("refuses a path outside /api and path tricks", () => {
    expect(classifyPath("/health").ok).toBe(false);
    expect(classifyPath("/api/scm/../auth/me").ok).toBe(false);
  });
  it("allows an ordinary engine list", () => {
    expect(classifyPath("/api/scm/mfg-sales-orders")).toEqual({ ok: true, path: "/api/scm/mfg-sales-orders" });
  });
});

describe("what is stripped from a reply", () => {
  it("credentials always", () => {
    const { value, removed } = redactSecrets({ name: "A", password_hash: "x", nested: [{ r2_key: "k", ok: 1 }] });
    expect(value).toEqual({ name: "A", nested: [{ ok: 1 }] });
    expect([...removed].sort()).toEqual(["password_hash", "r2_key"]);
  });
  it("cost and margin unless the person may see them", () => {
    const row = { item: "SOFA", unit_cost_sen: 100, margin_pct: 30, price_sen: 200 };
    expect(redactMoney(row, { finance: false, productCost: false }).value).toEqual({ item: "SOFA", price_sen: 200 });
    expect(redactMoney(row, { finance: true, productCost: true }).value).toEqual(row);
  });
});

describe("erp_get all_pages", () => {
  const pages = (rowsTotal: number, size: number) => async (start: number, mode: "page" | "offset"): Promise<PageRead> => {
    const from = mode === "page" ? (start - 1) * size : start;
    const rows = Array.from({ length: Math.max(0, Math.min(size, rowsTotal - from)) }, (_, i) => ({ n: from + i }));
    return { ok: true, value: { rows, total: rowsTotal } };
  };

  it("reads page after page by `page` and stops at the total", async () => {
    const read = pages(250, 100);
    const r = await readAllPages((p) => read(p, "page"), pagingOf({ limit: 100 }));
    if (!r.ok) throw new Error("expected ok");
    expect(r.rows).toHaveLength(250);
    expect(r.pagesRead).toBe(3);
    expect(r.next).toBeNull();
  });

  it("reads by `offset` when the query carries one", async () => {
    const read = pages(130, 50);
    const paging = pagingOf({ offset: 20, limit: 50 });
    expect(paging).toEqual({ mode: "offset", start: 20 });
    const r = await readAllPages((o) => read(o, "offset"), paging);
    if (!r.ok) throw new Error("expected ok");
    expect(r.rows).toHaveLength(110);
    expect((r.rows[0] as { n: number }).n).toBe(20);
  });

  it("stops at the row cap and says where to continue", async () => {
    const read = pages(10_000, 500);
    const r = await readAllPages((p) => read(p, "page"), pagingOf({}));
    if (!r.ok) throw new Error("expected ok");
    expect(r.rows).toHaveLength(ALL_PAGES_MAX_ROWS);
    expect(r.next).toBe(ALL_PAGES_MAX_ROWS / 500 + 1);
    expect(joinedReply(r).allPages).toMatchObject({ continueWith: { page: 5 } });
  });

  it("stops at the page cap", async () => {
    const read = pages(10_000, 10);
    const r = await readAllPages((p) => read(p, "page"), pagingOf({}));
    if (!r.ok) throw new Error("expected ok");
    expect(r.pagesRead).toBe(ALL_PAGES_MAX_PAGES);
  });

  it("stops when the endpoint ignores the paging parameter", async () => {
    const r = await readAllPages(async () => ({ ok: true, value: { rows: [{ n: 1 }, { n: 2 }] } }), pagingOf({}));
    if (!r.ok) throw new Error("expected ok");
    expect(r.rows).toHaveLength(2);
    expect(r.stoppedBecause).toContain("ignores");
  });

  it("passes the first page's refusal through", async () => {
    const r = await readAllPages(async () => ({ ok: false, status: 403, message: "Not available to your role", note: "no permission" }), pagingOf({}));
    expect(r).toMatchObject({ ok: false, status: 403 });
  });
});

describe("get_document: exact match only", () => {
  const body = {
    hits: [
      { type: "sales_order", id: "CR-SO-2612-0110", title: "CR-SO-2612-0110", subtitle: "Tan" },
      { type: "sales_order", id: "CR-SO-2612-011", title: "CR-SO-2612-011", subtitle: "Lee" },
    ],
  };
  it("takes the hit whose number is exactly the one asked for, case and spaces ignored", () => {
    expect(pickDocumentHit(body, " cr-so-2612-011 ").hit?.id).toBe("CR-SO-2612-011");
  });
  it("never takes a near miss; offers candidates instead", () => {
    const r = pickDocumentHit(body, "CR-SO-2612-01");
    expect(r.hit).toBeNull();
    expect(r.candidates).toHaveLength(2);
  });
});

type Store = { read: Record<string, DocRead>; raw: Record<string, unknown>; files: Record<string, { status: number; contentType: string; body: Uint8Array }> };

function deps(s: Store, fetched: string[] = []): GetDocumentDeps {
  return {
    link: (p) => `https://portal.test${p}`,
    financeViewer: false,
    read: async (path, query) => s.read[query ? `${path}?${JSON.stringify(query)}` : path] ?? { ok: false, status: 404, message: "Carres ERP answered: Not found", note: "" },
    readRaw: async (path) => ({ status: path in s.raw ? 200 : 404, value: s.raw[path] ?? null }),
    printout: async () => ({ status: 200, download: "https://engine.test/api/mcp/export/k" }),
    fetchFile: async (path) => {
      fetched.push(path);
      return s.files[path] ?? { status: 404, contentType: "", body: new Uint8Array() };
    },
    store: async () => "https://engine.test/api/mcp/export/file",
  };
}

const GRN = "/api/scm/grns/GRN-1";
const grnStore = (fileBytes: number, mime = "image/jpeg"): Store => ({
  read: {
    [`/api/search?${JSON.stringify({ q: "GRN-1" })}`]: { ok: true, status: 200, value: { hits: [{ type: "grn", id: "GRN-1", title: "GRN-1" }] } },
    [GRN]: { ok: true, status: 200, value: { grn: { grn_number: "GRN-1", status: "posted", received_at: "2026-12-01" }, items: [{ item_code: "SOFA", qty: 2 }] } },
    [`${GRN}/files`]: { ok: true, status: 200, value: { files: [{ id: 7, file_name: "delivery-note.jpg", mime, size_bytes: fileBytes }] } },
  },
  raw: {},
  files: { [`${GRN}/files/7`]: { status: 200, contentType: mime, body: new Uint8Array(fileBytes) } },
});

describe("get_document lists files; get_file serves only a listed one", () => {
  it("returns the key data and the LIST of files, never their bytes", async () => {
    const fetched: string[] = [];
    const r = await runGetDocument(deps(grnStore(2048), fetched), "GRN-1", true);
    expect(r.isError).toBe(false);
    expect(r.attached).toHaveLength(0);
    expect(fetched).toHaveLength(0);
    const out = JSON.parse(r.text) as { document: string; files: Array<{ fileId: string; name: string; sizeKB: number }>; pdf: { serverPdf: boolean } };
    expect(out.document).toBe("Grn GRN-1");
    expect(out.files).toEqual([{ fileId: "grn:GRN-1:file/7", name: "delivery-note.jpg", mimeType: "image/jpeg", sizeKB: 2 }]);
    expect(out.pdf.serverPdf).toBe(false);
  });

  it("serves a listed image as an image, with a link", async () => {
    const r = await runGetFile(deps(grnStore(2048)), "grn:GRN-1:file/7");
    expect(r.isError).toBe(false);
    expect(r.attached[0]).toMatchObject({ type: "image", mimeType: "image/jpeg" });
    expect(JSON.parse(r.text)).toMatchObject({ download: "https://engine.test/api/mcp/export/file", embedded: true });
  });

  it("serves a PDF as an embedded resource", async () => {
    const r = await runGetFile(deps(grnStore(4096, "application/pdf")), "grn:GRN-1:file/7");
    expect(r.attached[0]).toMatchObject({ type: "resource", resource: { mimeType: "application/pdf" } });
  });

  it("over 15 MB: the link only", async () => {
    const r = await runGetFile(deps(grnStore(FILE_EMBED_MAX_BYTES + 1)), "grn:GRN-1:file/7");
    expect(r.isError).toBe(false);
    expect(r.attached).toHaveLength(0);
    expect(JSON.parse(r.text)).toMatchObject({ embedded: false });
  });

  it("refuses an id that is not on the record's list, without reading it", async () => {
    const fetched: string[] = [];
    const r = await runGetFile(deps(grnStore(2048), fetched), "grn:GRN-1:file/8");
    expect(r).toMatchObject({ isError: true, status: 404, note: "not listed" });
    expect(fetched).toHaveLength(0);
  });

  it("refuses a file whose record the person cannot open (the route's 403 passes through)", async () => {
    const s = grnStore(2048);
    s.read[GRN] = { ok: false, status: 403, message: "Not available to your role", note: "no permission" };
    const fetched: string[] = [];
    const r = await runGetFile(deps(s, fetched), "grn:GRN-1:file/7");
    expect(r).toMatchObject({ isError: true, status: 403 });
    expect(fetched).toHaveLength(0);
  });

  it("refuses a malformed id", async () => {
    expect((await runGetFile(deps(grnStore(1)), "file/7")).status).toBe(400);
  });

  it("a fileId carries its owning record", () => {
    expect(parseFileId(fileIdOf("sales_order", "CR-SO-1", "line/5/a.jpg"))).toEqual({ type: "sales_order", id: "CR-SO-1", key: "line/5/a.jpg" });
  });
});

describe("search and fetch ids", () => {
  it("search hits become ids fetch understands, linked through the portal", () => {
    const out = searchResults({ hits: [{ type: "sales_order", id: "CR-SO-1", title: "CR-SO-1", link: "/scm/sales-orders/CR-SO-1" }] }, (p) => portalLink("https://portal.test", p), "https://portal.test");
    expect(out[0]).toMatchObject({ id: "sales_order:CR-SO-1", url: "https://portal.test/operation/sc/orders?at=%2Fscm%2Fsales-orders%2FCR-SO-1" });
    expect(parseFetchId(out[0].id)).toEqual({ kind: "sales_order", rowId: "CR-SO-1" });
    expect(parseFetchId("../etc:x")).toBeNull();
  });
});

describe("sign-in checks", () => {
  it("redirect addresses: https, or http on loopback only", () => {
    expect(validRedirectUri("https://claude.ai/api/mcp/auth_callback")).toBe(true);
    expect(validRedirectUri("http://localhost:6274/cb")).toBe(true);
    expect(validRedirectUri("http://evil.test/cb")).toBe(false);
    expect(validRedirectUri("https://a.test/cb#frag")).toBe(false);
  });
  it("PKCE verifiers are 43-128 characters", () => {
    expect(validVerifier("a".repeat(43))).toBe(true);
    expect(validVerifier("a".repeat(42))).toBe(false);
  });
  it("rate limit: 60 a minute, 3,000 a day", () => {
    expect(rateDecision({ minute: RATE_PER_MINUTE - 1, day: 10 })).toBeNull();
    expect(rateDecision({ minute: RATE_PER_MINUTE, day: 10 })).toContain("Too many");
    expect(rateDecision({ minute: 0, day: RATE_PER_DAY })).toContain("Daily limit");
  });
});
