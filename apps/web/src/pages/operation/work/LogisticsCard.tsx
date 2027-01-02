import type { PartyTone } from "@carres/shared";
/**
 * THE LOGISTICS PARTY CARD — the Work right panel (owner rulings 2026-09-24,
 * docs/workspace/MASTER.md §5.9).
 *
 * ```
 * COLLAPSED (≤ 5 facts)                         EXPANDED (in this order)
 *   Logistics · AL Logistics   Checks 1 of 3      1 Current action
 *   Call AL Logistics                             2 Checks (3 · 2 · 1 working days before)
 *   Get the scheduled delivery date · 24 Oct      3 Scheduled delivery
 *   Scheduled delivery · 27 Oct                   4 Assignment
 *   RM 1,250.00 still to collect                  5 Stock route
 *                                                 6 External link
 *                                                 7 Communication
 *                                                 8 Evidence and recent history
 * ```
 *
 * THE CARD OWNS NO FACT. Every date, company, answer and route is read from
 * its owner — Delivery (the Monitor card's own builder + the Logistics facts
 * read), Purchasing/Stock (the route, read by Delivery), Payment (the money
 * figure) — and every write goes through a Delivery-owned component
 * (`LogisticsDetailsEdit`, `DeliveryDatesEdit`) or a Delivery door (link). The
 * one arithmetic is `logisticsCardModel` in @carres/shared.
 */
import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  ANOTHER_DATE_REASONS,
  CANNOT_DELIVER_REASONS,
  LINK_COPY,
  LOGISTICS_COPY,
  STOCK_ROUTE_LABEL,
  logisticsCardModel,
  isOutstation,
  moneyAffectsDelivery,
  mytDayOf,
  type LogisticsAction,
  type LogisticsCheckRow,
  type LogisticsGap,
} from "@carres/shared";
import Button from "@/components/kit/Button";
import Icon from "@/components/kit/Icon";
import { apiFetch } from "@/lib/api";
import { fmtDate, fmtDateShort } from "@/lib/fmt-date";
import { useToday } from "@/lib/use-today";
import { displayCustomerName } from "@/lib/customer-name";
import { useDeliveryLinkActs, useDeliveryPartners, useLogisticsCardFacts } from "@/lib/queries";
import { useDeliveryDays, useDeliveryLeads, useOrderCollectionTiming } from "@/lib/deadline-queries";
import { DeliveryDatesEdit, LogisticsDetailsEdit } from "../components/DeliveryBrief";
import { useDeliveryScopeCard } from "../delivery-scope-card";
import { chaseMessageFor } from "../delivery-chase";
import { buildLogisticChase, buildLogisticReminder } from "@/lib/wa-templates";
import { moneyOfOrder } from "../sales-order-facts";
import { useGoodsName } from "./goods-name";
import { WorkSection } from "./WorkCard";
import { PartyCardShell } from "./PartyCardShell";
import type { CardFact } from "./PartyCardShell";
import Select from "@/components/kit/Select";
import { ACTION_COPY, type WorkCommunication } from "./WorkActionPanel";

const RM = new Intl.NumberFormat("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const PARTY_COPY = {
  expand: (party: string) => `Show ${party} details`,
  collapse: (party: string) => `Hide ${party} details`,
  currentAction: "Current action",
  checks: "Checks",
  scheduledSection: "Scheduled delivery",
  assignment: "Assignment",
  stockRoute: "Stock route",
  communication: "Communication",
  history: "Evidence and recent history",
  noHistory: "No history recorded",
  recordScheduled: "Record scheduled delivery",
  assignLogistics: "Assign logistics",
  changeLogistics: "Change logistics",
  recordDetails: "Record the details",
  openInDelivery: "Open in Delivery",
  openPurchasing: "Open Purchasing",
  copyMessage: "Copy message",
  openGroup: "Open WhatsApp group",
  groupNotSet: "WhatsApp group not set",
  copied: "Message copied",
  sentIsNotConfirmed: "Copying or opening WhatsApp confirms nothing. Record the answer when it comes.",
  answersInPortal: (company: string) => `${company} answers in its own portal.`,
  answersByLink: (company: string) => `${company} answers through the external link.`,
  assignFirst: "Assign logistics first.",
  linkRevoked: (date: string) => `${LINK_COPY.revoked} · ${date}`,
  linkRevokedToast: "Link revoked",
  linkCreatedToast: "Link created",
  nothingToDo: "Nothing to do now.",
  readyUnits: (n: number, place: string | null) =>
    place ? `${n} Unit${n === 1 ? "" : "s"} reserved at ${place}` : `${n} Unit${n === 1 ? "" : "s"} reserved`,
  poLine: (po: string, supplier: string | null) => [po, supplier].filter(Boolean).join(" · "),
  poDelivery: (date: string) => `PO Delivery Date ${date}`,
  received: (date: string) => `Received ${date}`,
  notReceived: "Not received yet",
  goodsNotReady: (detail: string | null) => (detail ? `Goods not ready · ${detail}` : "Goods not ready"),
  doNotIssued: "Delivery Order not issued yet",
  driverMissing: "Driver and vehicle not recorded",
  condoMissing: "Condo registration not recorded",
  ask: (partner: string) => `Ask ${partner}`,
  recordDriver: "Record the driver and vehicle",
  recordCondo: "Record the condo registration",
  notReceivedAt: (place: string) => `Not received at ${place} yet`,
  loading: "Loading…",
  failed: "Logistics details could not be loaded.",
  tryAgain: "Try again",
} as const;

function spell(iso: string) {
  return fmtDateShort(iso);
}

/** A due date's words: `due 24 Oct` · missed keeps the day it missed. */
function dueText(action: LogisticsAction): string | null {
  if (!action.dueIso) return null;
  /* No dash, no word (Jess): a late act is its red date. */
  return `due ${spell(action.dueIso)}`;
}

function StateIcon({ row }: { row: LogisticsCheckRow }) {
  if (row.state === "done") return <span className="text-kit-green-11"><Icon name="ready" size={14} /></span>;
  if (row.state === "missed") return <span className="text-kit-red-11"><Icon name="late" size={14} /></span>;
  if (row.state === "open") return <span className="text-kit-blue-11"><Icon name="waiting" size={14} /></span>;
  return <span className="text-kit-slate-11"><Icon name="date" size={14} /></span>;
}

function SectionTitle({ children }: { children: ReactNode }) {
  /* Plain case (Jess, 2026-09-27: no small uppercase titles); a section title inside a card is 15/500 (01 §2). */
  return <h4 className="text-strong text-kit-slate-12">{children}</h4>;
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-0.5">
      <span className="text-meta text-kit-slate-11">{label}</span>
      <span className="min-w-0 text-right text-body font-medium text-kit-slate-12">{children}</span>
    </div>
  );
}

/**
 * THE LOGISTICS MODEL, as one hook — the card, the Order Route's `Contact`
 * point and the Customer card all read the SAME `logisticsCardModel` answer
 * (Law D: the contact checkpoint is not a second clock).
 */
export function useLogisticsModel(orderId: string, leg = 0) {
  const scope = useDeliveryScopeCard(orderId, leg);
  const factsQ = useLogisticsCardFacts(orderId, leg);
  const card = scope.card;
  const facts = factsQ.data ?? null;
  const today = useToday();
  const partnerName = card?.logisticsPartnerName ?? facts?.partner?.name ?? null;
  const o = card?.scope.o ?? null;
  const linkUrl = facts?.link ? `${window.location.origin}/delivery-link/${facts.link.token}` : null;
  /* The stored settings every date on this card reads (9 Oct 2026): the
     Collection timing this order's clock runs under, THE Delivery calendar
     (the checks, Assign logistics by and the payment-due FACT) and the two
     Delivery leads. */
  const collectionTiming = useOrderCollectionTiming(orderId);
  const deliveryDays = useDeliveryDays();
  const leads = useDeliveryLeads();

  const model = useMemo(() => {
    if (!card || !o) return null;
    /* The Delivery calendar's holidays — the checks are Delivery facts. */
    const holidays = deliveryDays.holidays;
    const anchor = card.confirmedDate ?? card.scope.customerDeliveryIso ?? null;
    const money = moneyOfOrder(o);
    const owed = money.known ? money.outstanding : 0;
    const affects = moneyAffectsDelivery({
      owed,
      anchorIso: anchor,
      todayIso: today,
      outstation: isOutstation(facts?.partner),
      holidays,
      timing: collectionTiming,
    });
    const financeHolds = (o.order_finance_exceptions ?? []).some((e) => e.status === "open");
    const arrangement = card.scope.arrangement;
    const gaps: LogisticsGap[] = [];
    if (!card.doNumber) {
      if (!card.stock.ready) gaps.push({ fact: PARTY_COPY.goodsNotReady(card.stock.line2), action: null });
      else if (!affects && !financeHolds) gaps.push({ fact: PARTY_COPY.doNotIssued, action: null });
    }
    for (const route of facts?.routes ?? []) {
      if (route.key === "supplier_to_logistics" && route.purchaseOrders.some((p) => !p.receivedDate) && route.readyUnits === 0) {
        gaps.push({ fact: PARTY_COPY.notReceivedAt(route.place ?? "the logistics site"), action: null });
      }
    }
    if (partnerName && (!arrangement?.driver_name || !arrangement?.vehicle)) {
      gaps.push({ fact: PARTY_COPY.driverMissing, action: { act: PARTY_COPY.ask(partnerName), result: PARTY_COPY.recordDriver, door: "assign" } });
    }
    if (partnerName && /condo|apartment/i.test(o.building_type ?? "") && !arrangement?.condo_registration) {
      gaps.push({ fact: PARTY_COPY.condoMissing, action: { act: PARTY_COPY.ask(partnerName), result: PARTY_COPY.recordCondo, door: "assign" } });
    }
    const answer = facts?.answer
      ? {
          kind: facts.answer.kind,
          atIso: facts.answer.at,
          proposedIso: facts.answer.proposedDate,
          reasonLabel:
            (facts.answer.kind === "another_date"
              ? ANOTHER_DATE_REASONS.find((r) => r.key === facts.answer?.reasonKey)?.label
              : CANNOT_DELIVER_REASONS.find((r) => r.key === facts.answer?.reasonKey)?.label) ?? facts.answer.reasonKey,
        }
      : null;
    return logisticsCardModel({
      todayIso: today,
      holidays,
      ...(leads.contactLeadWorkingDays !== null ? { contactLeadWorkingDays: leads.contactLeadWorkingDays } : {}),
      assignLeadWorkingDays: leads.assignmentLeadWorkingDays,
      requestedIso: card.scope.customerDeliveryIso ?? null,
      scheduledIso: card.confirmedDate,
      partnerName,
      /* The PROCEED day is `proceeded_at` (the Sales → Operation hand-off),
         read as the Kuala Lumpur day exactly as the Order Route reads it.
         Never `proceed_date` — that is the Planned production start, a
         different fact with its own name (owner ruling 2026-10-06). */
      startedIso: o.proceeded_at ? mytDayOf(o.proceeded_at) : null,
      detailsReceivedIso: facts?.detailsReceivedAt?.slice(0, 10) ?? null,
      answer,
      settled: card.settled,
      dayBeforeGaps: gaps,
      moneyOwed: affects ? RM.format(owed) : null,
      financeHold: financeHolds ? "" : null,
      spell,
    });
  }, [card, o, facts, partnerName, today, collectionTiming, deliveryDays, leads]);
  return { scope, factsQ, card, facts, today, partnerName, o, linkUrl, model, collectionTiming, deliveryDays };
}

/** THE PREPARED LOGISTICS MESSAGES for the act card (§5.10): Delivery's
 *  governed templates — the delivery details (the card's own message), the
 *  reminder and the deadline follow-up — the partner's WhatsApp group, and
 *  the Delivery door that records the answer. Null until the order and its
 *  partner are known. */
export function useLogisticsMessage(orderId: string, leg = 0) {
  const { card, facts, today, partnerName, o, linkUrl } = useLogisticsModel(orderId, leg);
  const partnersQ = useDeliveryPartners();
  const nameOf = useGoodsName();
  if (!card || !o || !partnerName) return null;
  const partnerId = facts?.partner?.id ?? card.logisticsPartnerId;
  const partnerRow = (partnersQ.data?.partners ?? []).find((p) => p.id === partnerId);
  const reference = (o.source_ref ?? []).filter(Boolean).join(" · ") || null;
  const customer = displayCustomerName(o.customer_name) || null;
  const requested = card.scope.customerDeliveryIso ? fmtDate(card.scope.customerDeliveryIso) : null;
  const details = chaseMessageFor({
    reference,
    customer,
    address: (o.customer_address ?? "").trim() || null,
    building: (o.building_type ?? "").trim() || null,
    goods: (o.order_lines ?? []).map((l) => nameOf(l.sku)),
    requestedDate: requested,
    linkUrl,
  });
  const chase = {
    logistic: partnerName,
    ref: reference,
    customer,
    region: (o.customer_address_city ?? "").trim() || null,
    lines: (o.order_lines ?? []).map((l) => ({ sku: nameOf(l.sku), qty: l.qty })),
    deadline: requested ?? "TBD",
    overdue: Boolean(card.scope.customerDeliveryIso && card.scope.customerDeliveryIso < today),
  };
  return {
    party: partnerName,
    channel: "WhatsApp group",
    templates: [
      { key: "details", label: "Delivery details", message: details },
      { key: "reminder", label: "Reminder", message: buildLogisticReminder(chase) },
      { key: "deadline", label: "Deadline follow-up", message: buildLogisticChase(chase) },
    ],
    href: partnerRow?.whatsapp_group_url ?? null,
    recordDoor: { label: PARTY_COPY.openInDelivery, to: `/operation?tab=delivery&view=all&open=${encodeURIComponent(orderId)}` },
  };
}

export default function LogisticsCard({
  orderId,
  leg = 0,
  open: openProp,
  onToggle,
  primary = true,
  moneyOnBalance = false,
  heading: headingProp,
  trailing,
  communication = null,
  communicationInPane = false,
  pill,
  facts: cardFacts,
  active,
}: {
  orderId: string;
  leg?: number;
  /** Controlled by the right panel: one party card open at a time (§5.10). */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  /** Whether this card holds the panel's ONE blue action (§5.10). */
  primary?: boolean;
  /** The Sales Order card above already prints the Balance (Jess, 2026-09-26:
   *  the money was said twice) — the collapsed card then drops its money line. */
  moneyOnBalance?: boolean;
  /** The Route step this card is (`Contact · Logistics`). */
  heading?: string;
  /** The row's third segment: date · status word · the one button. */
  trailing?: ReactNode;
  pill?: { text: string; tone: PartyTone } | null;
  facts?: CardFact[];
  active?: boolean;
  /** Delivery's governed message templates (`useLogisticsMessage`). */
  communication?: WorkCommunication | null;
  /** The page's communication pane carries the message: the card draws none. */
  communicationInPane?: boolean;
}) {
  const [openLocal, setOpenLocal] = useState(false);
  const [templateKey, setTemplateKey] = useState<string | undefined>(undefined);
  const [showMessage, setShowMessage] = useState(false);
  const open = openProp ?? openLocal;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(open) : next;
    if (onToggle) onToggle(value);
    else setOpenLocal(value);
  };
  const [editing, setEditing] = useState<null | "logistics" | "schedule">(null);
  const partnersQ = useDeliveryPartners();
  const acts = useDeliveryLinkActs(orderId, leg);
  const { scope, factsQ, card, facts, partnerName, o, linkUrl, model } = useLogisticsModel(orderId, leg);
  const nameOf = useGoodsName();

  if (scope.loading && !card) {
    return <WorkSection className="p-4 text-body text-kit-slate-11" data-testid="logistics-card">{PARTY_COPY.loading}</WorkSection>;
  }
  if (!card || !model || !o) {
    return (
      <WorkSection className="flex items-center justify-between gap-3 p-4 text-body text-kit-slate-11" data-testid="logistics-card">
        <span>{scope.failed ? PARTY_COPY.failed : LOGISTICS_COPY.notAssigned}</span>
      </WorkSection>
    );
  }

  const action = model.currentAction;
  const partner = facts?.partner ?? null;
  const partnerRow = (partnersQ.data?.partners ?? []).find((p) => p.id === (partner?.id ?? card.logisticsPartnerId));
  const scheduledLine = card.confirmedDate
    ? [spell(card.confirmedDate), card.confirmedTime].filter(Boolean).join(" · ")
    : null;
  const delivered = o.delivered_at ? spell(o.delivered_at.slice(0, 10)) : null;
  const message = chaseMessageFor({
    reference: (o.source_ref ?? []).filter(Boolean).join(" · ") || null,
    customer: displayCustomerName(o.customer_name) || null,
    address: (o.customer_address ?? "").trim() || null,
    building: (o.building_type ?? "").trim() || null,
    goods: (o.order_lines ?? []).map((l) => nameOf(l.sku)),
    requestedDate: card.scope.customerDeliveryIso ? fmtDate(card.scope.customerDeliveryIso) : null,
    linkUrl,
  });

  const copy = async (text: string, done: string, recordPrepared = false) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(done);
      if (recordPrepared && card.logisticsPartnerId) {
        /* A prepared message is an ACTIVITY fact (0412) — it confirms nothing. */
        void apiFetch(
          `/api/operation/delivery-arrangements/${encodeURIComponent(orderId)}/message-prepared?leg=${leg}`,
          { method: "POST", body: JSON.stringify({ partnerId: card.logisticsPartnerId }) },
        ).catch(() => undefined);
      }
    } catch {
      toast.error(PARTY_COPY.failed);
    }
  };

  const doorFor = (door: LogisticsAction["door"]): ReactNode => {
    if (door === "assign" || door === "decide") {
      return (
        <Button size="touch" variant={primary ? "primary" : "neutral"} onClick={() => setEditing("logistics")} data-testid="logistics-card-edit-logistics">
          {partnerName ? PARTY_COPY.changeLogistics : PARTY_COPY.assignLogistics}
        </Button>
      );
    }
    if (door === "schedule") {
      return (
        <Button size="touch" variant={primary ? "primary" : "neutral"} onClick={() => setEditing("schedule")} data-testid="logistics-card-edit-schedule">
          {PARTY_COPY.recordScheduled}
        </Button>
      );
    }
    if (door === "contact") {
      return partner && !partner.hasPortal && !facts?.link ? (
        <Button size="touch" variant={primary ? "primary" : "neutral"} disabled={acts.create.isPending} onClick={() => void createLink()} data-testid="logistics-card-create-link">
          {LINK_COPY.createLink}
        </Button>
      ) : (
        <Button size="touch" variant={primary ? "primary" : "neutral"} onClick={() => void copy(message, PARTY_COPY.copied, true)} data-testid="logistics-card-copy-message">
          {PARTY_COPY.copyMessage}
        </Button>
      );
    }
    return null;
  };

  async function createLink() {
    try {
      await acts.create.mutateAsync();
      toast.success(PARTY_COPY.linkCreatedToast);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : PARTY_COPY.failed);
    }
  }
  async function revokeLink() {
    try {
      await acts.revoke.mutateAsync();
      toast.success(PARTY_COPY.linkRevokedToast);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : PARTY_COPY.failed);
    }
  }

  const heading = partnerName ? `${LOGISTICS_COPY.heading} · ${partnerName}` : LOGISTICS_COPY.notAssigned;
  const exception = moneyOnBalance && model.exceptionKind === "money" ? null : model.exception;
  const timingTone = action?.timing === "missed" ? "text-kit-red-11" : action?.timing === "today" ? "text-kit-slate-12" : "text-kit-slate-11";

  const template = communication ? communication.templates.find((t) => t.key === templateKey) ?? communication.templates[0] ?? null : null;
  const status = (
    <span className="flex min-w-0 flex-col text-meta text-kit-slate-11" data-testid="logistics-card-status-lines">
      {action ? (
        <span className="flex min-w-0 flex-col" data-testid="logistics-card-action">
          <span className="text-body font-medium text-kit-slate-12">
            {action.act}
            {dueText(action) ? <span className={`font-normal ${timingTone}`}>{` · ${dueText(action)}`}</span> : null}
          </span>
          <span className="text-meta text-kit-slate-11">{action.result}</span>
        </span>
      ) : null}
      <span className="min-w-0 truncate">
        {scheduledLine ? <span className="text-kit-slate-12" data-testid="logistics-card-scheduled">{LOGISTICS_COPY.scheduled} · {scheduledLine}</span> : null}
        {scheduledLine && exception ? " · " : null}
        {exception ? (
          <span className="inline-flex items-center gap-1 text-kit-amber-11" data-testid="logistics-card-exception">
            <Icon name="late" size={14} />
            <span>{exception}</span>
          </span>
        ) : null}
      </span>
    </span>
  );
  return (
    <PartyCardShell
      testId="logistics-card"
      party={LOGISTICS_COPY.heading}
      heading={headingProp ?? heading}
      headingTone={partnerName ? "text-kit-slate-12" : "text-kit-amber-11"}
      progress={cardFacts ? null : LOGISTICS_COPY.checks(model.doneCount)}
      status={status}
      trailing={trailing}
      pill={pill}
      facts={cardFacts}
      active={active}
      open={open}
      onToggle={(next) => setOpen(next)}
    >
      {/* ── EXPANDED: the facts on the left, the message and history on the
          right — card in card, two sides (Jess, 2026-09-26/27) ── */}
      <div className={`grid grid-cols-1 gap-4 ${communicationInPane ? "" : "min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[900px]:gap-x-8"}`}>
        <div className="flex min-w-0 flex-col gap-4">
          {/* 1 · Current action */}
          <section aria-label={PARTY_COPY.currentAction} className="flex flex-col gap-2">
            {communicationInPane ? null : <SectionTitle>{PARTY_COPY.currentAction}</SectionTitle>}
            {action ? (
              <>
                {/* In the order sheet the row above already says the act: only its doors follow. */}
                {communicationInPane ? null : (
                <div>
                  <div className="text-body font-medium text-kit-slate-12">{action.act}</div>
                  <div className={`text-meta ${timingTone}`}>{[action.result, dueText(action)].filter(Boolean).join(" · ")}</div>
                </div>
                )}
                {editing === null ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {doorFor(action.door)}
                    <Link className="inline-flex min-h-6 items-center gap-1 text-meta text-kit-slate-11 underline underline-offset-2 hover:text-kit-slate-12" to={`/operation?tab=delivery&view=all&open=${encodeURIComponent(orderId)}`}>
                      {PARTY_COPY.openInDelivery}
                      <Icon name="open" size={14} />
                    </Link>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.nothingToDo}</p>
            )}
            {editing === "logistics" ? (
              <div className="rounded-control border border-kit-slate-5 p-3" data-testid="logistics-card-logistics-form">
                <LogisticsDetailsEdit card={card} linkUrl={linkUrl} onDone={() => setEditing(null)} />
              </div>
            ) : null}
            {editing === "schedule" ? (
              <div className="rounded-control border border-kit-slate-5 p-3" data-testid="logistics-card-schedule-form">
                <DeliveryDatesEdit card={card} onDone={() => setEditing(null)} />
              </div>
            ) : null}
          </section>

          {/* 2 · Checks */}
          <section aria-label={PARTY_COPY.checks} className="flex flex-col gap-1.5">
            <SectionTitle>{PARTY_COPY.checks}</SectionTitle>
            <ol className="flex flex-col divide-y divide-kit-slate-4">
              {model.rows.map((row) => (
                <li key={row.key} className="flex flex-col gap-0.5 py-1.5" data-testid={`logistics-check-${row.key}`}>
                  <div className="flex items-start gap-2">
                    <StateIcon row={row} />
                    <div className="min-w-0 flex-1">
                      <div className="text-meta text-kit-slate-11">
                        {row.label}
                        {row.dueIso ? ` · ${spell(row.dueIso)}` : ""}
                      </div>
                      <div className={`text-body ${row.state === "missed" ? "text-kit-red-11" : "text-kit-slate-12"}`}>
                        {row.state === "not_needed"
                          ? LOGISTICS_COPY.notNeeded
                          : row.fact ?? (row.dueIso ? LOGISTICS_COPY.opens(spell(row.dueIso)) : LOGISTICS_COPY.noRequested)}
                      </div>
                      {row.gaps.length > 0 ? (
                        <ul className="mt-0.5 flex flex-col gap-0.5">
                          {row.gaps.map((g) => (
                            <li key={g.fact} className="text-body text-kit-amber-11">{g.fact}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 3 · Scheduled delivery */}
          <section aria-label={PARTY_COPY.scheduledSection} className="flex flex-col">
            <SectionTitle>{PARTY_COPY.scheduledSection}</SectionTitle>
            <Fact label={LOGISTICS_COPY.requested}>
              {card.scope.customerDeliveryIso ? spell(card.scope.customerDeliveryIso) : LOGISTICS_COPY.noRequested}
            </Fact>
            <Fact label={LOGISTICS_COPY.scheduled}>
              <span className="font-medium">{scheduledLine ?? LOGISTICS_COPY.notScheduled}</span>
            </Fact>
            {delivered ? <Fact label={LOGISTICS_COPY.delivered}>{delivered}</Fact> : null}
          </section>

          {/* 4 · Assignment */}
          <section aria-label={PARTY_COPY.assignment} className="flex flex-col gap-1">
            <SectionTitle>{PARTY_COPY.assignment}</SectionTitle>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-body text-kit-slate-12">{partnerName ?? LOGISTICS_COPY.notAssigned}</div>
                {partner ? (
                  <div className="text-meta text-kit-slate-11">
                    {partner.hasPortal ? PARTY_COPY.answersInPortal(partner.name) : PARTY_COPY.answersByLink(partner.name)}
                  </div>
                ) : null}
              </div>
              {editing === null ? (
                <Button size="touch" onClick={() => setEditing("logistics")} data-testid="logistics-card-assignment-edit">
                  {partnerName ? PARTY_COPY.changeLogistics : PARTY_COPY.assignLogistics}
                </Button>
              ) : null}
            </div>
          </section>

          {/* 5 · Stock route — read-only; Purchasing / Stock own it */}
          <section aria-label={PARTY_COPY.stockRoute} className="flex flex-col gap-1">
            <SectionTitle>{PARTY_COPY.stockRoute}</SectionTitle>
            {factsQ.isError ? (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.failed}</p>
            ) : (facts?.routes ?? []).length === 0 ? (
              <p className="text-body text-kit-slate-11">{STOCK_ROUTE_LABEL.not_known}</p>
            ) : (
              (facts?.routes ?? []).map((route) => (
                <div key={`${route.key}-${route.place ?? ""}`} className="flex flex-col gap-0.5" data-testid={`logistics-route-${route.key}`}>
                  <div className="text-body font-medium text-kit-slate-12">
                    {[STOCK_ROUTE_LABEL[route.key], route.place].filter(Boolean).join(" · ")}
                  </div>
                  {route.purchaseOrders.map((po) => (
                    <div key={po.poNo} className="text-meta text-kit-slate-11">
                      {[
                        PARTY_COPY.poLine(po.poNo, po.supplier),
                        po.poDeliveryDate ? PARTY_COPY.poDelivery(spell(po.poDeliveryDate)) : null,
                        po.receivedDate ? PARTY_COPY.received(spell(po.receivedDate)) : PARTY_COPY.notReceived,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  ))}
                  {route.readyUnits > 0 ? (
                    <div className="text-meta text-kit-slate-11">{PARTY_COPY.readyUnits(route.readyUnits, route.place)}</div>
                  ) : null}
                </div>
              ))
            )}
            <Link className="inline-flex min-h-6 items-center gap-1 self-start text-meta text-kit-slate-11 underline underline-offset-2 hover:text-kit-slate-12" to="/operation/procurement">
              {PARTY_COPY.openPurchasing}
              <Icon name="open" size={14} />
            </Link>
          </section>

        </div>
        <div className={`flex min-w-0 flex-col gap-4 ${communicationInPane ? "" : "min-[900px]:border-l min-[900px]:border-work-line min-[900px]:pl-8"}`}>
          {/* 6 · External link */}
          <section aria-label={LINK_COPY.heading} className="flex flex-col gap-1.5" data-testid="logistics-card-link">
            <SectionTitle>{LINK_COPY.heading}</SectionTitle>
            {!partner ? (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.assignFirst}</p>
            ) : partner.hasPortal ? (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.answersInPortal(partner.name)}</p>
            ) : facts?.link && linkUrl ? (
              <>
                <div className="text-body font-medium text-kit-slate-12">{LINK_COPY.active}</div>
                <div className="break-all font-mono text-meta text-kit-slate-11" data-testid="logistics-card-link-url">{linkUrl}</div>
                <div className="text-meta text-kit-slate-11">
                  {LINK_COPY.created(spell(facts.link.createdAt.slice(0, 10)), facts.link.createdByName ?? "Staff identity not recorded")}
                </div>
                <div className="text-meta text-kit-slate-11">
                  {facts.link.lastOpenedAt
                    ? LINK_COPY.opened(partner.name, fmtDate(facts.link.lastOpenedAt.slice(0, 10)))
                    : LINK_COPY.notOpened}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="touch" icon="copy" onClick={() => void copy(linkUrl, LINK_COPY.linkCopied)} data-testid="logistics-card-copy-link">
                    {LINK_COPY.copyLink}
                  </Button>
                  <Button size="touch" disabled={acts.revoke.isPending} onClick={() => void revokeLink()} data-testid="logistics-card-revoke-link">
                    {LINK_COPY.revokeLink}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="text-body text-kit-slate-11">
                  {facts?.lastRevokedAt ? PARTY_COPY.linkRevoked(spell(facts.lastRevokedAt.slice(0, 10))) : LINK_COPY.none}
                </p>
                {/* One act, one button: while the current action already offers
                    `Create link`, this section states the fact and adds no twin. */}
                {action?.door === "contact" ? null : (
                  <span className="self-start">
                    <Button size="touch" disabled={acts.create.isPending} onClick={() => void createLink()} data-testid="logistics-card-create-link-section">
                      {LINK_COPY.createLink}
                    </Button>
                  </span>
                )}
              </>
            )}
          </section>

          {communicationInPane ? null : (<>
          {/* 7 · Communication — the prepared words; the channel is HOW, never proof */}
          <section aria-label={PARTY_COPY.communication} className="flex flex-col gap-1.5">
            <SectionTitle>{PARTY_COPY.communication}</SectionTitle>
            {partnerName ? (
              <>
                {communication && template ? (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-meta text-kit-slate-11">{ACTION_COPY.template}</span>
                    <div className="w-[200px]">
                      <Select id={`logistics-template-${orderId}`} toolbar options={communication.templates.map((t) => ({ value: t.key, label: t.label }))} value={template.key} onValueChange={setTemplateKey} />
                    </div>
                    <button type="button" className="text-meta text-kit-slate-11 underline underline-offset-2 hover:text-kit-slate-12" onClick={() => setShowMessage((v) => !v)} data-testid="logistics-card-toggle-message">
                      {showMessage ? ACTION_COPY.hideMessage : ACTION_COPY.showMessage}
                    </button>
                  </div>
                ) : null}
                {!communication || showMessage ? (
                  <pre className="whitespace-pre-wrap break-words rounded-control border border-kit-slate-5 bg-kit-slate-2 p-2 font-sans text-body text-kit-slate-12" data-testid="logistics-card-message">
                    {template?.message ?? message}
                  </pre>
                ) : null}
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="touch" icon="copy" onClick={() => void copy(template?.message ?? message, PARTY_COPY.copied, true)}>
                    {PARTY_COPY.copyMessage}
                  </Button>
                  {partnerRow?.whatsapp_group_url ? (
                    <a className="inline-flex min-h-6 items-center gap-1 text-meta text-kit-slate-11 underline underline-offset-2 hover:text-kit-slate-12" href={partnerRow.whatsapp_group_url} target="_blank" rel="noreferrer">
                      <Icon name="message" size={14} />
                      {PARTY_COPY.openGroup}
                    </a>
                  ) : (
                    <span className="text-meta text-kit-slate-11">{PARTY_COPY.groupNotSet}</span>
                  )}
                </div>
                <p className="text-meta text-kit-slate-11">{PARTY_COPY.sentIsNotConfirmed}</p>
              </>
            ) : (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.assignFirst}</p>
            )}
          </section>

          </>)}

          {/* 8 · Evidence and recent history */}
          <section aria-label={PARTY_COPY.history} className="flex flex-col gap-1.5">
            <SectionTitle>{PARTY_COPY.history}</SectionTitle>
            {(facts?.history ?? []).length === 0 ? (
              <p className="text-body text-kit-slate-11">{PARTY_COPY.noHistory}</p>
            ) : (
              <ol className="flex flex-col gap-2">
                {(facts?.history ?? []).map((h, i) => (
                  <li key={`${h.at}-${i}`}>
                    <div className="text-body font-medium text-kit-slate-12">{HISTORY_WORD[h.event] ?? "Activity"}</div>
                    <div className="text-meta text-kit-slate-11">{[h.who, fmtDate(h.at)].filter(Boolean).join(" · ")}</div>
                    {h.detail ? (
                      <div className="text-meta text-kit-slate-11">
                        {/* The API hands ISO days; the screen spells them (COPY: no ISO on screen). */}
                        {h.detail.replace(/\d{4}-\d{2}-\d{2}/g, (iso) => spell(iso))}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </PartyCardShell>
  );
}

const HISTORY_WORD: Record<string, string> = {
  assigned: "Logistics assigned",
  changed: "Logistics changed",
  cleared: "Logistics removed",
  cannot_deliver: "Cannot deliver",
  arrangement_saved: "Scheduled delivery saved",
  another_date_requested: "Requested another date",
};
