import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* 0783 attached the audit trigger to every table that existed. A table a later migration creates is recorded only
 * if that migration attaches it: `select public.audit_attach('public.<table>');`. This check reads every migration
 * after 0783 and names a new table that is not attached. A log, counter or telemetry table that should not be
 * recorded is named in `audit_skips_table` (0783) by a migration that redefines it, and here. */

const DIR = new URL("../../../../supabase/migrations/", import.meta.url);
const FIRST_AFTER = 784;
const SKIPPED = /(_events|_history|_changes)$/;

function newTables(sql: string): string[] {
  const clean = sql.replace(/--[^\n]*/g, " ").toLowerCase();
  return [...clean.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?"?([a-z0-9_]+)"?\s*\(/g)].map((m) => m[1]!);
}

describe("every table created after 0783 is on the audit trail", () => {
  it("each new table is attached in the migration that creates it", () => {
    const missing: string[] = [];
    for (const file of readdirSync(DIR).filter((f) => /^\d{4}[a-z]?_.*\.sql$/.test(f)).sort()) {
      if (Number(file.slice(0, 4)) < FIRST_AFTER) continue;
      const sql = readFileSync(new URL(file, DIR), "utf8");
      for (const table of newTables(sql)) {
        if (SKIPPED.test(table)) continue;
        const attached = new RegExp(`audit_attach\\(\\s*'(public\\.)?${table}'`, "i").test(sql);
        if (!attached) missing.push(`${file}: ${table}`);
      }
    }
    expect(missing, "add `select public.audit_attach('public.<table>');` to the migration").toEqual([]);
  });

  it("reads a create table the way a migration writes it", () => {
    expect(newTables("create table if not exists public.foo (id int);\nCREATE TABLE bar_events (x int);")).toEqual(["foo", "bar_events"]);
  });
});
