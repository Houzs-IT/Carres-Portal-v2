import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";

/* The portal and the engine are two apps with two servers and share no code, but the maintenance switch has to behave
   the same in both. The copies stay equal; what differs is in the files named app.ts, start.tsx and index.ts. */
const root = resolve(__dirname, "../../../..");
const PAIRS: [string, string, string[]][] = [
  ["apps/web/src/systemUpgrade", "engine/frontend/src/carres/systemUpgrade", ["state.ts", "notice.ts", "words.ts", "SystemUpgrade.tsx", "systemUpgrade.css"]],
  ["apps/api/src/system-upgrade", "engine/backend/src/carres/upgrade", ["state.ts", "gate.ts", "owed.ts"]],
];

it.each(PAIRS.flatMap(([a, b, names]) => names.map((n) => [`${a}/${n}`, `${b}/${n}`])))("%s is the same as the engine's", (a, b) => {
  expect(readFileSync(resolve(root, b), "utf8")).toBe(readFileSync(resolve(root, a), "utf8"));
});
