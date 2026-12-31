// LoadingList — the warehouse's "what to load today" queue (2026-08-25, owner:
// "仓库线只扫码置 LOADED 不见价格").
//
// A storekeeper opens this to see which delivery orders are waiting to load,
// what is on each (product + quantity), where it is going, and which lorry is
// taking it — and NOTHING priced. The load action itself is the scan on the DO
// print (→ /scm/do-load), gated on the editable scm.do.load capability; this
// screen is the queue that tells them what to scan. Backed by GET
// /api/scm/loading-list, whose payload carries no money by construction
// (backend routes/loading-list.ts).
import type { ReactNode } from 'react';
import { useDeliveryPlanning, type PlanningOrder } from '../../vendor/scm/lib/delivery-planning-queries';
import { DEFAULT_CARRES_DELIVERY, obligationKeyOf, orderStorageFee, releaseProblems, useCarresDeliverySettings, useDeliveryRelease } from '../../carres/deliveryRules';
import { custEtaOf, goodsBalanceOf, logisticEtaOf } from '../../carres/deliveryQueues';
import { useSoExtrasByDoc } from '../../carres/soExtras';
import { carresDateText } from '../../carres/carresDate';
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Loader2, PackageSearch, Search, Truck, MapPin, CalendarDays, QrCode } from 'lucide-react';
import { authedFetch } from '../../vendor/scm/lib/authed-fetch';
import { StatusPill } from '../../vendor/scm/components/StatusPill';
import { fmtDate } from '../../vendor/shared/format';
import { PageHeader } from '../../components/Layout';
import { matchesSearch, soRefOfStamp, type SoRefStamp } from '../../lib/so-ref-search';

type LoadingLine = {
  id: string;
  itemCode: string | null;
  description: string | null;
  description2: string | null;
  uom: string | null;
  qty: number | null;
  variantSummary: string;
  rackId: string | null;
};
type LoadingDo = {
  id: string;
  do_number: string;
  status: string | null;
  debtor_name: string | null;
  city: string | null;
  state: string | null;
  customer_delivery_date: string | null;
  expected_delivery_at: string | null;
  lorry_plate: string | null;
  crew_driver_name: string | null;
  loading_lines: LoadingLine[];
  loading_qty_total: number;
} & SoRefStamp;

type StatusFilter = 'to_load' | 'loaded' | 'all';
const FILTERS: { key: StatusFilter; label: string }[] = [
  { key: 'to_load', label: 'To load' },
  { key: 'loaded', label: 'Loaded' },
  { key: 'all', label: 'All' },
];

const useLoadingList = (status: StatusFilter) =>
  useQuery({
    queryKey: ['loading-list', status],
    queryFn: () => authedFetch<{ deliveryOrders: LoadingDo[] }>(`/loading-list?status=${status}`),
    staleTime: 20_000,
  });

/* Carres (28 Dec 2026): each DO's order on Delivery Planning, by DO number — for the logistic company and
   the release check, so the warehouse sees whether the goods may go before scanning. */
function useDpRowByDo() {
  const dp = useDeliveryPlanning({});
  return useMemo(() => {
    const m = new Map<string, PlanningOrder>();
    for (const o of dp.data?.orders ?? []) for (const d of o.delivery_orders ?? []) if (d.do_number) m.set(d.do_number, o);
    return { byDo: m, loading: dp.isLoading, error: dp.isError };
  }, [dp.data, dp.isLoading, dp.isError]);
}

function useLoadingRelease(row: PlanningOrder | undefined, loading: boolean): string[] | null {
  const release = useDeliveryRelease(row?.so_doc_no);
  const settings = useCarresDeliverySettings();
  const extras = useSoExtrasByDoc(true);
  if (loading || release.isLoading || settings.isLoading) return null;
  if (!row) return ['Release not checked: order not on Delivery Planning'];
  /* Same checks as the Delivery Order page: goods balance + storage fee, the COO release for this obligation
     only, and fail safe when settings or order facts cannot be read. */
  if (!extras.complete) return ['Release not checked: order lines still loading'];
  const s = settings.data?.settings ?? DEFAULT_CARRES_DELIVERY;
  const goods = goodsBalanceOf(row); // no order amount = not checked
  const fee = orderStorageFee(row.customer_delivery_date, new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10),
    extras.byDoc[row.so_doc_no]?.categories ?? [], s).sen;
  const stock = (row.stock_status ?? '').toUpperCase();
  return releaseProblems({
    balanceSen: typeof goods === 'number' ? goods + fee : null,
    released: release.data ? { by: release.data.released_by ?? '', reason: release.data.reason, balanceSen: release.data.balance_sen, obligationKey: release.data.obligation_key ?? null } : null,
    obligationKey: obligationKeyOf(row.so_doc_no, typeof goods === 'number' ? goods : null, custEtaOf(row), logisticEtaOf(row)),
    settingsLive: !settings.data?.notLive && !settings.isError,
    allLinesReady: stock === 'READY' ? true : stock === 'PENDING' ? false : null,
    address: row.address ?? '', phone: row.phone ?? '',
  });
}

function LoadingReleaseLine({ problems }: { problems: string[] | null }) {
  if (problems === null) return <span className="text-ink-secondary">Checking release…</span>;
  return problems.length === 0
    ? <span className="font-semibold text-[var(--success,#2f7d4f)]">Release OK</span>
    : <span className="font-semibold text-err">Do not load: {problems.join(' · ')}</span>;
}

/* One DO card's release state, shared by its line and its Scan button (the button waits for "Release OK"). */
function WithRelease({ row, loading, children }: { row: PlanningOrder | undefined; loading: boolean; children: (p: string[] | null) => ReactNode }) {
  return <>{children(useLoadingRelease(row, loading))}</>;
}

export const LoadingList = () => {
  const [status, setStatus] = useState<StatusFilter>('to_load');
  const [search, setSearch] = useState('');
  const listQ = useLoadingList(status);
  const dpByDo = useDpRowByDo();

  const rows = useMemo(() => {
    const all = listQ.data?.deliveryOrders ?? [];
    if (!search.trim()) return all;
    return all.filter((d) =>
      matchesSearch([d.do_number, d.debtor_name, d.lorry_plate, d.crew_driver_name, d.city, d.state, soRefOfStamp(d)], search),
    );
  }, [listQ.data, search]);

  return (
    <div className="w-full space-y-4 p-4">
      <PageHeader dense
        title="Loading List"
      />

      {/* Status filter + search */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-md border border-line bg-surface p-0.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setStatus(f.key)}
              /* Carres list look: the same dark status pill as Sales Orders. */
              className={`rounded px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                status === f.key ? 'bg-ink text-white' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-[288px]">
          <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search DO, customer, lorry, destination…"
            className="w-full rounded-md border border-line bg-surface py-1.5 pl-8 pr-3 text-sm outline-none focus:border-accent"
          />
        </div>
      </div>

      {listQ.isLoading && (
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-6 text-sm">
          <Loader2 size={16} className="animate-spin" /> Loading the queue…
        </div>
      )}

      {listQ.isError && (
        <div className="rounded-md border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-900 dark:text-red-300">
          Could not load the queue. Refresh, or tell the dispatcher if it keeps failing.
        </div>
      )}

      {!listQ.isLoading && !listQ.isError && rows.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-md border border-dashed border-line bg-surface px-4 py-10 text-center text-sm text-ink-secondary">
          <PackageSearch size={22} />
          <div>{search ? 'No delivery orders match your search.' : 'Nothing waiting to load right now.'}</div>
        </div>
      )}

      <div className="space-y-3">
        {rows.map((d, i) => {
          const day = (d.expected_delivery_at ?? d.customer_delivery_date ?? '').slice(0, 10);
          const prevDay = i > 0 ? (rows[i - 1]!.expected_delivery_at ?? rows[i - 1]!.customer_delivery_date ?? '').slice(0, 10) : null;
          const dpRow = dpByDo.byDo.get(d.do_number);
          return (
          <div key={d.id} className="space-y-2">
          {day !== prevDay && (
            <div className="border-l-4 border-ink pl-2 pt-2 text-[12px] font-semibold uppercase tracking-wide text-ink">
              {day ? `Pickup ${carresDateText(day)}` : 'No pickup date'} · {rows.filter((x) => (x.expected_delivery_at ?? x.customer_delivery_date ?? '').slice(0, 10) === day).length} DO
            </div>
          )}
          <WithRelease row={dpRow} loading={dpByDo.loading}>{(problems) => (
          <article className="overflow-hidden rounded-md border border-line bg-surface">
            {/* Header row */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-base font-semibold">{d.do_number}</span>
                  <StatusPill docType="do" status={d.status} />
                </div>
                <div className="mt-0.5 truncate text-sm">{d.debtor_name ?? '—'}</div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} /> {[d.city, d.state].filter(Boolean).join(', ') || '—'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays size={12} /> {fmtDate(d.customer_delivery_date ?? d.expected_delivery_at)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Truck size={12} /> {dpRow?.logistic_company ? `${dpRow.logistic_company} · ` : ''}{d.lorry_plate ?? '—'}
                    {d.crew_driver_name ? ` · ${d.crew_driver_name}` : ''}
                  </span>
                </div>
                <div className="mt-1 text-xs"><LoadingReleaseLine problems={problems} /></div>
              </div>
              {(d.status ?? '').toUpperCase() === 'DRAFT' && problems !== null && problems.length === 0 && (
                <Link
                  to={`/scm/do-load?id=${d.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-accent bg-accent/5 px-3 py-1.5 text-sm font-medium text-accent hover:bg-accent/10"
                >
                  <QrCode size={15} /> Scan to load
                </Link>
              )}
            </div>

            {/* Line items — product + qty, NO price */}
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-secondary">
                  <th className="px-4 py-1.5 font-medium">Item</th>
                  <th className="px-4 py-1.5 text-left font-medium">Qty</th>
                </tr>
              </thead>
              <tbody>
                {d.loading_lines.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-4 py-2 text-ink-secondary">No lines on this delivery order.</td>
                  </tr>
                )}
                {d.loading_lines.map((l) => (
                  <tr key={l.id} className="border-t border-line/60 align-top">
                    <td className="px-4 py-2">
                      <div className="font-medium">{l.description || l.itemCode || '—'}</div>
                      {(l.itemCode || l.variantSummary) && (
                        <div className="text-xs text-ink-secondary">
                          {l.itemCode && <span className="font-mono">{l.itemCode}</span>}
                          {l.itemCode && l.variantSummary ? ' · ' : ''}
                          {l.variantSummary}
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-left font-mono">
                      {l.qty ?? 0}
                      {l.uom ? <span className="ml-1 text-xs text-ink-secondary">{l.uom}</span> : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
          )}</WithRelease>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default LoadingList;
