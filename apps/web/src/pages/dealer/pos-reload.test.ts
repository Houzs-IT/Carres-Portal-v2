/* What a reload keeps at the point of sale, so a newer version cannot sign the
   cashier out or lose a cart: the store login, the cashier's PIN session and the
   draft all live in browser storage. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

describe("point of sale across a reload", () => {
  beforeEach(() => sessionStorage.clear());

  it("keeps the cashier signed in and the cart on the draft", async () => {
    const before = await import("@/lib/staff");
    const draftBefore = await import("./new-order/draft");
    before.useStaffSession
      .getState()
      .setSession("test-token", { sid: "s1", tier: "sales", name: "Test Cashier", color: null, outletId: "o1" } as never, "d1");
    const draft = draftBefore.emptyDraft();
    draft.customer.name = "Test Customer";
    draft.lines = [{ localId: "l1", qty: 1, unitPrice: 100 } as never];
    draftBefore.saveDraft(draft);

    vi.resetModules(); // the page is gone; only the browser's storage is left
    const after = await import("@/lib/staff");
    const draftAfter = await import("./new-order/draft");
    expect(after.useStaffSession).not.toBe(before.useStaffSession);
    expect(after.useStaffSession.getState().token).toBe("test-token");
    expect(after.useStaffSession.getState().staff?.name).toBe("Test Cashier");
    expect(draftAfter.loadDraft()?.customer.name).toBe("Test Customer");
    expect(draftAfter.loadDraft()?.lines).toHaveLength(1);
  });

  it("keeps the store login: the auth client persists its session", () => {
    expect(readFileSync(resolve(__dirname, "../../lib/supabase.ts"), "utf8")).toContain("persistSession: true");
  });
});
