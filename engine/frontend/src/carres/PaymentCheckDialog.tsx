// Carres only (M3/M5/M6). Finance checks a customer's payment slips for one order: each slip is Pending check until
// Finance marks it Verified or Rejected (with a reason). An uploaded slip is never counted as paid. The list and the
// two buttons call the endpoints in docs/carres/IT-BACKEND-PACKAGE.md; until IT deploys them the dialog says so and
// shows no slip (never sample data).
import { useEffect, useState } from 'react';
import { Modal } from '../vendor/scm/components/Modal';
import { fmtMoneySen } from '../vendor/shared/format';
import { carresDateText } from './carresDate';
import { carresRead, carresWrite } from './pendingBackend';

export type PaymentSlip = {
  id: string;
  paid_on: string | null;
  amount_sen: number;
  method: string | null;
  status: 'pending_check' | 'verified' | 'rejected';
  file_url: string | null;
  checked_by?: string | null;
  checked_at?: string | null;
  reject_reason?: string | null;
};

const STATUS_LABEL: Record<PaymentSlip['status'], string> = { pending_check: 'Pending check', verified: 'Verified', rejected: 'Rejected' };

export function PaymentCheckDialog({ soDocNo, onClose, onChanged }: { soDocNo: string; onClose: () => void; onChanged?: () => void }) {
  const [slips, setSlips] = useState<PaymentSlip[] | null | undefined>(undefined);
  const [err, setErr] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const path = `/carres-delivery/payment-slips/${encodeURIComponent(soDocNo)}`;
  const load = () => carresRead<{ slips: PaymentSlip[] }>(path).then((r) => setSlips(r ? r.slips : null)).catch((e) => setErr(e instanceof Error ? e.message : 'Could not load the slips.'));
  useEffect(() => { void load(); }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  const act = async (id: string, action: 'verify' | 'reject') => {
    setBusy(true); setErr(null);
    try {
      await carresWrite(`/carres-delivery/payment-slips/${encodeURIComponent(id)}/${action}`, action === 'reject' ? { reason } : {}, 'M3');
      setRejecting(null); setReason(''); await load(); onChanged?.();
    } catch (e) { setErr(e instanceof Error ? e.message : 'Not saved.'); }
    finally { setBusy(false); }
  };
  return (
    <Modal title={`Check payment · ${soDocNo}`} onClose={onClose} width="min(560px, 100%)" ariaLabel={`Check payment ${soDocNo}`}>
      <div className="flex flex-col gap-3 text-left text-[13px]">
        <p className="text-ink-secondary">Finance only. A slip counts as paid only after you mark it Verified.</p>
        {slips === undefined && !err && <p className="text-ink-muted">Loading…</p>}
        {slips === null && <p className="text-ink-muted">The slip list needs the IT backend item M3, which is not live yet.</p>}
        {slips && slips.length === 0 && <p className="text-ink-muted">No slip uploaded for this order.</p>}
        {slips && slips.length > 0 && (
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead><tr className="text-[11px] uppercase tracking-wider text-ink-muted">
              <th className="py-1 pr-2 text-left">Paid on</th><th className="py-1 pr-2 text-left">Amount</th><th className="py-1 pr-2 text-left">Method</th><th className="py-1 pr-2 text-left">Status</th><th className="py-1 text-left" />
            </tr></thead>
            <tbody>{slips.map((s) => (
              <tr key={s.id} className="border-t border-border align-top">
                <td className="py-1.5 pr-2">{s.paid_on ? carresDateText(s.paid_on) : '—'}</td>
                <td className="py-1.5 pr-2">{fmtMoneySen(s.amount_sen)}</td>
                <td className="py-1.5 pr-2">{s.method ?? '—'}</td>
                <td className="py-1.5 pr-2">
                  <span className={s.status === 'rejected' ? 'text-err' : s.status === 'verified' ? 'text-synced' : 'text-ink'}>{STATUS_LABEL[s.status]}</span>
                  {s.status === 'rejected' && s.reject_reason ? <span className="block text-[11.5px] text-ink-muted">{s.reject_reason}</span> : null}
                </td>
                <td className="py-1.5">
                  <span className="flex flex-wrap gap-2">
                    {s.file_url && <a className="text-primary underline" href={s.file_url} target="_blank" rel="noreferrer">Slip</a>}
                    {s.status === 'pending_check' && <>
                      <button type="button" disabled={busy} className="text-primary underline disabled:opacity-40" onClick={() => void act(s.id, 'verify')}>Verify</button>
                      <button type="button" disabled={busy} className="text-err underline disabled:opacity-40" onClick={() => setRejecting(s.id)}>Reject</button>
                    </>}
                  </span>
                </td>
              </tr>
            ))}</tbody>
          </table>
        )}
        {rejecting && (
          <label className="block text-ink">Why rejected
            <input aria-label="Why rejected" className="mt-1 block h-8 w-full rounded-md border border-border bg-surface px-2 text-[13px]" value={reason}
              placeholder="e.g. Amount does not match the bank" onChange={(e) => setReason(e.target.value)} />
            <span className="mt-2 flex gap-2">
              <button type="button" disabled={busy || reason.trim().length < 3} onClick={() => void act(rejecting, 'reject')}
                className="h-8 rounded-md bg-err px-3 text-[12.5px] font-semibold text-white disabled:opacity-40">Reject slip</button>
              <button type="button" onClick={() => { setRejecting(null); setReason(''); }} className="h-8 rounded-md border border-border px-3 text-[12.5px]">Cancel</button>
            </span>
          </label>
        )}
        {err && <p role="alert" className="text-err">{err}</p>}
        <div><button type="button" onClick={onClose} className="h-8 rounded-md border border-border px-3 text-[12.5px] text-ink">Close</button></div>
      </div>
    </Modal>
  );
}
