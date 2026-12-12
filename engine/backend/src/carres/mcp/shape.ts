// Carres only (ported from Houzs ERP services/mcp-quick.ts and mcp-actions.ts): how the AI Connector names and
// opens records. Pure functions over the JSON the engine's own routes return.

type Obj = Record<string, unknown>;

export const obj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
export const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
export const str = (v: unknown): string => (v == null ? "" : String(v).trim());

/** The address a person opens a record at: the Carres portal, which signs them in and shows the engine page in
 *  its frame (`/operation/sc/<row>?at=<engine page>`, apps/web portal-nav.ts engineFor). */
export function portalLink(portalSite: string, enginePage: string): string {
  return `${portalSite.replace(/\/+$/, "")}/operation/sc/orders?at=${encodeURIComponent(enginePage)}`;
}

/** Keep only the named keys at every object level (rows stay rows). Empty list = unchanged. */
export function pickFields(v: unknown, fields: readonly string[]): unknown {
  if (!fields.length) return v;
  const keep = new Set(fields);
  const walk = (x: unknown, depth: number): unknown => {
    if (depth > 20) return x;
    if (Array.isArray(x)) return x.map((y) => walk(y, depth + 1));
    if (x && typeof x === "object") {
      const out: Obj = {};
      for (const [k, val] of Object.entries(x as Obj)) {
        if (keep.has(k)) out[k] = val;
        else if (val && typeof val === "object") {
          const inner = walk(val, depth + 1);
          if (inner && typeof inner === "object" && Object.keys(inner as Obj).length) out[k] = inner;
        }
      }
      return out;
    }
    return x;
  };
  return walk(v, 0);
}

const enc = encodeURIComponent;

export type FetchKind = { api: (id: string) => string; page: (id: string) => string };

/** Search hit type -> the record's detail endpoint and its engine page (the same pages /api/search links to). */
export const FETCH_KINDS: Record<string, FetchKind> = {
  sales_order: { api: (id) => `/api/scm/mfg-sales-orders/${enc(id)}`, page: (id) => `/scm/sales-orders/${enc(id)}` },
  purchase_order: { api: (id) => `/api/scm/mfg-purchase-orders/${enc(id)}`, page: (id) => `/scm/purchase-orders/${enc(id)}` },
  grn: { api: (id) => `/api/scm/grns/${enc(id)}`, page: (id) => `/scm/grns/${enc(id)}` },
  delivery_order: { api: (id) => `/api/scm/delivery-orders-mfg/${enc(id)}`, page: (id) => `/scm/delivery-orders/${enc(id)}` },
  sales_invoice: { api: (id) => `/api/scm/sales-invoices/${enc(id)}`, page: (id) => `/scm/sales-invoices/${enc(id)}` },
  purchase_invoice: { api: (id) => `/api/scm/purchase-invoices/${enc(id)}`, page: (id) => `/scm/purchase-invoices/${enc(id)}` },
  supplier: { api: (id) => `/api/scm/suppliers/${enc(id)}`, page: (id) => `/scm/suppliers/${enc(id)}` },
  customer: { api: (id) => `/api/scm/other-debtors/${enc(id)}`, page: (id) => `/scm/other-debtors/${enc(id)}` },
  credit_note: { api: (id) => `/api/scm/credit-notes/${enc(id)}`, page: (id) => `/scm/credit-notes/${enc(id)}` },
  delivery_return: { api: (id) => `/api/scm/delivery-returns/${enc(id)}`, page: (id) => `/scm/delivery-returns/${enc(id)}` },
  payment_voucher: { api: (id) => `/api/scm/payment-vouchers/${enc(id)}`, page: (id) => `/scm/payment-vouchers/${enc(id)}` },
  project: { api: (id) => `/api/projects/${enc(id)}`, page: (id) => `/projects?focus=${enc(id)}` },
  assr_case: { api: (id) => `/api/assr/${enc(id)}`, page: (id) => `/assr?focus=${enc(id)}` },
};

/** The fetch spec for a hit type; own keys only, so "__proto__" / "constructor" are not kinds. */
export function fetchKind(kind: string): FetchKind | null {
  return Object.prototype.hasOwnProperty.call(FETCH_KINDS, kind) ? FETCH_KINDS[kind] : null;
}

/** "sales_order" -> "Sales order". */
export const typeWord = (type: string): string => {
  const w = type.replace(/_/g, " ").trim();
  return w ? w[0].toUpperCase() + w.slice(1) : w;
};

export type SearchResult = { id: string; title: string; url: string; text: string };

/** /api/search's `{hits:[{type,id,title,subtitle,status,link}]}` -> ChatGPT-style results; id = "<type>:<id>". */
export function searchResults(body: unknown, link: (enginePage: string) => string, home: string, max = 20): SearchResult[] {
  const out: SearchResult[] = [];
  for (const raw of arr(obj(body).hits)) {
    const h = obj(raw);
    const type = str(h.type);
    const rid = str(h.id);
    if (!type || !rid) continue;
    const page = str(h.link);
    out.push({
      id: `${type}:${rid}`,
      title: `${typeWord(type)}: ${str(h.title) || rid}`,
      url: page.startsWith("/") && !page.startsWith("//") ? link(page) : home,
      text: [str(h.subtitle), str(h.status), str(h.date)].filter(Boolean).join(" · "),
    });
    if (out.length >= max) break;
  }
  return out;
}

/** "sales_order:CR-SO-2612-001" -> { kind, rowId }; null for anything else. */
export function parseFetchId(raw: unknown): { kind: string; rowId: string } | null {
  const m = /^([a-z_]{2,40}):([A-Za-z0-9._-]{1,80})$/.exec(String(raw ?? "").trim());
  return m ? { kind: m[1], rowId: m[2] } : null;
}

const NUMBER_KEYS = ["doc_no", "docNo", "po_number", "do_number", "grn_number", "invoice_number", "receipt_number", "note_number", "return_number", "voucher_number", "assr_no", "code", "name"];

/** A readable title for a fetched record: its type and document number (one level of nesting searched). */
export function docTitle(kind: string, rowId: string, doc: unknown): string {
  const top = obj(doc);
  const levels = [top, ...Object.values(top).filter((v) => v && typeof v === "object" && !Array.isArray(v)).map(obj)];
  for (const level of levels) {
    for (const k of NUMBER_KEYS) {
      const v = level[k];
      if (typeof v === "string" && v.trim()) return `${typeWord(kind)} ${v.trim()}`;
    }
  }
  return `${typeWord(kind)} ${rowId}`;
}

const DATE_KEYS = ["so_date", "do_date", "invoice_date", "po_date", "grn_date", "received_at", "return_date", "doc_date", "soDate", "doDate", "invoiceDate", "poDate", "receivedAt", "returnDate", "date", "created_at", "createdAt"];
const AMOUNT_KEYS = ["grand_total_sen", "grandTotalSen", "total_sen", "totalSen", "net_total_sen", "netTotalSen", "total_amount_sen", "totalAmountSen", "amount_sen", "amountSen"];

/** A document's date and amount (RM) from its detail reply: top level, then one level down. */
export function pickDateAmount(detail: unknown): { date: string | null; amountRM: number | null } {
  const top = obj(detail);
  const levels = [top, ...Object.values(top).filter((v) => v && typeof v === "object" && !Array.isArray(v)).map(obj)];
  let date: string | null = null;
  let amountRM: number | null = null;
  for (const level of levels) {
    if (date === null) {
      for (const k of DATE_KEYS) {
        const v = str(level[k]);
        if (/^\d{4}-\d{2}-\d{2}/.test(v)) {
          date = v.slice(0, 10);
          break;
        }
      }
    }
    if (amountRM === null) {
      for (const k of AMOUNT_KEYS) {
        const n = Number(level[k]);
        if (level[k] !== null && level[k] !== undefined && level[k] !== "" && Number.isFinite(n)) {
          amountRM = Math.round(n) / 100;
          break;
        }
      }
    }
  }
  return { date, amountRM };
}

/** A download name for the Content-Disposition header: an ASCII fallback plus the UTF-8 original. */
export function attachmentDisposition(filename: string): string {
  const ascii = filename.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  const utf8 = encodeURIComponent(filename).replace(/['()*]/g, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`);
  return `attachment; filename="${ascii}"; filename*=UTF-8''${utf8}`;
}

/** Downloads the connector hands out live 15 minutes, in the engine's private file store under this prefix. */
export const EXPORT_TTL_MS = 15 * 60 * 1000;
export const EXPORT_PREFIX = "mcp-exports/";
export const EXPORT_KEY_RE = /^[A-Za-z0-9_-]{40,64}$/;

/** Is an export link still alive? Missing or unreadable expiry = expired. */
export function exportAlive(expiresAt: string | undefined, now: number): boolean {
  const t = Date.parse(expiresAt ?? "");
  return Number.isFinite(t) && t > now;
}
