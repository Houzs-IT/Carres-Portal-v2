// Carres only (not part of Houzs's code). The same file twice: engine/backend/src/carres/upgrade/owed.ts and
// apps/api/src/system-upgrade/owed.ts; apps/web/src/systemUpgrade/copies.test.ts keeps them equal.
//
// A timer that runs once a day fell into the maintenance: written down, so that it runs after the opening.
import { upgradeKey, type UpgradeEnv } from "./state";

const DROPPED_AFTER_MS = 20 * 60 * 60_000;
const box = (code: string): string => upgradeKey(code, "owed/");

export async function oweTimer(env: UpgradeEnv, code: string, server: string, cron: string, scheduledTime: number): Promise<void> {
  await env.POD_BUCKET?.put(`${box(code)}${server}/${encodeURIComponent(cron)}`, JSON.stringify({ cron, scheduledTime }));
}

/** The timers this server still owes, each given once. One older than 20 hours is dropped: its next run is near. */
export async function takeOwedTimers(env: UpgradeEnv, code: string, server: string): Promise<{ cron: string; scheduledTime: number }[]> {
  const files = env.POD_BUCKET;
  if (!files) return [];
  const due: { cron: string; scheduledTime: number }[] = [];
  for (const { key } of (await files.list({ prefix: `${box(code)}${server}/` })).objects) {
    const object = await files.get(key);
    if (!object) continue;
    const owed = await object.json<{ cron: string; scheduledTime: number }>();
    await files.delete(key);
    if (Date.now() - owed.scheduledTime < DROPPED_AFTER_MS) due.push(owed);
  }
  return due;
}
