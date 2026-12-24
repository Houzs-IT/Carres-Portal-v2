/* Carres only: the Operations PIC settings on Team › Departments › Edit Operation (owner Jess, 21-22 Dec 2026).
   Three parts with the same names and numbers as the Settings tab in Carres Master: PIC (each person's share of every
   100 new orders, and the urgent days), Leave (name and date), PO Duty · GRN Duty (by month; a month not set yet is
   filled with the next person in turn). Only the Owner can change them (scm.ops_pic.manage); others read. */
import { useEffect, useState, type ReactNode } from "react";
import { useOpsPicMutations, useOpsPicSettings } from "./opsPic";
import { carresDateText } from "./carresDate";
import { DateField } from "../vendor/scm/components/DateField";

const input = "w-full rounded-md border border-border bg-surface px-2 py-1.5 text-[13px] text-ink outline-none focus:border-primary disabled:bg-surface-dim";
const th = "border-b border-border-strong bg-border px-2 py-1.5 text-left text-[12px] font-semibold text-ink";
const td = "border-b border-border px-2 py-1.5 text-left text-[13px] text-ink";
const monthText = (m: string) => new Date(`${m}T00:00:00Z`).toLocaleString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export function OpsPicTeamSections({ Section }: { Section: (p: { title: string; children: ReactNode }) => ReactNode }) {
  const { data, isLoading } = useOpsPicSettings();
  const m = useOpsPicMutations();
  const [shares, setShares] = useState<Record<string, string>>({});
  const [urgent, setUrgent] = useState("10");
  const [duty, setDuty] = useState<Array<{ month: string; poStaffId: string | null; grnStaffId: string | null }>>([]);
  const [leaveWho, setLeaveWho] = useState("");
  const [leaveDay, setLeaveDay] = useState("");

  useEffect(() => {
    if (!data) return;
    setShares(Object.fromEntries(data.people.map((p) => [p.staffId, String(p.share)])));
    setUrgent(String(data.urgentDays));
    setDuty(data.duty.map(({ month, poStaffId, grnStaffId }) => ({ month, poStaffId, grnStaffId })));
  }, [data]);

  if (isLoading || !data) return null;
  const edit = data.canManage;
  const nameOf = (id: string | null) => data.people.find((p) => p.staffId === id)?.name ?? "Not assigned";
  const save = () => m.saveSettings.mutate({
    urgentDays: Math.max(0, Math.min(90, Number(urgent) || 0)),
    shares: data.people.map((p) => ({ staffId: p.staffId, share: Math.max(0, Math.min(100, Number(shares[p.staffId]) || 0)) })),
    duty,
  });
  const personSelect = (v: string | null, on: (id: string | null) => void) => (
    <select className={input} disabled={!edit} value={v ?? ""} onChange={(e) => on(e.target.value || null)}>
      <option value="">Not assigned</option>
      {data.people.map((p) => <option key={p.staffId} value={p.staffId}>{p.name}</option>)}
    </select>
  );

  return (
    <>
      <Section title="PIC">
        <table className="w-full border-collapse">
          <thead><tr><th className={th}>Name</th><th className={th}>New orders out of 100</th><th className={th}>Open orders now</th></tr></thead>
          <tbody>
            {data.people.map((p) => (
              <tr key={p.staffId}>
                <td className={td}>{p.name}</td>
                <td className={td}>
                  <input className={input} type="number" min={0} max={100} disabled={!edit}
                    value={shares[p.staffId] ?? "0"} onChange={(e) => setShares({ ...shares, [p.staffId]: e.target.value })} />
                </td>
                <td className={td}>{p.openOrders}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3">
          <div className="text-[11.5px] text-ink-muted">Urgent = Cust. ETA within … days</div>
          <input className={input} type="number" min={0} max={90} disabled={!edit} value={urgent} onChange={(e) => setUrgent(e.target.value)} />
        </div>
        <div className="mt-2 text-[11.5px] text-ink-muted">Only Jess can change the Operations PIC of an order.</div>
      </Section>

      <Section title="Leave">
        <table className="w-full border-collapse">
          <thead><tr><th className={th}>Name</th><th className={th}>Date</th>{edit && <th className={th} />}</tr></thead>
          <tbody>
            {data.leave.map((l) => (
              <tr key={l.id}>
                <td className={td}>{l.name ?? nameOf(l.staffId)}</td>
                <td className={td}>{carresDateText(l.date)}</td>
                {edit && <td className={td}><button type="button" className="text-[12.5px] text-ink-muted underline" onClick={() => m.removeLeave.mutate(l.id)}>Remove</button></td>}
              </tr>
            ))}
          </tbody>
        </table>
        {edit && (
          <div className="mt-2 flex items-center gap-2">
            {personSelect(leaveWho || null, (id) => setLeaveWho(id ?? ""))}
            <DateField value={leaveDay} onChange={setLeaveDay} aria-label="Leave date" />
            <button type="button" className="h-8 shrink-0 rounded-md border border-border px-3 text-[12.5px] disabled:opacity-50"
              disabled={!leaveWho || !leaveDay || m.addLeave.isPending}
              onClick={() => m.addLeave.mutate({ staffId: leaveWho, date: leaveDay }, { onSuccess: () => setLeaveDay("") })}>
              + Add leave
            </button>
          </div>
        )}
      </Section>

      <Section title="PO Duty · GRN Duty">
        <table className="w-full border-collapse">
          <thead><tr><th className={th}>Month</th><th className={th}>PO Duty</th><th className={th}>SO Entry and GRN</th></tr></thead>
          <tbody>
            {duty.map((d, i) => (
              <tr key={d.month}>
                <td className={td}>{monthText(d.month)}</td>
                <td className={td}>{personSelect(d.poStaffId, (id) => setDuty(duty.map((x, j) => (j === i ? { ...x, poStaffId: id } : x))))}</td>
                <td className={td}>{personSelect(d.grnStaffId, (id) => setDuty(duty.map((x, j) => (j === i ? { ...x, grnStaffId: id } : x))))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 text-[11.5px] text-ink-muted">A new month fills in by itself with the next person. Change a name to swap.</div>
        {edit && (
          <div className="mt-3 flex justify-start">
            <button type="button" className="h-8 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-surface disabled:opacity-50"
              disabled={m.saveSettings.isPending} onClick={save}>
              Save PIC, PO Duty and GRN Duty
            </button>
          </div>
        )}
      </Section>
    </>
  );
}
