/* Carres: Delivery & Payment settings (Blueprint v1.0 M7–M9, Operations Handbook 24 Dec 2026).
   A tab in Delivery Maintenance (no new page). Every number here is used by the Sales Order and
   Delivery Order screens (carres/deliveryRules.ts). */
import { useEffect, useState } from 'react';
import {
  DEFAULT_CARRES_DELIVERY, useCarresDeliverySettings, useSaveCarresDeliverySettings,
  type CarresDeliverySettings, type StorageGroup,
} from './deliveryRules';

const input = 'w-24 rounded-md border border-border bg-surface px-2 py-1.5 text-left text-[13px] text-ink outline-none focus:border-primary disabled:bg-surface-dim';
const th = 'border-b border-border-strong bg-border px-2 py-1.5 text-left text-[12px] font-semibold text-ink';
const td = 'border-b border-border px-2 py-1.5 text-left text-[13px] text-ink';
const bar = 'mb-2 mt-5 border-l-4 border-ink pl-2 text-[12px] font-semibold uppercase tracking-wide text-ink';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const GROUPS: Array<[StorageGroup, string]> = [['SOFA', 'Sofa'], ['MATTRESS_BED', 'Mattress / Bed Frame']];

const num = (v: string, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));

export function DeliverySettingsSection() {
  const { data } = useCarresDeliverySettings();
  const save = useSaveCarresDeliverySettings();
  const [s, setS] = useState<CarresDeliverySettings>(DEFAULT_CARRES_DELIVERY);
  const [newPartner, setNewPartner] = useState('');
  useEffect(() => { if (data) setS(data.settings); }, [data]);
  if (!data) return null;
  const edit = data.canManage && !data.notLive;
  const set = (p: Partial<CarresDeliverySettings>) => setS((x) => ({ ...x, ...p }));
  const field = (label: string, value: number, on: (v: string) => void, hint: string) => (
    <tr>
      <td className={td}>{label}</td>
      <td className={td}><input className={input} type="number" disabled={!edit} value={value} onChange={(e) => on(e.target.value)} /></td>
      <td className={`${td} text-ink-muted`}>{hint}</td>
    </tr>
  );

  return (
    <div className="max-w-[880px]">
      {data.notLive && (
        <div className="mb-3 text-[12.5px] text-[var(--danger,#c62828)]">
          Not saved yet: these are the standard values. They can be changed here after IT turns this on.
        </div>
      )}

      <div className={bar}>Payment</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Setting</th><th className={`${th} w-[140px]`}>Days</th><th className={th}>What it does</th></tr></thead>
        <tbody>
          {field('Pay before', s.payBeforeDays, (v) => set({ payBeforeDays: num(v, 0, 30) }),
            'Balance must be paid this many days before Cust. ETA. After that the order shows "Balance not paid".')}
        </tbody>
      </table>
      <div className="mt-1 text-[11.5px] text-ink-muted">Only the {s.releaseApprover} can let an order go with a balance not paid. The reason is kept on the order.</div>

      <div className={bar}>Storage</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Setting</th><th className={`${th} w-[140px]`}>Days</th><th className={th}>What it does</th></tr></thead>
        <tbody>
          {field('Free days', s.freeDays, (v) => set({ freeDays: num(v, 0, 365) }), 'Day 1 is the first Cust. ETA. These days are free.')}
          {field('Waived days', s.waiverDays, (v) => set({ waiverDays: num(v, 0, 365) }), 'The next days are not charged.')}
        </tbody>
      </table>
      <table className="mt-2 w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Product</th><th className={`${th} w-[140px]`}>RM</th><th className={th}>For every … days</th></tr></thead>
        <tbody>
          {GROUPS.map(([g, label]) => (
            <tr key={g}>
              <td className={td}>{label}</td>
              <td className={td}><input className={input} type="number" disabled={!edit} value={s.storageRates[g].rm}
                onChange={(e) => set({ storageRates: { ...s.storageRates, [g]: { ...s.storageRates[g], rm: num(e.target.value, 0, 100000) } } })} /></td>
              <td className={td}><input className={input} type="number" disabled={!edit} value={s.storageRates[g].periodDays}
                onChange={(e) => set({ storageRates: { ...s.storageRates, [g]: { ...s.storageRates[g], periodDays: num(e.target.value, 1, 365) } } })} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-1 text-[11.5px] text-ink-muted">
        Example: Sofa, Day 1 = 1 Oct, delivered 25 Oct = 4 days charged = RM57.14. One charge per group per Ref: mattress and bed frame together are one charge.
      </div>
      <table className="mt-2 w-full table-fixed border-collapse">
        <tbody>
          <tr>
            <td className={`${td} w-[180px]`}>Extend choices (days)</td>
            <td className={td}>
              <input className="w-48 rounded-md border border-border bg-surface px-2 py-1.5 text-left text-[13px] text-ink outline-none focus:border-primary disabled:bg-surface-dim"
                disabled={!edit} value={s.extendChoices.join(', ')}
                onChange={(e) => set({ extendChoices: e.target.value.split(/[,\s]+/).map((x) => num(x, 0, 365)).filter((x) => x > 0).slice(0, 10) })} />
            </td>
          </tr>
        </tbody>
      </table>

      <div className={bar}>Partner pickup days</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={th}>Partner</th>{DAYS.map((d) => <th key={d} className={th}>{d}</th>)}{edit && <th className={th} />}</tr></thead>
        <tbody>
          {Object.entries(s.partnerPickupDays).map(([p, days]) => (
            <tr key={p}>
              <td className={td}>{p}</td>
              {DAYS.map((d) => (
                <td key={d} className={td}>
                  <input type="checkbox" disabled={!edit} checked={days.includes(d)} aria-label={`${p} ${d}`}
                    onChange={(e) => set({ partnerPickupDays: { ...s.partnerPickupDays, [p]: e.target.checked ? DAYS.filter((x) => x === d || days.includes(x)) : days.filter((x) => x !== d) } })} />
                </td>
              ))}
              {edit && (
                <td className={td}>
                  <button type="button" className="text-[12.5px] text-ink-muted underline"
                    onClick={() => { const n = { ...s.partnerPickupDays }; delete n[p]; set({ partnerPickupDays: n }); }}>Remove</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {edit && (
        <div className="mt-2 flex items-center gap-2">
          <input className="w-48 rounded-md border border-border bg-surface px-2 py-1.5 text-left text-[13px] text-ink outline-none focus:border-primary"
            placeholder="Partner name" value={newPartner} onChange={(e) => setNewPartner(e.target.value)} />
          <button type="button" className="h-8 rounded-md border border-border px-3 text-[12.5px] disabled:opacity-50"
            disabled={!newPartner.trim()} onClick={() => { set({ partnerPickupDays: { ...s.partnerPickupDays, [newPartner.trim()]: [] } }); setNewPartner(''); }}>
            Add partner
          </button>
        </div>
      )}

      {edit && (
        <div className="mt-4 flex justify-start">
          <button type="button" className="h-8 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-surface disabled:opacity-50"
            disabled={save.isPending} onClick={() => save.mutate(s)}>Save Delivery and Payment</button>
          {save.isError && <span className="ml-3 text-[12.5px] text-[var(--danger,#c62828)]">Not saved. Try again.</span>}
          {save.isSuccess && <span className="ml-3 text-[12.5px] text-ink-muted">Saved.</span>}
        </div>
      )}
    </div>
  );
}
