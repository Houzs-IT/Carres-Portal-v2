// Carres only (not part of Houzs's code). What other systems send while Carres is under maintenance. A sender that
// may never send again must not lose it, so it is kept in the file store, encrypted, with the time it came. After the
// opening it goes through its own ordinary route, in order. What the route refuses goes to a list for staff.
import type { Env } from "../../types";
import { timingSafeEqualStr } from "../../services/auth";
import { SAVE_TRUSTS_MS, upgradeCode, upgradeKey, upgradeStatus } from "./state";

const KEY_BYTES = 32;
const LEASE_MS = 2 * 60_000;
const TRIES = 3;
const COUNTS_KEPT_MS = 30_000;
const MAX_ITEM_BYTES = 1_000_000;
/** What one server keeps in all, so that a sender gone wrong cannot fill the store. */
const MOST_KEPT = 5_000;
const ID = /^[0-9T:.Z-]{24}-[0-9a-f-]{36}$/;

type Bytes = Uint8Array<ArrayBuffer>;
type Secret = "CHAT_CALLBACK_KEY" | "FORM_INTAKE_KEY" | "SHEET_SYNC_KEY";

/** The addresses other systems send to and may not send to again. One not set up here (no key) is never kept. */
const DOORS = [
  { door: "customer-answer", path: "/api/chat-callback", header: "X-Chat-Key", secrets: ["CHAT_CALLBACK_KEY"] },
  { door: "service-form", path: "/api/assr-form-intake", header: "X-Intake-Key", secrets: ["FORM_INTAKE_KEY"] },
  { door: "delivery-sheet", path: "/api/delivery-sheet/updates", header: "X-Intake-Key", secrets: ["SHEET_SYNC_KEY"] },
  { door: "supplier-dates", path: "/api/delivery-sheet/po-dates", header: "X-Intake-Key", secrets: ["SHEET_SYNC_KEY"] },
  { door: "service-dates", path: "/api/assr-form-intake/delivery-dates", header: "X-Intake-Key", secrets: ["SHEET_SYNC_KEY", "FORM_INTAKE_KEY"] },
] as const satisfies ReadonlyArray<{ door: string; path: string; header: string; secrets: readonly Secret[] }>;
type Door = (typeof DOORS)[number];
type Meta = { k: string; at: string; door: string; tries?: string; why?: string };
export type ItemForStaff = { id: string; at: string; door: string; why: string; body: unknown };

/** The outside address this request is for, when it carries that address's own key. */
export function outsideDoor(request: Request, path: string, env: Env): Door | null {
  if (request.method !== "POST") return null;
  const door = DOORS.find((d) => d.path === path.replace(/\/$/, ""));
  const said = door ? request.headers.get(door.header) ?? "" : "";
  return door?.secrets.some((name) => { const secret = env[name]; return !!secret && timingSafeEqualStr(said, secret); }) ? door : null;
}

const arrivals = new WeakMap<Request, string>();
/** When a kept item first came, as ISO time; null for every ordinary request. Tied to the request object itself, so
 *  nothing a caller sends can set it. */
export const arrivedAt = (request: Request): string | null => arrivals.get(request) ?? null;

// The whole prefix is written here, so that tests/projectAttachmentKeyGate.test.ts reads the real folder.
const box = (code: string, which: "held" | "failed"): string => `system-upgrade/${code}/items/${which}/`;

function holdKeys(env: Pick<Env, "SYSTEM_UPGRADE_HOLD_KEYS">): Map<number, Bytes> {
  const keys = new Map<number, Bytes>();
  for (const entry of (env.SYSTEM_UPGRADE_HOLD_KEYS ?? "").split(/[\s,]+/)) {
    const m = /^(\d{1,4}):([A-Za-z0-9+/=]+)$/.exec(entry);
    if (!m) continue;
    try {
      const bytes = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
      if (bytes.length === KEY_BYTES) keys.set(Number(m[1]), bytes);
    } catch {
      console.error(`[system-upgrade] hold key ${m[1]} is not readable`);
    }
  }
  return keys;
}
export const canKeep = (env: Env): boolean => holdKeys(env).size > 0;

const aes = (bytes: Bytes, use: "encrypt" | "decrypt") => crypto.subtle.importKey("raw", bytes, "AES-GCM", false, [use]);

async function seal(env: Env, id: string, body: string): Promise<{ data: Bytes; k: string }> {
  const keys = holdKeys(env);
  const newest = Math.max(...keys.keys());
  const bytes = keys.get(newest);
  if (!bytes) throw new Error("no hold key is set");
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const closed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: new TextEncoder().encode(id) }, await aes(bytes, "encrypt"), new TextEncoder().encode(body)));
  const data = new Uint8Array(iv.length + closed.length);
  data.set(iv);
  data.set(closed, iv.length);
  return { data, k: String(newest) };
}

async function unseal(env: Env, id: string, k: string, data: Bytes): Promise<string | null> {
  try {
    const bytes = holdKeys(env).get(Number(k));
    if (!bytes) throw new Error(`hold key ${k} is missing`);
    const open = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12), additionalData: new TextEncoder().encode(id) }, await aes(bytes, "decrypt"), data.slice(12));
    return new TextDecoder().decode(open);
  } catch (e) {
    console.error("[system-upgrade] a kept item could not be opened", e instanceof Error ? e.message : e);
    return null;
  }
}

let keptHere = 0;

/** Keeps one item. Answers only once the file store has it; false = it could not be kept. */
export async function keepItem(request: Request, door: Door, env: Env, code: string): Promise<boolean> {
  try {
    if (keptHere >= MOST_KEPT || Number(request.headers.get("content-length") ?? 0) > MAX_ITEM_BYTES) return false;
    const body = await request.text();
    const said: unknown = body.length > MAX_ITEM_BYTES ? null : JSON.parse(body);
    if (typeof said !== "object" || said === null || (said as { dry_run?: unknown }).dry_run === true) return false;
    const at = new Date().toISOString();
    const id = `${at}-${crypto.randomUUID()}`;
    const { data, k } = await seal(env, id, body);
    await env.POD_BUCKET.put(box(code, "held") + id, data, { customMetadata: { k, at, door: door.door } satisfies Meta });
    keptHere += 1;
    counted.delete(code);
    return true;
  } catch (e) {
    console.error("[system-upgrade] an incoming item could not be kept", e instanceof Error ? e.message : e);
    return false;
  }
}

async function listIds(env: Env, prefix: string, limit: number): Promise<string[]> {
  const ids: string[] = [];
  let cursor: string | undefined;
  do {
    const found: R2Objects = await env.POD_BUCKET.list({ prefix, cursor, limit: Math.min(1000, limit - ids.length) });
    ids.push(...found.objects.map((o) => o.key.slice(prefix.length)));
    cursor = found.truncated ? found.cursor : undefined;
  } while (cursor && ids.length < limit);
  return ids.sort();
}

export const anyKept = async (env: Env, code: string): Promise<boolean> => (await listIds(env, box(code, "held"), 1)).length > 0;

const counted = new Map<string, { at: number; held: number; failed: number }>();

/** How many items wait, and how many need a person. Counts only, remembered for 30 seconds. */
export async function keptCounts(env: Env, code: string): Promise<{ held: number; failed: number }> {
  const known = counted.get(code);
  if (known && Date.now() - known.at < COUNTS_KEPT_MS) return { held: known.held, failed: known.failed };
  const [held, failed] = await Promise.all([listIds(env, box(code, "held"), 5000), listIds(env, box(code, "failed"), 5000)]);
  counted.set(code, { at: Date.now(), held: held.length, failed: failed.length });
  return { held: held.length, failed: failed.length };
}

const leaseKey = (code: string) => upgradeKey(code, "items/putting-back.json");

/** Only one server puts items back at a time. The lease runs out by itself if that server is cut off. */
async function lease(env: Env, code: string, held: R2Object | null, ms: number): Promise<R2Object | null> {
  if (held) return env.POD_BUCKET.put(leaseKey(code), JSON.stringify({ until: Date.now() + ms }), { onlyIf: { etagMatches: held.etag } });
  const other = await env.POD_BUCKET.get(leaseKey(code));
  if (other && (await other.json<{ until: number }>()).until > Date.now()) return null;
  return env.POD_BUCKET.put(leaseKey(code), JSON.stringify({ until: Date.now() + ms }), { onlyIf: other ? { etagMatches: other.etag } : { etagDoesNotMatch: "*" } });
}

async function openAndAnswering(env: Env, code: string): Promise<boolean> {
  if ((await upgradeStatus(env, code, null, SAVE_TRUSTS_MS)).phase !== "open") return false;
  try {
    await env.DB.prepare("SELECT 1 AS ok").first();
    return true;
  } catch {
    return false;
  }
}

type Result = "done" | { again: boolean; why: string };
const NOT_SAVED = "The system could not save it.";
const plain = (s: string) => s.replace(/\s*\u2014\s*/g, ", ").replace(/[^\x20-\x7e]/g, "?").slice(0, 300);

/** The route's own answer, read for what it means for an item that came earlier. */
function resultOf(status: number, said: { error?: unknown; reason?: unknown; message?: unknown; results?: unknown } | null): Result {
  const failed = Array.isArray(said?.results) && said.results.some((r: { error?: unknown } | null) => r?.error);
  if (status >= 200 && status < 300) return failed ? { again: true, why: "Some of its lines could not be saved." } : "done";
  const why = [said?.reason, said?.message, said?.error].find((w) => typeof w === "string");
  return { again: status >= 500 || status === 401 || status === 409 || status === 429, why: plain(why ?? "") || NOT_SAVED };
}

/**
 * Runs the kept items through `send`, oldest first and one at a time. An item leaves the box only when its route has
 * taken it, or together with its place on the list for staff. While one waits for another try, the later ones of the
 * same sender wait behind it.
 */
export async function putBackItems(env: Env, send: (request: Request) => Promise<Response>, most: number): Promise<{ done: number; waiting: number; failed: number }> {
  const out = { done: 0, waiting: 0, failed: 0 };
  const code = upgradeCode(env);
  if (!code) return out;
  const ids = await listIds(env, box(code, "held"), most);
  if (ids.length === 0 || !(await openAndAnswering(env, code))) return out;
  let mine = await lease(env, code, null, LEASE_MS);
  if (!mine) return out;
  const behind = new Set<string>();
  try {
    for (const id of ids) {
      if (!(await openAndAnswering(env, code))) break;
      const renewed: R2Object | null = await lease(env, code, mine, LEASE_MS);
      if (!renewed) return out;
      mine = renewed;
      const key = box(code, "held") + id;
      const object = await env.POD_BUCKET.get(key);
      if (!object) continue;
      const meta = object.customMetadata as unknown as Meta;
      if (behind.has(meta.door)) { out.waiting++; continue; }
      const data = new Uint8Array(await object.arrayBuffer());
      const body = await unseal(env, id, meta.k, data);
      const door = DOORS.find((d) => d.door === meta.door);
      let result: Result = { again: false, why: "The kept item could not be read." };
      if (body !== null && door) {
        const request = new Request(`https://kept.invalid${door.path}`, { method: "POST", headers: { "content-type": "application/json", [door.header]: door.secrets.map((name) => env[name]).find(Boolean) ?? "" }, body });
        arrivals.set(request, meta.at);
        try {
          const answer = await send(request);
          result = resultOf(answer.status, (await answer.json().catch(() => null)) as { error?: unknown } | null);
        } catch {
          result = { again: true, why: NOT_SAVED };
        }
      }
      if (result === "done") { await env.POD_BUCKET.delete(key); out.done++; continue; }
      const tries = Number(meta.tries ?? 0) + 1;
      if (result.again && tries < TRIES) {
        await env.POD_BUCKET.put(key, data, { customMetadata: { ...meta, tries: String(tries) } satisfies Meta });
        behind.add(meta.door);
        out.waiting++;
        continue;
      }
      await env.POD_BUCKET.put(box(code, "failed") + id, data, { customMetadata: { ...meta, why: result.why } satisfies Meta });
      await env.POD_BUCKET.delete(key);
      out.failed++;
    }
  } finally {
    counted.delete(code);
    await lease(env, code, mine, 0);
  }
  if (out.done || out.waiting || out.failed) console.log(`[system-upgrade] kept items put back: ${out.done}, waiting ${out.waiting}, for staff ${out.failed}`);
  return out;
}

/** What staff have to look at, oldest first. */
export async function itemsForStaff(env: Env, code: string): Promise<ItemForStaff[]> {
  const prefix = box(code, "failed");
  const out: ItemForStaff[] = [];
  for (const id of await listIds(env, prefix, 200)) {
    const object = await env.POD_BUCKET.get(prefix + id);
    if (!object) continue;
    const meta = object.customMetadata as unknown as Meta;
    const text = await unseal(env, id, meta.k, new Uint8Array(await object.arrayBuffer()));
    out.push({ id, at: meta.at, door: meta.door, why: meta.why ?? "", body: text === null ? null : (JSON.parse(text) as unknown) });
  }
  return out;
}

/** "again" puts one back in the queue, anything else takes it off the list. False = it is not on the list. */
export async function settleItem(env: Env, code: string, id: string, how: "again" | "settled"): Promise<boolean> {
  if (!ID.test(id)) return false;
  const key = box(code, "failed") + id;
  const object = await env.POD_BUCKET.get(key);
  if (!object) return false;
  if (how === "again") {
    const { k, at, door } = object.customMetadata as unknown as Meta;
    await env.POD_BUCKET.put(box(code, "held") + id, await object.arrayBuffer(), { customMetadata: { k, at, door } satisfies Meta });
  }
  await env.POD_BUCKET.delete(key);
  counted.delete(code);
  return true;
}
