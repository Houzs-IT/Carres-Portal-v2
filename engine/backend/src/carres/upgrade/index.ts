// Carres only (not part of Houzs's code). The maintenance switch in this server: what stays open, what is kept, and
// what the timers still owe. src/index.ts calls these from its entry point and nowhere else.
import type { Env } from "../../types";
import { withPgDb } from "../../middleware/db";
import { isRead, systemUpgradeGate, TESTER_HEADER, UPGRADE_HEADER } from "./gate";
import { anyKept, canKeep, keepItem, keptCounts, outsideDoor, putBackItems } from "./kept";
import { oweTimer, takeOwedTimers } from "./owed";
import { jobsPaused, reopenedLately, upgradeCode } from "./state";

export { TESTER_HEADER, UPGRADE_HEADER };

type AppFetch = (request: Request, env: Env, ctx: ExecutionContext) => Response | Promise<Response>;
type Timer = (event: ScheduledController, env: Env, ctx: ExecutionContext) => Promise<void>;

const SERVER = "engine";
const OPEN_PATHS = new Set(["/", "/health", "/health/db"]);
/** Once a day, or with work only one hour of the day has: 10:00, 00:05 and the 08:00 half hours, Malaysia time. */
const onceADay = ({ cron, scheduledTime }: ScheduledController): boolean =>
  cron === "0 2 * * *" || cron === "5 16 * * *" || (cron === "*/30 * * * *" && new Date(scheduledTime).getUTCHours() === 0);

const QUEUE_WAIT_SECONDS = 300;

function alwaysOpen(request: Request, path: string): boolean {
  // The portal's own server signs these (sso.ts), and it asks only for someone its own door let in.
  if (path === "/api/carres-sso") return true;
  if (!isRead(request)) return false;
  // Unsigned, the supplier sign-in check answers 401 without the database: the release reads it (deploy-engine.yml).
  return OPEN_PATHS.has(path) || (path === "/api/carres-supplier/auth/me" && !request.headers.has("Authorization"));
}

async function detail(env: Env, code: string | null): Promise<{ missing: string[]; held: number | null; failed: number | null }> {
  const missing = canKeep(env) ? [] : ["The key that protects kept items is not set (SYSTEM_UPGRADE_HOLD_KEYS)."];
  try {
    return { missing, ...(code ? await keptCounts(env, code) : { held: null, failed: null }) };
  } catch {
    return { missing: [...missing, "The file store does not answer, so incoming items could not be kept."], held: null, failed: null };
  }
}

async function keep(env: Env, request: Request, path: string, code: string, closed: boolean): Promise<unknown> {
  const door = outsideDoor(request, path, env);
  // Straight after the opening the kept ones go first, or a newer answer could be overtaken by an older one.
  if (!door || (!closed && !(await anyKept(env, code).catch(() => false)))) return null;
  return (await keepItem(closed ? request : (request.clone() as Request), door, env, code)) ? { ok: true, held: true } : null;
}

const putBack = (env: Env, ctx: ExecutionContext, app: AppFetch, most: number): Promise<unknown> =>
  putBackItems(withPgDb(env), async (request) => app(request, env, ctx), most)
    .catch((e) => console.error("[system-upgrade] kept items were not put back", e instanceof Error ? e.message : e));

/** The entry point's fetch: the maintenance door, then the app. */
export async function fetchBehindGate(request: Request, env: Env, ctx: ExecutionContext, app: AppFetch, origin: (origin: string) => string | undefined): Promise<Response> {
  const answered = await systemUpgradeGate(request, env, {
    keepAlive: (work) => ctx.waitUntil(work),
    origin,
    alwaysOpen,
    detail: (code) => detail(env, code),
    afterOpening: () => putBack(env, ctx, app, 25),
    keep: (r, path, code, status) => (status.phase === "closed" || reopenedLately(status) ? keep(env, r, path, code, status.phase === "closed") : Promise.resolve(null)),
  });
  return answered ?? app(request, env, ctx);
}

/** True when this timer must not run now. A once-a-day one is written down first. */
export async function timerPaused(event: ScheduledController, env: Env, ctx: ExecutionContext): Promise<boolean> {
  if (!(await jobsPaused(env, (work) => ctx.waitUntil(work)))) return false;
  console.log(`[system-upgrade] timer ${event.cron} skipped: the system is under maintenance`);
  const code = upgradeCode(env);
  if (code && onceADay(event)) {
    await oweTimer(env, code, SERVER, event.cron, event.scheduledTime).catch((e) => console.error("[system-upgrade] the skipped timer was not written down", e instanceof Error ? e.message : e));
  }
  return true;
}

/** What the maintenance left to do, from the 5 minute timer: nothing at all in normal use. */
export async function afterMaintenance(env: Env, ctx: ExecutionContext, app: AppFetch, timer: Timer): Promise<void> {
  await putBack(env, ctx, app, 200);
  const code = upgradeCode(env);
  if (!code) return;
  try {
    for (const owed of await takeOwedTimers(env, code, SERVER)) {
      console.log(`[system-upgrade] timer ${owed.cron} of ${new Date(owed.scheduledTime).toISOString()} runs now`);
      await timer({ ...owed, noRetry: () => {} }, env, ctx);
    }
  } catch (e) {
    console.error("[system-upgrade] a skipped timer did not run", e instanceof Error ? e.message : e);
  }
}

/** Scans waiting to be read go back in the queue instead of using up their tries. */
export async function queuePaused<T>(batch: MessageBatch<T>, env: Env, again: Queue<T> | undefined, ctx: ExecutionContext): Promise<boolean> {
  if (!(await jobsPaused(env, (work) => ctx.waitUntil(work)))) return false;
  for (const msg of batch.messages) {
    try {
      if (!again) throw new Error("no queue");
      await again.send(msg.body, { delaySeconds: QUEUE_WAIT_SECONDS });
      msg.ack();
    } catch {
      msg.retry({ delaySeconds: QUEUE_WAIT_SECONDS });
    }
  }
  return true;
}
