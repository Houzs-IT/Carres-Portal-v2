import { describe, expect, it } from "vitest";
import { normalizeMe, PERMS, type DeliveryJob } from "./api";
import { roleLabel, tabsFor } from "./Shell";
import { deliveryBadge, inTab, incomingOf, stockBadge } from "./DeliveriesPage";

const meOf = (logistics: boolean) => normalizeMe({
  user: { id: 1, name: "A", email: "a@x.test", canOperation: true, canFinance: false, perms: { operation: [...PERMS.operation], finance: [] } },
  supplier: { name: "AL Transport", code: "405-A001", logistics }, badges: { pickupsToAccept: 0 },
});

const base: DeliveryJob = {
  kind: "do", key: "x", soDocNo: "CR-SO-1", doNo: "CR-DO-1", customer: "TEST", address: "", phone: null, customerDate: null,
  plannedDate: null, exemptionDate: null, balanceSen: null, status: "CONFIRMED", dpState: "PENDING_SCHEDULE", doDate: null, lorry: null, driver: null, helpers: [], departedAt: null, arrivedAt: null,
  deliveredAt: null, proof: false, done: false, items: [],
};

describe("a 3PL company on the Supplier Platform (owner, 19 Nov 2026)", () => {
  it("sees only its Deliveries: never Sales Orders, Forecast or Pickup Requests", () => {
    expect(tabsFor(meOf(true)).map((t) => t.label)).toEqual(["Deliveries"]);
  });

  it("a 3PL's people read their department as Logistics, never Warehouse and Operation", () => {
    expect(roleLabel("operation", true)).toBe("Logistics");
    expect(roleLabel("operation", false)).toBe("Warehouse and Operation");
    expect(roleLabel("finance", true)).toBe("Finance");
  });

  it("a supplier that is not a 3PL never sees a Deliveries tab", () => {
    expect(tabsFor(meOf(false)).map((t) => t.label)).not.toContain("Deliveries");
  });

  it("an older server that does not say `logistics` reads as not a 3PL", () => {
    const me = normalizeMe({ user: { id: 1, name: "A", email: "a@x.test", canOperation: true, canFinance: false } });
    expect(me.supplier.logistics).toBe(false);
  });

  it("Last Mile reads the driver's steps in order", () => {
    expect(deliveryBadge({ ...base, kind: "so" }).label).toBe("Waiting for Delivery Order");
    expect(deliveryBadge(base).label).toBe("Planned");
    expect(deliveryBadge({ ...base, departedAt: "2026-11-19 09:00" }).label).toBe("On the way");
    expect(deliveryBadge({ ...base, departedAt: "2026-11-19 09:00", arrivedAt: "2026-11-19 10:00" }).label).toBe("Arrived");
    expect(deliveryBadge({ ...base, done: true }).label).toBe("Delivered");
  });

  it("Stock says whether the job can go out, and when the goods are due (owner, 20 Nov 2026)", () => {
    const item = (stock: "READY" | "PARTIAL" | "PENDING", poEta: string | null = null) => ({
      code: "X", description: "X", description2: null, qty: 1, uom: "UNIT", category: "mattress", variant: null, stock, poEta, poNos: null, incoming: [] });
    const job = (items: ReturnType<typeof item>[]) => ({ ...base, items });
    expect(stockBadge(job([item("READY"), item("READY")])).label).toBe("Ready to deliver");
    expect(stockBadge(job([item("READY"), item("PENDING", "2026-11-25"), item("PARTIAL", "2026-11-28")])).label).toBe("Goods due 28 Nov, Sat");
    expect(stockBadge(job([item("PENDING")])).label).toBe("Not in stock yet");
    expect(stockBadge(job([])).label).toBe("No goods listed");
  });

  it("the tabs follow Delivery Planning: To deliver = Pending Schedule, then Pending delivery and Overdue (owner, 11 Dec 2026)", () => {
    const at = (dpState: DeliveryJob["dpState"], done = false) => ({ ...base, dpState, done });
    expect(inTab(at("PENDING_SCHEDULE"), "open")).toBe(true);
    expect(inTab(at("PENDING_DELIVERY"), "open")).toBe(false);
    expect(inTab(at("PENDING_DELIVERY"), "pending")).toBe(true);
    expect(inTab(at("OVERDUE"), "overdue")).toBe(true);
    expect(inTab(at("OVERDUE"), "pending")).toBe(false);
    // Delivered beats every other tab, as on the board.
    expect(inTab(at("PENDING_SCHEDULE", true), "open")).toBe(false);
    expect(inTab(at("PENDING_SCHEDULE", true), "done")).toBe(true);
    expect(inTab(at("OVERDUE", true), "all")).toBe(true);
  });

  it("Incoming PO names each not-in-stock line's PO with its ETA, like the Sales Order list (owner, 11 Dec 2026)", () => {
    const line = (stock: "READY" | "PENDING", incoming: Array<{ po: string; eta: string | null }>) => ({
      code: "X", description: "X", description2: null, qty: 1, uom: "UNIT", category: null, variant: null, stock, poEta: null, poNos: null, incoming });
    const j = { ...base, items: [
      line("READY", [{ po: "CR-PO-1", eta: null }]),
      line("PENDING", [{ po: "CR-PO-2611-004", eta: "2026-11-24" }]),
      line("PENDING", [{ po: "CR-PO-2611-004", eta: "2026-11-24" }, { po: "CR-PO-9", eta: null }]),
    ] };
    expect(incomingOf(j)).toBe("CR-PO-2611-004 ETA 24 Nov, Tue, CR-PO-9");
    expect(incomingOf({ ...base, items: [line("READY", [{ po: "CR-PO-1", eta: "2026-11-01" }])] })).toBe("");
  });
});
