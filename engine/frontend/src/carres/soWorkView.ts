/* Carres — the Sales Orders list as the team's daily work view (owner rulings 24 Dec 2026,
   docs/orders/MASTER.md "Carres Orders work view and Operations PIC").

   Everything here READS what Houzs already keeps; nothing is stored twice:
     - Delivery Planning is the one place logistics is arranged. Its board row gives the order's region,
       the date the customer now wants (amended ?? original) and the lorry chosen for it.
     - The order's own lines (attached to every list row) say what is not in stock and when the next
       supply lands. */
import { useMemo } from "react";
import { useDeliveryPlanning } from "../vendor/scm/lib/delivery-planning-queries";

export type SoPlanning = {
  region: string | null;
  regionLabel: string | null;
  effectiveEta: string | null;
  lorryPlate: string | null;
  tripDate: string | null;
};

/** One read of the Delivery Planning board, keyed by Sales Order number. */
export function useSoPlanningByDoc(): Record<string, SoPlanning> {
  const q = useDeliveryPlanning({});
  return useMemo(() => {
    const out: Record<string, SoPlanning> = {};
    const labels = new Map((q.data?.regions ?? []).map((r) => [String(r.key), r.label]));
    for (const o of q.data?.orders ?? []) {
      if (!o.so_doc_no || o.assr_id != null) continue;
      out[o.so_doc_no] = {
        region: o.region ?? null,
        regionLabel: o.region ? labels.get(String(o.region)) ?? String(o.region) : null,
        effectiveEta: o.amended_delivery_date ?? o.customer_delivery_date ?? null,
        lorryPlate: o.crew?.lorry_plate ?? null,
        tripDate: o.trip_date ?? null,
      };
    }
    return out;
  }, [q.data]);
}

const KLANG_VALLEY_STATES = ["kuala lumpur", "selangor", "putrajaya", "wilayah persekutuan"];

/** "Klang Valley" or "Outstation" — Delivery Planning's region first, the customer's state as fallback. */
export function carresRegionOf(p: SoPlanning | undefined, customerState: string | null | undefined): "Klang Valley" | "Outstation" {
  const code = (p?.regionLabel ?? p?.region ?? "").toUpperCase().replace(/\s+/g, "");
  if (code) return code.includes("KL") || code.includes("KLANG") ? "Klang Valley" : "Outstation";
  const st = (customerState ?? "").toLowerCase();
  if (!st) return "Klang Valley";
  return KLANG_VALLEY_STATES.some((k) => st.includes(k)) ? "Klang Valley" : "Outstation";
}

/** The date the customer now wants: Delivery Planning's amended date, else the order's own. */
export function soEffectiveEta(p: SoPlanning | undefined, own: string | null | undefined): string | null {
  return p?.effectiveEta ?? own ?? null;
}

type ProblemLine = { stock_status: string | null; po_nos: string[]; po_delivery_date: string | null; remaining_qty: number | null };

/** The short red words for the row (owner standard: alert words only). Empty when nothing is wrong. */
export function soProblemText(lines: readonly ProblemLine[] | undefined, eta: string | null): string {
  const open = (lines ?? []).filter((l) => (l.remaining_qty ?? 1) > 0 && (l.stock_status ?? "").toUpperCase() !== "READY");
  if (open.length === 0) return "";
  if (open.some((l) => (l.po_nos ?? []).length === 0)) return "No PO";
  if (eta && open.some((l) => l.po_delivery_date && l.po_delivery_date.slice(0, 10) > eta.slice(0, 10))) return "Stock after Cust. ETA";
  return "";
}

/** The Note holds two lines (owner 24 Dec 2026): "Customer: …" and "Carres: …". Anything else stays as written. */
export function splitCarresNote(note: string | null | undefined): { customer: string; carres: string; other: string } {
  const out = { customer: "", carres: "", other: "" };
  const rest: string[] = [];
  for (const raw of (note ?? "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const m = /^(customer|carres)\s*:\s*(.*)$/i.exec(line);
    if (m) {
      if (m[1].toLowerCase() === "customer") out.customer = out.customer ? `${out.customer} ${m[2]}` : m[2];
      else out.carres = out.carres ? `${out.carres} ${m[2]}` : m[2];
    } else rest.push(line);
  }
  out.other = rest.join(" ");
  return out;
}

/** The earliest PO still to land for a line that is not ready: shown under the Stock pill. */
export function soNextSupply(lines: readonly ProblemLine[] | undefined): { po: string; date: string | null } | null {
  let best: { po: string; date: string | null } | null = null;
  for (const l of lines ?? []) {
    if ((l.remaining_qty ?? 1) <= 0 || (l.stock_status ?? "").toUpperCase() === "READY" || !(l.po_nos ?? []).length) continue;
    const cand = { po: l.po_nos[0]!, date: l.po_delivery_date ?? null };
    if (!best || (cand.date ?? "9999") < (best.date ?? "9999")) best = cand;
  }
  return best;
}

/** When the whole order can be in KLG: the LATEST incoming date over every open line that is not ready
 *  (each line needs its own goods). null when any such line has no PO or no PO date — unknown is never guessed.
 *  `po` names the PO that arrives last. Returns null too when every open line is ready. */
export function soFullStockEta(lines: readonly ProblemLine[] | undefined): { po: string; date: string } | null {
  let last: { po: string; date: string } | null = null;
  let any = false;
  for (const l of lines ?? []) {
    if ((l.remaining_qty ?? 1) <= 0 || (l.stock_status ?? "").toUpperCase() === "READY") continue;
    any = true;
    const po = (l.po_nos ?? [])[0];
    const d = l.po_delivery_date ?? null;
    if (!po || !d) return null;
    if (!last || d > last.date) last = { po, date: d };
  }
  return any ? last : null;
}

/** Every alert for the row, joined (owner 25 Dec 2026: alert everything; no new column — shown in the Stock cell).
    "Balance not paid" needs the pay-before days setting in the Portal and is added when that setting exists. */
export function soAlertWords(lines: readonly ProblemLine[] | undefined, eta: string | null, p: SoPlanning | undefined): string {
  const words: string[] = [];
  const stock = soProblemText(lines, eta);
  if (stock) words.push(stock);
  const open = (lines ?? []).filter((l) => (l.remaining_qty ?? 1) > 0);
  const allReady = open.length > 0 && open.every((l) => (l.stock_status ?? "").toUpperCase() === "READY");
  if (allReady && !p?.lorryPlate) words.push("Ready, no lorry");
  return words.join(" · ");
}

/* Days before Cust. ETA the balance must be paid (Master Settings "Customer pays … days before Cust. ETA", now 2).
   TEMPORARY constant until IT adds this to Portal Settings, where the owner changes it (Draft PR note). */
export const PAY_BEFORE_DAYS = 2;

/** "Balance not paid" once Cust. ETA is within PAY_BEFORE_DAYS days (or past) and money is still owed. */
export function soBalanceAlert(balanceSen: number | null | undefined, eta: string | null, today = new Date(), payBeforeDays = PAY_BEFORE_DAYS): string {
  if (!eta || !balanceSen || balanceSen <= 0) return "";
  const due = new Date(`${eta.slice(0, 10)}T00:00:00+08:00`).getTime() - payBeforeDays * 86_400_000;
  return today.getTime() >= due ? "Balance not paid" : "";
}
