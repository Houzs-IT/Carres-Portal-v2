/* Carres: the release check before a Delivery Order goes to logistics (Blueprint v1.0 M8 + M9).
   Shown on the Delivery Order. "Confirm" (Draft → Loaded) is the hand-over, so the page
   disables it while any red word is left. Only the COO may let a balance go unpaid; the
   release is kept with its reason. The backend must also refuse the hand-over (IT). */
import { custEtaOf, logisticEtaOf } from './deliveryQueues';
import { useState } from 'react';
import { useDeliveryPlanning } from '../vendor/scm/lib/delivery-planning-queries';
import {
  obligationKeyOf, orderStorageFee, releaseCovers, releaseProblems, useCarresDeliverySettings, useDeliveryRelease, useRecordDeliveryRelease,
} from './deliveryRules';
import { carresDateText } from './carresDate';
import { AsideCard, KeyDateRow } from './detailParts';

type DoLike = {
  so_doc_no: string | null; status: string | null; address1: string | null; address2: string | null;
  phone: string | null; delivered_at?: string | null;
};
type ItemLike = { item_group?: string | null };

/** "RM 57.14", as the Order total card writes money. */
const money = (sen: number) => `RM ${(sen / 100).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const todayMyt = () => new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10);

/** What blocks this Delivery Order's hand-over, plus the facts behind it. */
export function useCarresRelease(h: DoLike | null, items: ItemLike[]) {
  const dp = useDeliveryPlanning({});
  const settings = useCarresDeliverySettings();
  const release = useDeliveryRelease(h?.so_doc_no);
  const row = (dp.data?.orders ?? []).find((o) => o.so_doc_no === h?.so_doc_no && o.assr_id == null) ?? null;
  const s = settings.data?.settings;
  const day1 = row?.customer_delivery_date ?? null;
  const until = h?.delivered_at ? h.delivered_at.slice(0, 10) : todayMyt();
  const fee = s ? orderStorageFee(day1, until, items.map((i) => i.item_group ?? null), s) : { sen: 0, chargeDays: 0, dayNumber: 0 };
  const balanceSen = (row?.balance_sen_live ?? row?.balance_sen ?? 0) + fee.sen;
  const rawGoods = row ? (row.balance_sen_live ?? row.balance_sen ?? null) : null;
  const obligationKey = row ? obligationKeyOf(row.so_doc_no, rawGoods, custEtaOf(row), logisticEtaOf(row)) : null;
  const releasedIn = release.data ? { by: release.data.released_by ?? '', reason: release.data.reason, balanceSen: release.data.balance_sen, obligationKey: release.data.obligation_key ?? null } : null;
  const covered = releaseCovers({ released: releasedIn, obligationKey, balanceSen });
  const loading = dp.isLoading || settings.isLoading || release.isLoading;
  /* Fail safe (ChatGPT review 28 Dec 2026): anything not read is a blocking problem, never "OK". */
  let problems: string[];
  if (!h) problems = ['Order not checked'];
  else if (loading) problems = ['Checking'];
  else if (dp.isError) problems = ['Order not checked: Delivery Planning could not load'];
  else if (!row) problems = ['Order not checked: not on Delivery Planning'];
  else {
    const rawBalance = row.balance_sen_live ?? row.balance_sen;
    const stock = (row.stock_status ?? '').toUpperCase();
    problems = releaseProblems({
      balanceSen: typeof rawBalance === 'number' ? rawBalance + fee.sen : null,
      released: releasedIn,
      obligationKey,
      settingsLive: !settings.data?.notLive && !settings.isError,
      allLinesReady: stock === 'READY' ? true : stock === 'PENDING' ? false : null,
      address: [h.address1, h.address2].filter(Boolean).join(' '),
      phone: h.phone,
    });
  }
  return { row, fee, balanceSen, problems, obligationKey, covered, goodsSen: rawGoods, release: release.data ?? null, canRelease: !!settings.data?.canRelease, notLive: !!settings.data?.notLive, day1, loading };
}

export function DeliveryReleaseCard({ h, r }: { h: DoLike; r: ReturnType<typeof useCarresRelease> }) {
  const record = useRecordDeliveryRelease(h.so_doc_no ?? '');
  const [reason, setReason] = useState('');
  if (!h.so_doc_no) return null;
  const st = (h.status ?? '').toUpperCase();
  const done = ['DELIVERED', 'SIGNED', 'INVOICED', 'CANCELLED'].includes(st);
  /* A Delivery Order past Draft is already with logistics. (On the Sales Order the status is the order's own.) */
  const handed = ['LOADED', 'DISPATCHED', 'IN_TRANSIT'].includes(st);
  return (
    <AsideCard title="Release for delivery">
      {!r.row && <div className="text-[12.5px] font-semibold text-err">{r.problems.join(' · ')}</div>}
      {r.row && (
        <div className="flex flex-col text-[12.5px] text-ink">
          <KeyDateRow k="Goods balance" v={r.goodsSen == null ? 'Not checked' : money(Math.max(0, r.goodsSen))} danger={r.goodsSen == null || r.goodsSen > 0} />
          <KeyDateRow k="Storage fee" v={r.fee.sen > 0 ? `${money(r.fee.sen)} · ${r.fee.chargeDays} days` : 'None'} muted={r.fee.sen === 0} />
          <KeyDateRow k="Other charges" v="Not set up yet" muted />
          <KeyDateRow k="Total to collect" v={money(Math.max(0, r.balanceSen))} danger={r.balanceSen > 0 && !r.covered} />
          {r.day1 && <KeyDateRow k="Storage Day 1" v={carresDateText(r.day1)} />}
          {!done && r.problems.length > 0 && <div className="mt-1 font-semibold text-err">{r.problems.join(' · ')}</div>}
          {!done && r.problems.length === 0 && (
            <div className="mt-1 font-semibold text-[var(--success,#2f7d4f)]">{handed ? 'Handed to logistics' : 'Ready to hand to logistics'}</div>
          )}
          {r.release && (
            <div className="mt-1 text-ink-muted">
              Released by the COO on {carresDateText(r.release.released_at.slice(0, 10))} with {money(r.release.balance_sen)} unpaid: {r.release.reason}
              {!r.covered && r.balanceSen > 0 && <span className="text-err"> · No longer valid: the amount or dates changed. Ask the COO again.</span>}
            </div>
          )}
          {!done && r.canRelease && r.balanceSen > 0 && !r.covered && r.obligationKey && (
            <div className="mt-2 flex flex-col gap-1.5">
              <input className="w-full rounded-md border border-border bg-surface px-2 py-1.5 text-[13px] outline-none focus:border-primary"
                placeholder="Reason to deliver with balance not paid" value={reason} onChange={(e) => setReason(e.target.value)} />
              <button type="button" className="h-8 self-start rounded-md border border-border px-3 text-[12.5px] font-semibold disabled:opacity-50"
                disabled={reason.trim().length < 3 || record.isPending}
                onClick={() => r.obligationKey && record.mutate({ reason: reason.trim(), balanceSen: r.balanceSen, obligationKey: r.obligationKey })}>
                Release with balance not paid
              </button>
              {record.isError && <span className="text-err">Not saved. Try again.</span>}
            </div>
          )}
          {r.notLive && !done && r.balanceSen > 0 && (
            <div className="mt-1 text-ink-muted">COO release can be recorded after IT turns it on.</div>
          )}
        </div>
      )}
    </AsideCard>
  );
}
