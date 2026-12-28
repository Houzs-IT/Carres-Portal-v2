# DELIVERY — MASTER

> **Replaced by Houzs engine page 11 Nov 2026.** The Carres Delivery pages (Delivery Monitor, Delivery Orders register, planning, fleet) were removed from the portal; Houzs's engine pages (`/operation/sc/<row>`) are the screens now. Business law below is unchanged; where a section describes a Carres page, component or route as current UI, read it as history.
>
> **Replaced by Houzs engine page 12 Nov 2026.** The Carres delivery partner portal (`/delivery-partner/*`, `/api/partner/*`), the run sheet print page and `/api/operation/fleet` were removed; Houzs's engine has its own versions. The external logistics link (`/delivery-link/:token`) stays. Business law below is unchanged.

**SO blueprint direct dependency — APPROVED TARGET / NOT BUILT, Jess 2026-10-01.**
Orders MASTER §0.0 requires validation of preceding-leg arrival before next-leg DO release,
split-trip arrangements and exact Unit/SO-line attribution. Delivery owns these writes and must
preserve existing money/release gates. SO only reads and links. Acceptance: a route display cannot
substitute for enforced release conditions; no premature next-leg issue or invented historical
line attribution. This is a bounded dependency, not full module redesign.

**Shared field-operation UI:** follow [the canonical UI MASTER ruling](../ui/MASTER.md#shared-field-operation-ui--owner-ruling-2026-09-29) (approved direction; implementation and operator validation pending).

**All listing appearance — APPROVED / NOT BUILT (Jess, 2026-09-17):** follow
[UI MASTER §6.7 Portal-wide listing readability](../ui/MASTER.md#portal-wide-listing-readability--built-2026-09-17-slice-1--authenticated-walk-owed).
This is the shared default, not a PO visual pilot. Preserve this module's filter content,
control types, special schedules and business behavior; no page-local appearance specification.


> **The only Delivery authority.** Overwrite it when re-ruled; Git is the archive.
> **Owner-approved complete Blueprint, updated 2026-09-17**, including the ruling that routine
> Delivery work follows the Sales Order PIC. Sections 1 to 15 are the one current operating model.
> Section 16 is the production closure record of what has shipped; where an entry there quotes a
> word this MASTER has since retired, the entry is historical evidence of that day's build, never a
> second truth. Current implementation may lag this target; existing code, old Cards or legacy write
> doors do not regain authority by existing.

## 0.9 · Carres on the Houzs engine — delivery workflow BUILT in PR #2416 (frontend), 28 Dec 2026

**This section supersedes every older rule in this MASTER that conflicts with it** (older Carres-portal designs below —
unit-level tracking, a separate delivery task list, "shipped counts as delivered" — are history, not instructions).
Sources: CARRES Portal Master Blueprint (artifact "Carres Blueprint · Houzs 整合版", parts 7–10); Operations Handbook
24 Dec 2026; Master sheet Delivery / Payment / Service Trip / Settings tabs and NETS sheet. Backend items:
`docs/carry-forwards.md` › `carres-backend-register`.

- **One delivery lifecycle** for Delivery Planning, Loading List, DO, Logistic Overview: waiting stock → stock ready to book
  → booked (This / Next / Later week) → sent out (In Transit) → delivered, no signed DO → delivered, to check → Delivery
  Completed. Also: Urgent, Outstation, and **Old record · Check delivery** (marked delivered/shipped before the Portal with
  no DO here — never auto-completed, never urgent). A part delivery is never completed. Rules + tests:
  `engine/frontend/src/carres/deliveryQueues.ts`. The old Pending Delivery / Pending Schedule / Overdue / Delivered tabs are
  removed from the board (they showed shipped as delivered).
- **Dates kept apart**: first Cust. ETA, new Cust. ETA, Logistic ETA (trip date, else date confirmed with logistic), sent out
  date, delivered date. Proposed vs confirmed logistic date and pickup date need backend fields (D7).
- **Stock ETA** = the date the last missing line lands (all goods needed), unknown when any missing line has no PO date.
- **Local / Outstation areas** are a Setting (Delivery & Payment), not hard-coded.
- **Carres Layout** is the board's default for a user with no saved layout; the Carres Payment Layout is the Payment tab.
- **Next Step** names the real problem (logistic date passed, Cust. ETA reached, no Stock ETA, part delivered, money).
- **Assign Logistic is its own field**, not the lorry's company; a change asks the reason and is logged (backend D5).
- **Release check** (SO and DO pages, Loading List — same function): goods balance + storage fee, stock, address, phone,
  saved settings. Unknown data or unsaved settings block. A COO release covers only its own obligation (order + goods
  balance + agreed dates) and at most the amount approved; any change needs a new release, even for the same amount.
  Server enforcement on every dispatch path: backend D3.
- **Money columns**: Goods Balance, Storage Fee, Other Charges (backend M4), Total To Collect, Payment (Paid / Owing /
  Overdue / Not checked). Unknown payment is never shown as paid.
- **Storage fee**: one charge per group per Ref — Sofa; Mattress and Bed Frame together; values in Settings.
- **POD**: confirms only with every item ticked and signed proof; otherwise a problem report, order stays open.
- **Logistic Overview**: "Sent out" (DO issued) and "Delivered with proof" (DO back delivered / signed / invoiced) are
  separate figures; dispatch is never reported as delivery.
- **Service Trips** on Delivery Planning: Need date / Follow up / Scheduled / Waiting earlier trip / Done; a later trip waits
  for earlier trips of the same case.
- **Reused from Houzs unchanged**: Delivery Planning board, Loading List, DO, phone POD, Logistic Overview, Regions,
  Service Cases stages and Reopen. **Modified**: the items above. **New (backend)**: register D3–D7, M2–M5, P1–P2, S1–S4.

## 1 · Mission and ownership

Delivery turns Sales Order goods that may be delivered into a controlled Delivery Order, a clear
Warehouse-to-Logistics handover, a factual delivery history, accepted proof and either completion
or an explicit next action.

Delivery owns Logistics identity, rules and assignment; the delivery arrangement
(confirmed operational date and time, ETA, driver and vehicle, condo registration, the partner's
actual reply proof); the customer contact record for a delivery; the Delivery Order document and
its lifecycle; each actual delivery event and item result; delivery proof and its review; delivery
exceptions; journey legs; goods-location observations; the two Delivery destinations; and
append-only history.

| Truth read or linked by Delivery | Owner |
|---|---|
| commercial order, `Requested Delivery Date`, customer, address, building type, floor, lift, access, ordered goods, services and permitted commercial split | Sales Orders |
| physical stock, readiness, `Where`, `Who has it`, Warehouse work, handover and return receipt | Stock / Warehouse |
| payment, outstanding, Finance exception and receipt | Payment / Money In |
| the money gate on a Delivery Order | Sales Orders, through the one money arithmetic |
| supplier and PO arrival dates | Purchasing |
| product identity, category and stock identity mode | Catalog |
| the loan obligation and the customer's loan decision | Sales Orders (Order Route) |
| repair, replacement, refund, compensation, claim or complaint | the owning downstream module |
| every action owner | the Shared Duty Resolver through `Settings → Staff & Duties` |

Delivery never creates a second commercial-order, stock, money, duty, calendar, Service or
Guarantee editor. It records what happened and links the owner that must decide a remedy.

**Supplier inbound is the supplier's leg — owner ruling 2026-10-06 (relayed from the UI Master
chat).** Every supplier delivers to Carres with its own transport except Nice Future, where Carres
collects (the governed `Nice Future → NETS → Carres Klang` arrangement, Purchasing MASTER). For the
other suppliers the supplier → warehouse movement is not a Delivery Journey leg and Delivery
arranges no collection for it; Purchasing owns the supplier route fact and Receiving the arrival.

**Supplier-delay boundary — owner-approved 2026-09-24.** A revised supplier/PO arrival remains a
Purchasing and stock-planning fact. Delivery may show its derived stock-risk/customer-impact signal,
but never labels it a confirmed or scheduled customer delivery, places it in the confirmed-delivery
schedule, or issues a customer Delivery Order from supplier evidence. Customer Requested Delivery
Date, confirmed operational date/time and actual attempt/result remain separate Delivery/Sales
facts. If supplier delay threatens the customer commitment, the governed Operation customer-contact
action records the customer outcome; only that outcome may change the customer booking.

### 1.1 · One Unit, one physical event chain

**OWNER-APPROVED / LOCKED 2026-09-01.** Receiving, Stock / Warehouse and Delivery never keep
independent quantity truth. They reconcile through the same `Unit ID + Source Document + Handover
facts`:

```
Receiving  proves what physically arrived
Stock      owns where each Unit is and who has it now
Delivery   owns which exact Units must reach the customer
Outbound   proves which exact Units were handed to the Logistics
```

The event is recorded once by its owner and read by every connected surface. A module may display
a derived count, risk or completion state; it may not ask an operator to re-enter the same
quantity as a second truth.

The connected evidence chain is always navigable:

```
Sales Order → Delivery Order → Outbound handover → exact Unit IDs
→ Delivery collection → customer arrival proof
```

Receiving's parallel inbound chain is Source PO / Consignment / Return → Receiving Session →
numbered GRN → exact Unit results → Stock consequences. Delivery reads Stock consequences; it
does not post or correct a receipt.

### 1.2 · Condition-gated Service collection

For a Service Case collection whose entitlement depends on item condition, Delivery may arrange
only after the Case carries approved pre-collection condition evidence. The Logistics Work screen
then requires a doorstep check before loading: required photos, governed condition answers and
customer/item match.

- Pass → `Accept collection`; custody transfers only when the item is loaded and acknowledged.
- Fail → `Do not collect — condition failed`; select factual reason, capture evidence and leave
  the item with the customer. Operation decides and communicates the policy outcome.
- The factual reason is one governed observation: stain, liquid/odour, pest evidence,
  saliva/unsanitary condition, tear/burn/cut, customer damage, wrong item, or unsafe/unwrapped.
  It is recorded with the doorstep photos before departure. A refusal never creates a Warehouse
  receipt, changes the Unit holder or moves Stock. The linked Service Case remains the sole place
  for responsibility, fee, remedy, formal outcome and customer communication.

**BUILT 2026-09-16 (Delivery boundary correction):** the Outbound handover door requires the
governed observed reason and doorstep photos for `Do not collect — condition failed`, stores the
reason in the append-only source event and shows it in History beside the exact Units. Migration
0516 prevents a direct event write from omitting or inventing the reason. The existing `Service
Case` door opens the linked Case. This correction does not claim the separate Service-owned urgent
Work projection: it needs Service's own assessment/outcome completion fact and must be composed by
the Service lane, not guessed by Delivery.
- Logistics never promises refund/exchange, waives a condition, or debates eligibility.
- A potentially contaminated item accepted in error is marked for Warehouse quarantine.

## 2 · Current Carres operating model

- **Carres also runs its own lorries (YH, 2026-10-23: "Carres has its own lorries").** They are the
  Logistics company `Carres Lorries` (`delivery_partners.own_fleet`, migration 0724), assigned like any
  other company; its Drivers and Vehicles in Settings feed Fleet Day, Live Map, Lorry Capacity and
  Crew Leave (§15.3). Weisiang's decision (Mr Lim, WhatsApp 2026-10-22); Jess was not part of it.
- **NETS Logistics is Klang Valley's current default and main Logistics.** Default
  coverage is configurable and audited, never hard-coded; other partners remain selectable, and
  partner coverage informs the operator but never hides or disables a partner.
- Assigning a Klang Valley delivery pre-selects NETS. NETS is responsible immediately and does not
  click Accept. NETS remains responsible until it records `Cannot Deliver` with a reason and
  evidence.
- ~~NETS contacts the customer and arranges the delivery date and time.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): office staff may plan a delivery date for a Logistics company's delivery (Delivery Planning, DP Orders, Auto-schedule); it is written as the planned date only, the company may still change it, and the date the company agrees wins. Carres also delivers with its own lorries; for an own-lorry delivery the office's date is the delivery date. An own lorry is the own-fleet Logistics company `Carres Lorries` (YH 2026-10-23, same model as 0724), with the lorry in `vehicle`; an arrangement with no company is not assigned yet, never an own lorry. BUILT on branch `feat/delivery-planning-houzs-way`, migration 0723 NOT APPLIED.** Operation may record those
  facts on NETS' behalf; every such record says `Recorded by {person} on behalf of NETS`.
- Operation decides what follows a `Cannot Deliver`: keep NETS with a new date, correct the
  information, hold or cancel the arrangement, or `Change logistics`.
- AL, TT, TEOW, EU, SSY, HOUZS and other partners without Portal access are assigned manually and
  answer through the **external logistics link** (§5.5, owner ruling 2026-09-24): no OTP, no PIN,
  no name; whoever holds the link acts for that company on that one delivery, and a save through a
  valid link IS the company's own external record. When Operation instead records a reply that
  arrived on WhatsApp, it uploads that actual reply and states `Information received from`.
  Prepared, copied, opened or sent never means confirmed.
- One active Delivery Order has one active Logistics. A permitted split uses separate
  Delivery Orders and may use different partners. A Journey leg is its own assignment.
- NETS Warehouse and NETS Logistics are separate roles and permissions even inside one company.

Current flow:

```
goods may be arranged
→ Operation assigns the Logistics (Klang Valley pre-selects NETS)
→ Logistics contacts the customer; Operation may record its evidenced reply
→ the scheduled date and any agreed optional time period are recorded on the Monitor row
→ the SYSTEM issues the Delivery Order when the governed gate is met
→ Warehouse prepares the exact Units and hands them over; Logistics confirms receipt
→ the partner delivers and records the result
→ Delivery records result, item results, goods location and proof
→ proof accepted and the obligation completes, or explicit next Work begins
```

### 2.1 · Logistics assignment timing

**OWNER-APPROVED / LOCKED 2026-09-29 · BUILT 9 Oct 2026, DEPLOYED 10 Oct 2026 (#1996 `b437c2293`; production at `b21f32683`) (0673
APPLIED):** Delivery Rules row `Assign logistics by` (1–30, default 3, Settings editor gate, change
record with reason) and the one `assignLogisticsDueIso` read by Work, the Logistics card, the Orders list
and the Order Route. A partner's own booking lead is not yet read: no company is assigned while this
deadline runs, so no partner requirement can apply until the assignment exists. **THE Delivery
calendar (DEPLOYED 10 Oct 2026 (#1996 `b437c2293`; production at `b21f32683`); 0678 APPLIED):** every
Delivery date — this deadline, the Logistics card's three checks and `confirm_delivery_date`, the
contact / deliver / photo / proof deadlines, the Scheduled-date refusal (Delivery panel, external
link page and API, DO issue gate, Order Route), the partner booking check, the booking brief and the
payment-due FACT — counts Monday–Saturday (Sunday closed; ACTION-FLOW-STANDARD Law 2A) with the
Selangor public holidays Warehouse Settings stores for the dispatching Site (policy state → active
imported calendar → dates; replacement days count), and the built-in Selangor + national list for any
year nothing is imported (`packages/shared/src/delivery-working-calendar.ts`, API
`readDeliveryCalendar`, web `useDeliveryDays`). It is never the Office (Kuala Lumpur) list, and there is
no second holiday editor: the dates are edited in Settings → Warehouse → Public Holidays. The Orders
list's `Assign logistics` late count uses the same `assignLogisticsDueIso` (opening day included).

**Courier dispatch within (DEL-10) — owner default 8 Oct, confirmed 9 Oct 2026: 3 working days,
adjustable.** Stored on Delivery Rules (`courier_dispatch_working_days`, 1–30, 0678) behind the
Settings editor gate with its change record, shown as `Courier dispatch within` on Delivery Settings →
Delivery Rules, and one shared due function `courierDispatchDueIso` (dispatching Warehouse's
Collection days, explicit Sunday + Selangor fallback). **BUILD GAP — NOT BUILT:** the workflow itself
(Warehouse confirms the packable scope → dispatch due → handover in batches with tracking →
Operations follows) has no door, Work item or Route node yet. Assignment opens early;
the assignment cut-off determines when it is late. For a delivery with no company assigned, the
`Assign logistics` action becomes available on the day its Purchase Order is issued. A stock-source
order without a PO opens that action on the day it enters Operations. This is an opening trigger,
not a same-day completion deadline. Staff may assign immediately; no action waits until the cut-off
to become visible.

Delivery Settings → Delivery Rules owns the configurable assignment lead, initially **3 Delivery
working days** before `Scheduled delivery`, or `Requested delivery` until a schedule exists.
An evidenced earlier logistics booking/pickup requirement takes precedence. Delivery computes the
one deadline using the governed calendars and partner schedule; Sales Orders, Monitor and Workspace
read it. Partner booking cut-off, customer-contact timing, scheduled-date deadline, DO lead time and
Payment's collection clock remain distinct facts with their existing owners.

An order entering inside the cut-off requires immediate action; the system does not fabricate an
earlier staff omission. Without a customer date or an evidenced partner deadline, the action remains
visible with no invented countdown. A later customer-date change preserves the original missed
deadline in history. Completion is a company recorded on the delivery scope, never acceptance by
that company. The current Work assignment, actual actor and source-owned completion stay under
§13.1. This ruling changes timing only; it creates no second Work writer, roster or Payment setting.

## 3 · Delivery Order and goods scope

A Delivery Order is Carres' formal authority for a Warehouse to hand specified goods to a named
Logistics for delivery to a customer. It is not proof of Warehouse handover and is never
proof of delivery.

Each DO stores a stable number, source Sales Order, customer, contact and address, Warehouse,
Logistics, customer-contact owner, planned and confirmed date, time window, ETA, goods
and quantities, site and handling requirements, release restrictions, Warehouse status, latest
result, proof, problems and history.

- One Sales Order may have multiple DOs for different goods, Warehouses, dates or Partners.
- Bed-set goods remain inseparable. Sofa may travel separately only with customer agreement.
  Accessories do not block core large goods.
- The issue preview states **This delivery** and **Remaining after this delivery**, with the reason.
- **OVERTURNED 2026-10-22 by Weisiang (Mr Lim): office staff may open a Delivery Order from SO lines (Houzs way). Jess's earlier rule kept below for history.** The Delivery Orders register's `New Delivery Order` picks
  a Sales Order and its delivery groups still free to ship, and creates the DO through the one
  issuing path (same goods, money and Finance gates; migration 0710 refuses goods already on a
  live DO). The system still issues a DO by itself when requirements are met.
  > Jess's earlier rule: **The SYSTEM issues the DO when its requirements are met.** No `New DO`, `Issue`, `Release` or
  `Approve` control exists on any surface. The one governed manual door is **`Request Delivery
  Order`** (owner ruling 2026-08-19): the outstation trip's door, the same single issuing path and
  the same gates, merely not waiting for the booking-confirm trigger.
- **Money in full before delivery is absolute (owner ruling 2026-09-01).** A DO issues only when
  outstanding = RM 0 and no OPEN Finance exception holds the order. The former Delivery Payment
  Approval door is closed; nothing can request one. An approval granted before the closure is
  still honoured by the 0362 gate, and a DO issued under it prints the COD instruction
  `COLLECT RM {amount} BY ONLINE TRANSFER BEFORE UNLOADING — NO CASH.` on the document. The gate
  record and the Finance exception are defined once in [`../orders/MASTER.md`](../orders/MASTER.md)
  §8; Delivery reads them and never writes them. No new payment exception door may be added.
- **A hold is shown to every party — owner ruling 2026-09-25 · Operation and Logistics surfaces
  BUILT 2026-10-06 (PR #1947, §15.1 · §16); Payment and Warehouse surfaces NOT BUILT (their lanes).**
  The moment a Scheduled delivery exists and the DO cannot issue because money is unpaid or an
  OPEN Finance exception holds the order, every surface that carries that delivery prints
  **`Hold delivery`** on line one, from the ONE gate predicate, and a second line written for the
  party reading it:

  ```
  Operation   Monitor Payment column · Order Route gate · Work Logistics card
              Hold delivery  /  RM {amount} unpaid            or  Finance hold · {reason}
  Payment     Payment Monitor row · collection workspace · the Ask the customer to pay Work item
              Payment due {day}  /  RM {amount} unpaid  or  Finance hold · {reason}   (owner reconciliation 2026-09-25: Payment's own line 1 is its deadline fact, not `Hold delivery`; `by {date}` is retired)
              doors: Record payment · Remove hold (Finance only)
  Warehouse   Warehouse Schedule row · Outbound
              Hold delivery  /  Payment incomplete · Do not pack     (never an amount)
  Logistics   NETS portal · external link
              Hold delivery                                          (never money, never why)
  ```

  The reason is Payment's own record (`orderMoney.outstanding`, `order_finance_exceptions`);
  Delivery, Stock and Work read it and never write it. When the money is paid or Finance removes
  the hold, the system issues the DO and the hold leaves every surface in the same read. Retired
  by this ruling: `Do not deliver` · `RM {amount} still to collect` · `Finance is holding this
  delivery` · `Payment blocked` · `Money in full` (the gate's met word is `Paid`). The words are in
  `../COPY-STANDARD.md` (Hold delivery); the Payment side is `../payment/MASTER.md` §3, the
  Warehouse side `../stock/MASTER.md` §8, the Work side `../workspace/MASTER.md` §5.9.
- Issue rechecks permitted goods, split, Warehouse, address and applicable hold rules atomically,
  snapshots the scope and assigns the next owner. It does not create an actual delivery event.
- Reprint retains the number and logs the event. Once handed to Logistics, a DO is never deleted;
  cancellation, replacement or correction preserves the original history.

### 3.1 · The DO document model — built (migration `0356`)

**One delivery TRIP = one DO.** Most orders: one trip, one DO. A split delivery or two
destinations = one DO per trip, each with its own goods scope. The document rows live in
`ops_delivery_orders`, materialised by ONE trigger on `orders.do_number` so every existing mint
path produces the row. **A Journey leg's document is BUILT (Card 14, migration 0491):**
`ops_delivery_orders.leg` names the scope (0 the whole order, 1..n a leg of
`orders.delivery_stops`), one live document per scope; the leg document issues through the one
issuing discipline (`attemptLegDocumentIssue` → `delivery_leg_document_mint`) the moment the
leg's arrangement carries its partner and its agreed day and the order's money and Finance
gate holds, numbered on the order and the leg; the customer leg's number mirrors onto the
order for the legacy readers. A split-trip mint path exists in source (`delivery_trip_document_mint`, 0542); independent
trip arrangement and end-to-end scope convergence remain incomplete (§15.1).

- **Delivery document number — OWNER RULING 2026-09-23 (Jess) · APPROVED / LOCKED · BUILT
  (migration `0575`, PR #1550).** Outright trips issue **`DO2609-4827`** (four random digits, 10,000 a month — owner re-confirmed 2026-09-26: four digits stay; a used-up month refuses by name and never widens), Subscription trips
  issue **`SDO2609-48271`** (five, 100,000 a month): prefix + two-digit year + two-digit month of
  **issue** + `-` + random digits (leading zeros allowed). The two businesses are
  told apart by the prefix; the document model, gates and team are one. Fixed width — the system
  never widens it. Drawn independently of the order number (a shared tail means nothing); the link
  to the order/trip is the record link. **Unique across every order; never reused**; a voided DO
  keeps its number forever. A retry, refresh or reprint returns the SAME stored number; a
  rebooked or failed-then-redelivered trip is a NEW document with a NEW number (no `-B` letter).
  Old `DO-DDMMYY-NNNN` numbers are test data (clean start). Order side: `docs/orders/MASTER.md`
  → *order numbers by business*.
- **How the number is made — BUILT (0575).** ONE allocator, `delivery_document_number_draw(order)`
  (gated: internal staff or the service role), draws from the DO/SDO pool
  `delivery_document_numbers` — its own table, never 0381's `formal_document_codes`. The prefix
  comes from the order's business (`orders.source_system = 'rental'` → `SDO`, five digits;
  otherwise `DO`, four), the period is the Malaysia YYMM of the draw, a clash is redrawn inside the
  allocator, every drawn number stays in the pool forever, and a used-up month REFUSES
  (`delivery_order_numbers_used_up`) rather than widening. Every issuing path draws from it: the
  whole-order mint, the split-trip door (0542), the leg door (0491), the attach door when an order
  has no number, and the legacy dispatch backstop (0476's `'DO-' || lpad(so, 6)` is gone). The
  browser never builds a number (the DOAttachModal fallback from TODAY's date is removed). The
  money gate, the issue gates and the exact-Unit freeze are unchanged.
- **The P0 is FIXED (0575).** Measured 2026-09-23 on `855c305c4`: the tail was `FNV(order id) mod
  10⁴`, the clash check read only the same order's numbers, and the materialiser silently skipped
  an existing number (`0356:120-122`), so a second order could wear the first order's DO with no
  document row of its own. Now the materialiser REFUSES a number another order owns (23505,
  `delivery_order_number_taken`) and only the same order re-stating its own number is a no-op.
  Evidence, EXECUTED 2026-09-24 and not merely written:
  `apps/api/src/test/delivery-order-number-0575.integration.test.ts` (9 cases) is
  `describe.skipIf(!URL || !LOCAL)`, so until that day it had never actually run — a suite gated on
  an environment variable reports as PASSING in the one place anybody looks. It was run twice
  against kept full-chain replays: stopped at 0574 the headline case returned
  `{ ok: true, value: 'DO-230926-4242' }` (the second order WAS allowed to wear the first order's
  number), and with 0575 applied all nine pass. Also `delivery-order-issue.test.ts` fails against
  the unfixed module and passes after; `delivery-order-issue.test.ts` fails against the unfixed module
  and passes after. One known limit, unchanged by 0575: the dispatch backstop writes the number in
  a BEFORE trigger, which does not fire the column-scoped materialiser, so that legacy path still
  creates no document row (its number is owned in the pool).
- **Document status is DERIVED, never stored** (`deliveryOrderStatusOf`, one arithmetic): the void
  stamp, the `delivery_attempts` history matched to the document's number and the §4 handover
  facts decide `Created · Out for delivery · Delivered · Partially Delivered · Failed Delivery (each
  + its ONE reason; owner ruling 2026-09-25 — the umbrella `Delivery exception` is retired, `Exception`
  is a banned word and the result itself says what happened) ·
  Cancelled`. **This is the DOCUMENT's own vocabulary and it stays as it is.** **`Arrived`
  (BUILT 2026-09-13, Card 20):** an intermediate Journey leg's document — a leg before the
  last — whose `delivered` result (0491/0496) is the goods reaching the named partner warehouse
  reads `Arrived` over that stop; `Delivered` is reserved for the customer leg and the
  whole-order document, and a warehouse arrival owes no delivery proof. `Out for delivery`
  on the document = the §4 chain's `Received by logistics` fact with no result recorded yet; it is
  never derived from the calendar. The document ladder and the Monitor status dictionary in §8.4
  never borrow each other's words.
- **A failed document keeps its `Failed Delivery` / `Partially Delivered` and reason FOREVER**; it is never rewritten as
  Delivered. When a new date is booked the system issues a NEW DO; the old one stays as history.
- **Staff can never delete or void a DO.** The ONE void door (`delivery_order_void`) accepts only
  `order_cancelled` or `rescheduled` and records reason, actor and time. The booking-confirm door
  supersedes a no-longer-matching active document; `cancel_order` (0357) voids un-delivered
  documents in the cancellation's own transaction. Every gate-completing door attempts issuance
  through the ONE issuing path.

### 3.2 · The Delivery Order opens by itself — owner 11 Dec 2026 · BUILT, PR pending · production walk owed

Owner (11 Dec 2026): the Delivery Order opens **2 days before the delivery date**, its **DO date is the delivery
date**, and a delivery date confirmed at the last minute opens it **at once** — so any order that gets a delivery
date inside those 2 days has its Delivery Order straight away.

- **Delivery date** = the one Delivery Planning shows: the amended date, else the customer's date. The customer's
  own date on the DO stays the customer's; the DO date, expected date and line dates take the delivery date.
- **When:** every 15 minutes, and at once after a date or state is saved on the Delivery Planning board or a 3PL saves
  a date on its own page. Today up to today + 2 days; a past date is left to people.
- **How:** through the same door a person uses (`POST /delivery-orders/from-sos`), signed as the engine's SYSTEM staff
  row, for every line still to deliver. Every rule of that door decides: confirmed order, goods ready, stock there, a
  sofa set whole and from one batch. It never presses "ship anyway"; a refusal leaves the order waiting and the next
  run tries again. No payment check is added: the door a person uses has none, and cash on delivery exists.
- **Left to people:** an order that already has a Delivery Order (a part sent, or one opened by hand); a Delivery
  Order it opened and a person cancelled, for the same delivery date (a new date may open one again).
- **Seen on Delivery Planning:** a card `Delivery Orders not opened yet` under the page header lists each order still
  waiting for its current date: SO, customer, delivery date, the reason in a plain word (`Goods not ready` · `Short in
  the warehouse` · `Sofa has no batch yet` · `Sofa set not complete` · `Order not confirmed` · `Could not open`) and the
  door's own sentence naming the items. No card when nothing waits. Read only (`GET /delivery-planning/auto-do-waiting`).
- **Memory:** `scm.carres_auto_do` is not a record of the DO — only what the job tried, the refusal it got, and
  the claim that keeps two runs from opening two DOs (`carres/auto-do.ts`, engine migration 2028).

## 4 · Warehouse and Logistics are separate

NETS Warehouse and NETS Logistics remain separate duties and business identities even when one
legal company supplies both. Warehouse owns Picking, Checking, Packing, readiness, physical
handover, returned-goods receipt, quantity, condition and location. Logistics owns customer
contact, arrangement, driver or team, transport, Logistics receipt, ETA, delivery result and
delivery proof.

```
Need Preparation → Picking → Checking → Packing → ready for handover
→ handed over → received by Logistics
```

Readiness is not handover. Handover is not Logistics receipt. Logistics receipt is not delivery.
On return, a Logistics report never substitutes for the Warehouse's actual receipt.

**Built (0494, 2026-09-13):** a Journey leg's document hands over to the LEG's partner — the
handover door resolves the goods-holder from the arrangement keyed `(order, leg)` of the document's
own scope; a whole-order document (leg 0) resolves exactly as before.

**Built (0497, 2026-09-13):** a later leg (2..n) hands over FROM the previous leg's partner at its
named warehouse — every Unit must be held by that partner's operating party (`unit_not_with_previous_leg`
otherwise), and that partner is the handing-over company; leg 0 and leg 1 still leave the Warehouse.
The customer leg's result and proof walk the ONE deliver door (`operation_attach_do_and_deliver`),
re-created for Stock's derived-total law and the Journey: the goods must be OUT WITH LOGISTICS (the live
document's `received_by_logistics`, or the legacy `dispatched` stage); the delivered document's exact
Units (0424 snapshot) become `sold`; no stock total is written; a Journey delivers on its LAST leg's own
document only after every earlier leg has arrived (`journey_document_required` · `journey_incomplete`),
and completes that last stop (`delivered`).

Handover records the exact required Unit IDs, each scanned Unit result, both parties, actual
receiver, time, vehicle when known and signature, photo or reply proof. The derived Outbound
control is:

```
Required Units = Handed over Units + Not handed over Units
```

A partial handover never marks the whole DO collected. Only the handed-over Units change `Who has
it` from the Warehouse holder to the Logistics holder. Every Unit not handed over keeps its prior
holder and its original dated Warehouse work remains open. A discrepancy creates investigation
Work linked to the same Unit IDs and handover evidence; neither party's fact is edited to agree.

Each Delivery Journey leg reconciles its own collected and arrived Unit facts. A two-leg journey
completes neither leg, nor the whole journey, from a count recorded on the other leg. **Built
(0491):** every leg document snapshots the same exact Units (0424), and the one-live-claim guard
refuses a second live claim only from ANOTHER order — a journey's own legs are the one journey.
`delivery_attempts.leg` binds a result to its scope; an intermediate leg records its ARRIVAL
(`delivered` on the leg, moving no Unit, mirrored as `handed_off` on the chain record), the
customer leg's success still walks the delivery door.

**DELIVERY-TO-OUTBOUND RECONCILIATION (owner-approved 2026-09-01).** The DO owns the exact
required goods scope; Warehouse Outbound reads that scope and does not re-create it. For each DO
and each journey leg the shared read-only tally prints `Required · Loaded · Driver confirmed`
(three columns, never one; `Not loaded` is the difference and is never a fourth column — Stock §7,
owner ruling 2026-09-25) and drills to the same Unit IDs. The clickable chain is `SO → DO → Outbound handover →
Unit IDs → Logistics receipt → customer arrival proof`. The shared contract is defined once in
`../ERP-ARCHITECTURE.md` §3.5.1.

One personal login may hold Warehouse, Logistics or both roles and switch between **Warehouse
Work** and **Logistics Work** without logging out. Every event records person, company and active
role. No shared company login is allowed.

### 4.1 · Built — the handover chain (migrations `0363` · `0424` · `0440`)

The chain's last three steps are live as append-only events on the Delivery Order
(`delivery_handover_events`): `ready_for_handover → handed_over → received_by_logistics`, one
pass per document, ordered and deletion-refused at the database. `handed_over` takes multiple
append-only batches naming exact Unit IDs (`delivery_handover_event_units`), each batch requiring
per-Unit `scanned → checked → packed` facts (`delivery_unit_prep`) plus the actual receiver and
proof; the same transaction moves ONLY the accepted Units' `Who has it` to the partner's governed
operating party. The receipt may carry the counterparty's own Unit list, preserved beside the
Warehouse's. Every handover keeps every evidence file (`delivery_handover_evidence`). The Warehouse
acts live on the approved Warehouse Outbound page; the DO object renders the chain read-only in its
Warehouse handover section with each recorder named, and keeps `Confirm logistics receipt` as the
counterparty's own act — the driver's, through a personal NETS login (NOT BUILT); until then Carres
records it on the driver's behalf and the record names both, `recorded by {staff} for {driver}`
(Stock §7, owner ruling 2026-09-25). On the DO page the recorded facts print their event words `Ready for
handover` · `Handed over` · `Received by logistics`; those are record words, not Monitor status
words (§8.4).

## 5 · Customer contact, scheduled date, time and ETA

- **`Requested Delivery Date`** is Sales Orders' customer fact. Delivery reads it and never writes
  it; a wrong or changed promise goes through the Sales Order (the row's `SO No` door).
- **`Scheduled delivery`** is the agreed operational day (owner ruling 2026-09-24 — overwrites
  `Confirmed Delivery`). The date is REQUIRED; **`Scheduled time`** is OPTIONAL. A scheduled date
  alone completes the arrangement, releases the contact work and satisfies the Delivery Order's
  date requirement; a recorded time prints beside it (`27 Oct · 3:00 PM`), an unrecorded one prints
  nothing (`27 Oct`) — never `No time agreed`, because an empty optional field is not an exception.
  A delivery requirement that genuinely needs an appointment time (a specific condominium or
  building) raises its OWN missing item; no order is forced to carry a time.
- Optional periods use §11.1's approved effective-dated definitions and the actual customer
  agreement. Settings changes never rewrite an existing booking; a customer-specific window takes
  precedence. An empty period is not any-time consent.
- The three delivery date words are **`Requested delivery`** (Sales' customer request) ·
  **`Scheduled delivery`** (Delivery's arrangement) · **`Delivered`** (the recorded result).
- **ETA** is Logistics' later estimated arrival time on the day and never rewrites the confirmed
  day or window.
- Every date prints through `fmtDate`: `Tue, 18 Aug`, with the year only when it is not the
  current year. Delivery never groups work as `Today` or `Tomorrow`.

### 5.1 · The customer contact record

Every contact names its purpose. Never `Contact Customer` or `Follow Up`. Purposes: `Confirm
Delivery Date` · `Confirm Delivery Time` · `Confirm Customer Availability` · `Confirm Delivery
Address` · `Confirm Site Access` · `Confirm Receiver` · `Obtain Missing Information` · `Confirm
New Delivery Date after Failed Delivery` · `Confirm Cancellation`.

Each contact record stores purpose, the current Work assignment at the time of the action,
channel, person contacted, actual time, result, reply evidence, actual recorder, company provenance
when recorded on behalf of Logistics, and explicit next action. **APPROVED TARGET / NOT BUILT —
converged 2026-09-30 from §13.1's owner-approved shared assignment rule.** Resolve responsibility
through Workspace's shared Work Engine, initially from the Sales Order PIC; preserve assignment
movements and the action's assignment snapshot separately from the actual signed-in recorder.
An authorised helper may record the reply without taking over the assignment. Recording a
company's reply does not make the recorder the person who contacted the customer. Preserve the
actual contact person when known; never invent one from the Work assignee. Existing stored identity
fields are historical evidence, not a second normal/acting/cover ownership model or staff UI.
Results: `Confirmed` · `No Answer` · `Asked to Call Again` · `Requested Another Date` ·
`Contact Details Incorrect` · `Customer Refused Delivery` · `Waiting for Customer Reply`.

**Silence is never a result.** No surface infers `Waiting for customer reply` from a missing
confirmed date; the words appear only when a contact record carries that result. A sent, copied
or opened message is never reply evidence. **BUILT 2026-09-13 (CARD 11, 0487
`ops_delivery_contacts`)**: the one Worker door writes the record; the arrangement save that
carries `Information received from` records the contact in the same request.

### 5.2 · Who contacts the customer, and the contact deadline

**The assigned Logistics company contacts the customer and agrees the date** (owner correction
2026-09-25, Workspace §5.10). Operation may record the company's facts on its behalf (§2); the
provenance stays the company's. Carres contacts the customer only for the Workspace §5.10 exceptions
(a known delay, a company-recorded `Requested Another Date` or `Customer Refused Delivery`, wrong
contact details) and the separate outstation release (ERP-ARCH §6.5). `customer_contact_by` (0488)
is read-only historical evidence, not a live per-company choice of who contacts the customer.
Within the customer-agreed date/window, routine booking remains Logistics' responsibility. A
proposed delivery outside that agreement is an Operation-owned customer exception: record the
customer's response and required evidence before treating the changed arrangement as agreed.
Recording it does not rewrite Sales Orders' Requested Delivery Date.

**SO delivery-charge recalculation — OWNER-CONFIRMED 2026-10-01 / TARGET NOT BUILT.**
Orders MASTER § System-priced delivery charges governs this amendment path: address changes or
added delivery services trigger the existing system pricing rules. Operation cannot hand-edit,
discount or waive the computed delivery charge, so this path has no manual charge-approval step.
This supersedes the proposed SO Delivery Charge Approver waiver lane; it does not retire that
Duty or redefine unrelated exceptions. Correct recalculation can lower the charge, but customer
refunds retain Sales Approver and the owning money workflow. Preserve evidence and before/after.

**Requested Delivery Date boundary — OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT.**
Orders MASTER § Requested Delivery Date changes is the matching owner rule. A customer-initiated
earlier SO date applies through an evidenced SO amendment only when the order's required goods
are already in the warehouse and genuinely ready; otherwise refuse it and tell the customer
Carres will contact them when the goods arrive. Do not chase a supplier or promise an earlier
date before stock is ready. A customer-initiated later date also applies through an evidenced
SO amendment: it is never a silent edit. No PO Duty or supplier confirmation is required for the
date change itself. Independent goods changes in a mixed request keep their applicable gates.

For Carres-initiated early receipt, after genuine readiness and existing delivery/money/release
conditions are satisfied, Logistics calls the customer. Acceptance must be recorded with WhatsApp
evidence before arranging the earlier delivery. This is a Delivery arrangement, not an SO
amendment; leave the SO Requested Delivery Date unchanged. If declined, retain the original date.
Declining early receipt while keeping that date/window is not customer delay and must not start
storage charges by itself. Payment's existing readiness-plus-customer-delay, evidence, free-period
and waiver rules remain unchanged. Actual delivery always retains its existing release gates.
This records an approved target, not a built or production-verified date workflow.

**The deadline** is the Logistics card's `2 working days before` check (owner ruling 2026-09-24):
a Scheduled delivery date must be recorded by then, counted back from the Scheduled date (else the
Requested date) on the Mon–Sat delivery week with Malaysian public holidays. The `3 working days
before` check is the company-has-the-details step. The Route's `Contact` point and the Customer card
read the same check. **Two contact days — owner ruling 2026-09-25 (keep both):** `3 working days before` the promised date (Orders Card 3 `T−3`, the `chase` lead) is the day the customer is contacted — the Delivery work list, Monitor and the booking brief; `2 working days before` is the deadline by which the Scheduled delivery must be recorded — Work, the Route and the Logistics card (Workspace §5.9 item 8). A customer who has named no day has no deadline and is
never late. A late contact keeps the deadline it missed.

### 5.3 · Backward planning — Delivery owns the ONE calculation

**OWNER-APPROVED / LOCKED 2026-09-01.** For every journey that rides a partner's own pickup or
delivery weekdays (JB, Melaka, the two-leg Singapore journey and any partner with a governed
calendar), Delivery owns the one backward calculation:

```
customer delivery date
→ latest arrival at the partner warehouse (JB, where the journey has one)
→ the partner's actual KL pickup day
→ latest Carres Warehouse ready date
```

The calculation reads each partner's governed pickup and delivery calendar from Partner Settings
(§11), never a weekday a member of staff remembers. Warehouse and Purchasing consume the calculated
latest Carres Warehouse ready date through dated Work and never recalculate it (the consuming half
is law in [`../stock/MASTER.md`](../stock/MASTER.md) §5).

### 5.4 · The partner's own screen

The NETS Portal arrange page presents only DO, customer, area, goods summary, requested date and
special requirements, then `Scheduled date`, `Scheduled time (optional)`, `ETA`, contact result, note
and reply screenshot (owner ruling 2026-09-26 aligns the page to the 2026-09-24 words; `Confirmed
date` and `Time window` retired). Its two acts are **`Save delivery date`** and **`Cannot deliver`**
(`Save Delivery Arrangement` retired). While the gate holds the page prints `Hold delivery` and
nothing more (§3). **BUILT 2026-10-06 (PR #1947):** the four field/act words and `Hold delivery`
(the server sends a yes/no, never money or the reason); the remaining fact and field words of the
COPY row are named in §15.1. Operation
proxy records state `Recorded by {person} on behalf of {partner}` with source, reporter, reported
time, recorded time and original evidence.

### 5.5 · The external logistics link — owner rulings 2026-09-24, APPROVED / BUILT (0581)

A logistics company WITHOUT a Portal login answers one delivery through one link. NETS keeps its
individual-login portal (§5.4) and never gets a link.

**FACT, measured 13 Oct 2026:** the rules, the storage and the API below are built, but no Portal
screen draws the Operation-side card that offers `Create link` · `Copy link` · `Revoke link`
(`work/LogisticsCard.tsx` has no screen that mounts it, and had none before the Workspace page was
rebuilt that day). Until that card has a place (Workspace MASTER §5.9), Operation cannot make or
revoke a link from the Portal.

```
ONE active link per delivery scope (order, leg). Active shows `Copy link` · `Revoke link`;
none or revoked shows `Create link`. A new link is an explicit act after a revoke; a change of
company (`Change logistics`) revokes the old company's link in the same request.
No OTP · no PIN · no name. The actor is the COMPANY: `{company} via external link`. The record
never claims to know which person pressed the button.
The page shows the minimum: the customer's own reference (never the SO number), customer, phone,
delivery address, building, goods without prices, pickup route, requested date, the current
scheduled date. No money, no other delivery, no commercial term.
Three structured answers — the save decides the result, no free-text outcome:
  Save scheduled delivery   date required, time optional → `Scheduled`
  (after a save the page says `Saved. Carres has your delivery date.` · `Saved. Carres will call
   the customer.` · `Saved. Carres will reply.` — owner ruling 2026-09-26, six words or fewer)
  While the gate holds, the page prints `Hold delivery` and nothing more (§3).
  Ask for another date      date + governed reason       → `Requested another date`
  Cannot deliver            governed reason (+ words for `Another reason`) → `Cannot deliver`
A save through a valid link is the company's own record: no WhatsApp screenshot is required.
`Opened` is recorded when the page RENDERS (never the preview fetch of a chat app); it is the
observed fact that the company has the delivery details.
The prepared WhatsApp message inserts the CURRENT link; staff never paste one from memory.
```

Records: `ops_delivery_partner_links` (Worker-only; no grant to a signed-in role) and the
arrangement events `arrangement_saved` · `another_date_requested` with `source` (`operation` ·
`partner_portal` · `external_link`) and `link_id` (0581). Doors: `GET/POST
/api/operation/delivery-arrangements/:orderId/logistics-card|link|link/revoke` (Operation /
Principal) and the public `/public/delivery-link/:token` (GET · `opened` · `arrangement` ·
`another-date` · `cannot-deliver`). The page is `/delivery-link/:token` on the ERP domain.
**Not offered through the link yet:** the Delivery Order download — the governed DO paper prints
`SO No`, and the link may not show the SO number; the paper still reaches logistics at handover.

## 6 · Actual delivery, results and proof

The formal append-only object for one actual trip to the customer is **Delivery Visit**, a
system, permission and audit term. Employee navigation and page sections use **Delivery
History**; the employee action is **`Record Delivery Result`** and an entry title reads
`Delivery on Mon, 17 Aug`. Employees never create a Delivery Visit directly.

A Delivery Visit exists only when delivery actually proceeds. Advance rescheduling, cancellation,
waiting for a reply, `Cannot Deliver` and Warehouse-not-ready are arrangement events, not visits.
Each actual event stores DO, Partner, driver or team, vehicle when known, scheduled facts, the
actual delivery date, actual time only when reliably known, item results, observed problem, goods
location, proof, recorder and proxy provenance.

Employee results are **`Delivered`** · **`Partially Delivered`** · **`Failed Delivery`**.
`Rescheduled` and `Delivery Cancelled` are arrangement states, never results.

**ACTUAL DELIVERY DATE AND TIME — OWNER-APPROVED 2026-09-30 / APPROVED TARGET / NOT BUILT.**
For an actual customer delivery or attempted delivery, the actual date is required and must be
supported by the driver's report or delivery evidence. Exact hour/minute is optional: record it
only when reliably known, with its source; otherwise leave it unrecorded. Never substitute the
scheduled time, ETA, upload time, current time or midnight. A missing exact time does not prevent
recording a truthful result and does not waive any other result or proof requirement.

ERP evidence upload records its own system timestamp and actual uploader; proof review records
its own system timestamp and actual reviewer. Both remain distinct from when the goods reached
the customer. The actual delivery performer is not inferred from the uploader or assigned staff.
A record with no exact actual time supports date-level reporting but cannot establish minute-level
punctuality. Reliable future driver capture may support a later policy review; it does not silently
make time mandatory today. This ruling changes customer-delivery result precision, not Warehouse
handover timestamps, Subscription billing rules or the existing proof-acceptance gate.

`Delivered` requires the actual date, receiver, delivered goods and the governed evidence. Missing
evidence creates the `Upload delivery proof` work, whose row names `Upload delivery photo` and/or
`Upload signed DO` (owner ruling 2026-09-25; the paper's full name stays `Signed Delivery Order` in
prose and on the document); completing or reviewing proof never renames the result.

For each eligible exact delivered Unit, Delivery emits one idempotent success fact.
Supplier-owned display goods are not eligible for customer sale (Jess, 2026-10-02; Purchasing
§7.7). Their showroom movements and supplier returns preserve ownership and physical handover
truth; they do not generate a Consignment Sale Notice.

**RESULT SCOPE — CARRIED-FORWARD OWNER RULINGS, CONVERGED 2026-09-30 / TARGET; END-TO-END
IMPLEMENTATION NOT VERIFIED.** Expected exact Units come from this DO's frozen goods scope; Operation
never retypes Unit IDs or substitutes the order's current allocation for the document. A partial
result selects the exact delivered Units and automatically derives the affected remainder. Only the
delivered Units move to Customer. Counted goods retain their governed source-line quantities rather
than invented Unit IDs. Record the reason, current holder/location and concrete next action for each
affected group of Units, keeping different outcomes distinguishable.

`Failed Delivery` requires a structured reason, affected goods, actual attempt date (exact time
optional under the rule above), current goods location, reporter, applicable failure evidence and an
explicit next action. Known reasons do not require redundant free-text explanation; `Other` requires
a short explanation. A pre-trip customer postponement is an arrangement change; a customer change
after arrival or an actual delivery attempt is Failed Delivery with the governed reason. No bare
`Failed Delivery` may be saved or closed.

**Fresh Houzs delivered-DO reconciliation — read-only, 9 Oct 2026.** Delivered-filter register → `DO-010057` quick/full object displays linked SO/source POs, five goods lines, quantities and dates. The header calls it Delivered/complete while the delivery status/activity says Returned; driver is unassigned, line photos absent and the note says legacy mirroring with no stock movement. A timed-out click did open the drawer; fresh state was checked before proceeding. No result, proof, rack, cancellation, invoice, print or payment action exercised. These display contradictions are not proof of a server defect or that no external evidence exists.

**KEEP linked scope/date provenance; REJECT document-status completion.** Carres's actual Visit and per-goods results above remain authority. Recommended acceptance refinement: preserve the historical delivered event and any later scoped return as separate facts rather than replacing all goods with one current document label; show current open obligations from their original sources. A partial return cannot undo delivery of unaffected goods or prove returned goods were received back. Driver/uploader/reviewer, schedule/actual date and physical result/proof acceptance stay distinct; missing source evidence is visibly unverified. Invoice creation and SO payment receipts are separate source consequences, never delivery proof. Read-only line photos do not prove event-bound accepted evidence; §6.1 owns review and corrections. No borrowed invoice-after-delivery policy, rack-driven custody shortcut or legacy-data cleanup adopted.

### 6.1 · Proof and its review

Proof is bound to the exact event it proves: Logistics confirmation, customer confirmation,
Warehouse handover, Delivered, Failed Delivery, return or correction. An uploaded file records
what the driver sent; it is not proof accepted and not a successful delivery. Operation reviews
delivery proof as **`Proof Accepted`**, **`More Proof Required`** or **`Proof Rejected`**;
More Proof Required and Proof Rejected require a reason, as governed by COPY-STANDARD. `Proof Accepted` is the fact that turns `Delivered` green everywhere and closes
`Upload delivery proof`; `Proof Rejected` reopens it with the reason. Saved delivery facts are
corrected through an append-only Correction containing old value, new value, reason, person, time
and approval where governed.

**CURRENT SUBMISSION AND REQUIRED EVIDENCE — CARRIED-FORWARD OWNER RULINGS, CONVERGED
2026-09-30 / TARGET; END-TO-END IMPLEMENTATION NOT VERIFIED.** Drivers send signed DO and delivery
or service photos into the logistics WhatsApp group; Operation uploads them to the matching DO and
actual delivery event in ERP. WhatsApp is the submission channel; ERP is the permanent record.
Preserve separately the delivering logistics company/driver, the evidence reporter/source, submission
channel and timestamp when known, actual Operation uploader and system upload timestamp, and actual
reviewer and system review timestamp. Unknown external submission time stays unknown. Neither
assignment nor upload identifies the person who physically delivered the goods. The source surface
(Workspace or Delivery Monitor) is separate from the external submission channel and follows §13.1.

~~A successful customer delivery requires the signed DO and delivery photo.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): office staff may mark a DO Delivered by Load Scan (scan the DO No or a Unit ID) with no signed DO and no photo, the Houzs way (Houzs `DoLoadScan.tsx`). The signed-DO door stays for when the paper is on hand. BUILT on branch `feat/delivery-returns-and-load-scan`, migration 0716 NOT APPLIED. Stock timing is unchanged: Units still become sold at Delivered.** Ordered services such as
disposal carry their own service evidence. For a partial delivery, success evidence applies to the
Units delivered and services actually performed; the remainder keeps its own reason, location and
next action. A failed trip owes no successful-delivery photo or signed success document; record the
applicable evidence of its failure instead. Upload does not mean Proof Accepted. Missing required
files remain work even after the actual result is recorded; acceptance checks the applicable required
evidence. Settings may express the governed requirements by result/service, not switch off these
owner-required success facts. Future driver mobile/QR submission uses this same evidence model;
it is not the current submission channel or a claim of live lorry tracking.

**BUILT 2026-09-13 (Card 13, migration 0489).** `delivery_attempt_evidence` binds every file to
the Delivery Visit it proves (the photo/video uploader stamps and binds in one act; the signed
paper's own door `delivery_signed_do_attach` files it against the latest delivered or partially
delivered attempt and re-records nothing); `delivery_proof_reviews` holds the append-only review.
The review state is ONE arithmetic (`proofReviewStateOf` over `latestEvidenceAtOf`): no file →
nothing to review; a file newer than the latest review → `Check delivery proof`; the latest review
otherwise decides. `Delivered` is orange everywhere until `Proof Accepted`; `Proof Rejected` and
`More Proof Required` reopen `Upload delivery proof` with the reason. The append-only Correction
record for saved delivery facts remains **APPROVED TARGET / NOT BUILT** (§15.1).

## 7 · Failed Delivery reasons and next Work

The reason dictionary is grouped, versioned, and historical records retain their original value.

- **Customer:** not present; could not be contacted; refused; requested change at arrival; payment
  not ready; information incorrect.
- **Location:** address incorrect or incomplete; access unavailable; lift unavailable; item cannot
  fit; security refusal; unsafe condition.
- **Goods:** damaged; wrong; missing; incorrect quantity; incomplete; not acceptable to customer.
- **Warehouse / preparation:** goods not ready; wrong goods loaded; missing during loading;
  documents missing; handover delayed.
- **Logistics:** vehicle problem; insufficient capacity; late; did not attend; insufficient team or
  equipment; transport damage.
- **Carres / Order:** wrong date or information; should not have been arranged; payment or approval
  problem; unclear instruction.
- **External:** severe weather; road disruption; government or building restriction.
- **Other:** explanation required.

The record distinguishes goods still held by Logistics, a reported return, goods remaining with
the customer and an unknown location. **CUSTODY RECONCILIATION — carried-forward owner rulings,
converged 2026-09-30 with Stock's Unit lifecycle and §4; no new implementation claim.** A return
instruction, planned Inbound arrival or Logistics report does not establish Warehouse receipt.
Until Warehouse records actual receipt, preserve the last evidenced holder/location and record the
return report separately; never present goods as physically back merely because return is planned.
Actual Warehouse receipt puts returned Units on `Check required`, not Ready Stock. Stock owns the
inspection and subsequent eligibility decision.

For Partial Delivery, customer receipt applies only to the delivered Units in §6's DO scope. The
remainder keeps its own holder/location and next action; it is neither delivered nor received back
by subtraction alone. Rebooking, changing Logistics, proof review and closing an exception do not
move the goods. Continue the same Unit/source/handover chain; never create replacement Unit IDs or
add inventory quantities to represent a return. An unknown location stays unknown and requires the
concrete recovery action, not a guessed Warehouse location.

The next action is concrete, in the two-line Work grammar of §10:
`Confirm New Delivery Date` · `Confirm Delivery Address` · `Confirm Customer Availability` ·
`Obtain Correct Contact Details` · `Confirm Site Access` · `Return Goods to Warehouse` · `Inspect
Returned Goods` · `Arrange Replacement Goods` · `Assign Another Logistics` · `Keep NETS and
Change Date` · `Correct Delivery Information` · `Obtain Missing Delivery Proof` · `Confirm Delivery
Cancellation` · `Management Review`.

Every problem has one owner, due date, evidence and next action. Recording `Failed Delivery`
automatically creates the appropriate Work. A problem closes only when its fact, reason, affected
goods, location, evidence and completed or cancelled next action are present. Field staff record
observable facts; an authorised reviewer may append a root cause later without rewriting the
observation. Returned goods enter Inbound as `Check required`, never Ready Stock. **Built (Card
14, migrations 0490/0491):** a failed or partially delivered result whose goods are
`returned_to_warehouse` or `still_with_logistics` plans ONE `Failed Delivery return` arrival
(`arrival_sources`, bound to the Delivery Visit by `attempt_id`, named by the DO the goods went out
on, from the partner's operating party to the order's warehouse) for every required Unit that did
not reach the customer and is still reserved to the order; the Warehouse's receipt through Inbound
is what puts the Unit on `Check required` — the immediate inspection hold is retired because a
Logistics report never substitutes for the Warehouse's actual receipt (§4). A plan that cannot be
made is written to the order's history, never hidden.

**Fresh Houzs Delivery Return reconciliation — authenticated read-only, 9 Oct 2026.** Delivery Returns loaded register and `HC-DR-2610-002` full object show original SO/DO, exact goods/configuration, return date, location, received/inspection state and dated activity. The object notes legacy mirroring with no stock movement while presenting received/goods-back wording. Its register couples returns to pending refunds. No inspection, cancellation, refund, edit, stock effect or proof acceptance tested; foreign customer/contact/amounts not copied.

~~**KEEP source-linked scope, ADAPT evidence gaps, REJECT refund/restock assumptions.**~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): office staff record Delivery Returns the Houzs way (Houzs `DeliveryReturnsListV2.tsx`): a Delivery Returns register and `New Delivery Return` from a delivered DO; the picked Units go straight back into stock at the chosen Site, and the return carries a Refund status (`Pending` · `Refunded` · `Not refunded`) as a status only. Finance still owns the money; no payment or credit note is posted. BUILT on branch `feat/delivery-returns-and-load-scan`, migration 0716 NOT APPLIED. The failed-delivery return below is unchanged.** Carres §7 distinguishes failed-delivery return from a customer Service remedy; one return label cannot grant a refund or decide the customer agreement. The normal failed-delivery journey remains actual visit result → exact undelivered goods and evidenced holder → linked planned Inbound → Warehouse actual receipt → Stock inspection/eligibility → authorised rebooking. A legacy mirrored document or Received label alone cannot prove each physical event. Service collection follows §1.2/Service's approved decision; Payment/Finance own any exceptional monetary consequence.

Recommended acceptance / PROPOSAL where extending source visibility: show original DO/visit and exact Unit or governed quantity scope, reason, reported versus actual return date, return instruction, actual receiver and accepted inspection evidence separately. Preserve old delivery/return documents and source-history limits; no fabricated GRN or restock from a note. Partial return leaves other goods at their last evidenced holder, reserved under the existing source until its owner changes it. Cancellation after actual movement cannot undo custody. Repeated receipt/inspection submission reconciles the recorded event before retry, never adds the same goods twice. Failed reads remain unavailable, not received or inspected by default. Rebooking uses current goods/Payment/independent Finance gates and does not erase the failed attempt.

Reports distinguish failed visits, reported returns, actual receipt, passed inspection, rebooking and separately approved/paid refunds. A zero amount does not close the physical/QC obligation; a financial decision does not prove goods are back. Existing source owners and approval scopes remain unchanged; ~~no new return register, refund workflow, UI composition or production proof adopted.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the Delivery Returns register and its Refund status are adopted (see above); no refund money workflow and no production proof.** This inspection covers a returned-goods object, not an actual trip/visit/proof review object.

## 8 · Information architecture: Monitor and Delivery Orders

### 8.1 · Two destinations

```
Monitor            daily delivery arrangement, assignment, customer confirmation, confirmed
                   day and time, ETA, current work, exceptions, partner filters and the
                   two-month calendar                                    ?tab=delivery
Delivery Orders    the formal Delivery Order register                    /operation/delivery-orders
Delivery Order     one formal DO, its evidence and history — a door on a number, never navigation
```

~~The sidebar carries the Delivery module with exactly two children, in this order: **Monitor**
and **Delivery Orders**.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the Delivery module's children are, in this order (reordered by the job, YH 2026-10-30): Monitor · Delivery Planning · DP Orders · Delivery Orders · Load Scan (migration 0716) · Fleet Day · Live Map · Delivery Returns · Lorry Capacity · Crew Leave · Fleet · Fleet Health · Delivery Zones · Rate Cards; Auto-schedule and Trips left the rail and open by address only, as in Houzs (YH 2026-10-30) (Houzs `DeliveryPlanning.tsx`, `DpOrders.tsx`, `AutoSchedule.tsx`, `Trips.tsx`). Delivery Planning holds the editable Regions list (state → region, deliveries a day) and the Residence rules (one note per building type). BUILT on branch `feat/delivery-planning-houzs-way`, migration 0723 NOT APPLIED.** Monitor leads and is the collapsed icon's landing. **The Edit Delivery
page is retired (owner ruling 2026-09-13):** every arrangement write lives inside the Monitor
row's expanded panels (§8.6). There is no Delivery dashboard, ~~Fleet, Trips, Regions, Schedule,~~
Exceptions, Partners or Report destination (**OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): Delivery Returns, Load Scan, Trips, Regions (inside Delivery Planning) and the schedule pages Delivery Planning, DP Orders and Auto-schedule are destinations; Fleet Day, Live Map, Lorry Capacity and Crew Leave (Carres' own lorries, §15.3, migration 0724) are destinations too, and (0725, the same decision) `Fleet`, `Fleet Health`, `Delivery Zones` and `Rate Cards` (§15.3).**); those capabilities live inside the
two destinations, the DO object, central Settings and central Reports. Sales contains **Sales
Orders** and temporary **Old Orders** only. Central Settings retains the governed Delivery
settings door behind the page-header gear.

Delivery applies the governed Shell, Register and Object Detail Templates and invents no other UI
system.

### 8.2 · Monitor: two views, the rail, the calendar

Monitor answers the operator's morning question: *what do I owe today, and which row do I open?*
It has two tabs, each the page's own first control, each carrying its live count:

```
one 50px Destination Header  ·  Monitor (no page-owned control ever enters this row)
the two top-level tabs       ·  Work to do  (DEFAULT)  ·  Delivery schedule
page-owned 240px FilterRail  ·  the complete current month above the complete next month, fixed
                                on top; the filter groups scroll below
Work to do (DEFAULT)         ·  the selectable Register work list (shared DataGrid, §8.3) over the
                                picked WORK TO DO queue; `All delivery work` when the URL names none
Delivery schedule            ·  Day / Work week / Month in the page toolbar; `Work week` is the
                                desktop default and its six Mon–Sat columns fit without horizontal
                                date scrolling
```

**`Delivery schedule` — owner ruling 2026-09-14, APPROVED / LOCKED.** The tab names a PLACE, not a
state: confirmation is one condition of a row inside the schedule, never the name of the whole
view. `Confirmed deliveries` is the RETIRED spelling — it still resolves from any stored URL, and
it survives only inside dated §16 production-walk records, which are historical observation and are
never rewritten. No current law, dictionary, label, test or comment may spell it.

**TWO KINDS OF WORK, ONE PLACE, NEVER ONE TOTAL — owner ruling 2026-09-14, APPROVED / LOCKED.**
Operations monitors all logistics work in one place, so the schedule carries BOTH the final
customer delivery and the intermediate warehouse transfer. Their meaning and their totals never
merge:

```
DELIVERY    the final customer leg — the goods reach the person who bought them
TRANSFER    an intermediate Journey leg — the goods reach a named partner warehouse
```

The tab prints the count of the CURRENT SCOPE and, beneath it, the split that scope actually holds:

```
Delivery schedule  {n}
{c} customer deliveries · {t} transfers
```

**The split follows the selected range and every active filter, and an old total is never
preserved.** A range holding no customer delivery and two transfers reads exactly
`0 customer deliveries · 2 transfers` — never `2 customer deliveries` because four rows somewhere
else carry a confirmed date. **A transfer is never counted as a customer delivery, never enters
customer-delivery performance, and never produces a `Delivered to customer` result** — in the tab
count, the day and month counts, the rail marks, Logistics Performance, Commitment, First
Delivery or any report. A transfer's completion is `Arrived at {stop}` and nothing else.

**The rail's two-month calendar.** The rail's first, fixed region is the complete current month
above the complete next month on the kit's one calendar primitive (`MonthCalendar`), never a
one-week strip. One pair of arrows moves both months by one month. **Today is visibly distinct
(a blue ring) and the selected date keeps the governed blue FILL, so the two never compete. The
current work week carries a subtle grey band.** Sundays stay visible, muted and take no click. A
date carries **two separate marks — customer delivery and transfer — never one mark for both**, by
shape and position so colour is never the only carrier, and the same split rides its accessible
sentence. **Marks and counts follow the picked scope and every active filter.** Clicking a date
opens that date's Day view on `Delivery schedule` and keeps every STATE, LOGISTICS and
DELIVERY STATUS narrowing.

**The four rail groups.** Counts are deliveries (a Journey leg is its own delivery), each group's
counts computed over the rows the other groups already narrowed (Law D):

- **`WORK TO DO`**, rows in this order: `All delivery work` · `Logistics not assigned` · `Get
  delivery date` (owner ruling 2026-09-25; `Call customer` retired) · `Delivery date passed` (owner time-word ruling 12 Oct 2026; was `Overdue delivery`) · `Failed Delivery` · `Upload delivery proof` · `Check delivery
  proof` (joined 2026-09-13 with the §6.1 record) · **`Order details incomplete`** (joined
  2026-09-14). Every queue comes from recorded facts, never a clock inference. The group belongs
  to `Work to do` and is not drawn on the schedule tab.
  **`Order details incomplete` is a door, not a backlog (owner ruling 2026-09-14).** A row missing
  a required Sales fact gets its own queue so it can be worked deliberately, and it never competes
  for the top of `All delivery work`. It licenses NO data cleanup, repair worklist or backfill —
  Constitution §6 rules every such row today is imported test data that go-live discards.
- **`STATE`**: a kit dropdown of the direct state names the data genuinely carries, ordered by
  count; leg 1 of a Singapore journey counts under Johor and leg 2 under Singapore; `All` clears
  only this group.
- **`LOGISTICS`**: a kit dropdown of the partners genuinely carrying a row, governed roster
  order first; `Logistics not assigned` is never duplicated here.
- **`DELIVERY STATUS`**: a kit dropdown offering `All` plus the §8.4 status words, each with its
  live count, zero included.

A pick narrows whichever view is open and never switches it. `Clear filters` clears every
narrowing and stays on the view. The URL names the whole view in one param (`?view=` holds a
calendar word or a WORK TO DO queue), plus `?date=`, `?region=`, `?logistics=`, `?status=`,
`?q=`; every retired spelling still resolves. Below 1100px the rail starts collapsed behind a
44px `Show filters` strip; a remembered choice wins at any width. On a phone the rail becomes the
filter drawer and the work list becomes one card per delivery carrying the same facts — the same
two status lines from the same arithmetic (owner ruling 2026-09-25: a card never prints a queue
word such as `No confirmed date` where the register prints `Not scheduled`, and never a bare date
without its act); its one button is `See delivery details`.

**`Get delivery date` and the contact week.** Under `Get delivery date`, and under no other queue, a
Monday-to-Saturday strip lists the six operating days with the count of contact deadlines due on
each, its own arrows, and the caption `Contact deadlines — not supplier or delivery dates`. An
`Contact deadline passed` chip beside the six days answers across every date. `Delivery date passed` (the rail
queue: a confirmed trip whose day has passed with no result) and `Contact deadline passed` (a conversation
whose deadline has passed) are two populations and never share one bare count under one word. `Get
delivery date` lists earliest `Requested Delivery Date` first; a row with no requested date sorts last.

**The calendar writes nothing.** The four view words are governed and a layout NEVER wears a word
it does not honour (owner ruling 2026-09-14):

```
Day         < 768px, and any width on demand   one operating day, full cards
3 days      768 – 1279px                       a fixed half-week, Mon–Wed or Thu–Sat
Work week   ≥ 1280px, the desktop DEFAULT      the six Mon–Sat operating days
Month       any width                          the capacity overview
```

**No three-day layout is ever labelled `Week`,** and the six-day desktop view is `Work week`
because Sunday is a non-delivery day. `Month` prints `Deliveries {n}`, `Transfers {n}`,
`Exceptions {n}` and `Logistics not assigned {n}` per date, zero lines omitted, with deliveries and
transfers never summed. Day, `3 days`, `Work week` and `Month` share one `?date=` and one
selection; arrows replace the whole window and never scroll it.

**The card carries TWO FACTS, never one vague status (owner ruling 2026-09-14).** The compact
card shows its type (`DELIVERY` · `TRANSFER`), the DO number when present, the SO on its own
line and the confirmed window. It carries the actual route or delivery locality, each physical
product line's icon and quantity, written service details and the assigned Logistics name.
Customer names and legacy references stay off the card face. Below those facts are
**line 1 the journey progress · line 2 the readiness or blocker** (§8.4), then the existing
DO or arrangement door. No missing DO placeholder is added to the calendar card.
Progress and readiness never merge into one line. The status never repeats the date of the column
it already sits in, and it is a text line, never a pill that can truncate. A transfer card is
visually distinct (its own ground and left rule) and **prints its OWN route — `{from} → {to}` —
never the customer's town**. Never a phone, money detail, employee name, driver, vehicle,
expected arrival or upload time. An unconfirmed delivery never enters a date cell. A fully empty
range shows one spanning state in two lines (owner ruling 2026-09-25): `No delivery scheduled this
week.` (`… on {day}.` in Day view, `… this month.` in Month) and, beneath it, the real count as
the door itself — `{n} orders still need a delivery date.` in link blue, opening the `Get
delivery date` queue; no `Open …` button and no second verb.

**Compact calendar — deployed and observed (2026-09-14).**
The owner-approved compact composition is implemented in the shared `ScheduleCard`:
DO number when present, SO number on its own line, no legacy reference or customer name on
the face; every physical product line has its own category icon and quantity, with its full
name in a keyboard/tap-accessible Popover. Services remain written out. The Logistics row
appears only for an explicit assignment. A real journey uses its actual From and To; no fixed
transit stop is inferred. **The card's doors (owner ruling 2026-09-25):** the DO number at the top
of the card is the door to the Delivery Order — no `Open DO` footer; a card without a DO carries
one footer link, `See delivery details`, which reveals and expands the Monitor row (`Edit Delivery`
and `Show delivery brief` are retired). An unissued DO is omitted from the calendar card; the
register's absence is the owner's `DO`.

Receipt marks currently require exact `reserved_order_line_id` bindings in reserved/sold
stock records. Same-SKU pooling cannot light two product lines green. Missing, invalid or
excess bindings remain `Receipt not verified`; intermediate-leg receipt remains unknown,
because an initial receipt is not arrival at the next site. This read does not prove current
custody, loading, driver confirmation or customer delivery. Explicit incoming Units can now
prove zero received when they cover the entire product line. They must belong to an open PO
whose complete `po_line_sources` read names only that SO and item line. Shared sources,
truncated reads, duplicate Units and excess quantities never establish this fact. The same
exclusive-source rule, including the complete-owner-read check, is used by the order expansion.
Incoming evidence is read in page-wide
batches and never counted as reserved stock or permission to dispatch. The zero-received mark
is gray; verified full receipt is green; partial receipt shows its quantity; absence stays unknown.
Production release PR #1316, `e8456cb8365503e5a73af9710d94d30bbadf4aea`, passed the
required CI and deployment checks; all five public deployment probes matched that revision.
An authenticated Principal browser walk measured 1440px and 949px. The September 14–19
window showed zero customer deliveries and two transfers, with every physical line on
SO-1209 separate and the actual Klang Warehouse → JB transit route. Its product Popover
showed the full name, quantity and receipt uncertainty; Escape returned focus to the trigger.
The 949px view used three days, retained both calendars and reopened its dropdown filters
after collapse. These trial rows prove rendering, not business volume or carrier coverage.
The walk did not exercise Operation-role RLS, every receipt state, or any production write.
The card-to-row reveal correction in §8.6 is production-verified in PR #1317 at
`718f00acb05557cc32045a298e7eef3cc0ec59ce`. Exact-head CI and production run
`34835852993` passed; all five public probes matched. At both 1440×900 and 949×912,
clicking SO-1209's calendar arrangement link expanded its exact first-leg row and placed it
at y=179, immediately below the y=143 viewport and 36px sticky header. ScrollTop was 2161
and the expanded disclosure received focus. At 949px, horizontal scrollLeft=1898 retained
SO at x=370–520 and Customer at x=520–690, with the expanded brief still visible. The loaded
production entry asset was `index-DFzOMPX6.js`; no browser console errors were observed.
This was an authenticated Principal read-only walk, not an Operation-role permission test.

Calendar progress reads the ONE status function (§8.4) with the data-gap and overdue overlays
removed, while Work queues retain those overlays. A card can therefore show `Scheduled` or
`Collected by {partner}` without losing that fact when Sales details are missing. A transfer
prints the transfer ladder (`Transfer scheduled` · `Collected for transfer` · `In transit to
{stop}` · `Arrived at {stop}` · `Transfer failed`); an unnamed stop reads the role word
`warehouse`, never the customer's town. Before collection, its supporting line is the §8.4
readiness word in its precedence (`Hold delivery` → `Goods not ready` → `Driver and vehicle not
recorded` → `Ready`); a missing time or ETA never blocks. Unpriced and incomplete Sales facts
cannot produce `Ready` (they read `Order details incomplete`). Once collection/result is recorded,
the supporting line keeps the recorded ETA, failure reason or proof owed instead of re-testing
pre-departure stock against goods that have moved. This display never authorises issue or dispatch.
The Monitor Payment cell reads `No price yet` for unknown valuation, never `Paid`.
Validation for this correction: 4,765 web tests, 30 shared status tests and workspace typecheck
pass. Local Chrome at 1440px, 949px and 390px preserves product detail focus/viewport bounds and
shows progress separately from the missing-fact or proof line. This is local evidence only.

The schedule classifies each intermediate leg as `TRANSFER`, and only the final leg
as customer delivery. A recorded intermediate arrival does not become customer `Delivered` or
remain overdue. The tab total and customer/transfer split use the same visible date window and
active filters. Month summaries and the two-month rail keep the two event counts separate;
the rail uses a circle/square legend, a blue today ring and a subtle current-work-week ground.
Evidence: 254 targeted Delivery tests and workspace typecheck pass. Dedicated local Chrome
checks at 1440px, 949px and 390px show the transfer's actual Klang WH → JB transit route and
TEOW assignment, with no customer locality substituted; all card bounds fit their viewport.
These checks use illustrative fixtures, not production records or deployed screenshots.
Local Chrome verification covers 1440px, 949px and 390px: all three product lines remain
separate, the correct line's details stay inside the viewport, Escape returns focus to its
trigger, and mobile product/footer targets measure 40px high. The calendar control reads
`Work week`, `3 days` and `Day` for the corresponding windows. These are fixture checks,
not production screenshots or proof of the missing receipt states.
The incoming correction adds local coverage for the gray zero-received case beside green,
partial and unknown marks. Validation: 224 targeted web tests, 33 shared receipt tests,
3,275 API tests pass (14 optional integration tests skipped); typecheck and the production-mode
web build pass. No migration, RLS change or new writer is introduced.

### 8.3 · The Monitor register — owner ruling 2026-09-12, APPROVED / LOCKED

The work list is the shared `register/DataGrid` with the Register Template's toolbar, footer,
search, typed column filters, Columns and Export. Twelve columns, exactly, in this order:

| # | Column | Line 1 · the primary fact | Line 2 · supporting fact |
|---|---|---|---|
| 1 | checkbox | one per delivery | |
| 2 | expand | opens the four panels (§8.5) | |
| 3 | `Delivery Status` | one status word set (§8.4) | the failure reason, the overdue act, the proof gap — or, on a row that owes a customer conversation, the CONTACT DEADLINE drawn as a glyph and a day |
| 4 | `SO No` | `SO-1358`, opens the Sales Order | the customer's own reference, and nothing else |
| 5 | `Customer` | customer name | phone |
| 6 | `Delivery Location` | city and state, from the one address reading below | building type, floor and lift when recorded; on a JOURNEY LEG, that leg's route instead |
| 7 | `Requested Delivery Date` | `Thu, 24 Sep` · `To be confirmed` · `No delivery date` | `Customer requested this date` only when a window, not a date, was given |
| 8 | `Scheduled delivery` | `Scheduled` · `Not scheduled` | `Thu, 22 Oct` then the time when one was recorded (`Thu, 22 Oct · 2 PM to 5 PM`), or the day alone; NOTHING while unscheduled — the contact deadline is column 3's, and it is stated once |
| 9 | `Logistics` | partner name · `Logistics not assigned` | driver name once assigned |
| 10 | `Items & Stock` | `Ready` · `Not ready` | `2 of 2` · `1 of 2 · 1 short` · `Arriving after the requested date` |
| 11 | `Payment` | `Paid` · `Hold delivery` · `Collect RM {amount}` | `RM {amount} unpaid` · `Finance hold · {reason}` · `Cash on delivery` |
| 12 | `DO No` | the number opens the DO; when absent, muted `DO` with `No delivery order yet` tooltip and accessible name (owner correction 2026-09-14), no action | `DO date` |

**Row law.** The parent row is **72px** and carries exactly one primary fact and one supporting
line. This is the approved Delivery Monitor page-specific exception to the Register density law
(`../ui/MASTER.md` §6.5) and is not reopened. `SO No` and `Customer` pin during horizontal
scrolling; the sheet scrolls, never squeezes. The layout storage key moves to `workList.v5`.

**Cell law.** The first line states the exact operational result; the second line supports it.
No cell joins facts with an em dash. The SO, customer, Logistics and object identity are
named once on the row. Dates print `Tue, 18 Aug`, the year only when not current. Every absence
is a governed word, never a dash. `Requested Delivery Date` opens no editor here.

**`SO No` FORMAT — owner ruling 2026-09-14, APPROVED / LOCKED.** The number and the customer's
reference are TWO LINES, never one string:

```
SO-1217          line 1 · blue, monospace, opens the same Sales Order
TCF0541          line 2 · smaller, muted
```

The reference used to ride line 1 as an inline span, so `SO-1217 TCF0541` read as one mangled
number and an operator matching a reference off WhatsApp had to work out where the document
number ended. The two values are never concatenated on one line. **No reference, no line** — the
number sits alone, with no placeholder and no dash. **The cell is IDENTITY and carries nothing
else:** a Journey leg's route is a PLACE and rides column 6, the way the Delivery Orders register
retired its own inline route from this same cell (2026-09-06). Search still reaches the row by
either value and sorting stays on the number.

**THE JOURNEY LEG'S ROUTE — owner ruling 2026-09-14, APPROVED / LOCKED.** `Klang WH → JB transit`
is column 6's supporting line on that row, in place of the building facts. Its primary line
reads the recorded destination. An unnamed intermediate destination stays unrecorded; it
never falls back to the customer's town. An intermediate leg
never reaches the customer's door, so `Condominium · Floor 12` against a warehouse-to-transit run
describes a building those goods are not going to; the CUSTOMER leg keeps its building facts
because it does arrive there. This is the reading the shared region arithmetic already uses —
`regionBucketOf` classifies a leg by its destination. The route is never appended to the
reference, never stacked as a third line, and never hidden: the WHOLE journey — every leg, every
place, every recorded result — is one right-click away on `Open Order Route`, the same door the
Delivery Orders register offers from the same menu.

**THE WORK FORMAT — owner ruling 2026-09-14, APPROVED / LOCKED.** Column 3 states the ACT, then
the contact deadline as a glyph and a day:

```
Get delivery date from NETS   nothing has been scheduled yet; NETS contacts the customer
[call] Fri, 18 Sep

Get delivery date from NETS   the deadline has passed
[late] Fri, 18 Sep            red, and it keeps the day it missed

Get delivery date from customer   the one Carres-contacts case (Workspace §5.10 exceptions)
```

**WHO + ACTION + OBJECT — owner ruling 2026-09-25.** Every status line says who does what to
what, in at most six words: `Get delivery date from NETS` · `Ask NETS for the result` ·
`Collected by NETS` · `Driver and vehicle not recorded`. This overwrites the 2026-09-14 "the
party leaves the sentence" half below: the company is named again, because `Call customer` did
not say what to get or from whom. `Open` / `Show` never label an act; a door is the number or the
sentence itself.

The glyphs are the kit's own (`components/kit/Icon`: `call` and `late`) at the row size. No glyph
replaces the action text and the action text never becomes an icon. **The party leaves the
sentence:** `NETS must contact the customer` spent the column naming a company the `Logistics`
column already carries, and buried the one word that says what to do. Who owns the call stays a
Delivery Settings fact and its own status rung; the row reads the same either way. **No dash
joins an act to a party or to an explanation**, in the cell or in its tooltip.

**The deadline is stated ONCE, and it is stated in Work.** `Call by {date}` is retired from every
visible line: it printed the verb column 3 had just said, and it printed the same day twice on
one row — once under the status and again under `Scheduled delivery`. The words did not
disappear. `Contact deadline {date}`, and `Contact deadline {date} · passed, the deadline does
not move` once it has passed, are the cell's `title` and its accessible name, and they are what
Search matches and what the Excel export prints. A row whose customer named no day owes no
deadline and shows none: a step with no anchor can never be late.

**One option per printed word.** The `DELIVERY STATUS` dropdown filters what the column SAYS; the
two contact rungs print two sentences since 2026-09-25 (`… from {partner}` · `… from customer`)
and are two options, and a pick narrows by the label rather than by the internal key.

**Colour law.** Semantic status uses clear words and text colour; colour never replaces the word.
Green: `Paid`, `Ready`, `Confirmed`, `Delivered`. Orange: a specific fact that needs an act and is
not yet late (`Not scheduled`, `Not ready`, `Logistics not assigned`, `No delivery date`, `Order
details incomplete`, an actor-first status word). Red: `Late`, `Failed Delivery`, `Hold delivery`,
a contact deadline that has passed. No generic attention label exists.

**Icon law.** No emoji, tick, checkmark, warning mark or decorative progress icon appears inside
a status fact. Governed functional icons remain: Search, Export, Columns, the expand chevron,
Download, Hide and Show filters, the calendar arrows and the rest of the existing Carres utility
set.

**The three delivery checks live in their columns.** Customer confirmation in `Scheduled delivery`
and `Logistics`; stock in `Items & Stock`; money in `Payment`. Monitor has no checklist, alert,
due, next-action or priority column. Order Route shows the complete delivery checklist because it
is the full order journey.

**`Payment` arithmetic.** `orderMoney.outstanding` through the one money rule and the OPEN
Finance exception, the same predicate the DO gate asks. `Paid` when outstanding = RM 0 and no
exception holds; `Hold delivery` over `RM {amount} unpaid` while money is owed, or over
`Finance hold · {reason}` while an exception is open (owner ruling 2026-09-25, §3); `Collect RM {amount}` over `Cash on
delivery` only when the DO carries `cod_instruction` from an approval granted before the
2026-09-01 closure. Monitor never adds a payment door.

**`Items & Stock` arithmetic.** `deliveryStockReadinessOf` over the register rows for THIS
shipment's goods (`tripLinesOf`, the same derivation the DO page and the print path run); a
service moves no Unit and is never a shortage. `Arriving after the requested date` comes from
`deliveryArrivalStateOf`, the shared arrival reading; Delivery computes no arrival of its own.
**Payment reads the same (2026-09-16).** `monitorGoodsOf`, the `Items, Services & Stock` panel and
the two-line cell are shared with the Payment Monitor, which prints this cell for the whole Sales
Order; and Delivery's confirmed day (DO → arrangement → confirmed booking, the customer leg) is the
day Payment's collection clock and its Work item anchor on (`invoiceConfirmedDelivery`). A
`Save scheduled delivery` therefore starts the collection clock; Delivery keeps sole write
ownership of the date.

**Chooser columns, off by default:** `State` · `Expected arrival` · `Accessories & services` ·
`Scheduled time` · `Building` · `Phone`. Sortable, filterable and exported. `Actions` and `Edit
Delivery` are retired as columns; the row's acts live in the panels (§8.6).

**Selection.** Every row has a checkbox; the header checkbox selects the visible filtered rows;
changing a filter clears the selection; the selection toolbar replaces the normal toolbar at the
same height and reads `{N} selected · Clear · Assign logistics`. Bulk assignment is offered only
while every selected row is unassigned; a row that already carries a partner turns the act into
`Change logistics`, one row at a time, through the same governed door. A multi-row selection
containing an assigned delivery cannot submit a bulk company change, even with a reason. Recheck
the current assignment when saving so another person's intervening assignment is not overwritten.
Changing Logistics records the governed reason, previous/new company, actual actor and time; it
revokes the previous company's answer link (§5.5) but never rewrites custody or past handovers.
One checkbox identifies the delivery scope, not each goods line or every trip under the same SO.
Footer: `{n} deliveries`
or `{n} of {m} deliveries`; empty states `No deliveries` and `No matching deliveries.`.
**Loading, failed and refused reads are three different pictures (owner ruling 2026-09-25):** 72px
skeleton rows and `Loading…` in the footer until the read SUCCEEDS — a paused or unfinished read
never prints `No deliveries` or a count; a failed read prints `Delivery could not be loaded` with
`Try again` and keeps the last good rows on screen; a refused read prints `You cannot view this
record` · `Ask an authorised operation user for access.` and no row.

**Required Sales facts and legacy gaps (owner ruling 2026-09-13).** Delivery address, state,
building type, floor, lift, access and the requested delivery information are required Sales
Portal facts of a valid new order. A row that reaches Monitor with any of them missing is a data
problem, never a normal empty delivery: its status reads `Order details incomplete`, the missing
fact prints in orange inside panel 1 (`Building type not recorded`), and the row offers `Open
Sales Order to change`. An order with no delivery address at all is not a delivery and stays
Sales-owned Work under the entry rule below.

**⭐ ONE ADDRESS, ONE READING — owner correction 2026-09-14, APPROVED / LOCKED.** Monitor read the
customer's address three different ways on one screen. **Verified on production SO-1217 /
TCF0541:** `Delivery Location` said `Not recorded`, the `State` column said `Selangor`, the status
said `State not recorded`, and the expanded brief showed a full Puchong address the Operation
account could read — four answers to one question, two of them false. **Measured the same day over
the 99 open scopes:** 43 carry the structured state, 46 carry only a written address and no
structured state (every AutoCount and rental order), 10 carry no address at all. So 46 of the 89
addressed rows were warning about a state their own `State` column was printing.

The location summary, the `State` column, the `STATE` dropdown and the `State not recorded` check
now run **one reader** over **one address** — `resolveDeliveryLocality`. Correcting an address
stays Sales work through the Sales Order (`SO No`):

```
STATE   1  the recorded customer_address_state, exactly as recorded
        2  the state NAMED in the written address, or its exact 5-digit postcode
           in the national dataset
        ✗  a coarse 2-digit postcode range — a guess, so nothing resolves and
           `State not recorded` stays true

TOWN    1  the recorded customer_address_city, exactly as recorded
        2  the segment the written address puts immediately before its trailing
           state, when that segment is an official post town OF that state
        3  the post town of the address's exact 5-digit postcode, when that town
           belongs to the resolved state
        ✗  otherwise nothing — the label prints the state alone
```

**⭐ WHAT THE CELL IS SHOWING — AND WHAT IT IS NOT (correction 2026-09-14).** Rung 1 is a
**recorded** fact: a value a person chose and the database stores. **Every other rung is a DERIVED
INTERPRETATION** — a locality parsed out of free text, or looked up from a postcode. It is a
reading, not a record, and the MASTER may not describe it as one:

```
the order's stored address     UNCHANGED. This reader performs no write of any
                               kind — no migration, no backfill, no repair. The
                               structured columns stay exactly as Sales left them.
the printed locality           for rung 1, the recorded value.  For rungs 2 and 3,
                               an INFERENCE this code drew from the written
                               address. Truthful and evidence-backed, but derived.
"no write-back"                means ONLY that the stored address did not change.
                               It is NOT a claim that nothing was inferred.
```

Because rungs 2-3 are inferences, the full written address stays visible and unedited in panel 1
of the brief (§8.5) — the reader never replaces, re-composes or truncates the record it read.

**A recorded column always wins, and each HALF resolves on its own.** When the structured fields
and the written address disagree, the explicit value stands and the free text is simply not
consulted for that half — the two are never merged or reconciled, and neither is corrected against
the other. One row may therefore print a recorded town beside a derived state, or the reverse.
**The town the customer wrote outranks a postcode lookup** (rung 2 above rung 3): SO-1217 writes
`Puchong` twice and carries `43300`, which the dataset files under Seri Kembangan. **A town is
never paired with a state it is not in:** SO-1225 carries `43500` (Semenyih, Selangor) and ends
`Sentul, Kuala Lumpur`; the two disagree, so the town resolves to nothing and the label is
`Kuala Lumpur` alone rather than the false pair `Semenyih, Kuala Lumpur`.

**A JOURNEY LEG READS ITS OWN DESTINATION.** Its State filter is classified by that destination,
and `Delivery Location` prints the same recorded destination on line 1 with the leg's full route
on line 2. A Klang → JB transfer therefore shows the JB destination, not the customer's town.
An unnamed intermediate destination stays unrecorded; it never falls back to the customer's
address. The customer address remains unchanged in the read-only Customer panel of the brief.

**AN EXISTING ADDRESS IS NEVER CALLED ABSENT.** When no locality resolves but an address is
recorded, `Delivery Location` prints that address; `Not recorded` is reserved for a record that
genuinely holds nothing. The warning belongs to the STATE, not to the address — SO-1246
(`Tuai Timur, Setia Alam`) prints its address and keeps `State not recorded`, because `Setia Alam`
is a township and inventing a state from it would file the row under a state nobody recorded.

**Reading the state does not complete the order.** Every other required fact keeps its own
sentence: SO-1217 still reads `Order details incomplete` over `Building type not recorded`.

**⭐ WHAT `State not recorded` NOW MEANS — say it exactly.** The check tests the READER, not the
column: it fires when **nothing on the record names a state**, and it is silent when a state was
derived from the written address. So on SO-1217 the warning is gone while
`customer_address_state` is still **empty in the database**. That is the approved behaviour (the
address answers the question, and nagging the operator about a fact the address already carries is
the noise this correction removed) — but it means **Delivery's warning is no longer a report on the
structured column.** Two consequences, both deliberate: Delivery is not the surface that chases
the Sales Portal's structured-field completeness, and a reader of this MASTER must not infer from a
silent warning that the record is structurally complete.

**The STATE rail did not move.** Replaying the previous `customerRegionOf` against all 99 open
scopes put no row in a different bucket. **An unchanged bucket is not by itself proof of a correct
interpretation** — it only shows this change moved nothing; what the cell prints is proven by the
row-level evidence recorded below, not by the rail.

**The Delivery Orders register reads the same interpretation (§3.1), and that is its ENTIRE
scope.** It printed `Delivery Location` from the same two structured columns on the same order row,
so a document issued for one of those 46 orders would have read `Not recorded` beside a Monitor row
reading `Puchong, Selangor`. No issued document differs today, and converging it is what stops the
first one that does not from splitting two Delivery surfaces (Architecture Law D). The change is
exactly three edits and nothing else:

```
apps/web  delivery-orders-register.ts   the `location` field swaps
                                        conciseLocality(city, state) for
                                        resolveDeliveryLocality(orders).label
apps/web  queries.ts                    `customer_address` declared optional on
                                        DeliveryOrderRow["orders"]
apps/api  delivery-orders.ts            `customer_address` joins the existing
                                        ORDER_EMBED select
```

**No workflow and no permission changed.** `GET /api/operation/delivery-orders` keeps the
`requireOperationOrPrincipal` guard it already had; the single-document read on the SAME router
already selected `customer_address`, so the same role gained no column it could not already read.
No RLS, no migration, no new table, no new query, no new route, no status, queue, action or door.

**The shared helpers changed no other consumer, and that is under test.** `detectState` was
rewritten as `classifyState(...)?.state ?? null` to expose HOW a state was read; it is also read by
`AssignLogisticsDialog`, `OperationOrdersControl` and `region.ts`'s own
`regionForAddress` · `areaForAddress` · `locationForAddress` · `suggestCarrier`. The rewrite swapped
`??` for truthiness on the two postcode lookups, so `region.equivalence.test.ts` replays the exact
pre-correction implementation against **all 100,000 five-digit codes** and the address shapes
production carries, and asserts zero divergence. `postTownOf`, `postTownForPostcode` and
`postcodeIn` are new exports with no prior consumer. `conciseLocality` is unchanged and its other
callers were not touched.

**Still Sales-owned and NOT changed here:** the Sales Orders register's own `Delivery Location`,
`City`, `State`, `Address line 1` and `Postcode` columns, and the SO Batch register's locality, read
the structured columns raw and print `Not recorded` for the same 46 orders. That is the same false
absence on a Sales-owned surface, reported and left to its owner rather than folded into this
correction.

#### 8.3.1 · Evidence for the address reading — four tiers, never collapsed

**A claim is only as strong as the tier that carries it.** An earlier version of this section wrote
`DELIVERED` and `PROVEN the fix renders` over evidence that was a LOCAL preview, and quoted a
deployment SHA that a later merge had already superseded. Both are corrected here, and the tiers
are kept apart permanently so no future closure can blur them again:

```
1  DEPLOYED CODE        a SHA every canonical surface reports, re-probed at the
                        time of writing — never quoted from an earlier deploy
2  AUTOMATED TESTS      what CI proves about the arithmetic, over fixtures
3  LOCAL RENDERING      the real page over real records in a dev preview.
                        Evidence about LAYOUT. It is NOT production.
4  AUTHENTICATED        the live page, live database, signed-in Operation
   PRODUCTION           session. The only tier that closes a delivery.
```

**TIER 1 — deployed code, re-probed 2026-09-14T07:31Z.** All five surfaces report
`c02cf8917c6057511e6d5991f3d683505393365b`, and that equals the `main` tip:

```
carres-portal Pages   c02cf891      POS canonical    c02cf891
carres-pos Pages      c02cf891      API Worker       c02cf891
ERP canonical         c02cf891
```

PR #1311 merged as `d6abf2ac`; `ef3d00f2` (this MASTER's first closure) and `c02cf891` (PR #1310)
merged after it. **The first closure named `d6abf2ac` as the deployed SHA, and `c02cf891` merged
about two minutes later** — true when written, stale almost immediately, and left standing in the
MASTER as though it still described production. A SHA in this file is a claim about a moment; it is
re-probed when written and it carries its timestamp, because a merge lands whenever it lands.

**TIER 3 — local rendering.** `apps/web/src/dev/delivery-monitor-preview.tsx` carries the SO-1217
and SO-1246 records as fixtures. That preview is evidence about LAYOUT over real record shapes; it
is not production and never closes anything. It is kept because it walks states production has no
row for.

**TIER 2 — automated tests.** `locality.test.ts` covers structured, written-text-only, absent and
conflicting addresses, every case named by the production SO it came from.
`delivery-work.test.ts` covers the Monitor row, the warning and the bucket.
`delivery-orders-register.test.ts` covers the register's convergence.
`region.equivalence.test.ts` proves `detectState` is unchanged for its other consumers across all
100,000 five-digit codes.

**TIER 4 — authenticated production verification, 2026-09-14, signed-in Operation session on
`https://erp.carresofficial.com/operation?tab=delivery`, 91 live rows.** Read off the live page,
not a preview:

| SO | `Delivery Location` | `Delivery Status` | `STATE` filter |
|---|---|---|---|
| SO-1217 · TCF0541 | `Puchong, Selangor` · `Floor 1 · No lift` | `Order details incomplete` · `Building type not recorded` | inside `Selangor` (24) |
| SO-1225 · DL0595 | `Kuala Lumpur` · `Floor 1 · No lift` | `Order details incomplete` · `Building type not recorded` | inside `Kuala Lumpur` (38) |
| SO-1246 · CR0678 | `Tuai Timur, Setia Alam` · `Floor 1 · No lift` | `Order details incomplete` · `State not recorded` | in NO state row; present under `All states` (91) |

**SO-1225 is the conflict case, and the filter is what proves it.** It carries `43500` — Semenyih,
SELANGOR — and its text ends `Sentul, Kuala Lumpur`. The row prints `Kuala Lumpur` alone and sits
in the `Kuala Lumpur` bucket, NOT Selangor: the postcode did not win, and no false `Semenyih,
Kuala Lumpur` pair was printed.

**A MULTI-LEG DELIVERY PRINTS ITS OWN ROUTE.** Each row reads its own recorded destination and
route. For a recorded Klang → JB → Singapore journey, the transfer row names JB and the final
row names Singapore. These are examples of the reading rule, not inferred stops or evidence
that an operator has booked either leg. Production examples do not override the scope rule.

**THE DELIVERY ORDERS REGISTER, WALKED ON THE SAME SESSION.** All 4 issued documents render, and
`Not recorded` appears exactly where it is TRUE:

| document | `Delivery Location` | the record behind it |
|---|---|---|
| DO-130926-3223 · SO-1362 | `Singapore` | city and state both `Singapore`, collapsed to one word |
| DO-130926-0842 · SO-1362 | `Singapore` | the same order, its other document |
| DO-180826-3035 · SO-1322 | `Not recorded` | **every address column NULL** — a genuine absence |
| DO-170826-5050 · SO-1321 | `Not recorded` | **every address column NULL** — a genuine absence |

An earlier draft of this section said "all 4 carry the structured state". That was wrong: two of
them carry no address at all. The convergence is still correct — `Not recorded` on those two is the
honest answer, which is precisely the distinction the correction exists to keep.

**The written address survives in full.** Panel 1 of the brief prints, byte-for-byte and unedited,
`31,JALAN BK8/2B,ANGGUN, RESIDENCE,BANDAR KINRARA,, 43300 PUCHONG,SELANGOR, Puchong, Selangor`
for SO-1217 and `Tuai Timur, Setia Alam` for SO-1246. SO-1246's brief still carries its
`State not recorded` line; SO-1217's does not, because a state resolved.

**The stored address did not change.** SO-1209, SO-1217, SO-1225 and SO-1246 were re-read from
production after the deploy: `customer_address`, `customer_address_line1`, `customer_address_city`,
`customer_address_state` and `customer_address_postcode` are identical to their pre-deploy values,
the structured columns on SO-1217, SO-1225 and SO-1246 are still `NULL`, and all three rows were
last touched **2026-07-23**, seven weeks before this deploy. **That is a statement about writes
only** — see the derived-interpretation rule above for what the cell is showing.

**COEXISTENCE FINDING — CLOSED BY OWNER RULING 2026-09-25.** #1310 made line two of every row
owing a contact deadline print that deadline, which did not exempt `Order details incomplete`
(measured live on `c02cf891`: 47 of 48 such rows printed a date, 1 the fact). The owner ruled: line
two prints the MISSING FACT; the contact deadline, when one is owed, lives in the cell's `title`
and accessible name, Search and the export. No information is lost and the at-a-glance reason is
back on the row. §8.4's table row carries the ruling; the build is in §15.1.

**THE ENTRY RULE (owner ruling 2026-08-24, enforcement re-ruled 2026-09-14).** A Sales Order does
not become delivery work merely by existing. A scope reaches Monitor only when it has a delivery
address, goods that require delivering and a valid scope or Journey leg. Cancelled orders, orders
that need no delivery and delivered scopes are not on Monitor; a delivered order lives in Delivery
Orders and Delivery History. One card = one delivery scope or one Journey leg.

**A CANCELLED ORDER IS NOT DELIVERY WORK, AND THE PREDICATE MUST SAY SO.** The rule above always
named cancelled orders; the predicate only ever tested `delivered`, so every cancelled order with
an address and goods entered Monitor. The open-scope test now excludes a cancelled order
explicitly. **Completed work leaves too:** a delivered scope is gone, and the one delivered row
that legitimately remains is the one still owing evidence, which is the `Upload delivery proof` /
`Check delivery proof` queue's own job and leaves when the proof is accepted.

**THE WORK ORDER — owner ruling 2026-09-14, APPROVED / LOCKED.** `All delivery work` sorts by
what is actually most urgent, never by document number:

```
1  overdue                     a confirmed day has passed with no result
2  due today                   the action deadline is today
3  nearest action deadline     soonest first
4  everything else             then the governed customer-name + row-id tie-break
```

**`Order details incomplete` never hides `Late`.** Those rows sort into their own band beneath
live work and carry the §8.2 rail queue of the same name. The status word keeps its §8.4 rung;
what changes is that a data problem can no longer occupy the top of the operator's day.

### 8.4 · The Monitor status dictionary — owner ruling 2026-09-13, APPROVED / LOCKED

`Delivery Status` on Monitor is the OPERATION's progress in primary-school English that names the
actor and the fact. It is one arithmetic, read by the column, the `DELIVERY STATUS` dropdown, the
schedule card and every report; the partner's real name comes from the data and no partner is
ever hard-coded.

**PROGRESS AND READINESS ARE TWO FACTS ON TWO LINES — owner ruling 2026-09-14, APPROVED / LOCKED.**
A journey rung says *how far the goods have got*. A readiness word says *what would stop them*.
They answer different questions, they come from different arithmetics, and **they are never
combined into one vague status.** A green rung no longer implies a ready job, because the readiness
line sits beside it and says otherwise.

```
LINE 1 · JOURNEY PROGRESS                      LINE 2 · READINESS OR BLOCKER
  customer leg          transfer leg             Ready
  Scheduled             Transfer scheduled       Goods not ready
  Collected by {p}      Collected for transfer   Hold delivery
  On the way to         In transit to {stop}     Driver and vehicle not recorded
    customer
  Delivered to          Arrived at {stop}
    customer
  Failed Delivery       Transfer failed
```

**The two ladders share no word,** so `Delivered to customer` can never be reached by a warehouse
leg and `Arrived at {stop}` never claims a customer received anything. Readiness precedence when
more than one applies: `Hold delivery` → `Goods not ready` → `Driver and vehicle not recorded` →
`Ready`; money first, because a trip that may not legally go is the harder stop. `Stock risk`,
`Logistics details incomplete` and `DO not released` are retired (owner ruling 2026-09-25): the
first two did not say what was missing, and the third named a consequence whose cause the line
already prints — a card with no DO number shows the reason, never the absence.

**`Arrived at customer` does not exist and may not be added by inference (owner ruling 2026-09-14).**
Carres records no arrival-at-customer event: `delivery_attempts` holds `delivered` / `partial` /
`failed`, `delivery_stops.status` holds `pending` / `picked_up` / `handed_off` / `delivered`, and
`delivery_handover_events` holds `handed_over` / `received_by_logistics`. The rung may never be
derived from a time, an ETA or a location. It becomes available only when the crew records a real
arrival, which is a new capability and its own card.

**ONE FUNCTION PRINTS THE WORDS — owner ruling 2026-09-25 (Delivery segment 1).** The Monitor
register column, the `DELIVERY STATUS` dropdown, the schedule card, the phone card, the Work
Logistics card's progress line and every report read the same `deliveryWorkStatusOf` and its one
label function; a second label function (measured 2026-09-25: the register printed the 2026-09-13
spellings while the card printed these) is a Law D defect, not a variation. The four words the owner
changed that day: `Operation must assign logistics` → **`Assign logistics`** (the act, not the
actor); `Transfer confirmed` → **`Transfer scheduled`** (the pair of `Scheduled`); `{partner} must
record the result` → **`Ask {partner} for the result`**; and `Order details incomplete` prints the
MISSING FACT on line two, the contact deadline moving to its `title` and accessible name (this
closes the §8.3.1 coexistence finding). Retired for good: `Scheduled for {date}` (the date is
column 8's) · `Goods collected by {partner}` · `{partner} is delivering to the customer` · `Confirm
delivery time` (a day without a time is a complete arrangement; the rung and its kind go) ·
`Delivery failed` (the governed spelling is `Failed Delivery`). `Out for delivery` stays retired
and is not restored. `Booked` stays banned.

| Recorded facts | Line 1 | Colour | Line 2 |
|---|---|---|---|
| no partner on the scope | `Assign logistics` | orange | the assignment deadline from §2.1, as a glyph and a day; absent when no deadline is known |
| partner set, no contact record, the partner contacts the customer | `Get delivery date from {partner}` | orange | the contact deadline, as a glyph and a day (§8.3) |
| partner set, no contact record, Carres contacts the customer | `Get delivery date from customer` | orange | the contact deadline, as a glyph and a day (§8.3) |
| latest contact result is `Waiting for Customer Reply` | `Waiting for customer reply` | orange | `Asked {date}` |
| scheduled date recorded (time optional) — a CUSTOMER leg | `Scheduled` | green | the time, when recorded |
| scheduled date recorded (time optional) — a TRANSFER leg | `Transfer scheduled` | none | the time, when recorded |
| DO exists, no handover recorded | `Waiting for {partner} pickup` | none | `Handover {date}` when Warehouse scheduled it |
| Warehouse handed over and the partner's receipt is recorded — a CUSTOMER leg | `Collected by {partner}` | none | `Collected {date} {time}` |
| Warehouse handed over and the partner's receipt is recorded — a TRANSFER leg | `Collected for transfer` | none | `Collected {date} {time}` |
| collected, and the partner recorded departure or an ETA — a CUSTOMER leg | `On the way to customer` | none | `ETA {time}` |
| collected, and the partner recorded departure or an ETA — a TRANSFER leg | `In transit to {stop}` | none | `ETA {time}` |
| confirmed day passed with no result | `Late` | red | `Ask {partner} for the result` |
| attempt `delivered` on an intermediate Journey leg — the goods reached the named partner warehouse (Card 20) | `Arrived at {stop}` | green | the stop, `JB transit warehouse`; no proof line, the customer leg owes the proof |
| attempt `delivered` on the CUSTOMER leg | `Delivered to customer` | green | `Proof accepted {date}`, or `Delivery photo not uploaded` in orange |
| attempt `partial` or `failed` — a CUSTOMER leg | `Failed Delivery` | red | the one reason |
| attempt `partial` or `failed` — a TRANSFER leg | `Transfer failed` | red | the one reason |
| a required Sales fact missing on a Monitor row | `Order details incomplete` | orange | the missing fact (`Building type not recorded`); the contact deadline, when owed, is the cell's `title` and accessible name (owner ruling 2026-09-25) |

**Retired on Monitor by the 2026-09-14 ruling:** `{partner} must contact the customer` ·
`Operation must call the customer` · `Call by {date}` on any visible line.

**Retired on Monitor, never to return:** `Waiting for customer date` · `Delivery confirmed` ·
`Waiting for warehouse` · `Ready for handover` · `Out for delivery` · `Created` · any bare
`Waiting` that does not name who must act. `Ready for handover` and `Received by logistics`
survive only as the recorded handover event words on the DO page (§4.1). The Delivery Orders
register keeps the document ladder (§3.1); the two vocabularies never borrow each other's words.
`Rescheduled` and `Delivery Cancelled` are arrangement events; a voided trip has no Monitor row.

### 8.5 · The expanded row — the delivery brief, owner ruling 2026-09-12, APPROVED / LOCKED

The expand chevron has one job: the delivery brief, everything needed to act on this delivery
without leaving the row. Exactly four panels, in this order, on the kit `Panel`, joined by the
shared connector:

```
1  CUSTOMER, ADDRESS & ACCESS   (Sales Orders, read-only)
   left    customer · phone · emergency contact name · relationship · phone
   right   full delivery address · building type · floor · lift · access or registration
           requirements
   two internal columns on desktop; one column on narrow screens
   a missing required fact prints in orange as a problem (`Building type not recorded`)
   the panel's one control is `View Sales Order` (owner ruling 2026-09-25): it unfolds the live
   Sales Order document — the governed SO renderer, the same bytes Print opens — inside the
   panel, read-only, so the operator sees the whole order without leaving the row; a wrong
   Sales fact is corrected through the row's `SO No` door, never here. `Open Sales Order to
   change` is retired from the brief.

2  DELIVERY DATES   (Delivery)
   Requested delivery          read-only Sales fact
   Scheduled delivery date · Scheduled time (optional)
   the panel's one control     `Update date and time`  →  the panel's own edit state (§8.6)

3  LOGISTICS DETAILS   (Delivery; pickup facts read from Warehouse)
   Logistics · driver · driver phone · vehicle plate · pickup fact · ETA
   ETA is the partner's arrival time on the day (optional); Operation records it in this
   panel's edit state (owner ruling 2026-09-25 — until then only the NETS portal could write it)
   pickup fact prints the recorded handover, `Handed over Thu, 22 Oct 12:53 · 2 of 2 Units`
   then `Received by NETS 13:10`; before any event, `Pickup not recorded`
   the panel's one control     `Assign logistics` or `Change logistics`; driver and vehicle are
                               chosen from the partner's saved fleet templates in the same edit
                               state; condo registration when the building type demands it

4  ITEMS, SERVICES & STOCK   (Sales, Purchasing, Stock, read-only)
   Item | Qty | Source | Status | Location
   Source    a purchased Unit prints its Unit ID on line one and its clickable PO No on line
             two; a counted or legacy Ready Stock Unit with no valid PO prints its Unit ID on
             line one and `Counted stock` on line two; a PO number is never invented
   Status    `Ready` · `Arriving Fri, 25 Sep` · `Arriving after the requested date` ·
             `No purchase order raised yet` · `Not received yet`
   Location  `Carres Klang` · `With NETS Delivery` · `PJ Showroom`
   `Ready` and the location are two cells; never `Ready at Carres Klang Warehouse`
   accessories one per line; services only from recorded Sales Order facts, for example
   `Stair carry · 3 items · floor 3` · `Dispose old mattress`; a loan line only while a loan
   exists: `Loan U1-000-045 · collect back on delivery day`
```

Panel 4 reads `tripLinesOf`, `deliveryStockReadinessOf`, `deliveryArrivalStateOf` and `unitIdOf`,
the same arithmetics the register, the DO page and the print path run. The expansion never
duplicates Sales, Stock, Warehouse, Purchasing or Payment truth; it reads and links.

**THE BRIEF IS READABLE, LEG-AWARE AND HONEST — owner ruling 2026-09-14, APPROVED / LOCKED.**
The four panels and their inline doors are unchanged. Six corrections bind:

1. **The brief never clips.** It is laid out clear of the register's horizontal scroll, so no
   value is cut at the right edge at any governed width. A field wraps; it is never truncated to
   a single letter.
2. **A leg names its own journey.** The expansion opens with the leg strip — `Leg {n} of {m}`,
   the leg's own `{from} → {to}` route printed in full, and that leg's own partner, date and
   window — for every leg of the Journey, with the open one marked. Panel 4 shows only the items
   travelling on THAT leg. **The customer's town is never printed as a transfer's destination.**
3. **Services are not stock.** Panel 4 separates `Items` from a `Services` subsection. The
   services subsection carries description and quantity ONLY; it has no Source, Status or
   Location column, so a service never renders an em-dash in a stock cell.
4. **A delivery fee is money, not goods.** It never appears in Panel 4 in any form; it is
   Payment's fact and lives there.
5. **`Access not recorded` is an actionable alert,** printed in the orange problem treatment with
   the row's `SO No` door — never the neutral grey absence word.
6. **Logistics completeness is stated once.** When a delivery is confirmed and driver, vehicle
   plate, pickup or ETA is missing, Panel 3 prints **`Driver and vehicle not recorded`** above the
   facts. The individual `Not recorded` lines remain; the verdict is what stops the operator
   having to notice five absences. The emergency contact prints **name, relationship and phone**
   as three distinct facts.

**Deployed brief; verified boundary.** The Monitor enables the Register's
viewport-fitted expansion; its shared wrapper stays visible during horizontal scrolling.
At 949px physical items use wrapped labelled facts; at 1440px they retain the five-column
table. Services carry only their description and quantity, server-generated delivery fees
are excluded, and stair carry is derived once from the recorded Sales facts. Journey strips
show every recorded leg with the selected leg marked. Access gaps, the single Logistics
completeness alert and the three emergency-contact facts are rendered in the four panels.
Local browser inspection at 949px and 1440px verified the brief and its item facts after
horizontal scrolling. The 227 focused Monitor/model/viewport tests pass. These are fixture
and test results. On deployed `e8456cb8365503e5a73af9710d94d30bbadf4aea`, the
authenticated Principal walk at 949px additionally verified SO-1209's expanded brief after
horizontal scrolling: pinned SO/Customer identity, both recorded route legs, wrapped address,
and separate emergency-contact facts remained readable. Its calendar link expanded the correct
row but left it below the viewport; the subsequently verified §8.6 correction is recorded above. No production
arrangement was saved during this read-only walk.

### 8.6 · Inline arrangement writes — owner ruling 2026-09-13, APPROVED / LOCKED

The approved journey is: expand the row → act inside the panel → save → remain on the same
Monitor row, in the same queue, with the same narrowings; the row moves queues by itself.

A calendar card's arrangement link opens and reveals its exact scope row, including when the
rows arrive asynchronously. The row sits below the sticky table header and its disclosure
receives keyboard focus. A later data refresh must not undo the operator's subsequent scroll.
Only a register that supplies an explicit reveal target performs this positioning; ordinary
registers retain their existing behavior. Non-virtualized lists disable the unused virtualizer
so it cannot reset this position on mount.

**Delivery Dates edit state.** `Update date and time` is the panel's one right-slot control. It
flips the panel body into a focused edit state showing exactly: `Scheduled date` (required; Sunday
and Malaysian public holidays refused) · `Scheduled time (optional)` (governed windows) ·
`Information received from` (`{partner}` · `Customer` · `Operation on behalf of {partner}`) ·
`WhatsApp proof` (required when the new date is later than `Requested delivery`) · `Save scheduled
delivery`. The Save button names its gap while disabled: `Save scheduled delivery — upload the
WhatsApp reply`. Cancel restores the read state. A date saved without a time is a complete
arrangement (owner ruling 2026-09-24).

**A later date is never a silent edit.** When the new date is later than the customer's
`Requested Delivery Date`, Operation must have contacted the customer: the save records the
contact with purpose `Confirm New Delivery Date`, the customer's reply and the uploaded WhatsApp
proof (§5.1). The Sales promise is never touched; the Sales Order (`SO No`) remains the only
door to it. A customer-side reason also files Payment's written request to deliver later
(`../payment/MASTER.md` §6) so the storage witness starts from the same record.

**Logistics Details edit state.** The panel's one control opens the edit state for: partner
(coverage informs and pre-selects; it never hides a partner), the governed reason when an existing
partner changes (`Change logistics`, append-only history), driver and vehicle from the partner's
fleet templates, condo registration, `ETA` (the day's arrival time, optional; owner ruling
2026-09-25), the prepared chase message with `Copy message`, `Open
WhatsApp group` and the reply upload, and `Record Cannot Deliver on behalf of {partner}` with its
governed reason and evidence. The live DO document preview lives on the DO object.

No overflow menu and no separate dialog is invented for these acts; the kit `Panel` right slot is
the one control and the panel body is the edit surface. UI MASTER §4.1 records this as the Monitor
expansion's governed write state.

### 8.7 · The Delivery Orders register — production-verified 2026-09-11

`/operation/delivery-orders` is the shared Register engine top to bottom: row checkboxes, header
select-all over the visible filtered rows, the in-place same-height selection toolbar, ▸ expansion opening the DELIVERY ORDER BRIEF (owner ruling 2026-09-26, below), sticky `DO No`
identity, search, governed per-column filters, Export, Columns and the fixed 32px footer.

**Date-first listing — APPROVED / NOT BUILT (Jess, 2026-09-17).** Follow UI MASTER §6.7: date first, identity second; pin both at canvas ≥768px, identity alone below768px. Build sequence follows UI MASTER §6.7. Personal account layouts remain PO-only until owner acceptance.

- **Default columns, in order:** `DO Date` · `DO No` · `SO No` · `Customer` · `Status` ·
  `Requested Delivery Date` · `Scheduled delivery` · `Scheduled time` · `Logistics` · `Delivery
  Location` · `Driver submission`. Off by default: `Goods` · `Created`. `Requested Delivery Date`
  opens no editor here; `SO No` opens the Sales Order and `DO No` the Delivery Order. `Assign
  logistics` never appears on this register.
- **One `Status` column with the document ladder** (§3.1): line 1 `Created` · `Out for delivery` ·
  `Arrived` · `Delivered` · `Partially Delivered` · `Failed Delivery` · `Cancelled`; line 2 the ONE
  reason (`Customer unreachable`, `Sofa not ready`, `Rescheduled`). The umbrella `Delivery
  exception` is retired (owner ruling 2026-09-25). Search, filter and export print the same
  spelling as the cell. **Date first (owner ruling 2026-09-17, re-confirmed 2026-09-25):** `DO Date ·
  DO No` lead and pin (both at ≥768px, `DO No` alone below); the heading is `DO Date`, never `DO
  date`; the row is 40px (UI §6.0), adopted in this page's build.
- **`Driver submission`**: `Photos {n}` opens the gallery, `Videos {n}` the player, `Signed
  Delivery Order` the paper, each a door; a kind with no files offers no button; an unknown ledger
  prints `Not recorded`; every viewer states that an upload is evidence of an upload. The media
  source is the Sales Order's ledger stamped with a server-verified `doNumber`; `driverSubmissionOf`
  is the one reader.
- **The proof gate follows the recorded result**: goods that reached the customer (delivered or
  partial) may attach a photo; a failed trip owes no delivery photo.
- **Rail:** `WORK TO DO` (`Record delivery result` · `Upload delivery photo` · `Upload signed
  Delivery Order` · `Check delivery proof`, joined 2026-09-13 with the §6.1 record) and the `DOCUMENT
  STATUS` dropdown. A picked queue puts that queue's own existing door on the row. The `Showing
  only:` strip lists every live condition. Below 1100px the rail starts collapsed.
- **Selection:** `{N} delivery orders selected · Clear · Print {N} delivery orders` plus the
  shared selected-row Excel export.

**THE DELIVERY ORDER BRIEF — owner ruling 2026-09-26, APPROVED TARGET / NOT BUILT.** The row's ▸
opens the document's own brief IN PLACE, on the Monitor grammar (§8.5–8.6): the operator records the
result, uploads the signed DO, confirms the receipt and reviews the proof without leaving the
register, its queue or its narrowings, and the row moves queues by itself. The brief is TWO
COLUMNS at a canvas ≥1024px — left, what happened; right, whose document this is — and one column
below it (right block first):

```
LEFT · what happened (scrolls with the row)         RIGHT · whose document (facts, read-only)
  Delivery history      Record delivery result        Status     Delivered · Partially Delivered · …
  Warehouse handover    Confirm logistics receipt     Proof      Not reviewed yet · Proof Accepted …
  Evidence              Upload signed DO ·            Hold       Paid · Hold delivery · RM x unpaid
                        Proof review · Save review    Customer   name · phone · address · building
  Exceptions            (facts and Work lines)        Logistics  company · driver · vehicle
                                                      Scheduled  day · time · ETA · Warehouse
                                                      Related    SO-{n} · Order Route · Payments ·
                                                                 Unit … · Case … · sibling DO
```

The left column carries the acts in each panel's right slot (the Monitor's one-control rule); the
right column carries no control — every fact there is Delivery's own record or a read of Sales,
Stock or Payment, and every door is the record's number or name. The goods lines (`trip_groups`)
sit at the top of the left column, read-only. The register's WORK TO DO queues put no extra button
on the row any more: the queue reveals the row and the act is in the brief. The `DO No` still opens
the full Delivery Order object (§9) — for `Print` and for links from outside the register.

### 8.8 · The arrangement record and partner writes

**DELIVERY OWNS THE DELIVERY ARRANGEMENT (owner ruling 2026-08-24).** Who carries a scope, the
confirmed day and time, the ETA, the logistics note, the partner's actual reply proof, the driver
and vehicle and the condo registration are Delivery's writes on `ops_delivery_arrangements`,
keyed by the scope `(order_id, leg)`, never on a Sales Order column. Sales Orders remains the
owner of the customer, the address, the building facts and `Requested Delivery Date`.

**ONE ARITHMETIC FOR THE REQUESTED DATE (Law D).** `orders.delivery_date` under its
`delivery_date_tbd` guard is resolved in `requestedDeliveryOf` and spelled in
`requestedDeliveryText`; the Sales Orders register, Monitor and the Delivery Orders register read
those two and derive nothing again.

**PARTNER WRITES stay governed wherever they are made.** Only partners valid for the route and
coverage are offered first; Klang Valley pre-selects NETS and never locks it. An existing partner
is never silently replaced: `Change logistics` requires a reason from the governed list plus an
append-only history line, enforced by a database check constraint. Singapore Journey legs are
assigned separately. The write lands on the arrangement, never on the Sales Order.

**Driver and vehicle come from fleet templates.** The arrangement binds the partner's saved
driver and vehicle templates (§11) rather than free text; a template chosen once is the fact the
DO prints and the Warehouse handover shows. The templates exist since 2026-09-13 (CARD 12, 0488
`partner_drivers` · `partner_fleet.active`); the arrangement's binding is the remaining gap
(§15.1).

### 8.9 · PR #1310 DELIVERED AND PRODUCTION-VERIFIED — `c02cf891`, 2026-09-14

> Renumbered from `8.3.1` on 2026-09-14: two Delivery closures landed within the hour and both
> claimed that number, and this one sits at the END of §8, after §8.8 — not inside §8.3. The
> address reading's evidence keeps `8.3.1`, where it is nested under the rule it belongs to.

PR #1310 merged and deployed. **All five canonical surfaces report
`c02cf8917c6057511e6d5991f3d683505393365b`** — both Pages projects, both custom web domains and
the Worker's `/health` — and the `Deploy production` run completed `success`.

**The deployed bundle was read in BOTH directions** (`index-CVjnnxC0.js` → `index-CWWzSEqJ.js`,
6.66 MB, so a real bundle and not the 1.7 kB SPA fallback):

| string | before | after |
|---|---|---|
| `must contact the customer` | 1 | **0** |
| `Call by ` | 2 | **0** |
| `Confirm delivery time` | 0 | **1** |
| `No contact deadline` — CONTROL | 1 | 1 |

The control proves the predecessor was really read rather than 404ing as a clean zero.

**Walked in an authenticated Operation session over the 91 real work rows, at 1440×900 and
949×800:**

- **37 of the 91 rows carry a customer reference**, each on its own muted line under the blue
  number — `SO-1217` over `TCF0541`, `SO-1218` over `TCF0549`, `SO-1220` over `CR1175`.
  The other 54 print the number alone, with no placeholder line.
- `Call customer` over the kit's `late` glyph and the missed day in red, with
  `Contact deadline Fri, 31 Jul · overdue, the deadline does not move` as both `title` and
  `aria-label`.
- **No `Call by` and no `must contact` anywhere in the sheet.** `Confirmed Delivery` reads
  `Not confirmed` and stops.
- **Every row measured 72px** and no cell overflowed. At 949px the filter rail stayed collapsed,
  `SO No` and `Customer` stayed pinned, and the page never scrolled horizontally.

**⛔ CORRECTED 2026-09-14 — THE ROUTE *IS* PROVEN ON LIVE DATA.** This walk originally recorded
*"production carries no Journey leg among its 91 open scopes, so the route-in-column-6
presentation is proven by the Monitor fixture and by test, NOT on live data."* **That is wrong,
and the boundary was stricter than the evidence required.** Re-walked on the SAME `c02cf891` and
the SAME 91 rows, in an authenticated Operation session: **four Journey-leg rows are live**, each
printing its own recorded route in column 6:

| SO | `Delivery Location` line 1 | line 2 — the leg's own route | `Logistics` |
|---|---|---|---|
| SO-1209 | `Sungai Buloh, Selangor` | `Carres Klang Warehouse → JB transit warehouse` | NETS |
| SO-1209 | `Sungai Buloh, Selangor` | `JB transit warehouse → Customer (Singapore)` | AL |
| SO-1282 | `Chini, Pahang` | `Carres Klang Warehouse → JB transit warehouse` | NETS |
| SO-1282 | `Chini, Pahang` | `JB transit warehouse → Customer (Singapore)` | AL |

Both orders carry a two-leg `delivery_stops` and are `proceed_order`, so both legs enter Monitor
under the entry rule. Each row's route matches its stored `from_loc → to_loc` exactly; the
customer address is never substituted for a transit destination, nor the route for the address.
**The route-in-column-6 presentation is therefore PRODUCTION-VERIFIED, not fixture-only.** Nothing
else in this walk is changed.

**Delivered in the same change:** the `DELIVERY STATUS` dropdown reads the new dictionary with one
option per printed word; `callByDate` is gone from the shared status ladder, which no longer
accepts a deadline it does not read; and `docs/COPY-STANDARD.md` carries the same retirement so
the two documents cannot drift.

## 9 · Delivery Order object

The DO object uses the existing Carres Object Detail Template and only its governed section and
navigation mechanism. Object Header: `← Delivery Orders | DO-180826-3035 · SO-1322 · {customer}`
with `Print` and the global utilities. No tab strip is created for the sections below; they are
kit `Panel` sections in this order, each with its own header control only where an act exists.
**Two columns at ≥1024px (owner ruling 2026-09-26: screens are wide, not tall):** the left column
scrolls and holds the document and what happened (`Delivery Order` · `Delivery history` ·
`Warehouse handover` · `Evidence` · `Exceptions` · `History`); the right column is fixed, about
420px (the token side-panel width), and holds whose document this is — `Status` · `Proof` · `Hold`
· customer and address · logistics, driver, vehicle, scheduled day, time, ETA, Warehouse ·
`Related records` — all read-only, each door the record's number or name. Below 1024px the right
block prints first and the page is one scroll. The register's in-row brief (§8.7) is the same
composition without the document; this page exists for `Print` and for links from Work and other
modules. The pattern is Shopify's order page and Linear's issue page — facts fixed on the right,
events on the left — on Carres tokens and panels:

```
Delivery Order        customer, address, Warehouse, partner, arrangement, goods scope, site
                      requirements, restrictions, current facts, and the live document rendered
                      by the governed DO renderer, the same bytes `Print` opens
Delivery history      every recorded trip and result, `Delivery on Thu, 22 Oct`; `Record Delivery
                      Result` where a result is owed
Warehouse handover    the recorded chain with recorder, role, company and proof; `Open Outbound`;
                      `Confirm logistics receipt` as the counterparty's own act
Evidence              every file bound to the event it proves; the proof-review acts (§6.1)
Exceptions            open and historical problems with owner and next act
History               the append-only audit of every object change and proxy record
Related records       doors to the Sales Order, Units, Payment, Service Case and sibling DOs — each
                      door is the record's own number or name (`SO-1322` · `Order Route` · `Payments` ·
                      `Unit id-dtd627907` · `Case SC-1031` · `DO2609-0002`), never `Open … →` (owner
                      ruling 2026-09-25)
```

**BUILT 2026-09-13 (Card 16):** `DeliveryOrderPage.tsx` is the seven sections above in order on
kit `Panel`s — section one prints the customer, address, Warehouse, partner, arrangement (day,
window, ETA, driver, vehicle from `ops_delivery_arrangements`), route, trip scope, site
requirements (building, floor, lift, stairs, access, customer request, instruction for
logistics), the goods and the live document rendered inline by the governed DO renderer;
On a Journey leg's document the `Warehouse` fact is that leg's own source stop — leg 1 the
configured Carres source, a later leg the previous partner's warehouse (`from_loc`) — never the
order-level warehouse (Card 20). Delivery history lists `Delivery on {day} · {result}`, an
intermediate leg's arrival spelled `Arrived`, and its Evidence section states that a warehouse
arrival owes no delivery proof; Exceptions lists failed and partial
visits, the open Finance exception, the pending payment approval, a cancellation and the Work
action lines with their owner (`No open problems` otherwise); History merges the issue, the
handover chain, the attempts and the order's own History lines in time order; Related records
doors to the Sales Order, the Order Route, Payments, every exact Unit, every Service Case and
every sibling document. The Object Header keeps `Print` and the one primary operational act.

Reference views a person opens rarely join the header's governed view mechanism only where the
Object Detail Template already admits one. Delivery history is actual delivery execution; History
is the audit trail; they are not the same section. Cross-module doors open the owner and never a
duplicate editor. `Loan collection` renders only while a loan exists. Reprint carries the same
number.

## 10 · Daily operator journey, Work and Quick Rail

Operation starts in Monitor and works the rail in order: `Failed Delivery`, `Delivery date passed`,
`Upload delivery proof`, `Logistics not assigned`, `Get delivery date`, then the calendar for the days
ahead. From assignment through confirmation, Warehouse preparation, handover, delivery day,
result, proof and return, every row states one concrete next fact and one resolved owner.

**Every Delivery Work sentence is two structured lines (owner ruling 2026-09-13).** Line one is
the act with its recipient; line two is the required result. Owner, source object and the actual
working date are structured metadata beside the sentence, never joined into it, and no `—`
appears in any line. The row's status word carries the fact.

| Trigger | Line 1 | Line 2 | Owner rule | Completion fact |
|---|---|---|---|---|
| no partner on the scope | `Assign logistics` | `Choose the company that carries this delivery` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | partner recorded |
| partner set, no day agreed, partner contacts the customer | `Call NETS` | `Get the scheduled delivery date` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | scheduled date recorded with the required reply evidence; time optional (§5) |
| partner set, no day agreed, Carres contacts the customer | `Call the customer` | `Get the scheduled delivery date` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | scheduled date recorded with the required reply evidence; time optional (§5) |
| new date later than the requested date, no reply proof | `Call the customer` | `Record the reply and upload the WhatsApp proof` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | contact record with proof |
| collected, no ETA | `Ask NETS` | `Record the delivery ETA` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | ETA recorded |
| confirmed day is today, no result | `Deliver on Thu, 22 Oct` | `Record the delivery result` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | attempt recorded |
| confirmed day passed, no result | `Ask NETS` | `Record the delivery result` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | attempt recorded |
| delivered, photo missing | `Upload the delivery photo` | `Attach the photo from NETS` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | photo on the ledger |
| delivered, signed DO missing | `Upload the signed DO` | `Attach the paper the customer signed` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | signed file on record |
| delivered, proof not reviewed | `Check the delivery proof` | `Accept it, ask for more, or reject it` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | review recorded |
| Failed Delivery recorded | the §7 next action, for example `Call the customer` | `Confirm a new delivery date` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | the named next fact |
| Cannot Deliver reported by the partner | `Decide the next step for this delivery` | `Keep NETS with a new date, correct the details, or change logistics` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | arrangement event recorded |
| loan out, delivery day | `Collect the loan item` | `Bring back U1-000-045 on the delivery day` | Current Work assignment, initially Sales Order PIC; Delivery Duty fallback only when no PIC | loan row reads returned |
| handover counts disagree | `Check the handover` | `Find the Unit the driver did not confirm` | `grn_duty` | mismatch resolved |

The partner name always comes from the data. Delivery stores an action's owner rule, never a
copied staff assignment or roster; every owner avatar in Delivery, Dashboard, My Work and Team
Work comes from the shared Work Engine's resolved owner. Delivery may not read a rota table or
calculate a duty holder.

- **My Work Quick Rail** previews the person's owned Delivery actions and deep-links to the row or
  the DO; it is not another work store.
- **Team Quick Rail** groups unfinished Delivery actions by current `Assigned to`. Assignment
  movements remain in history. Orders without a PIC retain the governed `Delivery Duty` fallback.
- **Calendar Quick Rail** shows confirmed deliveries, contact deadlines, handover deadlines,
  Failed Delivery follow-up and return due dates on actual dates.
- **Activity Quick Rail** shows append-only assignment, arrangement, contact, handover, result,
  proof and correction events; it never completes work.

Alerts are reserved for `Cannot Deliver`, an overdue contact, Warehouse risk, a missing result,
`Failed Delivery`, missing or rejected proof, an overdue return or a commitment without an
arrangement. A routine ETA change is Activity unless it creates a real breach.

## 11 · Settings

Central Delivery Settings is one `Delivery` group in the Settings Workspace, behind the
page-header gear, on the Warehouse Settings grammar: readable rows, one `Save changes` per page,
`Not configured` for any value nobody has recorded, actor, time, old value, new value and
effective date on every change. ~~It contains no roster, no owner list and no duty calculation.~~
OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the own-fleet company's Drivers carry a role (`Driver` · `Helper`) and are the crew list
Fleet Day proposes from; Crew Leave records their absence. Still no owner list and no duty calculation.

| Section | Rows |
|---|---|
| `Logistics` (the Settings rail row reads `Logistics`, never `Logistics Partners` — `Partner` is a banned UI word) | one row per company opening its object: `Company details` (owner ruling 2026-09-26; `Partner details` retired) (name, `Active` · `Inactive`, customer-facing number, office contact, address, WhatsApp group) · `Coverage` (states, cities and postcodes covered; excluded locations; the `Klang Valley default` flag and its fallback rule) · `Schedule` (pickup weekdays, delivery weekdays per region, transit days, cut-off time, capacity per day, closed dates) · `Transit points` (the Logistics company's own points — `AL Sungai Buloh`, `HOUZS Balakong`, `HOUZS Penang` — registered once in Warehouse Settings → Sites as kind `Logistics transit point`; never a Carres warehouse; owner correction 2026-09-25, Stock §5) and the two-leg handover locations · `Drivers` and `Vehicles` (templates: driver name and phone; plate, vehicle type, capacity) · `Services & charges` (stair carry, dismantling, disposal, surcharge areas, partner charges) · `Portal access` (Warehouse role, Logistics role, data visibility, API scope) |
| `Delivery Rules` | `Logistics contacts the customer` is fixed (owner ruling 2026-09-25; Carres contacts the customer only for the four Workspace §5.10 exceptions — no per-company choice any more; `customer_contact_by` survives only as read-only history) · the configurable logistics assignment lead and deadline in §2.1 · the record-on-behalf policy · the contact lead days (reads the shared `chase` setting, one home) · the payment-clearance read rule and DO availability, both read-only mirrors of Payment's clock and the DO gate · result/goods/service proof requirements governed by §6.1 (required successful-delivery evidence is policy, never a disable switch) · the optional customer-agreed delivery periods in §5 · the supported delivery services |
| `Message Templates` | WhatsApp, email and copy-message templates per purpose, versioned, one Default per purpose, the Payment template-library grammar |
| `Access` | which People hold Delivery capabilities; a link to `Settings → Staff & Duties`, never a copy |

**Current governed calendars (owner ruling 2026-09-01):** TEOW picks up from KL on Monday,
Wednesday and Friday, delivers to Melaka on Monday, Wednesday and Friday and to JB on Tuesday,
Thursday and Saturday. TT picks up from KL on Wednesday, delivers to JB only, and may charge extra
for Pontian, Kota Tinggi, Kulai Tesco and Sedenak. §5.3's backward calculation reads these
calendars; assigning such a partner raises the dated Warehouse and Purchasing Work computed from
them. Staff never memorise a pickup weekday.

**Outstation carrier handover buffer — OWNER-APPROVED TARGET / NOT BUILT, Jess 2026-10-09.**
For the current outstation planning check, handing goods to the relevant carrier before the
customer date meets the owner-defined handover deadline; no additional buffer is required.
Every carrier defaults to 0 buffer working days. Future `Settings → Outstation routes` may set
the buffer per carrier: EU = 2 would require handover to EU at least two applicable working days
before the customer date; a later handover shows the amber deadline risk. This is handover
timeliness, not evidence of final customer delivery or a promise that final arrival is on time.
Preserve the final-arrival fact separately. This current check replaces the prior requirement
for a proven final-arrival estimate when judging this handover deadline; unknown final arrival
still cannot be presented as confirmed delivery. The exact working calendar, same-day handling
at zero, change authority and effective treatment are not decided. Do not guess them.
The Settings screen and runtime remain unverified/not built; permission to use the current
default does not mean a hardcoded value or Task engine has been implemented.

**Equal-cost logistics suggestion — OWNER-APPROVED TARGET / NOT BUILT, Jess 2026-10-09.**
In the Johor TEOW/TT cost-comparison discussion, Jess selected A: when eligible logistics
options have the same complete total cost and can meet the customer delivery date, recommend
the option with the earlier evidenced customer delivery date. This is a suggestion tie-break,
not automatic booking, assignment or permission to replace an existing booking. Pickup date
alone does not establish customer delivery date; unknown charges or delivery dates cannot prove
an equal-cost or earlier-delivery comparison. This scoped approval does not approve the whole
pasted Ops Rules proposal, a new pricing engine, Settings editor or deployment. No configurable
override, change authority or retrospective application was decided. Runtime acceptance remains owed.

**Partner contact is company master data**, stored and read through the partner record and never
printed on a calendar card. Payment reads the customer-facing partner number from here. The
numbers are entered by a manager in this surface, never typed into code.

Per-DO dates, partner, ETA, single-event handling, personal Columns and personal Saved Views are
not Settings. Historical objects retain the rule and version in force when their event occurred.
Delivery Settings stores only the `delivery_charge_approver` Duty key used by its approval action.
Routine customer Delivery ownership reads the Sales Order PIC; `delivery_duty` serves the
explicit no-PIC fallback and no-Sales-Order display transport coordination (§13.1), through
`Settings → Staff & Duties`.

### 11.0 · Confirmed Settings and work reconciliation — 9 Oct 2026

This update consolidates existing owner rulings, not a new action/approval model. §2.1's assignment opening and its three-Delivery-working-day deadline remain different facts. Logistics owns customer scheduling (§5.2); authorised Operations may record evidenced replies or act in the defined exceptions. There is no new routine D−1 customer call or third-chase Jess escalation. Payment owns collection admission/lead days, its formal responsibility ledger → effective personal SO PIC → unassigned resolver, and its independently blocking Finance hold. Delivery's PIC rule owns routine Delivery work, not every money action.

Workspace owns current qualified assignment, lunch, leave, checks and monthly PO/GRN coordination. Ordinary authorised helpers record the actual actor without claiming work first or replacing its accountable owner. Warehouse working hours/receiving/collection/holidays are Warehouse-owned, not Office defaults. System DO issue, Warehouse handover, Logistics receipt, customer result and proof acceptance remain separate facts; none closes remaining quantities or unresolved proof automatically.

**Courier accessories — owner 8 Oct, approved default; runtime unverified:** pillows and mattress protectors sent separately go to Warehouse. Warehouse packs and hands quantities to courier; the order's Operation owner arranges and follows up. Default dispatch target is three working days after Warehouse confirms received, checked and packable; exact dispatch calendar remains to verify. The authorised setting can change later under its effective-rule contract. Record each batch's quantity, tracking and evidence, leaving all undispatched quantities open. Warehouse workload is not a silently extended deadline or a made-up daily capacity. Full dispatch completes the dispatch obligation; customer receipt is a separate outcome. This policy does not force every accessory to use courier instead of its ordered delivery route.

**Authenticated 9 Oct observation, not approval/build proof:** twelve logistics companies were listed; 64 of 72 company subpages were inspected. TSDD services/access and all six TT subpages remained unverified after the browser failed. Unconfigured customer-facing numbers, coverage, schedules or templates are not proof that related database records are absent. Do not invent them or replace the approved assignment target with an unconfigured screen. The confirmed company/source facts and scope1 status/date readers in §15.1 retain their narrow build evidence; no full end-to-end completion is implied.

### 11.1 · Settings convergence and customer-period rules

**RESOLVED FROM AUTHORITY / APPROVED TARGET, NOT VERIFIED BUILT — 2026-09-30.** Keep the
four Settings sections above. Sites owns transit-point identity; Staff & Duties owns staff
assignment; Payment owns its clock and money rule. Delivery consumes those facts. Logistics
customer contact is fixed under §5.2. Required proof cannot be disabled (§6.1). Driver and vehicle
templates supply known trip facts, ~~not live lorry tracking~~ (OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): an own-fleet lorry's
position is recorded by a tracker or driver app and shown on Live Map, §15.3). Company schedules feed §5.3's backward
calculation; assignment timing follows §2.1, separately from contact and booking deadlines.
The carried-forward owner ruling permits an optional morning, afternoon, any-time or specifically
agreed window. An empty period is not an explicit any-time agreement. No precise appointment is
invented. These business concepts do not admit unreviewed new screen labels into COPY-STANDARD.

**MEASURED SOURCE / NOT PRODUCTION VERIFICATION — 2026-09-30.**
`DeliverySettings.tsx` now renders fixed Logistics contact and success-proof policy, with the
approved company headings; independently typed handover points still await Sites convergence.
The failure-photo requirement remains configurable. The shared
`DELIVERY_TIME_SLOTS` list hardcodes morning 09:00–12:00, afternoon 12:00–15:00, late afternoon,
evening and anytime. This source is implementation evidence, not approval of those clock ranges.

**CUSTOMER-PERIOD MEANING — OWNER-APPROVED / LOCKED 2026-09-30; TARGET / NOT BUILT.**
Delivery Rules maintains effective-dated standard morning/afternoon ranges. Each delivery retains
the range actually agreed with its customer and the applicable definition/version; an explicitly
agreed customer-specific window takes precedence for that delivery. Changing a Settings definition
does not rewrite an existing agreement. Until a range has been configured and actually agreed,
never convert a period name into clock times. No initial clock boundaries are approved by this
ruling; the hardcoded source examples above are not defaults to adopt.

A date-only booking remains valid. **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): on a Trip every stop has a time slot, the Houzs way (Houzs `Trips.tsx`): the Trips page flags a stop with `No time slot`, `Fill time slots` gives each one a slot, and a stop cannot be saved without one. A booking that is not on a trip may still be date-only. BUILT on branch `feat/delivery-planning-houzs-way`, migration 0723 NOT APPLIED.** Empty means no period recorded, not explicit any-time consent.
Explicit any-time agreement still respects site access and working hours. ETA remains a separate
estimate; an evidenced breach of the actual agreed range follows §5.2's Operation-owned customer
exception. Customer messages, Monitor, Work and reporting consume that delivery's recorded
agreement rather than reinterpret it using today's Settings. A period definition alone is not
proof of a customer's agreement or of an actual arrival time.

This adds central setup work in exchange for consistent promises and exception handling. Review
boundary: if evidenced logistics or regional agreements use materially different definitions,
review the standard's scope instead of silently assigning a misleading range. Existing specific
customer windows remain expressible. Screen labels still follow COPY-STANDARD; this business
approval does not authorise application implementation in this PLAN chat.

### 11.2 · Service capability, logistics cost and customer money

**RESOLVED FROM AUTHORITY — Payment §9, Sales Orders' one-total rule, Delivery §§1 and 6.1;
converged 2026-09-30. No new pricing policy or implementation approval.**
`Services & charges` describes what a Logistics company supports and its charge information.
Company support is not an order for that service, evidence that it was performed, or authority to
charge the customer. Sales Orders owns the ordered service; Delivery records the actual service
and its evidence. A service already included in the order total is counted once, never levied
again from a Delivery summary.

Delivery Operations records the company, destination, floor, quantity, carry-up, dismantling,
disposal/take-out and actual service evidence. Operation may upload the company's actual cost
after service and negotiate disputed company costs. Normal delivery does not wait for a quote or
price; only an exceptional extra service explicitly requiring a quote gains that step. A company
cost is not automatically a customer charge. Finance/Commercial owns customer-charge calculation,
approval and correction; confirmed charges flow to Payment for invoice/collection. Delivery
Settings does not become a customer-price calculator or a second payment ledger.

**MEASURED SOURCE / NOT VERIFIED LIVE — 2026-09-30.** The existing Settings form stores company
service flags and free-text charge lines; this does not establish structured pricing, a verified
charge calculation or a customer billing integration. The shape of any richer cost reference
remains unapproved; do not infer new pricing rules or build a rate engine from these text lines.

## 12 · Reports

Central Reports owns Delivery Commitment Performance, First Delivery Success, Failed Delivery
Analysis, Logistics Performance, Warehouse Performance, Delivery Proof Control, Schedule
and Capacity, Customer Contact Performance, Return-to-Warehouse Control and Exception Ageing.

Every measure declares source fact, date basis, coverage and drill-through. Actual-delivery
reporting uses §6's recorded date and only a reliably recorded exact time. Upload/review timestamps
never stand in for the delivery event. Records without exact time cannot establish minute-level
punctuality; report that coverage separately rather than inventing a time. First-delivery success
counts only actual delivery events. NETS has no acceptance-speed measure because NETS is
responsible without Accept; its contact and confirmation timeliness, `Cannot Deliver` rate, result
timeliness and proof are measured instead. Warehouse and Logistics performance stay separate even
when both are NETS. Observed reason and reviewed root cause stay separate. A rate with too few
records is not printed. Old events enter historical measures only.

**Built (【DELIVERY】 CARD 17, 2026-09-13).** `Reports → Delivery` (`/operation?tab=delivery-report`,
`apps/web/src/pages/operation/OperationDeliveryReport.tsx`; the arithmetic in `delivery-report.ts`)
prints the ten listings from the SAME reads Monitor and the Delivery Orders register run — the
register rows through `buildDoRegisterRow`, today's facts through `buildDeliveryMonitorCards` and
`isExceptionCard` — so a report figure and a register can never disagree (Law D). It stores nothing;
every row is a door (the Delivery Order object, the Monitor row, the Monitor day, the Inbound
arrival); each listing opens with its source fact, date basis and coverage sentence; a rate below
five records reads `Rate withheld · fewer than 5 records`; an unreadable read prints `Not
available`; Excel export writes one sheet per listing. The Cannot Deliver records (0417) reach the
report through the arrangements read (`cannotDeliver`, absent when unreadable). The words are in
`docs/COPY-STANDARD.md` (Reports → Delivery words). A Journey leg before the last is a warehouse
trip: Commitment, First Delivery, Proof Control and `Logistics Performance` count
customer-leg results only and say so in their coverage sentence (Card 20, 2026-09-13).

## 13 · Owners, permissions and the external boundary

### 13.1 · The owner rule

**OWNER-APPROVED / LOCKED 2026-09-17.** Every routine Delivery action belongs to the Sales
Order's PIC: the individual Operation person recorded in `ops_order_control.assigned_staff` when
the order enters Operations. That person owns the order's work from arrival through logistics
assignment, customer/partner booking, delivery result, proof, Failed Delivery recovery, loan
collection and ordinary money follow-up. Delivery owns and writes the Delivery facts; the PIC owns
the human action. There is no second Delivery-local assignment or owner list.

**STAFF HELP AND ASSIGNMENT — OWNER RULING 2026-09-29 / APPROVED TARGET / NOT BUILT.**
The shared Work Engine determines `Assigned to`, initially from the Sales Order PIC. Its recorded
assignment movements, including the two Settings checkpoints (Workspace §§3–4.4), change current
responsibility for unfinished work without rewriting the Sales Order PIC. Staff UI shows the
current assignment and actual `Updated by` / `Completed by`; it has no normal/acting/cover labels.
Any active authorised Operation person can record replies, update permitted Delivery facts, upload
evidence and resolve urgent ordinary work without reassigning it first. The displayed person is
not a write-access gate. Record the opening assignment, subsequent assignment changes, actual
updater/completer, date/time and whether the result came from Workspace or Delivery Monitor.
Both doors use the same source writer and completion fact, so the action completes once everywhere.
Failed saves do not complete Work. Helping never silently changes assignment or another person's
past evidence. Approval, amendment/void, Warehouse and external-partner boundaries remain separate.

For customer-order work, Delivery Duty is not the routine owner. It is used when the Sales Order has no PIC so
the action is not lost: the row stays visible under `Delivery Duty` and prints **`Nobody assigned to
this order`** over **`Manager assigns in Settings → Staff & Duties`** (owner ruling 2026-09-26: the
system deals every order to a person, so an unassigned order is a system error and only a manager can
add a person or assign the order; the line names the manager's door, never a Duty to fill —
`Nobody holds Delivery Duty.` / `Set the holder …` are retired here. The ruling's original door
`Sales Orders → Team` does not exist on the current register; Staff & Duties is the manager's current
door, with `Manage staff` to People per Workspace §4. Code and door gaps: §15.1). Once a PIC exists, every open
and future routine Delivery action resolves through that PIC and the recorded Work assignment movements. Governed delivery-charge
exceptions continue to route to `delivery_charge_approver`. Corrections of saved facts,
exceptional proof and refusal closure without an approved action definition enter no engine and
remain named in §15.1.

This replaces the 2026-09-13 routine Delivery Duty ruling. The PIC sweep shares orders between
Shasha and Yu Jun at roughly 50/50; the former single-Duty rule left 101 routine Delivery actions
unowned in production.

**DISPLAY TRANSPORT WITHOUT A SALES ORDER — APPROVED TARGET / NOT BUILT; Jess,
2026-09-28.** Delivery Duty coordinates transport company, contacts and movement dates for a
Showroom display arrangement without a Sales Order (Purchasing MASTER §9.13). Resolve the active
holder and cover through Workspace; do not create a customer order or reuse an unrelated order's
PIC. Supplier commitments/documents remain with PO Duty; Stock owns Site-to-Site Transfer and
custody, and actual handlers/receivers own physical evidence. Duty coordination neither completes
those facts nor grants their permissions. Missing holder or date remains explicit. Existing
customer-order routing remains PIC-first. Detailed Work admission and non-customer journey
presentation still need their governing contracts before implementation.

### 13.2 · Permissions

Permissions separate view, record, record-on-behalf, review, correct, approve, configure and
export.

- Any active Operation person authorised for the action may arrange, proxy-record, upload replies, assign after
  `Cannot Deliver`, record results and proof on behalf of a partner, review proof and manage
  problems. Nobody issues the DO by hand and nobody may impersonate Warehouse or rewrite results.
- Warehouse roles see and record only preparation, handover and returns for their Warehouse.
- The NETS Logistics role sees only assigned deliveries and minimum customer and handling data; it
  may arrange, update ETA, record departure, results and proof, and use `Cannot Deliver`. It never
  sees money, other Partners or commercial terms and cannot reassign. While the gate holds it
  sees `Hold delivery` and nothing more (owner ruling 2026-09-25, §3); the external link prints
  the same one line.
- Sales, Finance and Service read the facts relevant to their ownership and act only in their own
  module.
- AL, TT, TEOW, EU, SSY, HOUZS and other no-Portal partners answer through their external link
  (§5.5) as a company-level actor — Save scheduled delivery · Ask for another date · Cannot
  deliver, nothing else — or are represented through truthful Operation proxy records with actual
  reply or report evidence. Only Operation or the Principal creates or revokes a link.

WhatsApp and email preparation records target and content but never confirms a business fact. A
phone record states that a person recorded a call; governed high-risk facts may require additional
proof. Every uploaded file names the event it proves.

Future Partner APIs use authenticated Partner scope, assignment checks, idempotency, original
external reference, received time, governed state transitions, proof rules and append-only audit.
They call the same business actions and never write a derived status directly.

### 13.3 · Warehouse schedule and partner projection — controller lock 2026-09-01

**Warehouse Schedule is shared dated goods visibility, not Work.** It may read Delivery facts but
must not become a local queue, invent an owner or action, or write an arrangement, date, handover
or proof. The stable read contract is one row per assigned exact Unit and Delivery scope
`(order_id, leg)`, carrying only the permanent Carres Unit ID; the exact collection appointment as
**Customer delivery pickup** on its real Warehouse event date; **Operations ready by**, derived one
Office working day before pickup; actual collection and actual customer arrival from their
append-only event timestamps; the assigned Logistics, DO number and source Sales Order; and
admitted evidence with doors to the exact scope, DO and source order. The read feed is
`/api/operation/delivery-arrangements/warehouse-schedule`. A Journey leg joins the feed once it
carries its own document (0491), whose 0424 scope names the exact Units; a leg with no document
is absence, never an invented row.

The same feed admits a Warehouse login only when its token is bound to a Warehouse and keeps only
that Warehouse's Units. The Logistics boundary is the same projection narrowed by
authenticated assignment: a Partner sees only its assigned rows and only the admitted fields.

**THE CHASE CARRIES THE ANSWER DOOR — owner ruling 2026-09-24, cross-module law in
`../ERP-ARCHITECTURE.md` §6.4.** For Delivery: every remind/chase message to a Logistics Partner
links to that Partner's Logistics Work at the named rows, and the Partner's answers are this
MASTER's existing arrangement writes. NETS is the first Partner.
Visible Stock may say **On the way** only after the pickup carries confirmed collection evidence
and before confirmed arrival; Stock owns the custody word and Delivery never writes it. **DO No**
means an outbound customer Delivery Order; inbound receiving stays under its PO/CO source.

## 14 · Journeys, Loan, current versus intentional future

### 14.1 · Journeys

**Outstation release — owner ruling 2026-09-24 (APPROVED TARGET / NOT BUILT; cross-module law
`../ERP-ARCHITECTURE.md` §6.5).** Before an outstation first leg leaves Carres Klang, Operation
sends the prepared customer WhatsApp (delivery date, balance, payment link, storage charge on a
later delay) and records the customer's reply with proof. Without that confirmation Delivery
refuses the first-leg handover. The payment deadline is Payment's outstation timing row.

**Transit points are the Logistics company's, and a move through one is a Journey (owner correction
2026-09-25, Stock §5).** `AL Sungai Buloh`, `HOUZS Balakong` and the future `HOUZS Penang` are transit
points of companies Carres assigns, not Carres warehouses. A customer's goods moving through one
ride a Delivery Journey leg with its own DO scope, handover and arrival — never a Stock Transfer.
Inventory prints only the two events, OUT at origin (`Ship Date · Pickup By {company} · Delivery
Location`) and IN at the transit point; nobody records the road.

**Singapore — owner ruling 2026-10-06 (Jess: "eu is 2nd leg to send to singapore … eu is jb, then
eu send to singapore").** A Singapore address creates two arrangement rows from the day the order
arrives. Leg 1 `Klang WH → EU (JB)`: TT or TEOW is recommended by complete applicable cost and
evidenced arrival feasibility under the 2026-10-09 ruling below; the assigned company carries the goods from
Kuala Lumpur to EU at Johor Bahru. Leg 2 `EU (JB) → Singapore customer`: EU delivers to the
customer in Singapore. EU is the Logistics company of the second leg and the JB handover point; it
is never a supplier collector and never a Carres warehouse. Each leg keeps its own Logistics,
dates, DO, handover, `Who has it` fact and result; leg 1's company is chosen per order and is not
fixed to EU. Leg 1 completion means the goods reached EU at JB, never that the customer received
them. The route prints without a `Leg` word; the leg number rides the URL only.

**Singapore supply route and Purchasing listing — OWNER-APPROVED TARGET / NOT BUILT,
Jess 2026-10-09 (A).** The complete supply journey has three stages: supplier → Carres Klang
Warehouse; TT/TEOW → EU's JB warehouse; EU → Singapore customer. The first stage is Purchasing/
Receiving supply, not a third customer Delivery arrangement or an invented warehouse receipt.
Compare TT/TEOW's complete applicable KL → JB charges and evidenced onward feasibility; suggest
the cheaper feasible option, using the equal-cost tie-break in §11. Unknown delivery dates or
charges do not prove feasibility or cheapness. EU is the primary JB → customer carrier, not a
routine EU/SSY price competition. Only when EU cannot meet the date or is full may SSY be used
as backup; verify SSY acceptance and its actual JB handover destination before rerouting. Do not
send to EU's warehouse and silently assume SSY will collect there. Future carriers may be added;
this does not authorise access rollout or a new Settings editor.

Purchasing's listing shows the current stage/actual waiting fact and final expected customer
arrival; its hover disclosure shows all three stages and their own dates. Completed stages require
actual source evidence; estimates remain estimates, and an unknown final date stays unknown.
The owner's example dates are illustrative, not measured order data. This approval covers the
listing design and business scope, not application build or deployment readiness.

**EU rate authority — owner-confirmed 2026-10-09 / runtime unverified.** Owner supplied
`/Users/chaichiewlim/Downloads/CARRES_Proposed_EU_Delivery_Rate.pdf` as the final base rate:
SO below RM1,500: RM225 minimum; RM1,500 through RM2,490 inclusive: actual SO amount × 15%;
above RM2,490: mattress OR bedframe 3'/3.5' RM340, 5'/6' RM380; mattress + bedframe
3'/3.5' RM380/set, 5'/6' RM430/set; same-house additional mattress or bedframe RM100/item.
This supersedes the old EU 15%/16% threshold base-rate calculation only. Owner explicitly retains
the old disposal charges: downstairs legal disposal with customer present SGD30/item or
SGD60/bed-and-mattress set; disposal elsewhere estimated SGD70/item or SGD110/set, confirmed
by area/item. Source: `Logistic Pricing 6 Oct (2).xlsx`, G8–G9. Unspecified sofa/base cases,
taxes, mixed-item treatment and cross-currency conversion remain unresolved; do not invent totals.

**East Malaysia (owner approval 2026-09-01).** A Sabah or Sarawak order travels through HOUZS:
Carres hands the goods to HOUZS with exact-Unit handover facts and proof, and HOUZS owns the
onward journey and the customer contact. Carres' governed facts end at the HOUZS handover and the
arrival proof HOUZS returns. Falsifier: an actual East Malaysia delivery carried by another
partner, or Carres contacting the East Malaysia customer directly.

**New Diglant Subscription scope — owner clarification, 2026-09-22.** The initial storage
ruling lives in `../rental/MASTER.md` §4 and §5.8: completed mattresses stay at Diglant Klang;
Carres arranges Logistics pickup. Jess explicitly selects NETS for short-term Klang Valley
delivery in this new programme as well as its legacy work. This is not nationwide coverage.
Other regions' partners, capacity and rates remain to be established; the legacy HOUZS route is
not automatically an appointment for Diglant. The 100/200/500 monthly KPI scenarios are not actual
or guaranteed volume; regional actual demand informs later partner selection and volume/rate
negotiation. Jess confirmed the reporting target: regional actual volume, weekly consolidated
pickup quantity/frequency, complete transport cost per mattress delivered, and waiting/delay/damage/
redelivery performance (APPROVED TARGET / NOT BUILT). Rental §5.8 owns this planning/report scope;
Delivery remains owner of its physical evidence. Preserve the legacy rules above.
Reuse Delivery's Unit evidence and route-planning ownership without inventing a Carres warehouse
receipt or claiming the factory-origin route is built. The approximately 3–6 month business review
is not an automatic move into Carres storage.

**Subscription service-start witness — OWNER-APPROVED TARGET / NOT BUILT, 2026-09-23.**
Rental §5.9 owns service activation after actual customer receipt and acceptance of its proof.
Factory pickup or an intermediate partner arrival is not that event. Delivery owns the receipt
and proof; Subscription reads them without a second completion writer. Upgrade old-Unit recovery
and new-Unit delivery, and termination versus physical recovery, retain separate results. This
confirmation does not alter billing rules, DO release gates or claim the full route is built.

### 14.2 · Loan

Loan is conditional and appears only when a real stock delay and a customer decision create the
need. Carres Operation offers the loan and records the customer's answer on the Sales Order; the
offer, acceptance or rejection is a record in Orders beside `ops_sofa_loans`. Logistics never
makes the commercial offer. Warehouse prepares the exact Loan Unit through Outbound; Delivery
transports it and collects it back on the delivery day; the recovered Unit goes to inspection,
never straight to Ready Stock. Order Route holds the whole loan history; Monitor prints only the
current loan line in panel 4 and the `Collect the loan item` Work on the day. A loan never blocks
a Delivery Order. **The offer record is BUILT (Card 15, migration 0492):** `ops_loan_offers` on
the Sales Order — `offered · accepted · declined`, append-only, through the one Orders door
`sales_order_loan_offer_record` (an answer answers an OPEN offer; a decline says why); the Sales
Order drawer's Loan panel offers and records the answer; Order Route prints the current state
(`Loan offered · …` / `Customer accepted the loan · …`) until the item is out, then the loan row
itself; Monitor panel 4 and the DO object print `Loan {Unit ID} · collect back on delivery day`
per loan Unit out.

### 14.3 · Current versus intentional future

**CURRENT:** NETS is the Klang Valley default and main partner; the partner contacts the customer
or Operation records on its behalf; other partners are assigned manually and proxy-recorded;
partner and date grouping is a derived schedule.

**NOT CURRENT OPERATING TRUTH:** customer self-scheduling, Carres central customer scheduling,
automatic partner allocation, routine multi-partner Klang Valley operation, route optimisation,
~~formal lorry or dispatch run,~~ loading manifest, ~~ordered stops or per-trip cost~~. **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): a Trip (one day + one own lorry or Logistics company, ordered stops, a time slot per stop) and Auto-schedule (dates proposed by region and deliveries a day, written when staff confirm) are current. The trip rides the existing arrangement row (`planned_date`, `stop_seq`, `time_slot`); no second trip model. BUILT on branch `feat/delivery-planning-houzs-way`, migration 0723 NOT APPLIED. For Carres' own lorries a lorry run (one lorry, one day), its ordered stops and its revenue per trip are current operating truth too (§15.3, migration 0724).** The model is
partner-neutral, so Carres can later assign any partner and enable customer confirmation, Portal
or API without replacing the DO, history or proof model. A first-class dispatch run is admitted
only when a real vehicle-level fact exists.

## 15 · UI dictionary, intentional rejects and closure

| Do not use in employee Delivery UI | Governed wording |
|---|---|
| Release · Issue · Approve | the SYSTEM issues the Delivery Order; office staff use `New Delivery Order` or `Request Delivery Order`. **OVERTURNED 2026-10-22 by Weisiang (Mr Lim): office staff may open a Delivery Order from SO lines (Houzs way). Jess's earlier rule kept below for history.** Jess's earlier row: "Release · Issue · Approve · New DO → the SYSTEM issues the Delivery Order; `Request Delivery Order` is the one manual door" |
| Attempt · Create Delivery Visit | `Record Delivery Result` · `Delivery History` |
| Not Delivered | `Failed Delivery` |
| Contact Customer · Follow Up | the exact contact purpose |
| Carrier · Logistic · Delivery partner | `Logistics`, and the actual company name |
| Accept for the default assignment | `Assigned to NETS` |
| Reject button | `Cannot Deliver` |
| POD | `Delivery Proof` or the concrete proof name |
| Today · Tomorrow | the actual weekday and date |
| Waiting for customer date · Delivery confirmed · Waiting for warehouse · Ready for handover · Out for delivery · Created, on Monitor | the §8.4 status words |
| Paid in full · Payment pending · Needs attention, on Monitor | `Paid` · `Hold delivery` over `RM {amount} unpaid` · a specific fact word |
| Do not deliver · still to collect · Finance is holding this delivery · Payment blocked · Money in full | `Hold delivery` over `RM {amount} unpaid` or `Finance hold · {reason}`; the gate's met word is `Paid` (owner ruling 2026-09-25, §3) |
| Open Sales Order to change, inside the brief | `View Sales Order` (read-only, in place); the row's `SO No` opens the order to change |
| Logistics Partners · Partner details · Warehouses & handover points · Confirmed date · Time window · Save Delivery Arrangement · `Saved. Carres can see your scheduled delivery.` | `Logistics` · `Company details` · `Transit points` · `Scheduled date` · `Scheduled time (optional)` · `Save delivery date` · `Saved. Carres has your delivery date.` (owner ruling 2026-09-26, segment 4) |
| Delivery exception · DO date · `Open {record} →` · `No delivery result recorded yet — evidence binds to the delivery it proves.` · `No signed document yet` · `No delivery photo yet` · `Upload signed Delivery Order` (queue and button) · the long register empty sentence | `Partially Delivered` / `Failed Delivery` on line 1 · `DO Date` · the record's number or name · `No delivery result yet.` · `No signed DO yet` · `No photo yet` · `Upload signed DO` · `No delivery orders yet.` over `The system issues one when goods, logistics, date and money are ready.` (owner ruling 2026-09-25, segment 3) |
| Call customer · Stock risk · Logistics details incomplete · DO not released · Open DO · Show delivery brief · `{n} deliveries need a confirmed date.` · Open No confirmed date | `Get delivery date from {partner}` / `… from customer` · `Goods not ready` · `Driver and vehicle not recorded` · (nothing — the reason prints) · the DO number · `See delivery details` · `No delivery scheduled this week.` over the link `{n} orders still need a delivery date.` (owner ruling 2026-09-25) |
| Ready at Carres Klang Warehouse | `Ready` in Status and `Carres Klang` in Location |
| Edit Delivery · Save Delivery | `Update date and time` · `Save scheduled delivery`; the other panel acts by their own names |
| `Call {partner} — confirm delivery date` | `Call NETS` over `Confirm the delivery date` |
| Alert · Attention · Checklist · Due · Next Action · Priority, as Monitor columns | none; the three checks live in their columns |

**OVERTURNED 2026-10-22 by Weisiang (Mr Lim): office staff may open a Delivery Order from SO lines (Houzs way). Jess's earlier rule kept below for history.** `New DO` leaves this list; `New Delivery Order` is the register's door.
**Intentional rejects:** a ~~New DO,~~ Issue, Release or Approve control; a new payment exception
door; a Delivery dashboard, ~~Fleet, Trips, Regions, Schedule,~~ Exceptions, Partners, Report or
Delivery Returns destination; a copy of an arrangement; route optimisation, ~~dispatch runs~~ or
loading manifests (**OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): Trips, Regions, Delivery Planning, DP Orders and Auto-schedule are built; the four own-fleet pages of §15.3 are admitted; a Trip is the dispatch run.**); customer self-scheduling; a second quantity, stock, duty, calendar or owner
truth; `Waiting for customer reply` inferred from silence; a Loan on every order; relative dates;
emoji, ticks, checkmarks, warning marks or progress icons inside a status fact; a generic attention
label; a checklist column; ~~a Delivery-local roster~~ (OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): own-fleet crew per lorry per
day is kept, §15.3); an Operations Superuser fallback owner; a fake
tab strip on the DO object; a separate Edit Delivery page.

### 15.1 · Approved-target gaps and measured implementation limits

The approved model is persisted here; the runtime lags it. These are named so that no build reads
their absence as a design blind spot:

| Gap | Where it lives today |
|---|---|
| the Edit Delivery page retirement and the relocated writes | `apps/web/src/pages/operation/EditDelivery.tsx`, `apps/api/src/routes/operation/delivery-arrangements.ts` |
| the append-only Correction of saved delivery facts (§6.1) | a new migration under the governed apply path |
| Payment's §6 written request filed from a later-date save (the storage-terms acknowledgement is not among the ruled edit-state fields) | `docs/payment/MASTER.md` §6, `payment_delivery_date_requests` |
| Driver-phone storage and immutable template identity remain absent; name/plate template selection is implemented, with release state in §16 | `ops_delivery_arrangements`, `partner_drivers`, `partner_fleet` |
| Independent split-trip arrangement, earlier-leg arrival enforcement and one scheduled-date writer remain incomplete | Orders §0.0 A2 records these gaps. Split-trip mint already exists in `delivery-order-issue.ts` through `delivery_trip_document_mint`; do not invent a second issuing engine or claim the whole capability is absent |
| Delivery reports exist; convergence with newly approved timing, agreement and proof rules still needs validation | `OperationDeliveryReport.tsx` and §12; this pass is source inspection, not a new production verification |
| **`Hold delivery` on Delivery's own surfaces — BUILT 2026-10-06, PR #1947 (production record in §16; owner walk owed).** Monitor `Payment` column: `Hold delivery` over `RM {amount} unpaid` or `Finance hold · {reason}` (several open: `Finance hold · {n} reasons`), `Paid`, `No price yet`, pre-closure `Collect RM {amount}` over `Cash on delivery`; the register cell, Search, Export, the filter value and the schedule card's readiness line read `monitorPaymentOf`, the retired keys are deleted, no door added; the operation list read carries `order_finance_exceptions(status, reason)`. ONE Finance line spelling, shared `financeHoldLineOf`, read by Monitor, the Order Route and the DO object's Exceptions (now `Hold delivery · Finance hold · {reason}`, COPY Card 16). NETS arrange page and external link: the server sends `holdDelivery` (a Scheduled delivery exists through `scheduledDeliveryOf` AND `deliveryMoneyHolds` over the gate's own figure, `bookingMoneyOf` extracted from `loadBookingContext`); the page prints `Hold delivery` alone; no money field and no reason in either response (tested by exact key set); one batched read for every card. NETS words `Scheduled date` · `Scheduled time (optional)` · `ETA (optional)` · `Save delivery date`; link save results in the 2026-09-26 words. **Still open, by owner:** Payment Monitor row and collection workspace (Payment lane, `PaymentMonitor.tsx`); Warehouse Schedule row and Outbound `Hold delivery` over `Payment incomplete` · `Do not pack` (Warehouse lane, `delivery-warehouse-schedule.ts`); the Work Logistics card and Order Route already print the words. **Named limit (measured 2026-10-06):** Monitor's `RM {amount} unpaid` and its red tone read `moneyOfOrder` (goods money only, no keyed balance, no storage paper), while the DO gate also blocks on unpaid storage papers (0441, Payment §2 `Pay before delivery`, owner ruling 2026-10-06): a goods-paid order with an unpaid storage paper prints `Paid` on Monitor while NETS and the link print `Hold delivery`. The fix is Monitor reading Payment's `Pay before delivery` figure once Payment builds it. The NETS page's remaining COPY words (`Reference` · `Area` · `Requested delivery` for `Customer asked` · `Result` · `Reply screenshot` · `Cannot deliver` casing) are not built | `delivery-monitor.ts` (`moneyOfOrder`), `PartnerArrangePage.tsx`, `PaymentMonitor.tsx`, `delivery-warehouse-schedule.ts` |
| `View Sales Order` in panel 1 of the brief, replacing `Open Sales Order to change` (§8.5) | `DeliveryBrief.tsx`, the governed SO renderer |
| **ONE status function and ONE label function — BUILT 2026-10-05, DEPLOYED PR #1935 `f1bb6005` (Delivery scope 1 · one status ladder; production record in §16; owner walk owed).** Measured 2026-09-25: the register printed the 2026-09-13 spellings while the schedule card printed the §8.4 words through a second function. Now `deliveryWorkStatusOf` returns the §8.4 words itself and `deliveryWorkStatusLabelOf(kind, {partner, stop})` is the only label function: the register column, the `DELIVERY STATUS` dropdown (one option per printed word, 17 rungs, role words `logistics` · `warehouse`), the schedule card, the phone card (the same status cell component as the register), the Order Route DELIVER node and Reports → Delivery all read it. The relabeller `deliveryJourneyProgressFromStatus`, the local `legWorkStatusOf` (a leg without a DO now translates its stop record into facts) and the `confirm_time` rung are deleted; a stored `?status=confirm_time` opens `Scheduled`. `Order details incomplete` prints the missing fact on line two and carries the contact deadline as the cell's title, accessible name, Search and Export. One delivery-day reader (`scheduledDeliveryOf` / `customerLegDeliveryOf`: live DO → arrangement → confirmed booking, customer leg) serves Monitor, the Work feed, the rail Calendar and Payment's collection clock; one assignment reader (`assignedLogisticsIdOf`) makes the Work feed name and assign the company from Delivery's arrangement. Consequences stated, not hidden: a carrier's provisional `logistic_eta` no longer puts an order on the rail Calendar (the one reader counts scheduled days only, §10); `Arrived at {stop}` carries the stop on line one, so its line two stays empty rather than printing the stop twice. Tests: §8.4 table test over every row; source scans that fail on a second label path, a journey word spelled outside the ladder file, or a retired word; Work-feed tests that fail on the previous `work.ts`. | `packages/shared/src/delivery-work-status.ts`, `packages/shared/src/delivery-calendar.ts`, `apps/web/src/pages/operation/delivery-work.ts`, `delivery-monitor.ts`, `OperationDelivery.tsx`, `apps/api/src/routes/operation/work.ts`, `components/rail/CalendarPanel.tsx` |
| Still open after scope 1, named so no build reads them as done: the §2.1 assignment deadline on `Assign logistics` line two (prints nothing until §2.1's configured lead is built); the calendar card footer `Open DO` / `Edit Delivery` and the `Show delivery brief` disclosure (§8.2 doors ruling 2026-09-25); `Why is the logistics partner changing?` in Logistics Details (COPY governs no replacement yet); the reason library's catch-all label `Delivery failed` (`delivery_failed`), which can print under `Failed Delivery` (no governed replacement) | `delivery-monitor.ts` (`MONITOR_COPY`), `OperationDelivery.tsx` (`MonitorCard`), `DeliveryBrief.tsx`, `packages/shared/src/delivery-reasons.ts` |
| the Delivery Orders register's date-first pair `DO Date · DO No` (§8.7, UI §6.7) | `DeliveryOrdersRegister.tsx` (`stickyIdentity` → `leadingColumns`) |
| the Delivery Order brief inside the register row and the two-column DO object (§8.7, §9, owner ruling 2026-09-26) | `DeliveryOrdersRegister.tsx` (`DoExpansion`), `DeliveryOrderPage.tsx`; the acts reuse `DeliveryResultAction`, `WarehouseHandoverBlock`, `DeliveryEvidencePanel` |
| the POS required-facts gate for address, state, building type, floor, lift and access | **BUILT 2026-09-13 (Delivery Card 18)** — `createOrderInputSchema`, `rawCreateOrderInputSchema`, the POS wizard and the office create door refuse the facts with one wording; `Order details incomplete` now names legacy rows only |
| **DONE — Payment PR #1950.** `Nobody assigned to this order` over `Manager assigns in Settings → Staff & Duties` (§13.1, owner ruling 2026-09-26). Payment's Collection owner section and the Payment Monitor `Not assigned` chip now print these two lines, and line 2 opens `/operation/settings/staff-duties`. The retired `Nobody is assigned to this order.` · `Assign it in Sales Orders → Team` (href `/operation/orders`) are gone. Staff & Duties' `Manage staff` entry to People is built (`StaffDuties.tsx`, personnel managers), so a manager can add the missing person there; one door limit stays named, not hidden: the current Sales Orders register has no per-order assign control (the manager's manual assign and pool tools live only on the temporary `/operation/old-orders` page). Unreachable while the Operation pool holds an active individual | `packages/shared/src/payment-collection-owner.ts` (`NOBODY_ASSIGNED_TO_ORDER`, `MANAGER_ASSIGNS_IN_STAFF_DUTIES`, `MANAGER_ASSIGNS_IN_STAFF_DUTIES_HREF`), `PaymentMonitor.tsx`, `InvoiceCollectionOwner.tsx`; Work prints the short `Not assigned` (`WorkCard.tsx`, `WorkMission.tsx`) |

**2026-09-30 convergence audit — measured source; production evidence is recorded in §16.**
The current approved business rules above resolve these points; missing code does not reopen them
as owner decisions. Additional material implementation limits are:

| Approved boundary | Evidence and remaining limit |
|---|---|
| Bulk assignment only for unassigned deliveries; change Logistics one delivery at a time | `/assign` in `delivery-arrangements.ts` now rejects a multi-scope selection containing an assigned delivery, even with a reason. Its source writes remain sequential, so this eligibility guard is not an atomic-completion guarantee. Concurrent changes and failed saves must preserve readable, accurate outcomes |
| Result selection uses the DO's frozen goods scope | `DeliveryResultAction.tsx` currently builds its Unit list from `useOrderAllocation`; current order allocation is not the issued document's scope |
| Shared Work assignment and actual actor/source remain distinct | `operationWorkCompletedSchema` carries actual completer/time but not the full assignment snapshots or Workspace/Monitor origin; this DTO alone cannot prove §13.1's complete audit |
| Optional configured periods, honest actual time, immutable proof minimum | §§5–6 and 11 govern the target. Settings now presents and validates fixed minimum successful-delivery proof. Hardcoded periods and current result inputs still require convergence |
| Fleet and ETA reuse existing capabilities | ETA input is production-verified; name/plate template selection is implemented, with release state in §16. Driver phone and immutable template identity remain absent; no new fleet/tracking engine is warranted |

The remaining richer company-cost reference in §11.2 has no approved structured rate model. It is
not needed to record actual service/cost under Payment §9 and must not be silently promoted into
pricing law. No new owner decision is needed to correct the implementation limits above. Remaining
engineering execution and production verification follow the owner-approved bounded BUILD
takeover in §15.2. Historical correction and incomplete factory-origin operations remain restricted.

### 15.2 · Complete Delivery Blueprint — current owner review

**2026-09-30 consolidated owner-reviewed Blueprint; bounded BUILD takeover below.** Sections
1–15 retain their explicitly approved operating rules, including the owner's assignment-timing,
actual-date/time and customer-period rulings. The review below synthesises them; it does not
reopen those decisions. The prior Blueprint approval does not prove the later convergence work is
built. The remaining recommendation on the structured company-cost reference is marked separately.

**Operator journey and destinations.**

| Stage | What the operator does and what completes it | Surface and module consequence |
|---|---|---|
| Start the working day | Resolve failed trips, overdue results and missing proof, then due assignments/bookings; each action has its current shared Work assignment | Monitor or Workspace opens the same owning action. Helpers retain their actual identity without taking over responsibility |
| Read the order | Read customer/access, requested date, goods/accessories/services, PO and Stock readiness; correct missing Sales facts at their owner | Monitor's four panels; Sales Orders owns customer/commercial truth and Purchasing owns supplier dates |
| Assign Logistics | Assign an unassigned delivery by §2.1's deadline; batch only unassigned scopes; later company changes are single-delivery, reasoned and audited | Monitor. Each split trip/Journey leg retains its scope; changing a company does not move goods |
| Agree the delivery | Logistics contacts the customer; Operation may record its evidenced reply. Record the agreed date and optional period; outside-agreement exceptions belong to Operation | Delivery Dates. §11.1 preserves the actual agreement despite later Settings changes; Payment owns any storage/collection consequence |
| Prepare the trip | Read the exact eligible goods, location, booking and money gate; system issues the scoped DO when those facts allow it | Delivery Orders is the formal register. No new unpaid-delivery approval or manual issue door; existing historical approvals retain §3's treatment |
| Hand over | Warehouse records actual Units loaded; Logistics confirms what it received | Stock/Outbound owns physical handover. Required, loaded and driver-confirmed are distinct; no second quantity or invented receipt |
| Record the attempt | Record actual date, reliable exact time only when known, full/partial/failed result and the affected goods | DO's frozen scope. Partial remainder retains its own location, reason and next action; pre-trip postponement stays an arrangement change |
| Receive and review evidence | Driver sends signed DO and goods/service photos; Operation uploads them to ERP and reviews them separately | Result, submission, upload and acceptance are different facts. Missing required proof stays open; service completion is not inferred from goods delivery |
| Recover and finish | Resolve failed/remaining goods, agreed redelivery and actual returns; Warehouse receipt starts Check required | Same Unit chain. Service/Claims/Commercial owns remedies; Rental reads accepted customer receipt for its service-start witness. Outstanding services, proof and recovery work stay open at day end |

**Fresh Houzs transportation comparison — read-only, 9 Oct 2026.** The Transportation hub exposes planning, DP Orders, date/time arrangement, Last Mile, capacity, crew leave and maintenance. Delivery Date Arrangement describes postcode-based date proposals and date-only writes before lorry/time scheduling; its loaded view separates pending/date-arranged populations and warns search covers loaded rows. Last Mile describes time-arranged trips, map, crew proposals and per-lorry/day packing sheets in reverse stop order. The map loaded day-order coverage separately while trip/packing sections showed no scheduled trips; main row loading at inspection was not a verified empty order population. No selection/apply/date change/crew proposal/dispatch/print/send/save was performed; no actual delivery-result/proof workflow or capacity algorithm was verified. ~~Foreign regional rules, fleet facts and costs are not adopted.~~ OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): Houzs' postcode Delivery Zones, per-lorry Fleet Health dates and per-company Rate Cards are adopted (§15.3, migration 0725). A zone never sets or agrees a customer's delivery date.

**Recommendation / KEEP + ADAPT + REJECT:** adapt progressive scheduling visibility, source-linked trip/packing scope and explicit map/list population explanations only where useful. Keep Carres §5's requested versus agreed scheduled date, optional agreed time/window and separate ETA; date-only booking remains valid. Reject ~~mandatory time arrangement for every Carres order, geography-only customer agreement, own-fleet/headcount assumptions, automatic crew authority,~~ (**OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): a time slot for every stop on a Trip, dates proposed by region alone (Auto-schedule) and own lorries are adopted; YH 2026-10-23: Carres has its own lorries as well as Logistics companies. BUILT on branch `feat/delivery-planning-houzs-way`, migration 0723 NOT APPLIED.** Carres runs its own lorries; Fleet Day proposes the crew per lorry per day automatically (last crew, then the lorry's template driver, then the first free person; never anyone on leave or already on a lorry) and staff confirm or change it (§15.3).), and map/packing output as delivery evidence. External Logistics still owns routine customer scheduling; Workspace/People supplies eligibility/cover, Warehouse owns exact physical preparation/handover, and Delivery owns trip/attempt/proof. A reference planning module never gains Stock, customer-promise, money or permission writers.

**Recommended remaining scheduling contract — PROPOSAL where new:** any schedule/capacity suggestion identifies the delivery scope, calendar, site/customer access, actual confirmed agreement, applicable configuration version and input completeness. A suggestion is neither customer consent nor booking saved; the owning arrangement write must retain actual agreement and audit before other consumers treat it as scheduled. When a source changes or a save fails, preserve attempted input, re-read current facts and show the outstanding action. A map may include requested/planned orders while a trip list contains confirmed trips; state those populations rather than assert disagreement from unequal counts. No map implies live tracking without independently evidenced tracking data.

Any packing/run-sheet is a snapshot of the owning trip/DO and goods scope, not a second goods allocation, release or completion record. Changes/rebooking retain document lineage and the current versus superseded scope. Loading sequence must respect actual goods/site handling rules; reverse stop order is a reference suggestion, not adopted Carres law. Missing fleet/crew/volume data stays unknown, not zero capacity or automatic approval. ~~Fleet/capacity planning remains conditional to an actual commissioned Carres operating need;~~ OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): Lorry Capacity is built for Carres' own lorries (§15.3). Do not invent a Warehouse daily capacity or silently extend a deadline.

**Acceptance evidence owed:** date-only and appointment-required paths; optional effective period versus ETA; suggestion without customer agreement; failed/concurrent arrangement update; source-qualified crew/site access; differing map/order/trip coverage; trip amendment after packing snapshot; partial handover; RM0 with independent hold; actual full/partial/failed visit and event-bound proof review. Consumer dates, Tasks and Payment must read the owning saved facts and effective calendars. These requirements do not assert observed reference or current Carres backend behavior. Carres §3–§7 guards and §15.2 normal journey remain controlling; no UI composition, fleet rollout or build authorised.

**Page and information architecture.** Monitor retains its work list, company filters, governed
search/filter/sort/columns/export, delivery-scope checkbox and four expansion panels: Customer
Address & Access; Delivery Dates; Logistics Details; Items Services & Stock. Its schedule uses the
governed calendar and two-month date navigation; customer deliveries and intermediate transfers
remain separately counted. No invented date places unscheduled work on the calendar. Delivery
Orders retains the formal register and document brief; its number opens the object. Quick Rail
previews/deep-links, Activity reads source history, Settings owns configuration and Reports owns
analysis. All use the shared Shell/Register/Object grammar and COPY/tokens; no new layout, label
or component is admitted by this consolidation.

**Complete capability coverage.** Source/numbering and DO identity are in §3; scoped selection,
search/filter/export and inline arrangement edits in §8; document/reprint/history in §§3 and 9;
result corrections and review in §6.1; cancellation/supersession preserve original documents and
evidence. There is no arrangement-copy or destructive delete workflow. Scans preserve permanent
Unit identity; this mission proposes no import/backfill or driver rollout. Settings/access are in
§§11 and 13, reports in §12, special journeys and Subscription in §14. Concurrency/retry and
partial-save limits remain measured in §15.1, not disguised as completed capabilities. Customer,
PO, money, Unit custody, Case/remedy, Rental activation and shared Work each retain their writer.

**Research-to-Carres synthesis — evidence, never foreign authority.** The earlier research used
Onfleet's proof, order and service-availability documentation for separate completion/evidence and
operational windows; SAP Fiori's object-page guidance for coherent object facts/actions; AutoCount's
published capability matrix for partial fulfilment and multi-location capability. Carres adapts
those principles through its own ownership, DO scope and UI kit. No external dispatch/routing or
self-scheduling model is adopted. 2990's authenticated capability surface was inaccessible; Odoo
was not decisive evidence. Current Carres source supplied the concrete reuse/gap evidence in
§15.1. No fresh production walk or pixel validation is claimed.

**Four-way resolution.**
- **RESOLVED FROM AUTHORITY:** the lifecycle, two destinations, module writers, shared Work
  ownership, proof/return rules and the newly approved timing/period rules above.
- **APPROVED TARGET / NOT BUILT OR INCOMPLETE:** independent split arrangements, earlier-leg gate,
  frozen-DO result selection, assignment audit, settings and scoped proof convergence in §15.1.
- **BUILT IN SOURCE / VERIFICATION LIMITED:** existing Monitor/DO/report surfaces, split mint,
  driver/vehicle templates and shared proof-review capability; dated production evidence remains
  bounded by §16 and is not evidence for the newly approved target.
- **REAL GAP / CONTRADICTION:** factory-origin first-handover recording boundaries and saved-fact
  correction permission/admission remain incomplete for execution. Do not invent a Warehouse receipt
  or an unrestricted correction right. The non-customer Work admission contract is an incomplete
  dependency beneath approved Delivery Duty coordination, not a reopened ownership decision.
  External-link DO download is resolved by §5.5's existing restriction: no download through that
  link; paper reaches Logistics at handover. It is not a blocking business question unless a new
  download capability is separately commissioned. Structured company-cost automation is deferred by
  the owner ruling below, not a remaining proposal.

**COMPANY-COST AUTOMATION SCOPE — OWNER-APPROVED / LOCKED 2026-09-30.** Retain the approved
service capability and evidenced actual-company-cost workflow under Payment §9 and Delivery §11.2.
~~A new structured rate/automatic company-cost calculation model is outside this convergence mission
and belongs to separate planning. Delivery does not infer rate bases, regions, price versions or
quote exceptions from the current free-text company-charge lines.~~ OVERTURNED 2026-10-22 by
Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): each Logistics company (Carres
Lorries included) has Rate Cards per Delivery Zone — per item or per delivery order, 1st / 2nd /
each further unit and a minimum — and the DO page shows the computed `Rate card cost` (§15.3).
The free-text company-charge lines are still not parsed. Staff continues to record and
check actual logistics cost and its evidence. This keeps normal delivery moving without introducing
an unapproved pricing model; revisit the separate costing mission if measured volume or repeated
pricing disputes justify it. Actual service evidence and authorised customer billing remain in
scope under their existing owners. This ruling defers automation, not cost recording.

The other intentional exclusions in §15 remain: ~~no lorry tracking,~~ (OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): own-fleet
lorry positions are recorded and shown, §15.3) route optimisation, ~~dispatch runs,~~ (OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): own-fleet
lorry runs, §15.3) customer self-scheduling, second roster/stock/payment truth or external rollout. Default
morning/afternoon clock values remain unconfigured until evidenced setup; that is not approval to
copy code examples. New screen wording must pass the existing COPY governance before build.

**Cross-module resolution checked 2026-09-30.** Purchasing §9.13 and Delivery §13.1 agree that
Delivery Duty coordinates display transport without a Sales Order while Stock/Receiving and
physical handlers keep their writes. Rental §§4 and 5.8 and Delivery §14.1 establish Diglant Klang
storage, Carres-arranged collection and NETS for the initial Klang Valley scope; neither authorises
invented warehouse receipt or appointment of other regions' carriers. Delivery §§6.1 and 13 retain
append-only correction as approved target but do not fully define the correction permission and
admission boundary. These findings refine the gap list without granting new permissions or changing
external operations.

**BUILD TAKEOVER — owner-approved 2026-09-30.** The owner accepted the explicit switch to BUILD
for routine Delivery UI: Monitor/register/calendar/four panels, assignment and booking, known
crew/ETA, Delivery Orders/results/evidence/review, and approved Logistics Settings. This closes the
planning handoff for that bounded operating model, not the unresolved special workflows. Historical
result correction and factory-origin operations with incomplete contracts remain restricted; no
new correction permission, fabricated receipt, external rollout or automatic company-cost engine.
Reuse the existing kit and source writers. Implementation, tests and delivery evidence are recorded
below as they occur; takeover is not proof of completion.



### 15.3 · Carres' own lorries — Weisiang's decision (Mr Lim, WhatsApp 2026-10-22) · BUILT ON BRANCH `feat/fleet-crew-gps-capacity`, 0724 not applied

Weisiang ruled "just clear Carress rules and Implement Houzs inside" (relayed by YH 2026-10-23); Jess
was not part of this decision. YH 2026-10-23: "Carres has its own lorries"; it also delivers through
Logistics companies (§2). Built the Houzs way (Houzs `FleetDay`, `FleetRunSheet`, `LiveMap`,
`LorryCapacity`, `CrewLeave`):

- **Carres Lorries** is a Logistics company with `own_fleet = true`. Its Vehicles (`partner_fleet`) are
  the lorries; its Drivers (`partner_drivers`, now with `role` Driver · Helper) are the crew. Delivery
  dates are assigned to it like any other company; the Vehicle text on the arrangement picks the lorry.
- **Fleet Day** — per day, one row per lorry: stops, revenue, and a proposed Driver and Helper (last
  crew of that lorry, then its template driver, then the first free person; never anyone on leave or
  already on a lorry). Staff confirm or change it (`fleet_confirm_crew`, Operation only).
- **Run sheet** — one printable sheet per lorry per day: crew, ordered stops, address, phone, time,
  order revenue and a Signed column (`/print/run-sheet`).
- **Live Map** — each lorry's last position with an Open map link. Positions are posted to
  `POST /api/operation/fleet/positions` (tracker or driver app). No GPS vendor is connected yet.
- **Lorry Capacity** — per month and lorry: Mon–Sat working days, trips (lorry-days with stops),
  utilisation, stops per trip, revenue and revenue per trip.
- **Crew Leave** — crew, from, to, reason; Fleet Day never proposes or accepts someone on leave.

Not built: a GPS vendor feed, repair days, more than one trip per lorry per day, time slots and
auto-scheduling (left to the trips and master-list work).

**0725 · Fleet, Fleet Health, Delivery Zones, Rate Cards — same decision · BUILT ON BRANCH
`feat/fleet-zones-rates-health`, 0725 not applied.** Houzs `Fleet`, `FleetHealth`, `DeliveryZones`,
`DeliveryRateCards`:

- **Fleet** — Carres Lorries' lorries (plate, capacity, type, Active · Inactive) and crew (name,
  Driver · Helper, phone, Active · Inactive): add, edit, deactivate. The same rows and doors as Settings
  → Logistics → Carres Lorries → Vehicles and Drivers; every other Logistics company keeps its own
  lists there, and coverage still never hides a company.
- **Fleet Health** — per lorry: PUSPAKOM, road tax, insurance and service due dates. `Overdue` once the
  day has passed, `Due soon` within 30 days. Operation saves (`fleet_save_lorry_health`).
- **Delivery Zones** — a named zone and its postcode ranges (`47` = 47000–47999, `46-47`,
  `58200-58299`, `58200`); seeded with Houzs' 13-zone Malaysian map; the narrowest range wins. `Which
  zone is this postcode?` answers the zone and the post town from the address list. A zone is a
  postcode bucket for cost; 0723's Regions (state → region) stay the bucket for dates.
- **Rate Cards** — per Logistics company per zone, or `Every other zone`: per item or per delivery
  order, 1st, 2nd, each further unit and a minimum. The DO page's `Rate card cost` prices the DO's
  goods for its zone. Staff still record and check the actual logistics cost (Payment §9).
- Zones and Rate Cards are Delivery settings: written by the people named for Delivery settings, every
  change in the settings history.

- **Houzs charge rules on a card (2026-10-26, Weisiang's ruling 2026-10-22: clear Carres rules,
  implement Houzs)** — `Per` is `Item` / `Set` / `Delivery order` / `Customer` / `Trip` (Houzs basis ×
  aggregation); a `Cap` with `Each over cap`; `Sofa bands`; `Outstation` (zone or town → surcharge, the
  highest that applies, once); `Service` / `Pickup` / `Disposal` rate × count; then `Minimum`, `Charge
  cap` and `Rounding` (never over the cap). Maths in `packages/shared/src/fleet.ts` `deliveryCharge`,
  following Houzs `backend/src/scm/lib/delivery-rate-card.ts:292-437`. A `Calculator` under the cards
  prices any delivery (Houzs `/compute`).
- **A delivery order is priced alone** (Houzs per-DO tally `threepl-do-charge.ts:1-26`): one drop, one
  customer, `Item` leaves sofas out, `Set` = max(bed frames, mattresses) + sofas; sofa compartments are
  not read from the goods (sofa bands price in the Calculator); Houzs' per-trip outstation fee is not
  charged per DO.
- **Reconciliation** (Rate Cards → `Reconciliation`) — each live DO on a live Logistics bill (0689):
  `Billed` vs `Rate card cost`, `Difference`, `Match` / `Mismatch` / `No rate card`. Read by operation
  (Houzs `scm.transportation.drivers`) and Finance readers (`delivery_rate_reconcile`).

Not built (0725): Houzs' per-trip outstation fee (Houzs leaves it out of the per-DO tally); cost on
Fleet Day trips.

## 16 · Production closure

**2026-10-06 Hold delivery on Delivery's own surfaces — CODE, PR #1947 (deploy record follows on merge).**
Status only; the law is §3 · §5.4 · §5.5 · §8.3 and the built record is §15.1. Local sequential
runs on the build head: 4,115 shared · 4,163 API (352 optional skipped) passed; the web suite's
touched files (Monitor, words scan, NETS page, link page, DO object, Monitor page) 300/300; a
loaded-machine full web run timed out two unrelated finance tests at 20s, both 128/128 when run
alone. Every new regression test was run once against the unfixed code and failed (7 shared · 13
API · 19 web). No migration, RLS change or production data write. **The authenticated owner walk is
owed (Jess).**

**2026-10-05 Delivery scope 1 · ONE STATUS LADDER — DEPLOYED, PR #1935, main `f1bb6005e3b233d28ded3c2945cae886f5c723f8`.**
Status only; the law is §8.4 and the built record is §15.1. Exact-head PR CI (run `37330397842`,
head `d75b09a2c`) passed lint, typecheck, 4,105 shared · 4,051 API (352 optional skipped) · 6,463
web tests and the production build; the deploy run `37332740411` repeated the checks on the merge
SHA and passed. Re-probed 2026-10-05T15:42Z: carres-portal Pages, carres-pos Pages, the ERP and POS
canonical sites and the API Worker (both hostnames) all report `f1bb6005`. The deployed ERP bundle
(`index-COmjRsnq.js` and its chunks, read whole, control strings `Upload delivery proof` 1 ·
`Logistics not assigned` 16) holds 0 of `Operation must assign logistics` · `must record the result`
· `Scheduled for` · `Goods collected by` · `is delivering to the customer` · `Confirm delivery time` ·
`Transfer confirmed` · `Stock risk` · `Logistics details incomplete` · `DO not released` · `Open Call
customer` · the quoted Monitor word `Call customer` · `Payment blocked` (the pre-merge bundle held
each of them), and carries `Get delivery date from` · `Transfer scheduled` · `On the way to customer` ·
`Delivered to customer` · `Collected for transfer` · `In transit to` · `Transfer failed` · `Driver
and vehicle not recorded` · `orders still need a delivery date` · `No delivery scheduled this week.` ·
`Scheduled time (optional)`. `Delivery failed` remains once: the reason library's catch-all label
(§15.1, no governed replacement yet). Unauthenticated `/api/operation/work` and
`/api/operation/delivery-arrangements` refuse with 401. Local fixture preview (not production) at
1440 and 390: no retired word on screen, register rows 72px, no horizontal overflow. No migration,
RLS change or production data write. **The authenticated owner walk is owed (Jess).**

**2026-09-30 routine UI increment — DEPLOYED, PR #1813, main `250781e3f1a0eb6b64922e0f4c62a83eb33176cc`.** The first change
adds the existing ETA field to Logistics Details (normalising stored SQL clock seconds before
resaving), adopts the governed Logistics/Company details/Transit points Settings names, removes
the routine Operation-contact choice and locks minimum success evidence in the settings UI and
API input contract. Bulk assignment rejects every multi-scope selection containing an assigned
scope even when a reason is supplied. Known failure reasons no longer require redundant prose.
These changes reuse existing persistence; they do not add migrations or claim atomic bulk writes.
Focused checks cover Settings/API policy, bulk rejection, ETA input and failure-result submission.
Seeded Settings preview verified at 390px and the normal desktop viewport: fixed success proof
is readable policy, only failure-photo evidence remains configurable, and fields stack without
horizontal overflow on phone. This is component-preview evidence, not production acceptance.
PR CI and the deployment's repeated checks passed. Both Pages projects, both canonical sites and
the API Worker reported that exact SHA. Authenticated production read as Principal confirms the
Settings rail says `Logistics`, routine contact is fixed, the only evidence checkbox is the
configurable failure-photo requirement, and the DO gate copy no longer implies a mandatory period.
On Monitor's SO-1203 expansion, Logistics Details exposes the `ETA` time input. No live business
record was changed during these read checks; persistence/refusal behavior is supported by automated
API and component tests, not a newly performed production save. Configurable period persistence,
assignment timing, exact DO result scope, actual-date storage and complete evidence/audit convergence
remain open; this increment is not the whole approved UI scope.


**2026-09-30 fleet-template selection — DEPLOYED, PR #1814, main `3a92519735193a4052758b79ff2d8d9ffc149768`.** Logistics
Details reads active driver and vehicle templates for the chosen company through the existing
Settings query. The recorded name/plate remains readable if a template was renamed or retired;
changing company clears the former company's crew. Optional crew can be cleared. A failed template
read disables selection and preserves the existing recorded facts. The existing arrangement writer
stores the chosen name/plate snapshot; this does not add template IDs, driver-phone storage or live
tracking. Four focused tests cover company filtering, saved ETA/agreed-time separation, historical
values, company changes and read failure; the 14 Logistics Work card tests also passed. The seeded
real component's driver selection was walked on desktop, and the observed 390px phone viewport had
390px document width with stacked driver/vehicle/ETA controls. Complete PR CI and deployment checks
passed; both Pages projects, both canonical sites and the API Worker reported that exact SHA.
Authenticated read-only production checks on SO-1203 confirm driver/vehicle comboboxes and the ETA
time input. NETS currently offers only `Not recorded` in that tested driver's list; no driver was
invented to populate it. The populated-template selection/save behavior is automated and seeded-preview
evidence, not a newly performed production save. No live business record was changed.


**2026-09-14 · Final convergence — the three 🟡 notes of 2026-09-13 are closed, and a Sales Order opens by its
number.** Main tip `a5646d2d` (Cards 19 → 20 → 21 merged in that order on top of the sibling PR #1288).

- **Card 20 (`9dd3945b`, PR #1289) — an intermediate leg ARRIVES.** `Delivered` is the customer's word: an
  intermediate Journey leg's `delivered` result reads `Arrived` over the partner warehouse on Monitor, the Delivery
  Orders register (a sixth `DOCUMENT STATUS` word), the DO header, Delivery history, History and the Evidence section
  (which states that a warehouse arrival owes no delivery proof); a leg document's `Warehouse` fact is its own
  `from_loc`; `Logistics Performance` counts customer legs only; the Work Engine's Delivery deep-link is the
  Monitor row, not the retired Edit Delivery address. Notes (1) and (2) closed in law (§3.1 · §8.4 · §9 · §12) and in
  code. The deploy of `9dd3945b` converged on all three surfaces at 00:2x MYT.
- **Card 19 (`334c3720`, PR #1291) — a number and an id open the same page.** `salesOrderParamOf` classifies the URL
  param; `GET /api/operation/orders/by-number/:so` resolves the document word to the id; the object page resolves a
  number once and re-enters by the id with its search kept, so every fan-in read is by the canonical id; a miss prints
  `Sales Order not found.`. Measured before: `SO-1362` in the URL → 500 `invalid input syntax for type uuid` and an
  empty Order Route.
- **Card 21 (`a38d77c8` Part A #1288 · `a5646d2d` Part B #1292, migration 0501 APPLIED) — no writer stores a second
  stock quantity truth.** `operation_warehouse_pick`, `_operation_reserve_order` and `operation_receive_po_line` are
  dropped (`pg_proc` re-read: 0 remaining; tracker tail `0501`); 0366's `stock_balances_derived_only` stays armed (a
  hand-written `reserved` still refuses `stock_total_is_derived`, proven in the rolled-back probe); the two API doors
  answer 410 and the drawer offers no `Transfer to ready`; a negative regression scans every later migration and every
  app source. Note (3) closed.
- **Cards 12 and 18 — the role-specific walks** were done by the sibling session on `f2fb3efe` as principal (PR
  #1288): the Delivery Settings save on the E2E LP-X fixture is re-read here in `delivery_setting_changes` (two
  `partner_details` rows by the principal at 15:32 UTC, value changed then restored); the office create form's
  governed refusals were observed. **Still open, not hidden:** the dealer POS wizard walk — `dealer-test@x.com`
  stops at the store's first-time staff PIN setup before the wizard; a dealer login whose PIN setup is complete
  is the minimum owner action.

**Authenticated follow-up completed:** Operation verified Card 20 on all-five-converged `9dd3945b`: intermediate DO Arrived in header/history/Evidence, source warehouses Klang and JB respectively, customer delivery and partner reports exclude the intermediate leg. On all-five-converged `a5646d2d`, Card 19’s three number spellings resolve to the same UUID, the browser retains `?route=1` and renders Order Route by both number and UUID, and an unknown number shows the governed absence. Card 21’s two application doors return 410; allocation and order facts are unchanged before/after. Cards 19 and 21 carry the detailed observations. Card 22 separately owns the newly measured borrowed sibling signature and Register intermediate proof-absence correction; its production acceptance is complete on `12d1a264` (below).

**2026-09-13 · Cards 08–15 and 18 production-verified; the two-leg Journey walked end to end.** Journey legs
(0490/0491) landed on `d78b4e26` and were corrected on the authenticated walk of the governed fixture SO-1362 by
**0494** (`45238b71`), **0496** (`1984a7ba`) and **0497** (`9ee6db65`): leg 1 NETS `Carres Klang Warehouse → JB
transit warehouse` (DO-130926-0842: handover, receipt, arrival), leg 2 AL `JB transit warehouse → Customer
(Singapore)` (DO-130926-3223: handover from NETS, receipt, customer delivery with the signed DO and signature);
each leg on its own document with its own facts; the Journey completed only on the last leg after the earlier leg
arrived; the exact Unit `id-dtd627907` went reserved → with NETS → with AL → sold. Card 15 (0492, `0dc51c6b`) and
Card 18 (`4e944e51`) walked the same day. **Card 16** (`e0a6dc49`, the seven DO object sections) and **Card 17**
(`a2bc7d53`, `Reports → Delivery`) were then walked on the same two documents and the same month. Evidence: the
Card files. The three 🟡 notes recorded after that walk — an intermediate leg printed as `Delivered`, a Journey document's
`Warehouse` reading the order-level warehouse, the legacy warehouse-pick door still writing a stock total — are
CLOSED by Cards 20 and 21 (the 2026-09-14 entry above).

**DEPLOYED 2026-09-12 — the approved Monitor layout (D1 + D2 + D3) and the missing half of the
appointment, PR #1245 (`8a5fc05b`) with PR #1250's browser fixes on top, live at main SHA
`316a6ef473880d552d6812cb2202b4d13f380441`; all five canonical surfaces report it** (`erp` ·
`pos` · `carres-portal.pages.dev` in `/__carres_deploy.json`, plus the Worker's and
`api.carresofficial.com`'s `/health`). Walked in an AUTHENTICATED OPERATION session (role
`operation`) against **89 real delivery rows**.

- **1440×900.** The rail carries both months in the fixed 429px band, the six `WORK TO DO` rows,
  then `STATE` `All states (89)` · `LOGISTICS` `All partners (89)` · `DELIVERY STATUS`
  `All (89)` as kit dropdowns. The filter box holds **506px in 421px and scrolls 85px** — the
  measured result, against 1152px in 421px (731px) before.
- **949×800.** The rail starts collapsed behind a 44px strip carrying a visible `Show filters`
  button and its label; the table viewport is **762px** of a 1821px sheet.
- **Scrolled to `Actions`,** `SO No` (left 62px) and `Customer` (left 212px) both stay pinned —
  `SO-1358 · Aina Rahman · No logistics picked` reads beside `Call NETS — confirm delivery date`
  and `Edit Delivery`. That pairing is the defect the second pin exists to end.

⚠️ **A CANCELLED DEPLOY RUN IS NOT A FAILED ONE, AND NOT A SHIPPED ONE EITHER.** The run for
`8a5fc05b` was superseded by a newer push while it queued. The commit is an ancestor of the live
SHA (`git merge-base --is-ancestor` verified), so the work shipped inside the following run — but
a cancelled run beside one's own SHA must be traced to CONTAINMENT before anything is called
deployed.

**NOT PROVEN ON PRODUCTION:** no live row today holds a day without a window, so
`Call {logistics} — confirm delivery time` and the corrected calendar card rest on unit tests and
the design preview (`apps/web/monitor-proposal-preview.html`), not on live data.


**DEPLOYED 2026-09-11 — the Monitor corrections and the arrival defect, PR #1240, main SHA
`7b06227d60103798ab5fc73b42835f8ca8c7f6ae`, all five canonical surfaces converged**
(`erp` · `pos` · `carres-portal.pages.dev` each report that SHA in `/__carres_deploy.json`, and
both `carres-portal-v2-api.wwch.workers.dev/health` and `api.carresofficial.com/health` report it
too). Verified through an AUTHENTICATED OPERATION session (role `operation`, not a principal)
against **89 real delivery rows**.

- **The landing is `Work to do` 89** beside `Confirmed deliveries` 1, rail
  `All delivery work 89 · No logistics picked 6 · Call customer 88 · Overdue delivery 1 ·
  Failed Delivery 0 · Upload delivery proof 0`, and no filter summary — its queue narrows nothing.
- **⭐ THE ARRIVAL DEFECT IS MEASURABLY FIXED ON REAL DATA.** Across the 89 rows:
  `No purchase order raised yet` 57 · `Not confirmed` 24 · `No expected arrival calculated` **4**
  · `Same as PO` 2 · `Supplier delivery date passed` 2. **Those 4 rows read
  `The factory has not given a date` on 2026-09-11 morning** (the PR #1235 closure above records
  exactly that count) — they were blaming the factory for a question nobody had asked. They now
  name OUR gap. The compact cell prints the date alone; the state word is its accessible name
  (`Expected arrival Thu, 13 Aug · Supplier delivery date passed`).
- **The compact contact deadline is live on 87 rows** — 17 ahead of time, 70 late — as
  `[phone] {date}`, with `Contact deadline Thu, 23 Jul — overdue, the deadline does not move` as
  the cell's accessible name. **`Call by` and `Late — was due` no longer appear anywhere on the
  page.** ⚠️ That sentence's own SPELLING is superseded: the 2026-09-14 ruling forbids the `—`,
  and the current accessible name is `Contact deadline {date} · overdue, the deadline does not
  move`. The observation — a compact glyph-and-date cell on 87 rows, and no `Call by` on the
  page — is unchanged evidence and still holds, now on the desktop sheet as well as the phone.
- **The two overdue populations are distinguishable on one screen at last:** the rail reads
  `Overdue delivery 1` and the contact strip's chip reads `Overdue contact 70`. They used to be
  two bare `Overdue` counts of 1 and 70.
- **Delivery Orders (PRs #1238 / #1239) was verified in the same session** at
  `/operation/delivery-orders`: the ruled column order, `DOCUMENT STATUS` as the kit's dropdown
  (`All (2)`), the three work queues, and — on the two real documents, neither delivered —
  `Not delivered yet · No signed document yet` rather than a fabricated `Photos 0`.

⚠️ **What production could NOT prove, and why.** Three ruled states have no row in today's data:
a confirmed date with **no agreed time** (no such arrangement exists), **`Waiting supplier reply`**
(no advance arrival check is open today) and **`The factory has not given a date`** (no evidenced
`delayed` reply naming no day exists). Each is covered by a shared unit test and was walked on the
seeded Monitor fixture at 1440px, 949px and 375px. **The driver-submission GALLERY and PLAYER
likewise have no production file to open** — both live delivery orders are undelivered — so the
viewer's paging, its `This file could not be opened` state and its focus return were proved on
fixtures and in the kit's own tests, not on live data. §6 of this MASTER says how real files
arrive; until a delivery actually runs, that is the honest limit of the evidence.

**STILL NOT BUILT, and named rather than implied:** there is no per-ATTEMPT evidence record, so a
rebooked trip's second visit cannot be told from its first on a single-document order. A dedicated
`delivery_attempt_evidence` table is the right home; it needs a migration and the governed apply
path.


**DEPLOYED 2026-08-24 — PR #896, main SHA
`52804c005d7bf53bcbe9e1b1dcdd2b47cd684656`.** The first approved Delivery UI correction is live
in production and has been verified through an authenticated Operations session:

- the Portal sidebar has one direct **Delivery** destination, with no separate Delivery Work or
  Delivery Orders child;
- `/operation?tab=delivery` is the one operational listing for delivery planning and issued DO
  facts;
- the date rail uses **No confirmed date** and **Overdue**;
- the listing keeps Requested Delivery Date separate from Confirmed Delivery and Confirmed Time, shows
  Logistics and Goods, and adds DO No and Delivery Status to the same row;
- expanding a row shows its product lines and the shared Stock facts Where, Who has it and Stock
  ETA without leaving Delivery;
- clicking an issued DO opens the formal DO object; its back door returns to **Delivery**;
- the retired `/operation/delivery-orders` list address redirects to the unified Delivery page.

This closure records only the production slice above. It does not claim that the remaining
Partner arrangement, proxy-recording, proof, exception, Settings, Reports or future Portal/API
capabilities in this Blueprint are already built.

**DEPLOYED 2026-09-01 — Delivery Card 03, PR #1042, main SHA
`668be4ee355e49755a9bc5794aca3e3b2e0f16ee`, production converged (deploy probe 14:32).**
Migration `0411` was verified in a rolled-back production transaction (columns · seeds ·
Sunday-pickup CHECK · anonymous-caller 42501, rollback clean), then applied as the exact
committed file under owner approval; the tracker tail reads `0411` and the TEOW/TT calendar
seeds were measured live. Assign logistics now shows the §5.1 backward-calculation fact for a
calendar partner. The calendar EDITOR is deliberately deferred to the Delivery Settings card.

**DEPLOYED 2026-09-01 — Delivery convergence (the #999 takeover), PR #1043, main SHA
`b0a1fb392caaba19f006f5d48735339cb12185e0`, production converged.** Kept: My Work / Team Work
deep-links to the exact arrangement/DO, `Record Delivery Result` with evidence and exact
reserved Units, the DO header's next handover act, exact source-order doors, the read-only
Warehouse Schedule feed and the narrow-layout rail control. Reverted before merge, per the
owner's takeover instruction: the `Delivery Status → Work` column rename and the
hide-empty-rail-choices change. PR #999 is closed with a pointer; split-trip DOs still do not
expose Delivery Result (order-scoped writers — a named follow-up, not an accident).

**DEPLOYED 2026-09-01 — Delivery Card 04, PR #1046, main SHA
`0c56739aa770f079acd0dbe86ee34c950e8de815`, production converged.** The REGION rail group
(states by their own names · fixed EAST MALAYSIA and SINGAPORE sub-headings · leg 1 under
Johor, leg 2 under Singapore · no `Other` bucket of any spelling) and the six-day generated
date window (Sunday and Malaysian public holidays never offered; a genuinely recorded
Sunday/holiday date still shows). The same PR persisted the East Malaysia boundary ruling into
§15 and the shared 240px rail-recipe correction into §8.

**DEPLOYED 2026-09-01 — Delivery Card 05, PR #1047, main SHA
`6707a454cd494407aa23d6062521fa65a3f8a281`, production converged.** The chase door in Edit
Delivery (`Ask {partner} for the delivery date` — prepared message · `Copy message` ·
`Open WhatsApp group` to the partner's own group, honest absence when none is saved, the
on-screen law *sending is not confirmation*) and the reply proof as a REAL upload through
`POST /delivery-arrangements/:orderId/reply-proof/sign-upload?leg=` into the private proof
bucket under `arrangement/{order}/{leg}/…`.

**DEPLOYED 2026-09-09 — the requested-vs-confirmed chase, PR #1181, main SHA
`21f992cdbcf2d6f3addcfa9e08e48da6abe1f785`, production converged (both Pages projects and the
production Worker report that exact SHA).** §8's chase ruling is LIVE and walked on real data.

`Monitor → No confirmed date` prints the ruled twelve columns in order — `SO No · Customer ·
State · Requested Delivery Date · Logistics · Confirmed Delivery · Confirmed Time ·
DO No · Delivery Location · Goods · Delivery Status · Actions` — over 86 real deliveries,
ordered `Mon, 20 Jul` → `Tue, 21 Jul` → … → `Sat, 31 Oct`, with the one row carrying no
requested date printing `No delivery date` LAST. 81 rows read `Call {partner} — confirm delivery
date` above `Edit Delivery` and 5 read `Assign logistics`; the partner names came from the data
(NETS · AL · HOUZS · TEOW), none hard-coded. The retired words are absent from the live page
(`Promised Delivery` · `Customer Delivery` · `Deliver By` · `scope`), and the only `Leg` on
screen is a furniture line (`Leg 4"`), not a Journey word.

`Edit Delivery` from `No confirmed date · Selangor` opened
`/operation/delivery/edit/{order}?from=%2Foperation%3Ftab%3Ddelivery%26view%3Dno_confirmed_date%26region%3DSelangor`
and its back door returned to exactly that list, queue still active and the narrowing intact.
`/operation/delivery-orders` prints `DO No · SO No · Customer · Requested Delivery Date ·
Confirmed Delivery · Confirmed Time · Logistics · Delivery Location · Delivery Result ·
Proof Status · Status · DO date`, and one live document proves the three dates are three facts:
requested `No delivery date` · confirmed `Thu, 20 Aug` · `DO date` `Tue, 18 Aug`.

Two defects were found and fixed on the way. The requested date had THREE arithmetics — one
`requestedDeliveryOf` now — and both registers exported `To be confirmed` as `No delivery date`,
telling an Excel reader a customer had named no day when they had asked for one still being
settled; one `requestedDeliveryText` now feeds the cell, the search, the per-column filter and
the export. Both layout storage keys were bumped (`workList.v2 → v3`, `register.v3 → v4`)
because a persisted `order` array outranks the default and would have hidden the new sheet from
every operator who had opened these pages before.

Desktop, tablet and phone were walked on the seeded preview (the phone shows the card list with
the requested date, the partner and the act, its own search box and the `{n} of {m} deliveries`
footer). Typecheck clean, 4,057 web tests green (30 new) and 2,865 api tests green,
design-standard lint clean, `ci:migrations` 464 filenames and 0 changes. **No migration, no RLS
change, no new field, no new writer, no API change** — every fact on screen was already being
read by these pages.

⚠️ **The production walk ran under the signed-in `principal@carres.com` session, not an
Operation account.** It is honest to name that: a principal read can hide an RLS gap. The gap
risk here is nil rather than unchecked — this PR added no query, no column, no policy and no
route, so an Operation account exercises exactly the reads it exercised before 2026-09-09. Jess
can confirm in a minute by opening the same two URLs as `operation@`.

**DEPLOYED 2026-09-11 — Monitor's two named views, the row that says what to do, and the
contact week, PR #1235, main SHA `016475d7e2811d863b21c08716746fb77fca286b`, all five canonical
surfaces converged (erp · pos · both pages.dev `/__carres_deploy.json` and the Worker
`/health` each report that exact SHA).** The 2026-09-10 owner ruling is LIVE and was verified
through an AUTHENTICATED OPERATION session on production (`operation-test@x.com`, role
`operation` — an Operation account, not a principal), against 88 real delivery rows.

`/operation?tab=delivery` lands on **`Work to do` 88** beside **`Confirmed deliveries` 1**, with
the rail reading `All delivery work 88 · No logistics picked 5 · Call customer 87 · Overdue 1 ·
Failed Delivery 0 · Upload delivery proof 0` and the ruled columns in order — `SO No · Customer ·
State · Requested Delivery Date · Items · Accessories & services · Expected arrival · Stock ·
Actions · Edit Delivery`. The landing prints no filter summary, because its queue narrows nothing.

**Every arrival state is exercised by REAL production data** — measured across the 88 rows:
`No purchase order raised yet` 56 · `Not confirmed` 24 (our production-plus-transit date, no
supplier reply) · `The factory has not given a date` 4 · `Same as PO` 2 · `Supplier delivery date
passed` 2. SO-1319 and SO-1328 print `Same as PO` over Tue 15 Sep and Mon 14 Sep from evidenced
`po_supplier_promises` replies; SO-1210 and SO-1204 wear the amber `Supplier delivery date passed`
over Thu 13 Aug and Wed 19 Aug; SO-1287 · SO-1213 · SO-1212 · SO-1207 state the gap rather than
guess. The goods split reads as ruled — `Trion · Queen × 1 — 1 short`, `Service · Dispose old sofa
(big size)`, `Floor 3 · No lift` — and `Stock` carries the whole shipment's shortage beside it.

**The contact week answers on real deadlines.** `Call customer` shows Mon 7 – Sat 12 Sep with live
per-day counts and an `Overdue 70` chip: 70 of the 87 chases are already past their T−3 day, which
is the truth of a year of imported orders and exactly the fact the strip exists to surface. The
`Overdue` chip narrowed to `70 deliveries` (`?late=1`), `Mon, 7 Sep` narrowed to `1 delivery`
(`?due=2026-09-07`, matching the strip's own count), and `Clear filters` returned `88 deliveries`
on `?view=all` WITHOUT leaving the work list. Rows print `Call by Thu, 22 Oct` ahead of time, the
red `Late — was due Thu, 16 Jul` once past — keeping the day it missed — and `No contact deadline`
on SO-1254, whose customer named no day. ⚠️ **The cell renderings quoted in this
paragraph — `Call by {date}`, `Late — was due {date}`, a bare `Overdue` chip, and the calendar
sentence naming a confirmed *date and time* — are what shipped THAT DAY and are OVERWRITTEN by the
2026-09-11 corrections in §8 above.** The counts and the URLs are unchanged evidence; the words
are not current law.

`Confirmed deliveries` opened the Mon 7 – Sat 12 Sep week with `Day · Week · Month`, the boundary
sentence `Only deliveries with a confirmed date and time appear here.` and — that week being
genuinely empty — the ONE spanning state with the REAL `87 deliveries need a confirmed date.` count
and its `Open Call customer` door. Paging to Mon 24 – Sat 29 Aug showed the single real
appointment under its confirmed date with its confirmed time: `Thu, 27 Aug · Afternoon (12pm–3pm) ·
No delivery order yet · Ah Mei · Likas, Sabah · Sonic · Queen ×1 · HOUZS · Delivery confirmed`.
The phone (390px) showed the tabs, the scrolling contact strip with its `Overdue` chip and the card
list carrying the red deadline; 1280px proved real horizontal scrolling with the sticky `SO No`
identity column clipping cleanly and `Actions` + `Edit Delivery` reachable.

**Two defects were found and fixed on the way.** A delivered row still owing evidence offered
`Assign logistics` as its next act — booking a carrier for goods the customer was already sitting
on; a recorded result now outranks an unassigned partner. And a service line was counted as a piece
the register could be short of, leaving every order that books a disposal permanently `Not ready`.

Typecheck clean across all three packages; **4,381 web · 3,093 api · 3,168 shared tests green**
(181 in the two Monitor suites, 12 new API, 19 new shared); design-standard clean;
`ci:migrations` 487 filenames and 0 changes. **No migration, no RLS change, no new writer, no new
route.** `GET /api/operation/orders` gained two batched reads on the query it already made
(`po_arrivals` and `allocated_units`), each probed under the Operation account's own RLS before
the change was written, and batched for the Worker's subrequest budget rather than per order.

⚠️ **Named limitation, not an accident:** production holds ONE confirmed delivery date and TWO
reserved Units across 88 delivery rows, so `Confirmed deliveries` is nearly empty and almost every
row reads `Not ready`. That is the DATA, not the page — and per the Constitution §6 every row
today is test data. The calendar's population will only be exercised at volume once operators
start recording confirmed dates.

**DEPLOYED 2026-09-07 — Monitor Day · Week · Month and rail correction, PR #1157, main SHA
`4f35842c87acea49cd0fcc0716d6acc0a3e31ce6`, all four canonical surfaces converged (erp ·
pos · pages.dev `/__carres_deploy.json` and the Worker `/health` each report that exact SHA;
the served entry bundle carries `Upload delivery proof` · `LOGISTICS` · `DELIVERY
STATUS` and no `Delivered — Proof Required` or `delivery scopes selected`).** The §8 owner
correction is live and was verified through an authenticated Operations session on production:
`/operation?tab=delivery` lands on the **Week** calendar (Mon 7 – Sat 12 Sep) with `Day · Week ·
Month` in the page toolbar, the honest spanning state and the REAL `86 deliveries need a
confirmed date.` door; the rail reads the four ruled groups with real counts — WORK TO DO
(All delivery work 87 · No logistics picked 33 · No confirmed date 86 · Overdue 1 · Failed
Delivery 0 · Upload delivery proof 0), STATE as 13 direct names (Kuala Lumpur 37 · Selangor 23
· Pahang 6 · …), LOGISTICS (NETS 46 · AL 7 · HOUZS 1) and DELIVERY STATUS (0 · 0 · 0)
— with no `Calendar` row, no `All …` rows and no proof-required status; `Month` on an empty
September showed the one spanning state, the toolbar's `Previous month` opened AUGUST 2026
printing `27 · Deliveries 1 · Exceptions 1`, and clicking 27 opened that date's `Day` with the
real card (afternoon window · `No delivery order yet` · customer · Likas, Sabah · goods · HOUZS
· `Delivery confirmed`); `No logistics picked` → header select-all read `33 selected · Clear ·
Assign logistics` in place with the footer `33 deliveries` (cleared; no production assignment
was submitted); `Week` returned the Calendar. Measured over SQL the same day: production holds
no recorded delivery attempt, photo ledger or signed document yet, so the `Upload delivery
proof` and `Failed Delivery` queues honestly read 0. Windows verified at all three breakpoints
on the seeded preview (desktop Week / Day / Month · tablet three-day Week and Month · phone Day
list with the kit date control and no Day/Week/Month control). Typecheck clean, 3,983 web tests
green (119 in the two Monitor suites). No migration, no RLS change, no new writer.

**DEPLOYED 2026-09-07 — Monitor default landing correction, PR #1125, main SHA
`ccc4c63b4aa8294fe91103dda0b36395606514a5`, production converged (deploy probe reports that
exact SHA and the served bundle carries the ruled view order).** The §8 owner correction is
live and was verified through an authenticated Operations session on production:
`/operation?tab=delivery` lands on **`All delivery work`** — the selectable DataGrid listing
all 87 real delivery scopes, DO-less/dateless/partnerless rows included, footer `87 delivery
scopes`; the rail reads the ruled order with the real counts (All delivery work 87 ·
No logistics picked 35 · No confirmed date 86 · Calendar 0 · Overdue 1 · Failed Delivery 0 ·
Delivered — Proof Required 0 · Waiting for warehouse 0) and LOGISTICS carries no duplicated
unassigned row; `No logistics picked` → header select-all read `35 delivery scopes selected ·
Clear · Assign logistics` (the governed dialog opened on the seeded preview; no production
assignment was submitted); the explicit `Calendar` pick opened the fixed week Mon 7 – Sat 12
Sep with the honest spanning state and the REAL `86 deliveries need a confirmed date.` door.
Typecheck clean, 3,979 web tests green (91 in the two Monitor suites, including the default
landing, the ruled order, the all-dates unassigned queue and the Selangor combination).

**DEPLOYED 2026-09-03 — Delivery Card 07, PRs #1065 + #1068, production converged at
`1ffb21e8882ebd7e46b2851ce090f24f17d1570a`.** The ruled partner screen (§5/§13) is live:
`Delivery dates` at `/delivery-partner/arrange` — one phone-first column, the ruled minimum
facts, and exactly two acts, `Save Delivery Arrangement` and `Cannot Deliver` (governed reason;
`other` demands the note; a reported scope reads *Carres Operations is deciding*). The API is
partner-gated with service-role reads narrowed in code; another partner's scope answers 404;
the PUT accepts only the four partner fields. Migration `0417_the_partner_says_it_cannot_deliver`
(probed in a rolled-back production transaction, applied as the exact file, tracker row matching
the file name) gave the arrangement-events table its scope columns — which also repaired 0412's
latent door defect, stated plainly in that migration's own header. The merge collided with a
sibling's `0417` sixteen seconds apart; the deploy gate correctly held production, and the pair
is baselined in `check-migrations.mjs` with its measured state (#1068). The legacy Accept-based
partner kanban's retirement, POD work and the Operations Work row raised by a Cannot Deliver
report remain named follow-ups, not accidents.

**DEPLOYED 2026-09-01 — Delivery Card 06, PR #1048, main SHA
`feec4618f053b183b8a66f94c884799db3051615`, production converged.** Migration `0412` was
probed in a rolled-back production transaction, then applied as the exact file; the tracker
tail reads `0412` and the column + door were measured live. Condominium registration is a
Delivery-owned arrangement field in Edit Delivery's Condo-only block, and `Copy message` /
`Open WhatsApp group` quietly record the `message_prepared` activity through the one SQL door —
an activity fact that confirms nothing and moves no arrangement field.

**DEPLOYED 2026-09-06 — Monitor month calendar + fixed windows, PR #1119, main SHA
`88c76100fd7a40623c1904030869c36031303de8`, all three canonical surfaces converged (deploy
probes).** The §8 month-calendar correction is live and was verified through an authenticated
Operations session on production: the complete SEPTEMBER 2026 month fixed at the rail's top
(Sunday-first per the owner's sketch, selected date blue, today distinguishable, Sundays
muted and unclickable, the work-day DOT visible on the real Thu 27 Aug confirmed delivery);
month arrows browsing to AUGUST 2026 and back; clicking 27 opening the fixed operating week
Mon 24 – Sat 29 Aug with its real card and partner, the picks cleared and `?date=2026-08-27`
on the URL; `All delivery work` listing all 87 real scopes in the corrected column order with
the month still in view. Windows verified at all three breakpoints on the seeded preview
(desktop week · tablet Thu–Sat half-week · phone one-day list with the kit date control).
Local full-suite runs that night were polluted by overlapping sibling vitest processes (the
rotating purchasing failures never reproduced twice and passed 126/126 solo and 235/235 on
clean main); CI's clean runner passed the full suite before merge.

**DEPLOYED 2026-09-06 — Monitor work lists + Delivery Orders Register correction, PR #1109,
main SHA `22bf71493b5c6f12c946c3898a2cf13477ca33eb`, all three canonical surfaces converged on
that exact SHA (deploy probes).** The 2026-09-06 owner UI correction in §8 is live and was
verified through an authenticated Operations session on production: one WORK TO DO rail group;
REGION as flat direct state names with real counts; LOGISTICS listing only carrying partners
plus `No logistics picked`; the spanning empty-range state printing the REAL 86-deliveries
count with its `Open No confirmed date` door; the `No confirmed date · No logistics picked`
combined summary narrowing 86 → 35 with `Clear filters`; select-all over the 35 visible rows
producing `35 delivery scopes selected · Clear · Assign logistics` in place; and the Delivery
Orders register on the full Register grammar with its WORK TO DO / DOCUMENT STATUS rail and
`Print {N} delivery orders` selection output. No migration, no RLS change, no new writer — the
one governed assignment door is reused. Named follow-up, not an accident: the `Check delivery
proof` queue joined on 2026-09-13 with the §6 proof-review record (Card 13).

**DEPLOYED 2026-09-04 — Delivery CARD 01 · Monitor Calendar, PR #1101, main SHA
`e04dc00708eb2f40f001b8dedd8a4721a24c3875`, production converged (deploy probe).** The four-page
map's first page is live: Monitor is the read-only six-operating-day calendar at
`?tab=delivery` (mobile: one-day list), the Portal sidebar carries the Delivery module with
Monitor and Delivery Orders, and `/operation/delivery-orders` reaches the existing register
again instead of redirecting. Every card is one link — an issued DO opens the Delivery Order
object, a scope without one opens Edit Delivery — and no Delivery writer, evidence change,
partner file or migration is in the diff. Walked on the seeded dev preview at 1920/1440/1130/
375px; the walk's own findings (raw partner id on the rail · NEEDS CHECKING hidden behind the
window · plain REGION rows) were fixed before merge. Named follow-ups, not accidents: a bulk
`Assign logistics` surface (the retired listing's door), the Delivery Orders register's own
redesign Card, and owner acceptance of the PROPOSAL copy (`Monitor` · `Calendar` ·
`NEEDS CHECKING` · `Search deliveries…`).


### Supplemental production acceptance · 2026-09-13 23:32 MYT

Card 12’s representative manager save is now verified as principal on the existing E2E LP-X fixture, persisted after reload and restored to its original value with both audit entries retained. Card 18’s office form was walked as principal: Building type is required, the retired address-later control is absent, and missing address/building/date facts disable Create order with the governed message. These are authenticated observations on `f2fb3efeb89c395dd9f7ee96cdc49d60e6e103ff`; see the supplemental sections of Cards 12 and 18 for exact test facts. Dealer POS remains open: the working dealer-test login reaches first-time staff PIN setup, not the wizard. No identity/security setup was changed. Cards 19/20 are being handled in their existing Delivery workspaces; Card 21 owns only legacy warehouse-pick application retirement, with database retirement explicitly still outstanding.

### Document ownership correction · Card 22 · production verified

The SO-1362 acceptance read found that an intermediate DO borrowed its sibling final DO’s signed document from the order mirror. Card 22 binds signed-file presence, download and review timestamps to the exact DO, using document-bound evidence or an explicitly matching order mirror. Intermediate arrivals retain their own recorded photos and show no customer signed-paper demand. This is a read correction with no migration or Unit write; production closure is recorded below.

### Production convergence checkpoint · 2026-09-14

All five production surfaces converged to `9dd3945b8d451e142d223752bbe91f243357bd0e`. Authenticated checks confirm the intermediate SO-1362 DO is Arrived, each DO uses its own source warehouse, and customer delivery/partner/proof reports exclude the intermediate trip while warehouse handovers retain it. Both legacy warehouse-pick application doors return 410 without changing the fixture order or allocation. Database 0501 is recorded, its three retired functions are absent, and the post-migration derived-total refusal probe rolled back with qty 4 / reserved 2 unchanged. Exact observations are appended to Card 21. Signed-file ownership and the Register’s remaining intermediate proof absence are Card 22 work; the dealer POS staff-PIN login remains outstanding; SO-number acceptance was subsequently completed on `a5646d2d` as recorded above.

### Signed-document convergence closed · 2026-09-14 01:26 MYT

PR #1295 is deployed and authenticated on all-five-converged `12d1a264bcf17cd9c813f739dfd9d446c6813023`. Final PR CI passed 11,201 tests (7 optional integration tests skipped), and the exact-SHA deployment repeated all required checks successfully. Card 22 records the precise CI/merge ordering and production proof. Intermediate DO-130926-0842 has no borrowed signed file or customer proof demand; final DO-130926-3223 retains its downloadable nonempty signed PNG. Register distinguishes the two documents and counts one missing customer photo, no missing signed paper. Both retired warehouse doors still refuse with 410 and the exact order/allocation facts are unchanged.

**Acceptance boundaries retained:** Card 12 manager Settings save was persisted, re-opened and restored. Card 18 office form has both missing-fact refusals and a complete draft reaching enabled Create; no new post-gate order was submitted. Dealer POS remains blocked before the wizard by first-time staff PIN setup and needs an existing test staff login whose setup is complete. Responsive smoke measured 582×704 only; requested 375/1130 overrides did not change the actual browser width, so exact-width acceptance is not claimed. SO-1362 is completed and correctly absent from Monitor, so an active intermediate Monitor row was not recreated for this walk. Loan offer/acceptance and the Journey’s exact Unit handovers use the earlier recorded production evidence; actual loan Unit issue/collection, returned-goods arrival and every split/conditional/postpone variant were not newly replayed end to end in this convergence pass. The prior Card probes and automated coverage remain evidence at their stated level. These boundaries prevent this checkpoint from being read as a completed exhaustive production matrix.

**Separate observed Orders follow-up:** number/UUID fan-in now loads Order Route, but the completed Journey’s existing whole-order route still displays unchosen logistics/date and a not-ready gate beside its Delivered result. Card 19 intentionally changes identity resolution only. The Journey-aware Order Route projection needs its own scoped correction; this convergence record does not certify that unrelated arithmetic.

### Customer summary cell — owner-approved 2026-10-04

IMPLEMENTED in the shared CompactModuleCard and Sales Order adapter. This is a display rule,
not evidence that an individual order has a customer-agreed date. In the compact Delivery card, the final customer
leg's third summary title is `Customer`, replacing `Confirmed Delivery`. Its primary value is
the customer-agreed operational date and, only when recorded, the agreed time/period on the
same line: `31 Oct · 3:00 PM` or `31 Oct · Afternoon`. With no agreed time show only the date;
never render `No time`, an empty time placeholder or a new row. The supplementary status is
`Date confirmed`; before agreement show `Date not confirmed`, without inventing a date.
Long date/time values may wrap within the existing compact primary-value area, preserving
all four title/value baselines and not widening or vertically centring one cell.

Clicking the cell opens the existing inline arrangement operation. Compact Customer fields use
two columns above 400px card width and one below; kit dropdown/date controls keep their visible
field borders. Logistics keeps its required partner, crew, ETA, condo and reply evidence fields,
but uses the compact two-row condo input without the explanatory paragraph. Both editors retain
Cancel/Save, source/evidence requirements, permissions and server validation. The title does not change
Requested delivery, ETA, contact evidence, next follow-up, source write ownership or DO gates.
Only the final customer leg uses `Customer`; an intermediate warehouse leg must name its actual
receiving destination under the Journey model, never pretend it confirms a customer appointment.
Shared composition and alignment come from the kit `CompactModuleCard` and its one contract,
`docs/ui-reference/MODULE-CARD-TEMPLATE.md`; the /ui Delivery example is a UI example, not order data.

## Delivery pages follow Houzs Transportation (2026-11-01)

Weisiang's decision (WhatsApp, 1 Nov 2026): Carres takes Houzs' structure, wording, columns and page layouts; Carres keeps its colours and logo. This overturns the owner column rulings of 2026-08-18, 2026-09-09 and 2026-09-11 on the Delivery Orders register defaults and the 2026-09-11 status dropdown. Jess was not part of this decision.

- **Delivery Orders** default columns: `DO No`, `DO date`, `SO No`, `Invoice No`, `Customer`, `Delivery Date`, `Driver`, `Ref No.`, `Status`. The earlier defaults stay in the chooser, next to `Amount`, `Salesperson`, `Vehicle`, `Phone`, `Email`, `Address`, `City`, `State`, `Postcode`, `Building Type`. `Delivery Date` is the register's heading for the scheduled day.
- The page has tiles `Total DOs`, `Revenue`, `In transit`, `Delivered`, status pills with counts, and a date window by `DO date` or `Delivery Date`. `Work to do` stays: Houzs has no such queues, and the proof doors depend on them. A cancelled document is not revenue; a warehouse leg carries no amount, so a Journey's order counts once.
- **Delivery Order page** sections: `Customer info`, `Delivery address`, `Delivery info`, `Line items`, then Carres' own history, handover, evidence and exception sections.
- **Logistic Overview** (`?tab=logistic-overview`) is added beside Monitor, which stays because it records results. It reads the register and the planning feed and stores nothing. It reads the newest 500 documents.
- **DP Orders** gain `Schedule` and `Cancel` on the row menu. **Coverage & Fleet** (`?tab=coverage-fleet`) holds Regions, Residence rules and Fleet.
- **Lorry Capacity** takes a date range, a lorry pick and Houzs' eight tiles. **Lorry Live Map** shows last seen as an age and calls a position old after 15 minutes (was 30).
- Page words: `Last Mile Delivery` (was Fleet Day), `Lorry Live Map` (was Live Map), `Carriers & Rates` (was Rate Cards).
