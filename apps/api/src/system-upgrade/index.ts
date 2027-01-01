/* The maintenance switch in the portal's API: what stays open, and what the timers still owe. Nothing is kept here:
   Stripe is the only sender from outside, and it sends again by itself. `src/index.ts` calls these and nothing else. */
import type { Bindings } from "../types";
import { isRead, systemUpgradeGate, TESTER_HEADER, UPGRADE_HEADER } from "./gate";
import { oweTimer, takeOwedTimers } from "./owed";
import { jobsPaused, upgradeCode } from "./state";

export { TESTER_HEADER, UPGRADE_HEADER };

const SERVER = "portal";
const DAILY = "0 1 * * *";
const WORK_ACTIVITY = "* 0-12 * * *";
const OPEN_PATHS = new Set(["/health", "/health/db", "/health/api-door"]);
/* The engine's own server signs these, and it asks only for someone its own door let in. */
const ENGINE_PATHS = /^\/engine\/(staff-accounts|supplier-finance)(\/|$)/;

const malaysiaDay = (at: number) => new Date(at + 8 * 60 * 60_000).toISOString().slice(0, 10);

/** Answers the request itself (status address, refusal), or null to let it through. */
export const upgradeDoor = (request: Request, env: Bindings, ctx: ExecutionContext | undefined, origin: (origin: string) => string | null): Promise<Response | null> =>
  systemUpgradeGate(request, env, {
    keepAlive: ctx ? (work) => ctx.waitUntil(work) : null,
    origin,
    alwaysOpen: (r, path) => (isRead(r) && OPEN_PATHS.has(path)) || ENGINE_PATHS.test(path),
    detail: async () => ({ missing: env.POD_BUCKET ? [] : ["The file store for the saved switch is not connected (POD_BUCKET)."], held: 0, failed: 0 }),
    afterOpening: null,
    keep: null,
  });

/** True when this timer must not run now. One that would be missed for the day is written down first. */
export async function timerPaused(event: ScheduledController, env: Bindings, ctx: ExecutionContext): Promise<boolean> {
  if (!(await jobsPaused(env, (work) => ctx.waitUntil(work)))) return false;
  const code = upgradeCode(env);
  /* The activity check fires every minute: one note in five is enough. */
  const owes = event.cron === DAILY || (event.cron === WORK_ACTIVITY && new Date(event.scheduledTime).getUTCMinutes() % 5 === 0);
  if (code && owes) await oweTimer(env, code, SERVER, event.cron, event.scheduledTime).catch((e) => console.error("the skipped timer was not written down", e));
  return true;
}

/** The timers the maintenance skipped, run once after the opening. Nothing at all in normal use. */
export async function runOwedTimers(env: Bindings, run: (cron: string) => Promise<void>): Promise<void> {
  const code = upgradeCode(env);
  if (!code) return;
  for (const owed of await takeOwedTimers(env, code, SERVER)) {
    /* The activity check reads today's hours, so yesterday's cannot be made up. */
    if (owed.cron === WORK_ACTIVITY && malaysiaDay(owed.scheduledTime) !== malaysiaDay(Date.now())) continue;
    await run(owed.cron).catch((e) => console.error(`skipped timer ${owed.cron} failed:`, e));
  }
}
