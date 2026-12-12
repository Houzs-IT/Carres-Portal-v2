import { describe, expect, it } from "vitest";
import { soPageCountText } from "./soPageCount";

describe("Sales Orders count line", () => {
  it("counts the orders and their pieces by item group, a sofa in sets", () => {
    const rows = [
      { lines: [{ item_group: "sofa", qty: 2 }, { item_group: "mattress", qty: 1 }] },
      { lines: [{ item_group: "sofa", qty: 4 }, { item_group: "bedframe", qty: 1 }] },
      { lines: [{ item_group: "mattress", qty: 3 }] },
    ];
    expect(soPageCountText(rows, 3)).toBe("3 orders · Sofa 6 sets · Mattress 4 · Bedframe 1");
  });
  it("says when the page holds only part of the orders", () => {
    expect(soPageCountText([{ lines: [] }], 132)).toBe("1 of 132 orders");
  });
});
