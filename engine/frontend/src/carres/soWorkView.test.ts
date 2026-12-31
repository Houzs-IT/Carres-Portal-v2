import { describe, expect, it } from "vitest";
import { carresRegionOf, soAlertWords, soBalanceAlert, splitCarresNote } from "./soWorkView";

const line = (o: Partial<{ stock_status: string; po_nos: string[]; po_delivery_date: string | null; remaining_qty: number }>) =>
  ({ stock_status: "PENDING", po_nos: [], po_delivery_date: null, remaining_qty: 1, ...o });

describe("Carres Sales Orders work view", () => {
  it("Klang Valley is KL, Selangor, Putrajaya; Seremban is Outstation", () => {
    expect(carresRegionOf(undefined, "Selangor")).toBe("Klang Valley");
    expect(carresRegionOf(undefined, "Negeri Sembilan")).toBe("Outstation");
  });
  it("alerts: No PO, Stock after Cust. ETA, Ready no lorry", () => {
    expect(soAlertWords([line({})], "2026-12-30", undefined)).toBe("No PO");
    expect(soAlertWords([line({ po_nos: ["PO1"], po_delivery_date: "2027-01-05" })], "2026-12-30", undefined)).toBe("Stock after Cust. ETA");
    expect(soAlertWords([line({ stock_status: "READY" })], "2026-12-30", undefined)).toBe("Ready, no lorry");
    expect(soAlertWords([line({ stock_status: "READY" })], "2026-12-30", { region: null, regionLabel: null, effectiveEta: null, lorryPlate: "VPC1", tripDate: null })).toBe("");
  });
  it("Balance not paid from 2 days before Cust. ETA", () => {
    const today = new Date("2026-12-28T10:00:00+08:00");
    expect(soBalanceAlert(5000, "2026-12-30", today)).toBe("Balance not paid");
    expect(soBalanceAlert(5000, "2027-01-10", today)).toBe("");
    expect(soBalanceAlert(0, "2026-12-29", today)).toBe("");
  });
  it("Note splits into Customer and Carres lines", () => {
    expect(splitCarresNote("Customer: call first\nCarres: chase NF")).toEqual({ customer: "call first", carres: "chase NF", other: "" });
  });
});
