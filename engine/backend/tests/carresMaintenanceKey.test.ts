import { describe, expect, it } from "vitest";
// @ts-expect-error a plain script without types
import { ensureKey, NAME } from "../scripts/carres-maintenance-key.mjs";

const fake = (stdout: string, status = 0, putStatus = 0) => {
  const puts: { args: string[]; input: string }[] = [];
  const run = (args: string[], input: string) =>
    args[1] === "put" ? (puts.push({ args, input }), { status: putStatus }) : { status, stdout };
  return { puts, run };
};

describe("the maintenance key made by the deploy", () => {
  it("is made once: 1: and 32 bytes, never as an argument", () => {
    const f = fake('[{"name":"OTHER"}]');
    expect(ensureKey(f.run)).toMatch(/^Made/);
    expect(f.puts).toHaveLength(1);
    expect(f.puts[0].input.startsWith("1:")).toBe(true);
    expect(atob(f.puts[0].input.slice(2))).toHaveLength(32);
    expect(f.puts[0].args).toEqual(["secret", "put", NAME]);
  });
  it("is never replaced", () => {
    const f = fake(`[{"name":"${NAME}"}]`);
    expect(ensureKey(f.run)).toMatch(/already there/);
    expect(f.puts).toHaveLength(0);
  });
  it("is not made when the list cannot be read, and a failed save is an error", () => {
    for (const [out, status] of [["", 0], ["[]", 1], ['[{"x":1}]', 0]] as const) {
      const f = fake(out, status);
      expect(() => ensureKey(f.run)).toThrow(/No key was made/);
      expect(f.puts).toHaveLength(0);
    }
    expect(() => ensureKey(fake("[]", 0, 1).run)).toThrow(/could not be saved/);
  });
});
