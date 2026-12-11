// Carres only (not part of Houzs's code). On Delivery Planning: the orders whose Delivery Order should have opened by
// itself (2 days before the delivery date, backend carres/auto-do.ts) but could not, and why. Shows nothing when there
// are none. Read only: the fix is the reason itself (goods, stock, sofa set), or opening the Delivery Order by hand.
import { useQuery } from '@tanstack/react-query';
import { authedFetch } from '../vendor/scm/lib/authed-fetch';

export type AutoDoWaiting = { soDocNo: string; customer: string | null; deliveryDate: string; reason: string | null; triedAt: string };

const WORDS: Record<string, string> = {
  items_not_ready: 'Goods not ready',
  short_stock: 'Short in the warehouse',
  sofa_no_batch: 'Sofa has no batch yet',
  sofa_partial_set: 'Sofa set not complete',
  so_not_deliverable: 'Order not confirmed',
  nothing_to_deliver: 'Nothing left to deliver',
  over_remaining: 'Order changed, trying again',
  race_conflict: 'Order changed, trying again',
};

/** The stored `code: sentence` as a plain word and the door's own sentence (which names the items). */
export function reasonOf(reason: string | null): { word: string; detail: string | null } {
  const raw = (reason ?? '').trim();
  const cut = raw.indexOf(': ');
  const code = cut >= 0 ? raw.slice(0, cut) : raw;
  const detail = cut >= 0 ? raw.slice(cut + 2).trim() || null : null;
  return { word: WORDS[code] ?? 'Could not open', detail };
}

const day = (ymd: string) => ymd.replace(/-/g, '/');

export function AutoDoWaitingCard() {
  const q = useQuery({
    queryKey: ['carres', 'auto-do-waiting'],
    queryFn: () => authedFetch<{ rows: AutoDoWaiting[] }>('/delivery-planning/auto-do-waiting').then((r) => r.rows),
    refetchInterval: 5 * 60_000,
  });
  const rows = q.data ?? [];
  if (rows.length === 0) return null;
  return (
    <section
      aria-label="Delivery Orders not opened yet"
      style={{
        border: '1px solid var(--line)', borderRadius: 8, background: 'var(--hz-c-surface)',
        padding: 'var(--space-3, 12px) var(--space-4, 16px)',
      }}
    >
      <div style={{ fontSize: 'var(--fs-14, 14px)', fontWeight: 600, color: 'var(--ink, #221f20)' }}>
        Delivery Orders not opened yet · {rows.length}
      </div>
      <div style={{ fontSize: 'var(--fs-12, 12px)', color: 'var(--c-muted, var(--hz-c-ink-muted))', marginTop: 2 }}>
        These open by themselves 2 days before delivery. Fix the reason, or open the Delivery Order by hand.
      </div>
      <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, display: 'grid', gap: 6 }}>
        {rows.map((r) => {
          const why = reasonOf(r.reason);
          return (
            <li key={r.soDocNo} style={{ fontSize: 'var(--fs-13, 13px)', color: 'var(--ink, #221f20)', overflowWrap: 'anywhere' }}>
              <strong style={{ fontWeight: 600 }}>{r.soDocNo}</strong>
              {r.customer ? ` · ${r.customer}` : ''} · Delivery {day(r.deliveryDate)} · <span style={{ fontWeight: 600 }}>{why.word}</span>
              {why.detail && (
                <span style={{ display: 'block', fontSize: 'var(--fs-12, 12px)', color: 'var(--c-muted, var(--hz-c-ink-muted))' }}>{why.detail}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
