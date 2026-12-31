/* The Delivery Planning board's per-leg status for a Service Case (owner 2026-11-06):
   a dropdown — Delivered / Cancelled / — (pending). Delivered stamps the leg's
   actual_* date (the leg shows Delivered on the Delivered tab); Cancelled stamps
   cancelled_* and the leg DROPS off the board; both are leg-only and NEVER close
   the case (closure stays a separate ASSR-module action). Every change is recorded
   on the case. n/a for SO / DP / project rows (they derive their own state).

   Its own module (not inline in DeliveryPlanningBoard.tsx) to keep that file under
   its size ceiling. */
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { CarresFormDialog } from '../../../carres/CarresFormDialog';
import { carresWrite } from '../../../carres/pendingBackend';
import type { PlanningOrder, useScheduleDelivery } from '../lib/delivery-planning-queries';

export type MarkDeliveredSchedule = ReturnType<typeof useScheduleDelivery>['mutate'];

const CUSTODY: Array<[string, string]> = [
  ['customer', 'With the customer'],
  ['logistic', 'With the logistic'],
  ['klg', 'In KLG'],
  ['supplier', 'With the supplier'],
];

/* Carres (28 Dec 2026, UAT round 2): "Delivered" on a service leg is a real movement. It is saved only with
   its proof: the actual date (not after today), where the item is now, and what proves it (signed paper,
   photo on the case). Nothing is saved until the form is complete. Back to "—" clears the actual date. */
export function MarkDeliveredCell({ order, onSchedule }: { order: PlanningOrder; onSchedule: MarkDeliveredSchedule }) {
  const [asking, setAsking] = useState(false);
  const [failing, setFailing] = useState(false);
  const [details, setDetails] = useState(false);
  const today = new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [custody, setCustody] = useState('');
  const [evidence, setEvidence] = useState('');
  if (order.row_type !== 'assr') return <span style={{ color: 'var(--hz-c-ink-muted)' }}>—</span>;
  const value: 'delivered' | 'pending' = order.delivery_state === 'DELIVERED' ? 'delivered' : 'pending';
  const send = (status: 'delivered' | 'cancelled' | 'pending', proof?: { actualDate: string; custody: 'customer' | 'logistic' | 'klg' | 'supplier'; evidence: string }) =>
    onSchedule({ type: 'assr', id: String(order.assr_id ?? ''), jobKind: order.job_kind, assrLegStatus: status, ...(proof ? { assrLegProof: proof } : {}) });
  const ready = !!date && date <= today && !!custody && evidence.trim().length >= 3;
  return (
    <>
      <select
        aria-label="Leg status"
        value={value}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const v = e.target.value as 'delivered' | 'cancelled' | 'pending';
          if (v === 'delivered') { setAsking(true); return; }
          if ((v as string) === 'failed') { setFailing(true); return; }
          if ((v as string) === 'details') { setDetails(true); return; }
          send(v);
        }}
        style={{ width: '100%', fontSize: 12, padding: '3px 6px', border: '1px solid var(--line, #d1d5db)', borderRadius: 6, background: 'var(--c-paper, var(--hz-c-surface))', color: 'var(--c-ink, #30332b)' }}
      >
        <option value="pending">—</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
        <option value="failed">Failed · try again</option>
        <option value="details">Trip details…</option>
      </select>
      {details && (
        <CarresFormDialog title="Trip details" intro="What this trip is, who does it and what the customer agreed."
          fields={[
            { key: 'tripType', label: 'Trip type', kind: 'select', options: [
              ['collect_customer', 'Collect from customer'], ['to_supplier', 'Send to supplier'], ['from_supplier', 'Collect from supplier'],
              ['return_customer', 'Return to customer'], ['inspection', 'Inspection'], ['repair', 'Repair at home'],
              ['replacement', 'Replacement'], ['repeat_visit', 'Repeat visit']] },
            { key: 'provider', label: 'Logistic company', kind: 'text', placeholder: 'e.g. NETS', min: 2 },
            { key: 'items', label: 'Items and quantity', kind: 'text', placeholder: 'e.g. 1 x sofa seat cushion', min: 3 },
            { key: 'charge', label: 'Charge (RM)', kind: 'money', min: 0, optional: true },
            { key: 'instructions', label: 'Instructions for the team', kind: 'text', optional: true },
            { key: 'customerConfirmed', label: 'Customer agreed the date?', kind: 'select', options: [['yes', 'Yes'], ['no', 'Not yet']] },
          ]}
          saveLabel="Save trip details"
          onSave={(v) => carresWrite('/delivery-planning/assr-leg-details', {
            assrId: order.assr_id, jobKind: order.job_kind, tripType: v.tripType, provider: v.provider, items: v.items,
            chargeSen: v.charge ? Math.round(Number(v.charge) * 100) : 0, instructions: v.instructions, customerConfirmed: v.customerConfirmed === 'yes',
          }, 'S6')}
          onClose={() => setDetails(false)} />
      )}
      {failing && (
        <CarresFormDialog title="Trip failed" intro="The trip did not happen or was not finished. The same PIC follows up."
          fields={[
            { key: 'reason', label: 'What went wrong', kind: 'text', placeholder: 'e.g. Customer not home', min: 3 },
            { key: 'custody', label: 'Where is the item now?', kind: 'select', options: CUSTODY },
            { key: 'nextAction', label: 'Next action', kind: 'text', placeholder: 'e.g. New date with logistic', min: 3 },
          ]}
          saveLabel="Save as failed"
          onSave={(v) => carresWrite('/delivery-planning/assr-leg-failed', { assrId: order.assr_id, jobKind: order.job_kind, ...v }, 'S6')}
          onClose={() => setFailing(false)} />
      )}
      {asking && createPortal(
        <div role="dialog" aria-label="Record this trip as done" onClick={() => setAsking(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--hz-c-surface, #fff)', borderRadius: 8, padding: 16, width: 380, textAlign: 'left', fontSize: 13 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Record this trip as done</div>
            <label style={{ display: 'block', marginBottom: 8 }}>Date it was done
              <input type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} style={{ display: 'block', width: '100%', marginTop: 2 }} />
            </label>
            <label style={{ display: 'block', marginBottom: 8 }}>Where is the item now?
              <select value={custody} onChange={(e) => setCustody(e.target.value)} style={{ display: 'block', width: '100%', marginTop: 2 }}>
                <option value="">Choose</option>
                {CUSTODY.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <label style={{ display: 'block', marginBottom: 12 }}>What shows it was done?
              <input type="text" value={evidence} placeholder="e.g. Signed paper photo in the case Files" onChange={(e) => setEvidence(e.target.value)} style={{ display: 'block', width: '100%', marginTop: 2 }} />
            </label>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-start' }}>
              <button type="button" disabled={!ready}
                onClick={() => { send('delivered', { actualDate: date, custody: custody as 'customer' | 'logistic' | 'klg' | 'supplier', evidence: evidence.trim() }); setAsking(false); }}
                style={{ padding: '4px 12px', borderRadius: 6, background: ready ? 'var(--hz-c-ink, #221f20)' : '#ccc', color: '#fff', border: 'none' }}>Save as done</button>
              <button type="button" onClick={() => setAsking(false)} style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid #ccc', background: 'transparent' }}>Cancel</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
