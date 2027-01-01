import type { Handler } from "hono";
import type { AppEnv } from "../types";
import { adminClient } from "./supabase";

export const HEALTH_DB_TIMEOUT_MS = 8000;

/**
 * GET /health/db (public, asked by the IT Hub): one real read by the way every screen reads, Supabase REST.
 * The service key, because there is no signed-in person here; the row is dropped and the reply is `ok` and
 * `db_ms` only. This API has no Hyperdrive path, and PostgREST asks the database every time.
 */
export const healthDb: Handler<AppEnv> = async (c) => {
  const started = Date.now();
  const abort = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let ok = false;
  const ask = async () => {
    const { error } = await adminClient(c.env).from("delivery_partners").select("id").limit(1).abortSignal(abort.signal);
    if (error) throw new Error(error.message);
  };
  try {
    await Promise.race([
      ask(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          abort.abort();
          reject(new Error(`no answer in ${HEALTH_DB_TIMEOUT_MS} ms`));
        }, HEALTH_DB_TIMEOUT_MS);
      }),
    ]);
    ok = true;
  } catch (e) {
    console.error("[health-db] failed:", e);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
  c.header("Cache-Control", "no-store");
  return c.json({ ok, db_ms: Date.now() - started }, ok ? 200 : 503);
};
