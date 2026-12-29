/* Carres: Delivery & Payment settings (Blueprint v1.0 M7–M9, Operations Handbook 24 Dec 2026).
   A tab in Delivery Maintenance (no new page). Every number here is used by the Sales Order and
   Delivery Order screens (carres/deliveryRules.ts). */
import { useEffect, useState } from 'react';
import {
  DEFAULT_CARRES_DELIVERY, useCarresDeliverySettings, useSaveCarresDeliverySettings,
  type CarresDeliverySettings, type LogisticProvider, type StorageGroup,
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

      <div className="mt-1 text-[11.5px] text-ink-muted">Only the {s.waiveApprover} can approve a storage fee waiver. The reason is kept on the order.</div>

      <div className={bar}>Logistic</div>
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            <th className={`${th} w-[110px]`}>Logistic</th><th className={`${th} w-[130px]`}>Area</th>
            <th className={th}>Pickup days</th><th className={`${th} w-[80px]`}>Lead days</th>
            <th className={`${th} w-[130px]`}>Book by</th><th className={`${th} w-[130px]`}>Contact</th>
            <th className={`${th} w-[60px]`}>Active</th>
          </tr>
        </thead>
        <tbody>
          {s.providers.map((p, i) => {
            const put = (x: Partial<LogisticProvider>) => set({ providers: s.providers.map((q, j) => (j === i ? { ...q, ...x } : q)) });
            return (
              <tr key={i}>
                <td className={td}><input className="w-full rounded-md border border-border bg-surface px-2 py-1 text-[13px] disabled:bg-surface-dim" disabled={!edit} value={p.name} onChange={(e) => put({ name: e.target.value })} /></td>
                <td className={td}><input className="w-full rounded-md border border-border bg-surface px-2 py-1 text-[13px] disabled:bg-surface-dim" disabled={!edit} value={p.area} onChange={(e) => put({ area: e.target.value })} /></td>
                <td className={td}>
                  <span className="flex flex-wrap gap-1.5">
                    {DAYS.map((d) => (
                      <label key={d} className="inline-flex items-center gap-0.5 text-[12px]">
                        <input type="checkbox" disabled={!edit} checked={p.pickupDays.includes(d)}
                          onChange={(e) => put({ pickupDays: e.target.checked ? DAYS.filter((x) => x === d || p.pickupDays.includes(x)) : p.pickupDays.filter((x) => x !== d) })} />{d}
                      </label>
                    ))}
                  </span>
                </td>
                <td className={td}><input className="w-full rounded-md border border-border bg-surface px-2 py-1 text-[13px] disabled:bg-surface-dim" type="number" disabled={!edit} value={p.leadDays} onChange={(e) => put({ leadDays: num(e.target.value, 0, 60) })} /></td>
                <td className={td}><input className="w-full rounded-md border border-border bg-surface px-2 py-1 text-[13px] disabled:bg-surface-dim" disabled={!edit} placeholder="e.g. 12:00" title="Latest time to book, the day before pickup" value={p.cutoff} onChange={(e) => put({ cutoff: e.target.value })} /></td>
                <td className={td}><input className="w-full rounded-md border border-border bg-surface px-2 py-1 text-[13px] disabled:bg-surface-dim" disabled={!edit} value={p.contact} onChange={(e) => put({ contact: e.target.value })} /></td>
                <td className={td}><input type="checkbox" disabled={!edit} checked={p.active} onChange={(e) => put({ active: e.target.checked })} aria-label={`${p.name} active`} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {edit && (
        <button type="button" className="mt-2 h-8 rounded-md border border-border px-3 text-[12.5px]"
          onClick={() => set({ providers: [...s.providers, { name: '', area: '', pickupDays: [], leadDays: 0, cutoff: '', contact: '', active: true }] })}>
          Add logistic
        </button>
      )}

      <div className={bar}>Urgent</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Setting</th><th className={`${th} w-[140px]`}>Days</th><th className={th}>What it does</th></tr></thead>
        <tbody>
          {field('Urgent within', s.urgentDays, (v) => set({ urgentDays: num(v, 0, 60) }),
            'Delivery Planning shows an order as Urgent when stock is not in, there is no Stock ETA and Cust. ETA is within these days.')}
        </tbody>
      </table>


      <div className={bar}>Other charges</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Charge</th><th className={`${th} w-[140px]`}>RM</th><th className={th}>When</th></tr></thead>
        <tbody>
          {([
            ['staircasePerFloor', 'Staircase', 'For each floor carried up by stairs, no lift.'],
            ['disposal', 'Disposal', 'Taking away the old item.'],
            ['sameDayCancel', 'Same-day cancel', 'The customer cancels on the delivery day.'],
            ['failedDelivery', 'Failed delivery', 'The trip failed because of the customer.'],
          ] as const).map(([k, label, hint]) => (
            <tr key={k}>
              <td className={td}>{label}</td>
              <td className={td}><input className={input} type="number" disabled={!edit} value={s.otherCharges[k]} aria-label={`${label} RM`}
                onChange={(e) => set({ otherCharges: { ...s.otherCharges, [k]: num(e.target.value, 0, 100000) } })} /></td>
              <td className={`${td} text-ink-muted`}>{hint} 0 = not charged.</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={bar}>Local delivery areas</div>
      <table className="w-full table-fixed border-collapse">
        <thead><tr><th className={`${th} w-[180px]`}>Setting</th><th className={`${th} w-[340px]`}>Areas</th><th className={th}>What it does</th></tr></thead>
        <tbody>
          <tr>
            <td className={td}>Local areas</td>
            <td className={td}>
              {edit ? (
                <input className="h-7 w-full rounded-md border border-border px-2 text-[12.5px]" defaultValue={s.localAreas.join(', ')}
                  aria-label="Local areas" onBlur={(e) => set({ localAreas: e.target.value.split(',').map((x) => x.trim().toUpperCase()).filter(Boolean) })} />
              ) : s.localAreas.join(', ')}
            </td>
            <td className={`${td} text-ink-muted`}>Region or state names, with commas. An order outside these areas is Outstation on Delivery Planning.</td>
          </tr>
        </tbody>
      </table>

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
