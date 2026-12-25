# ORDERS — MASTER

> **Replaced by Houzs engine page 11 Nov 2026.** The Carres Sales Order register and object pages under `/operation/orders` (the menu's Sales Orders row opens the engine's Sales Orders) were removed from the portal; Houzs's engine pages (`/operation/sc/<row>`) are the screens now. Business law below is unchanged; where a section describes a Carres page, component or route as current UI, read it as history.


## Carres Orders work view and Operations PIC — owner rulings (Jess) 24 Dec 2026 · APPROVED / NOT BUILT

Asked one question at a time; each line is Jess's own answer. Design preview: artifact "Orders work view and Operations PIC plan".

Operations PIC and Duties
1. Duties are a list Jess adds herself in Settings (`+ Duty`: name, how many people, split). No code change per new duty.
2. A duty with several people splits by date; per duty choose whole month, half month (1–15 / 16–end) or weekly rotation. One person shows as mainly responsible each day.
3. The system rotates duty holders monthly and evenly; Jess may override. A newcomer gets no duty in the first month. Leave or leaving raises a reminder.
4. Order share is a rule set once; headcount changes recompute it. PO Duty gets half a normal share; GRN Duty gets a normal share; a newcomer gets half in the first month.
5. New orders go to the person with the fewest open (not yet delivered) orders against share. Urgent orders (Cust. ETA within a Settings number of days, now 10) are balanced separately.
6. Outstation: Settings may name a person per region (Johor, Singapore, East Coast, Penang, …) or leave it blank (normal rule). Now all regions: Yi Jun. If that person is away, the normal rule applies.
7. Staff may change an order's PIC with a reason; every change is recorded.
8. Unrecorded absence: not online by 10:00 → new orders pause for that person and Jess is told; resume the moment they are online; no catch-up burst.
9. On leave/MC the PIC stays; the colleague sees the orders as "Cover for X" on My Task; actions record who did them.
10. Leaving staff: one "Leave company" press; the system proposes the split by the normal rule (urgent balanced); Jess confirms; each order keeps "Was X".

Sales Orders list as the Orders work view (no new page, no new pill)
11. Keep the existing Houzs status pills; add none. The list opens grouped Outstation then Klang Valley, each sorted by Cust. ETA earliest first, remembered.
12. Column names use the current Portal (Houzs) dictionary so IT can follow them (Jess, 25 Dec 2026; replaces "Orders-tab names"): Doc. No., Operations PIC, Ref No., Debtor Name, Delivery Date (the date the customer now wants; shows the current date only), City / State, Stock Status (alert words inside), Lorry Plate, Note.
13. Customer Request and Carres Remark live in the existing Note as two lines ("Customer:", "Carres:"), typed in two boxes in the quick view.
14. No Stock No: follow Houzs quantity stock.
15. Logistic is read-only on the list, from Delivery Planning (transport company, lorry, date); assignment stays on Delivery Planning; NETS will use the same page later.
16. An order without a Processing Date never takes stock; stock goes to the earliest Cust. ETA with a Processing Date (Houzs allocator already does this — verified 24 Dec 2026 on CR-GRN-2612-001 → CR-SO-2610-039).
17. Who gets arriving stock (Jess, 24 Dec 2026, chose 1): the system gives it automatically, as Houzs does today (earliest Cust. ETA with a Processing Date first). Staff may still move stock between orders; every move is recorded. This replaces the Google Sheet rule "the system only suggests, staff decide" for the Portal.
18. Alerts (Jess, 25 Dec 2026: alert everything that needs action; no new column — the red words sit in the existing Stock cell): "No PO", "Stock after Cust. ETA", "Ready, no lorry", "Balance not paid" (pay-before days from Settings); several joined with " · ".
19. An order without a Processing Date is not yet an Operations order: hidden from the Operations work view (Sales still see it), and it takes no stock.

## Sales Order label correction · owner3Nov2026

**RULING:** the full Sales Order listing's Processing Date heading becomes **Proceed Date**; Customer’s original requested delivery becomes **Customer Original ETA**. Use the same names in the column chooser, export, accessible label and date filters. Keep orders.proceed_date and the preserved revision1 request readers unchanged; do not substitute actual release time, current request or Logistics ETA. Shared Shell review also found title20/500 with−.02em tracking and Tasks toggle8px radius/global Search/Team/Alerts34px controls; restore the existing MASTER20/600/−.01em title and6px/32px control tokens through shared components. The full-view Balance amount uses the existing13/500 ink value role; status colour remains in the owning payment pill, without changing balance arithmetic. These are corrections to the existing kit, not a new layout. Source/geometry measurements, focused checks and exact-head release/production evidence are recorded in [PR#2221](https://github.com/wenwei4046/Carres-Portal-v2/pull/2221); explicit full-column and saved panel choices remain supported.

## Current Sales Order frontend adoption ·2Nov2026

**IMPLEMENTATION / owner-commissioned whole-page adoption.** This integrates the reviewed Tasks correction against main `7058c36e5`; main's264px Summary/four current-list KPIs, table roles,2:1 real-PDF record and shared Modal fullscreen/Escape/focus return remain. The wide inline SO PDF card now follows the current340px reference with internal document scroll; narrow stacking and fullscreen sizing remain separate. The Summary month control and shared toolbar controls use the admitted6px control family. Quick reference reuses the shared quick-view Drawer with its560px dark identity header and focus/Escape handling. Source-owned Route party cards have one recommended Now without suppressing parallel actions; staff identity uses the shared Shell palette.

The existing Overview is the default fit-capable view: order number then SO record date, Items, Stock, Delivery, Payment, PIC and Problems. Proceed date remains optional. Number/date use the shared pinned prefix: both pin from768px available canvas, number only below; required prefix fields cannot be hidden or reordered. Empty team/area/ETA facts remain blank. A filtered footer uses the existing permission-scoped server count and omits the denominator when unknown. Measured starting widths for this view use the existing grid’s70%/52px fit bounds. The shared grid reserves a stable scrollbar gutter and applies the same computed tracks to flat-table colgroups, preventing intrinsic cell content from silently widening the table. The PDF scrolling surfaces likewise reserve their gutter before async page replacement, preserving100% paper fit without capping enlarged pages. The full16-column Sales Order view remains selectable; its facts, filters, exports and per-view layouts/widths are retained. Explicit `cols` links win. A legacy unversioned saved `so` pointer no longer forces the old wide default; its stored data is not deleted. New explicit `Save as my view` records carry `layoutVersion:2`, so a deliberately saved wide view still reopens. This is an implementation of the current default-fit contract, not a new business ruling or a changed read population.

Tasks list/opened content and PO's admitted embedded sender reuse the current shared kit. PO batch/bundle, Repair Order and Purchase Return's existing send surfaces share Download / WhatsApp or Email / Record the result while retaining their own writers, permissions, version checks, partial results, proof and retries. No Return/Repair Work admission is invented. Source/error/empty/loading states, Route/Timeline, quick card, exact PDF, draft-tab retention and desktop/narrow layouts are checked locally with TEST fixtures. Review branch264 focused checks/typecheck/lint passed. Controller final19 TaskView/TaskList checks passed, including a mocked MY-aware WhatsApp channel check. Final source `1e2dc0725` Linux screenshot run41568322123 passed; complete list/Tasks images were visually reviewed. Shared kit source/token and TaskView checks17/17 passed. Final hosted checks, screenshot baselines, merge/deployment and authenticated production proof are recorded in [PR#2201](https://github.com/wenwei4046/Carres-Portal-v2/pull/2201); local previews never prove real sends or production completion.

## Current Summary placement · owner2Nov2026

**RULING / frontend delivery commissioned:** the four current-list facts `Total Orders`, `Revenue`, `Outstanding`, `Paid` belong at the top of the existing shared Summary, using its plain label/value rows. Remove their separate cards above the table. This applies the existing accepted-template law that money totals live in Summary; it does not change their arithmetic. Their scope is the current `Open` / `Delivered` / `All` list and its filters, identified separately from the existing month picker. The month picker continues to govern only the proceeded-month, category, delivery and problem facts below it; it must not silently change list totals. Summary's existing collapse/overlay, scroll and keyboard behaviour stays. No new component, backend writer or permission is introduced. Implementation/release evidence is recorded in the current frontend-adoption entry above and PR#2201; re-measure its current checks, merge and production state before quoting completion.

## Current shared UI intake ·30Oct2026

The owner commissioned kit/rule publication and complete Sales Order frontend adoption; the current implementation and release evidence are above. Follow [UI MASTER current template](../ui/MASTER.md#current-shared-template--owner-adoption-30-oct-2026) and its30Oct reconciliation for Shell, table, surfaces, document-card composition and Send task presentation. These replace conflicting older visual measurements and blanket50:50 document-bearing record presentation below; historical build evidence is not current visual law. Lists stay lists; document-free objects do not acquire a PDF. Module business facts, saved document versions, permissions, writers, approvals and downstream ownership remain unchanged. Frontend adoption is measured through the implementation/release evidence above; this kit intake does not change backend business law. All modules consume the same Shell and shared components; no local kit or task engine.

## Current Order Route presentation — owner24Oct2026

The latest Sales Order Template Spec in `../ui/MASTER.md` replaces the old GOODS/DELIVERY/PAYMENT group-band Overview with one Journey line and party cards: Purchasing/Supplier, Warehouse, Logistics and Payment. Overview, Map and Documents read the same source-owned facts. Remove the duplicate GOODS Overview band; retain per-SO-line procurement, PO/source, received/accepted/damaged/wrong quantities, exact Units, location and evidence within the owning party card and source-linked Map/Documents. This is a presentation correction, not permission to discard the goods-chain readers or merge goods with stock ownership.

One Now is the recommended current focus; parallel procurement, booking, collection and preparation remain independently actionable under their own permissions/gates. Completed labels report actual results, optional steps show not-applicable only when their source says so. Never derive delivery completion, proof acceptance, DO issuance or customer agreement from prototype arrays, ETA or the first unfinished node. The supplied9 display slots are captured in UI MASTER; the referenced Ops§4 source is unavailable in the supplied package, so exact business-step admission is not established by prototype comments.

Historical group-band dimensions/status evidence below describes the old presentation, not a second current design. Detailed business truths/readers remain binding. Missing values now show nothing; failure and required-field messages remain explicit. Document separator shape follows current COPY; allocator policy and stored identities are not changed by the template. No application implementation, production verification or Receiving#2111 work is commissioned by this reconciliation.




**Design handoff21Oct2026:** Purchasing export28 includes the SO Outright v12 and DO Unit-reader examples. Shared measurements, states and the resolved21Oct baseline are maintained only in [UI MASTER](../ui/MASTER.md#purchasing-design-handoff--21-oct-2026--it-entry); this is not an independent claim that the whole Sales Order design was newly reviewed. IT owns backend implementation.

**All listing appearance — the shared listing template (UI MASTER §6.0):** follow
[UI MASTER §6.7 Portal-wide listing readability](../ui/MASTER.md#portal-wide-listing-readability--built-2026-09-17-slice-1--authenticated-walk-owed).
This is the shared default, not a PO visual pilot. Preserve this module's filter content,
control types, special schedules and business behavior; no page-local appearance specification.


> ## ORDERS V1 — historical implementation evidence
>
> **Orders V1 is historical implementation evidence. It is not the architectural template.**
> It is the only place in the business where the whole customer journey was built end to end,
> and its measured record is the evidence base for
> [`../ERP-ARCHITECTURE.md`](../ERP-ARCHITECTURE.md).
>
> **Each responsibility evolves independently. A redesign changes only the responsibility being
> redesigned.** D1 and D2 were fixed in place as production-critical defects;
> **D3 · D4 · D5 · D8 · D9 were not.**
>
> **Every one of those five is a question about where a responsibility belongs, not a bug**, and
> the architecture is where that is answered. **Some of them will disappear because the
> responsibility moves to another module.** §12 keeps them for that decision, not for a fix.
>
> **The only Orders document.** Overwritten when something is re-ruled; never versioned.
> **You read `CLAUDE.md` and this file.** Open `COPY-STANDARD.md` for a word,
> `ACTION-FLOW-STANDARD.md` for the engine law, `01/02/03-*.md` for a token, `ENGINEERING.md`
> for mechanics. **Do not read them to start work.**

| I am working on | Read |
|---|---|
| anything | **§1 · §2 — short, and they bind everything** |
| the Orders list | **§3** |
| the order drawer | **§4** |
| goods on an order | **§5** |
| a delay | **§6** |
| delivery on an order | **§7** *(the Delivery PAGE is [`../delivery/MASTER.md`](../delivery/MASTER.md))* |
| money on an order | **§8** *(the collections desk is [`../payment/MASTER.md`](../payment/MASTER.md))* |
| documents and evidence | **§9** |
| something decided and not built | **§11 Approved Evolution** |

---

# §0.0 · SALES ORDER COMPLETE BLUEPRINT — owner-approved 2026-10-01 · PLAN COMPLETE

Jess approved the consolidated whole-domain recommendation after the scoped amendment rulings.
This closes PLAN review; it does not certify whole-module implementation or authorise deployment.
Keep the current navigation, flat register, the accepted shared listing rows (UI MASTER §6.0) and 51px goods rows, order detail and PDF split,
revision/history, one amendment entry and owning-module boundaries. Apply the existing One Kit;
no full-page replacement or alternative design system is approved.

**Evidence boundary.** Complete audit: Carres `74b4981b62a50cb159d677e07429f8fc03fcf519`,
Houzs `ecce2e9676acc555efa8b2c30e78052b2ab54749`, local 2990 committed source
`a600b8d7417120d25bbd021820fc6b3ec4f92081` (not verified against its latest remote).
301 scoped unit/mock/source tests passed; desktop 1440px and phone 390px real Carres components
were observed with isolated fixture data. These are not production, full keyboard or live-data
acceptance. **Persisted to main 2026-10-06** (the rulings had stayed on unmerged docs PR #1826,
`9153f309f`; the owner confirmed on 2026-10-06 that they need no re-approval). Build PR #1834
(head `768fd8db9`) implements the scoped amendment slice for review only: it is OPEN, not merged,
not deployed, and its migrations `0629`/`0630`/`0632` must take new numbers after main's migration
tail before it can merge. Other rows below remain APPROVED TARGET / NOT BUILT unless separately
evidenced.

## Approved handoff scopes and business acceptance

| Capability / scope | Keep or exact improvement | Acceptance boundary / owning dependency |
|---|---|---|
| Register, filters, reports and exports | KEEP shared DataGrid; IMPROVE the complete permission-scoped population, stable sort, totals and export rather than filtering a truncated 500-order sample | More than 500 matching orders do not disappear; list, totals and all-matching export reconcile; selected-row export is explicitly distinct; pagination changes loading only |
| Monthly demand | KEEP two blocks, one month-row table, one-select Sales Location and existing rail; preserve active location/region/category through month, Before, After and no-date drill-down and return | The opened orders are the exact same population, no silent filter loss; no pivot, chart, multi-select or second coverage table |
| Unknown facts and line attribution | IMPROVE unreadable versus genuine zero, missing catalogue versus source failure, and exact SO-line/Unit attribution | Unsupported purchase calculations are not zero; repeated SKUs do not establish line identity; uncertain legacy allocation stays visibly uncertain; Purchasing/Stock/Delivery own facts and calculations |
| Staff amendments | KEEP the single whole-page draft and evidence gate; implement the current Staff amendments and Sales Approver, date and system-charge rulings in this MASTER | One request, one effective result after applicable gates; mixed changes never partially apply; ~~ordinary changes do not wait for owner approval~~ OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): every amendment waits for the approver in the Amendments queue; actual submitter/confirmers and PIC notification preserved |
| Concurrent editing | IMPROVE save/submit with the editor's original baseline, in addition to approval-time stale checks | Two editors cannot silently overwrite one another; conflict keeps the draft and exposes what changed; same amendment entry, no new draft engine |
| Documents, history and failures | KEEP issued originals, immutable revisions, labelled reconstruction and real actor history; make failed original capture visible and retryable, with governed actionable write errors | File failure does not undo an effective revision, impersonate an actor, fabricate a signature or pass reconstruction off as the issued original; retry cannot duplicate the business change |
| Existing approved document details | IMPROVE the multiple-PO cell to every PO number on one line, comma-separated, each its own link (owner 2026-10-06), and deliver already-approved numbering with compatibility | Old references remain searchable/linked, historical documents are never renumbered, no unrelated Subscription redesign |
| Direct Purchasing / Delivery dependencies | IMPROVE PO revision/source-share consistency and prove preceding-leg arrival, split-trip and Unit/line consequences in owning modules | No understated procurement demand or premature next-leg release; SO reads and links rather than writing PO, stock, delivery or money facts |
| Work, Quick Rail and Calendar | KEEP shared Work/duty/history engines; integrate approved shared destinations and exact object/date deep-links | No duplicate personnel list, customer centre or SO-private task engine; shared customer identity/portal scope remains Workspace/UI-owned |

**Staff journey.** Find the order with the existing register, check current promise and issued
file, edit once, review Before/After and evidence, then see whether the request took effect or
which supplier/eligible approver is awaited. The original effective order stays authoritative
while waiting. Work points the responsible person to the owning confirmation/action. Operation
helpers retain their own identity; the PIC receives the outcome. Purchasing manages the supplier
commitment, Delivery manages arrangements and issued DOs, and Payment manages refunds and actual
money. History and saved documents explain what happened without inventing missing evidence.

**UI reuse decision.** Existing Carres table, rail, Tabs, Modal/DialogFrame, EmptyState, buttons,
detail/PDF and Work components are READY. Houzs shared list/export predicates and save/confirmation
interactions are REUSE CANDIDATES as patterns. Reference source-code rights/dependencies and Carres
schema/security compatibility are not cleared; no source copy is designated COPY REQUIRED and no
unmeasured saving is promised. Reject its independent partial amendment lanes or logistics control
over the SO customer promise. A real missing shared interaction follows UI MASTER admission and
its /ui example, not a page-local replacement. Every delivered slice must specify visible fields,
actions, permission/loading/empty/error/waiting/success states and measured desktop/phone journeys.

**Intentional exclusions.** Preserve 0329's separate attribution request and eligibility; do not
expand post-Proceed ordinary-address restrictions, arbitrary non-delivery service pricing,
copy/scan/bulk amendment or approval, Subscription scope, or full Purchasing/Delivery redesign.
Previously approved future targets are not cancelled. Sales Approver's post-Proceed cancellation
gate is approved but not a complete stock/PO/refund consequence policy: approval alone never means
all obligations are settled. Unsupported consequences must not execute automatically. Genuine
blocking contradictions are reported together with the smallest recommendation; missing code is
not a new owner decision.

**Delivery control.** This document is the one plan authority, not a second implementation queue.
BUILD owns Cards only under its explicit commission. #1834 remains a partial commissioned slice;
plan approval does not expand it silently. Release requires exact-head checks, migration upgrade
proof, duty configuration readiness, real staff journeys and recovery steps. A passing CI or
rendered fixture is not live acceptance. Merge to main currently triggers deployment; no main
merge, production write or live duty assignment is authorised by this PLAN ruling.

## Preserved approved scopes from the 2026-09-26 blueprint


**Eight segments were reviewed and approved by Jess on 2026-09-25/26 and are persisted in this
MASTER, COPY-STANDARD and UI MASTER.** Implementation is partial and evidenced per scope below;
no blanket NOT BUILT or whole-module production claim applies. The Order Route Blueprint of
2026-09-24 is folded in and its file deleted (Law 5). Every scope below is a dependency-ordered,
unnumbered BUILD handoff boundary: it has approved business truth, approved UI/word truth, one owner
and an acceptance boundary, and no owner decision blocks it. The BUILD/DELIVERY lane authors Cards.

| Scope (dependency order) | Approved truth | Acceptance boundary |
|---|---|---|
| **A · Order Route reads its owners** | §0.2 THE DELIVERY GROUP READS DELIVERY'S OWN RECORDS · THE GOODS CHAIN READS PURCHASING, RECEIVING AND STOCK · THE PAYMENT NODE … TWO LINES · `⚠ unreadable` · `PROPOSED CHANGE` banner · lanes per scope | SO-1362 (two legs, delivered) draws two DELIVERY lanes, two issued DOs, `Delivered to customer`, `Paid`; SO-1319 draws `PO Delivery Date`, `0 of 1 received`, `Hold delivery` / `RM 1,249.00 unpaid · by {date}`; a thrown Purchasing read yellows one line only; a `submitted` amendment shows the banner; route facts load only with `?route=1`; the four orphaned components deleted |
| **B · Identity and History** | §0.1 WHO ACTED IS DECIDED ONCE … · HISTORY TRANSLATES AT THE READ BOUNDARY · BELOW 768px THE HEADER IS TWO ROWS | `principal@carres.com` events print `Staff identity not recorded · Principal`; `awaiting logistics triage` never prints; `Not recorded → No`; at 375px `SO-1365` and `Print` never overlap |
| **C · SO page locked state** | §0.1 THE LOCKED STATE (five rules) | View and Rev 1 render zero row writers, `RM 1,399.00` text, `RM 0.00` discount, no `*`, no TBD checkbox in Edit |
| **D · Register close-out + no dash (portal-wide)** | §0.1 REGISTER CLOSE-OUT · COPY NO DASH ANYWHERE ON A SCREEN · UI §6.0 empty-cell line · `Not applicable` on Service rows | menu `View · Print · ─ Cancel SO` (owner 2026-10-05; Edit is reached through View); one population predicate; the 154-file dash sweep leaves no `—`/`–` printed as a value anywhere in `apps/web` (PDFs and WhatsApp templates included) |
| **E · Read-failure faces** | § A READ FAILURE HAS THREE FACES | a 403 on each of the five surfaces prints the permission words with no retry; no `error.message` on screen; kit `EmptyState` + `Button` only |
| **F · Monthly demand + rail** | §0.1 Monthly demand (2026-09-22 model + 2026-09-26 UI, KIT AND SOURCES) · UI §6.7 rail note · COPY Monthly demand words | Existing single-select shared rail and two-block month table reconcile with same-scope drill-down; quantities read owning calculations and buy nothing; measured at 1440/1180/820/743/390 |

**Scope A is delivered in three dependency-ordered slices (BUILD lane, 2026-09-27).**

| Slice | What it carries | State |
|---|---|---|
| **A1 · the Route tells the truth, and every line names WHO** | route facts load only with `?route=1` · `⚠ unreadable` for Delivery and Payments (a failed read never blanks the map, never prints a business sentence) · the `PAYMENT` node and band with `paymentDeadlineOf` · `SO Doc Date` and `Customer requested` · **every line is who + object + action (owner ruling 2026-09-27; words in COPY-STANDARD § The Order Route words)** · the `PROPOSED CHANGE` banner says who asked, **what changes** (the Order tab's own rows, first three) and who decides · a node that acts also shows its door | **BUILT 2026-09-27 — production walk owed** |
| **A2 · DELIVERY reads Delivery's own records** | one lane per `(leg, trip)` arranged by `routeDeliveryScopesOf` (Journey = two or more stops · split = a live document with `trip > 0` · ordinary = one scope, no plate) · the per-lane gate, issued = the row exists · leg 2's `Leg 1 arrived at {stop}` requirement · `DELIVER` through `deliveryWorkStatusOf` · photos bound to the Delivery Order's number · a transfer leg draws no photo · doors open a Delivery Order by its row id · the payment deadline counts 3 working days for an outstation partner | **BUILT 2026-09-28 — production walk owed** |
| **A3 · GOODS reads Purchasing, Receiving and Stock** | one read (`GET /orders/:id/route-goods`) arranged per Sales Order LINE by `routeGoodsLinesOf`: `po_line_sources` is the only lineage (two lines of one SKU draw two lanes) · a cancelled Purchase Order covers nothing · `PO Delivery Date` and the newest evidenced answer through `poExpectedArrivalsOf` · `Confirm ready date` only while `tomorrowDeliveryCallOf` says the day-before check is open · `receivingSummaryOf` counts, the posted GRN by its stored number, damaged or wrong · Units by `reserved_order_line_id` · `Choose Ready Unit` (the order's owner) only when eligible Ready Stock exists · a failed Purchasing read yellows the lines that read it, collapsed or not | **BUILT 2026-09-28 — production walk owed** |

**Measured while building A1, and fixed in it (2026-09-27, 1440 / 1180 / 820 / 743 / 390):** the
208px node ended every long line in an ellipsis, the new payment line included. One shared rule
(`wrapRouteText`, `packages/shared`) now breaks a row at the ` · ` separator first and on a word
second; the resolver's geometry and the canvas draw the same rows, and a screen reader is given the
unbroken fact (`RouteNode.spoken`). The `CURRENT` node's 2px border took 2px from its last row; it
now takes them from the padding.

**Measured while building A3 (2026-09-28), and what the build did about each.**
`GET /orders/:id` finds an order's Purchase Orders by the legacy `so` / `so_refs` match, keeps
cancelled ones and merges two lines of one SKU; the Route no longer reads it for goods. The old
RECEIVING node took the first session with a `goods_received_at`, which every draft has; a GRN is now
a POSTED receipt carrying its stored `grn_no`. A waiting step that owes nothing today (SUPPLIER
outside the day-before check, STOCK with no Ready Stock to choose) is neither ticked nor `CURRENT`.
On the rendered map a line from the Sales Order to a stacked goods line ran behind SUPPLIER; a
stacked line now hangs from the node above it.
**REAL GAPS recorded, not built:** `purchasing_revise_po` changes a Purchase Order line's quantity
and never the lineage, so after a revision `po_line_sources.qty` can differ from the line
(Purchasing owns it). A Purchase Order line shared by several Sales Order lines is counted as
received in lineage order, because no record says which Unit answers which line until it is bound.
`Open Ready Stock →` opens SO Batch with the order searched; it does not yet open the row.

**Found and fixed while building A2 (2026-09-27/28).** `Open {DO No} →` failed for every number
minted since 0575 (the door asked `/^do-/`), and `Open Delivery →` sent `?order=`, which the
Delivery page never read — both shipped in #1680. On the rendered Journey: a line into a lane's gate
ran behind the nodes above it (it now turns in the gap just above the gate), `DELIVERY PHOTO` was
cut to make room for `Current`, and the photo step printed `Delivery date not recorded` beside a
delivered leg.

**REAL GAPS recorded by A2, not built (Delivery owns them).** The server issues leg 2's Delivery
Order without asking whether leg 1 arrived (`attemptLegDocumentIssue` has no such requirement); the
Route states the requirement, the door does not yet enforce it. A split trip has no arrangement of
its own — `ops_delivery_arrangements` is keyed by leg — so a trip's partner and date are read from
its Delivery Order. The whole-order scheduled day still has two writers (`ops_order_control` and the
leg 0 arrangement) with no sync; the Route reads Delivery Order, then arrangement, then the booking,
the Delivery page's own order.

**REAL GAPS found in A1 — words the dictionary does not hold, so the build did not invent them.**
A failed read of Stock (the allocation), Receiving, Loans, Service Cases or Supplier Claims has no
registered failure sentence. Until the owner rules the words, a failure of any of those reads still
fails the Route whole (`This order route could not be opened`) — it never draws an empty strip as
if nothing existed. **PROPOSAL / NOT LAW**, same grammar as the three registered sentences:
`Could not read Stock for this line.` / `This does not mean there are no Units.` ·
`Could not read Receiving for this line.` / `This does not mean nothing has arrived.` ·
`Could not read the linked problems for this order.` / `This does not mean there are none.` ·
`Could not read the loan for this order.` / `This does not mean nothing is on loan.`
Falsifier: a Route opened with one of those reads failing that still draws its other groups.

**"The four orphaned components deleted" names no component.** No document, PR or commit lists the
four. Measured 2026-09-27: no Order Route component file has zero importers; the only unused
exports are `defaultExpandedGoods`, `compactOrderRoute` and `RouteActionOwners` in
`SalesOrderRoute.tsx`, all used inside the file or by its test. Nothing was deleted (red line 5);
the acceptance line is answered when the owner of that sentence names the files.

**Scope B · Identity and History — BUILT 2026-09-28, production walk owed; migration 0592 APPLIED
2026-09-28 on the owner's word (tracker `20260928022858`).** Verified under a real reader: an
operation JWT gets `(id, name, role, is_person)`, a dealer JWT gets no row. On that day `principal`,
`Operations` and the E2E test login carry every recorded History event and Revision and now read
`Staff identity not recorded`; four named accounts marked not a person (`Khor Yee`, `Samantha`,
`Herng`, `Chan chee liang`) carry none yet — if they are real staff, their person marker in Staff &
Duties must be set before they act, or their actions will read the same way. `actor_identities`
(0592) returns the account's role and `is_person`; `resolveActorIdentities` + `actorKindOf`
(`apps/api/src/lib/actor-names.ts`) are the one classification History and Revisions read. A shared
login's name never reaches the screen; its role word does. Until 0592 is applied the Worker reads
the old door and nobody is called a shared login on a guess. History drops the V1 pipeline phrase
`awaiting logistics triage` and prints `Activity` for a stored enum it does not know; a change arrow
prints `Not recorded` beside a Yes / No answer and `No {field word}` otherwise, on either side
(`describeRevisionChanges`, so History, Revisions and the amendment request change together). The
object header is two rows below 768px, measured at 375 / 390 / 743 with no overlap and no sideways
scroll; `Print` is its icon below 480px and `⋮` is 40px.
**Line3 note correction — BUILT / bounded production verification2026-10-04:** History and Revisions reuse the existing Register `OverflowText`: only a cut line opens whole. A revision keeps one version door; its note expansion sits outside that button, so no nested button or accidental version selection is introduced. Other modules retain the default shared rank rendering. Ledger/revision/form checks136 passed; the cut-note interaction test proves complete text and no version action. PR1883 deployed7f662b5 after full CI37204713835 and Deploy37205596250; five production surfaces independently matched. Real SO1362 History expands its existing Loan offered note at390px, closes with Escape and keeps the same order. SO1368 and1362 Revisions retain their original/current record; SO1368 returns to Cards/search1368. No live Revisions long-note sample was present in those orders; that variant is functionally tested, not claimed as a live sample.

**Scope C · SO page locked state — BUILT 2026-09-28, production walk owed.** ONE lock
(`formLocked`): View and a historical version are the same locked presentation. Measured on the
rendered page at 1440 / 1180 / 820 / 743 / 390: no number box, no enabled control, no label ending in
`*`, no dash, no `Select` / `Pick a date` placeholder; `Unit (RM)` prints `RM 1,890.00` and `Disc (RM)`
prints `RM 0.00`. Edit carries no `Delivery date to be confirmed`; a legacy order with no date must
pick one before a delivery/commercial or mixed edit commits; a contact-only correction preserves unrelated stored facts (owner fix2026-10-02). The full-edit gate says (`Delivery date is required. Ask the customer for the date before you save
the order.`). Card titles are black bold (`text-strong` slate-12) under the ONE KIT LAW of 2026-09-27,
which overwrites the 2026-09-21 "remain blue" ruling on this page.
**Rules 6 and 7 of THE LOCKED STATE are superseded, not built:** the owner's correction of 2026-09-27
— Operation never creates a Sales Order by any door — removes the office create door they describe.
A locked field that HAS a value keeps its grey box: that is THE SO PAGE FIELD STANDARD (Jess
2026-09-22, a grey box means "this can be changed with `Edit`"), not a gap; absent values and number
boxes print as text. A chosen value a `Select` no longer offers prints as itself (kit `Select`, BUILT
2026-09-28), never an empty box.

**Scope D, first half · Register close-out — BUILT 2026-09-28, production walk owed.** The row menu
reads `View · Print · ─ Cancel SO` (ONE ROW MENU, owner ruling 2026-10-05 — it overwrites
`Edit · View · Print`: Edit is reached through View, where it is a button pressed on purpose), built
on the shared `documentRowMenu` helper, and carries nothing of Delivery's. The engine draws
NOTHING for a blank cell (`DataGrid`, every listing alike); `0` still prints `0`. The Register's
rows and its total call ONE predicate (`salesOrderRegisterPopulation`: status not in `place`,
`cancelled`; rentals excluded on the server), riding only `?stage=proceeded`, so what Delivery, Work,
Payments and the dashboard receive from the shared list is unchanged. Measured: on that shared path
the count excludes rentals while the rows include them — left as it is, because changing it changes
what other modules receive.
**Scope D, second half · the portal-wide dash sweep — VALUES AND RANGES BUILT 2026-09-28, production
walk owed.** Every dash that stood for a value in `apps/web` and `packages/shared` is gone (about 300
lines in 150 files, one change): a blank cell, a missing label, an unread date, a PDF cell and a
select's empty row now draw nothing, or the field's own word where one reads better (`No category` in
the PO report, `No SKU` in pool usage, `No position → COO` in HR history; a select's empty row reads
its label: `Marital status`, `Bank`, `Race`). A zero discount prints `0.00` / `RM 0.00` on the Sales
Order and Invoice papers; a quantity line's Unit ID cell on the PO paper and the PO page draws nothing
(PO PDF Standard updated). A WhatsApp message omits a line whose value is missing (`REF:`,
`Customer:`, `PO:`) instead of printing `REF: —`. Every range reads `to` (`Mon to Fri`,
`09:00 to 17:00`, `1 Sep 2026 to 28 Feb 2027`). Rental's `Visits due` tile, which only ever showed a
dash, is removed. **Not swept here:** `WarehouseStockRegister`, `WarehouseUnitDetail` and
`WarehouseUnitProblemReport` belong to the open Inventory change (#1677), which removes their dashes;
and a dash used as a separator or inside a sentence (`{a} — {b}`, `Total — unchanged`): measured
752 lines in 226 files. **Owner ruling 2026-09-28:** these go too, approved words included. Two facts
become two lines where the surface has room, otherwise one clear line (COPY § NO DASH AS A
SEPARATOR EITHER). **BUILT 2026-09-28 (#1709, `a91aca00`), production walk owed.** Left on purpose:
never-rendered rule descriptions, catalog descriptions parsed as data, and the three Warehouse files of
open #1677.

**Scope E · Read-failure faces — BUILT 2026-09-28, production walk owed.** `readFailureWords`
(`packages/shared`) reads the status and nothing else; `SalesOrderReadFailure` draws it with the kit's
`EmptyState` and `Button`, centred, at most 480px wide. The Register, the object page, Revisions,
History and the Order Route all call it, and `SalesOrderAbsence` is the same block. A 403 prints the
permission words with the way back and no retry (the Register prints no button and its footer no
count); a 404 or an invalid parameter prints `Sales Order not found.`; anything else keeps the
surface's own sentence with `Try again`. No transport message reaches the screen.
**Loading geometry BUILT 2026-09-28:** the object page loads into its own split (form card skeleton ·
A4 paper frame, the same `half` / `form-first` / `stack` grid) and the Route into the canvas's own
framed box (`h-[calc(100vh-260px)]`, min 420px) with one node-sized skeleton; the kit `Loading` line is
gone from both.

**The office create door — RETIRED IN CODE 2026-09-28 (owner ruling 2026-09-27), production walk
owed. OVERTURNED 2026-10-22 by Weisiang (Mr Lim) — see "OVERTURNED 2026-10-22" under the Register;
`/operation/orders/so/new` now opens the office create page.** ~~The Register carries no `New Sales Order`; `/operation/orders/so/new` lands on the Register;~~
`POST /api/operation/orders` answers 410 `office_create_retired` before any database client opens,
with the Operation permission boundary kept. **Not removed yet:** the page's own Create mode
(`mode === "create"` in `SalesOrderWorkspace.tsx`) is now unreachable and still in the file; the
`sales_order_create` database function is untouched.

**Scope F · Monthly demand — BUILT 2026-09-28, production walk owed.** The Sales Orders page has
the shared 240px rail with the kit `Tabs` bar `Order list` · `Monthly demand` on the rail's top
divider (one row, one line; kept in the URL as `?view=monthly`). Monthly demand's groups are `Period` (`Starting month` · `Months` 1 to 6, the
resolved window printed beneath; the header prints no month count) · `Sales Location` · `Customer
Delivery Location` · `Product category`, all single choice, no `Clear filters`; they live in the URL and never carry into the
Order list. The page is two blocks: `This month · {Mon YYYY}` (`Total Qty` · `Delivered` · `Not
delivered`, ONE month) and one table, one row per month (`Before` · six months · `After` · `No
delivery date` · `Total`), columns `Month` · the four categories · `Not in catalog` (only when a
line has no catalog row) · `Total Qty` · `Delivered` · `Not delivered` · `To buy`. A month is a door:
the Order list narrowed on the Customer’s original requested delivery (`?requested=`), shown as an active
condition. `Open SO Batch Purchase →` sits under the table.
**Sources, and the arithmetic's one home:** `GET /api/operation/orders/monthly-demand` reads the
Register's ONE population past the list's 500-row cap (it pages), with Stock's Units sold against
each order; `monthlyDemandOf` (`packages/shared`) arranges them. `To buy` is SO Batch Purchase's
`soBatchOrderLineOutstandingQty` per LINE, so a Product category narrows it with the lines it
counts; an unread SO Batch prints `Unavailable`, never zero. The kit admits `DocumentTable` (recipe
3, its first column fixed while the rest scroll) and `TotalsSummary` (recipe 4), each with a `/ui`
example. Measured at 1440 / 1180 / 820 / 743 / 390: no sideways page scroll, no dash, the table
scrolls inside its own frame.
**Order list rail — Sales Location · Customer Delivery Location · Delivery BUILT 2026-09-28,
production walk owed.** Each is a read-only fact filter: Delivery asks the one goods arithmetic
(`registerDeliveryConditionOf` over `resolveUnitAllocation`: nothing sold · some sold · every
committed unit sold; a service-only order is under All only); a row clicked again is deselected;
nothing carries between the two views. **No Date group — owner ruling 2026-09-28 (Jess: "why date
got proceed date? ... today? this week, this month? i dont get it"; approved "yes").** A date is
narrowed on its OWN column's ▽ (`Proceed Date` · `SO Doc Date` · `Customer’s original requested delivery`,
each with `Today` · `This week` · `This month` · `From` / `To`), the way Shopify and Linear filter a
date: on the field itself, never a rail field picker plus a range. An old `?date=` / `?range=` link
narrows nothing, so no filter the rail cannot show.
**Obligations and Service Cases BUILT 2026-09-28, production walk owed.** `GET /orders/register-facts`
answers per order `obligations` through `completionOfOrder` (the ONE composition the object page's
`/:id/completion` now calls: goods, money in with storage, money out, loan) and `cases` from
`service_case_statuses.is_closed`; a read that failed is `null` and matches no chosen value, and the
group says it could not read. **Monthly demand Export BUILT 2026-09-28:** the view's own Row 2 carries
`Export` alone (no Search, no Columns) and writes the `By month` table as on screen (`Monthly demand
{first} to {last} {date}.xlsx`; `Unavailable` stays a word). **Not built in F:** a custom date range;
Sales Location search awaits kit admission; multi-selection is not the current approved target. **Source coverage to reconcile with Purchasing/Stock:**
SO Batch Purchase reads only `proceed_order` orders and only Mattress / Bedframe / Sofa lines, so
`To buy` is `0` for an Accessory or a `Not in catalog` line; a Unit sold before 0471 names no line
and is matched to the first line of its SKU.

**Intentional rejects / deferred (unchanged):** `Request Delivery Order` on any Sales Order surface
(Delivery's door) · `Copy to new Sales Order` · `Preview` · a stacked mobile Route · a `partial`
node mark · the direct-to-customer goods lane (Purchasing records the route first) · `Guarantee`
optional column and `Scan Order` (their own cards) · the new SO/SUB number formats and the
protected-ownership lane fold (owner decisions already recorded in their own sections).

**Standard Build takeover:** *`Sales Orders — CONTINUOUS BUILD. Read docs/orders/MASTER.md §0.0 and
its READY scopes A–F; execute each approved scope as a full production vertical slice
autonomously, in dependency order. Do not ask the owner for engineering execution choices.`*

---

# §0 · THE CHARTER — FROZEN 2026-08-08 (Loo). Phase 1 of the Golden Template.

> **Sales Order is the truth/register home of the customer order: find any order and understand
> the whole transaction — while EXECUTION and Work stay with the module that owns them.**

**IT IS A REGISTER, NOT A WORK QUEUE.** When a customer phones, an authorised operator must be
able to find the transaction and see its current truths. Prioritised work belongs to Work and
the owning execution module; it may link back to the SO but may not turn the register into a
second queue.

```
1  Which customer transaction is this?
2  What is true about it and what documents/facts follow from it?
```

**ONE REGISTER, ONE PURPOSE:**
```
DATE SCOPE   `All` = every non-cancelled order, never a month window
OWNER SCOPE  an authorised operator may find every order; owner may remain a filter
= filters narrow truth; they do not redefine the page as My Work.
```

### Current cross-module dependency boundary — owner alignment 9 Oct 2026

**APPROVED direction; latest implementation/complete production chain UNVERIFIED.** Outright
Sales is the current delivery priority. Subscription expansion is deferred; preserve authorised
existing Subscription records and links, without folding its quantities or rules into Outright.

- The Outright list's item rows name each line's supplier from Purchasing's own record (owner
  14 Oct 2026; DEPLOYED 15 Oct 2026 in #2066 `41bc9a6d3`; production read on 15 Oct: SO-1371
  B1201S-K → Nice Future, SO-1363 TRION-Q and CODY-SK → Ohana with its pillow `Not recorded`,
  SO-1362 JAGER-SS → Ohana by its Unit, SO-1340 H1401F-K → Nice Future; these are TEST/trial
  orders, not proven business records): the non-cancelled POs that source the
  line (`po_line_sources.order_line_id` → `purchase_orders.supplier_id`), else the Units bound to
  the line (`ops_stock_items.reserved_order_line_id`, reserved or sold) named by each Unit's own PO
  line; neither reads `Not recorded` (the lineage was read and holds no supplier). The cell is
  supplier provenance only: PO existence, supplier provenance and stock coverage stay three facts
  with three owners, so it never says a line must still be bought. The Catalog's default supplier is
  NOT a fallback (not approved), and a fact that was not read never prints `Not recorded`. Counted
  goods taken from the warehouse have no bound Unit, so no record names their source; missing
  provenance is not missing supply, and that stays a REAL GAP until Stock records it.
- SO shows source-owned Purchasing, Stock, Delivery and Payment facts, their original record
  links and remaining obligations. Read each owner’s effective calculation and Settings version;
  do not duplicate calculations, clocks, configuration editors or completion writers in Orders.
- Operations has no new-SO creation or money-approval door. Customer order intake stays Sales
  Portal-owned; ordinary collection is permitted source-governed work, not money approval.
  DO creation remains automatic through Delivery’s existing gates, not an SO release action.
- Collection retains Payment’s effective responsibility ledger/formal handover. Display normal
  responsible person, today’s qualified cover and actual executor separately; ordinary help
  neither transfers ownership nor grants approval rights.
- Settings SO-01/02/03 are links to the single Order Entry configuration, source operational
  rules, and personal Register preferences respectively. Central Settings hosts configuration;
  Orders does not own another Purchasing/Stock/Delivery/Payment editor. Authorised section
  delegation is an approved capability, not evidence that any access grant has been executed.
- A missing list, link or adapter does not prove absent database records. The authenticated
  Settings observations on 9 Oct are read-only evidence, not new approved defaults, save-right
  verification or end-to-end SO → Proceed → PO → PDF proof. Keep the latter unverified until an
  actual current-version chain is evidenced.

Sources: root `Carres Settings List.md`, Sales Orders SO-01–03 and “Current Settings authenticated
page audit · 9 Oct 2026”; `Carres-Business-Blueprint-RESTART-2026-10-07/OWNER-CLARIFICATIONS.md`,
“Team work and Delivery assignment”, “Variable team size” and the 9 Oct leave clarifications.
These are decision/evidence pointers; owning module MASTERs remain the operational authority.
No new design, code, deployment, account grant or production-data change is authorised here.

### WHAT SALES ORDER OWNS
```
✓ the customer order's identity          ✓ the customer
✓ WHAT WAS ORDERED (order_lines)         ✓ the customer's promise / required date
✓ PIC / ownership                        ✓ the order's history
✓ cross-module fact visibility           ✓ document and fulfilment lineage
```

### WHAT IT DOES NOT OWN — it may only READ · SUMMARISE · LINK
```
✗ issuing or managing a purchase order    ✗ receiving goods / GRN
✗ supplier claim settlement               ✗ delivery planning execution
✗ payment collection accounting           ✗ service-case execution
```

**Supplier-delay boundary — owner-approved 2026-09-24.** Purchasing owns the original PO Delivery
Date, supplier answer, governed delay reason, WhatsApp evidence and revised expected arrival.
Sales Orders reads the exact source-line impact and may open governed customer planning work; it
never rewrites either the Purchasing facts or the customer's requested/confirmed delivery date from
a supplier answer. Only the recorded customer outcome may change the customer plan.

> ### ⚠️ AND THE NEXT ACTION IS A SUMMARY, NOT A POSSESSION (corrected on the draft, 2026-08-08)
> The draft listed *"overall operational next action"* under OWNS. **It is not Orders'.**
> `Issue PO` is Purchasing's act, `Call {logistics}` over `Confirm the delivery date` is Delivery's,
> `Collect RM {amount}` is Payment's — and §1 already rules *"the same action is never defined
> in two files"*, with `packages/shared/order-actions.ts` SHARED and the Delivery page rendering
> the same computation. **Orders owns WHICH ACTION LEADS on the row. It does not own the
> action.** Left under OWNS, this is the first door through which action logic walks back into
> Orders — the exact failure this Charter exists to close.
>
> **Same distinction on the items:** Orders owns *what the customer ORDERED*. It does not own
> their STATE — stock is Stock's, received is Receiving's, bought is Purchasing's.

**THE BOUNDARY, drawn once:**
```
Customer Order → SALES ORDER (operational home)
                   ├── Purchasing  "what is happening?"
                   ├── Receiving   "what was received?"
                   ├── Delivery    "what is booked?"
                   ├── Payment     "what is still owed?"
                   └── Service     "what issue is open?"
Sales Order is the CUSTOMER-ORDER VIEW of the truth. Each module keeps its own truth.
```
This is `../ERP-ARCHITECTURE.md` Law B applied — *a summary is READ-ONLY, forever; it may
never gain a form.*

### ⭐ AND THE RULING THAT GOVERNS THE WHOLE REBUILD
```
The old OperationOrdersControl's business logic is EVIDENCE, not a UI SPECIFICATION.

    keep what it KNOWS   ≠   keep how it DRAWS
```
**Every element of the old page — `Journey · Health · Calls · Current Issues · Tabs · Queue ·
Calendar · Team` — is re-asked: does Sales Order need this fact, and if so where does it live?
Nothing survives merely because it is already there.**

---

# §0.1 · CURRENT SALES ORDER BLUEPRINT — OWNER RULING 2026-08-20

This is the current owner-approved Sales Order operating model and UI authority. It overwrites
older Sales Order placement, route-copy and action-presentation wording wherever they conflict.
The implementation record that follows is evidence, not a competing target.

**Two dates, two names — OWNER RULING 2026-10-06 (Jess) · APPROVED / BUILT ON BRANCH (rename PR open, not merged or deployed).**
`Proceed Date` = the actual day the order was handed to Operation (`orders.proceeded_at`, written by
the system at final submit). `Planned production start` = the day Sales plans production to start
(`orders.proceed_date`, asked at order entry, on or before the delivery date). Names only: no date
fact and no calculation changes. Verified 2026-10-06: the planned date sets only the pull-back
deadline (Sales may return an order to `Placed` only until it passes; `unproceed_order`) and the
header day count; it does not set purchasing timing, SO Batch admission, Ready Stock priority or any
reservation. The old name `Proceed date` for the planned date is retired on every surface (Sales
Portal, SO page, compact card and its tooltip, SO PDF, Workspace, To Order); stale PR #1494 (move the
PDF to `proceeded_at`) is withdrawn. The rename build covers the Sales Portal Step 3 field and refusals, the POS order
detail, the principal raw-order form, the SO page field/Edit/change review/revision history, the Sales Orders
optional column, the compact card fact and its `{n}d` tooltip (SO register and SO Batch), the SO PDF, Workspace,
To Order, the old Orders control export header and every API refusal (mapped by DETAIL code; the database
sentences are unchanged). `Proceed Date` stays on the register's first column, SO Batch and Ready Stock priority
(all `proceeded_at`). 🟡 The SO page change review still says `Planned production start: Purchasing's release
timing moves`, which contradicts the verified fact above; rewording it needs its own approval.

**SO Header composition correction — owner approved 2026-10-05:** remove the separate Ampang/area cell; retain the full address below Header. Requested-date label has two small lines, date and day count together beneath. The day-count tooltip states `Calendar days from Planned production start to customer’s original requested date`. This changes no SO numbering or existing issued documents.

**Customer original requested date and day count — owner correction 2026-10-05 / BUILT ON RELEASE BRANCH; production verification pending.** Header label uses two small lines: `Customer’s original` / `requested delivery`. `{n}d` means **calendar days from Planned production start (`proceed_date`) to the customer’s original requested delivery date**, calculated as original requested date minus Planned production start using calendar dates in Asia/Kuala_Lumpur. It is not days remaining from today, order age, days since SO Doc Date, actual delivery duration, a confirmed delivery date or Logistics ETA. Example: Planned production start `30 Sep 2026` and original requested date `31 Oct 2026` show `31d · Sat, 31 Oct`; the number does not change each day. Same date shows `0d`. Missing either date: omit the day count; never invent a date or show a placeholder count. An original requested date before Planned production start requires a data check; omit the count rather than present a negative delivery duration. Changing a later requested/confirmed date must not overwrite the original date used here. The SO table, card, requested-delivery filter and export read the same revision 1’s immutable `snapshot.header.delivery_date` (respecting its `delivery_date_tbd`), not the mutable order `delivery_date`. The list embeds only revision 1 via its existing user-authorized read; missing revision 1 has no original date (Header `Not recorded`, required table cell blank). A failed list read remains a failed list. Never silently substitute the current date. Other chats must not reuse the retired today-based countdown for this SO Header. Delivery’s Customer confirmation and Logistics ETA remain separate facts. Acceptance must include changing today without changing either stored date: the day count stays unchanged.

## External numbering privacy — owner requirements 2026-09-23

**RULING / APPROVED REQUIREMENTS; SO format approved below, implementation not authorized in this PLAN lane.** Jess requires
customers and other outside parties not to infer Carres' order count from document numbers, and
requires the shortest practical readable numbers. A sequential external SO reference is therefore
not an acceptable future recommendation merely because its integer capacity is sufficient.
Check the whole outward document/reference surface, not only the SO heading. This requirement
does not authorize changing existing numbers, issued documents, database sequences, permissions,
application code, or another module's identity rules. Existing implementation remains evidence,
not proof that the privacy requirement is satisfied.

**RULING / APPROVED — revision presentation, 2026-09-23.** Display the revision as a
parenthesized number attached to the base reference with NO space (owner re-ruling 2026-09-23): `<reference>(1)` for
the original, `(2)` for the second version, and so on. Do not use `Rev`, `V`, or a hyphen suffix
for this presentation. The parenthesized revision is not part of the permanent order number;
amendment preserves that number. Search by the base reference must make its versions available
without requiring the parentheses. This is approved target presentation, not a claim of shipped
behavior. Historical issued PDFs remain preserved.

**RULING / APPROVED — order numbers by business, 2026-09-23 (Jess; re-ruled the same day, replacing
the earlier five-digit SO ruling).** The two businesses must be told apart by the number alone.

**Complete document numbering table — owner agreed 2026-09-23 (Jess).** The formats below are
approved targets; delivery status differs by family and by business. Rows that were `…` are now approved as **original document date (YYMMDD) +
four random digits** (leading zeros allowed), Subscription with the `S` prefix, each prefix with its
own independent daily pool of 10,000. Previously explicit formats are unchanged.

**Implementation status — reconciled 2026-09-24 against the owning MASTERs and committed migrations:**

| Family | Current implementation and remaining acceptance |
|---|---|
| Sales Order / Subscription Agreement | **APPROVED TARGET / NOT BUILT** for the new number formats. SO object revision records now attach `(n)` to the existing reference; current-page save/view messages use parentheses. This presentation correction does not implement new number allocation or certify every amendment surface. Existing SO implementation is not proof of the new numbering target. |
| Purchase Order | **PARTIALLY DELIVERED.** New `PO` short-format allocation and independent daily prefix pools are implemented by `0574`. Purchasing MASTER §6.1 records PR #1551 (`e9bc40a0a`), production application and live formatter/pool checks; its authenticated new-PO issue-to-print walk remains owed. `SPO` numbering and the Outright/Subscription business partition remain **APPROVED TARGET / NOT BUILT**. This Orders reconciliation cites that owning evidence; it is not a new production verification. |
| Delivery Order | **BUILT** by `0575`; Delivery MASTER §3.1 owns the implementation and verification evidence for `DO` / `SDO`. This does not establish completion of other document families. |
| Other document formats in the table | **APPROVED TARGET / NOT BUILT** for the new formats. `0574` changes the shared pool key but switches the formatter only for `PO`; a per-prefix pool does not prove that each prefix's approved number shape or business partition has shipped. |
| Physical Unit ID | **KEEP EXISTING**, one shared sequential series; no new format or Subscription prefix is required. |

Existing saved numbers, issued documents and historical references remain unchanged. A built
allocator, a deployed revision and an authenticated document walk are separate evidence; do not
promote the whole table to built from any one of them.

| Document | Outright | Subscription |
|---|---|---|
| Sales Order / Subscription Agreement | `SO2609-4827(1)` | `SUB2609-48271(1)` |
| Delivery Order | `DO2609-4827` | `SDO2609-48271` |
| Manual Purchase Request | `MPR260924-4827` | `SMPR260924-4827` |
| Purchase Order | `PO260924-4827(1)` | `SPO260924-4827(1)` |
| Goods Receipt Note | `GRN260924-4827` | `SGRN260924-4827` |
| Customer Invoice / Monthly Subscription Bill | `INV2609-4827` | `SINV2609-482917` |
| Customer Receipt | `RC2609-4827` | `SRC2609-482917` |
| Credit Note | `CN2609-4827` | `SCN2609-48271` |
| Customer Service Case | `CS2609-4827` | `SCS2609-48271` |
| Loan Note | `LN2609-4827` | `SLN2609-48271` |
| Stock Transfer | `TR260924-4827` | `STR260924-4827` |
| Supplier Claim | `CLM260924-4827` | `SCLM260924-4827` |
| Purchase Return | `PR260924-4827` | `SPR260924-4827` |
| Repair Order | `RO260924-4827` | `SRO260924-4827` |
| Display Request | `DR260924-4827` | `SDR260924-4827` |
| Consignment Order | `CO260924-4827` | `SCO260924-4827` |
| Consignment Return | `CRTN260924-4827` | `SCRTN260924-4827` |
| Consignment Sale Notice | `CSN260924-4827` | `SCSN260924-4827` |
| Supplier Bill | `SB260924-4827` | `SSB260924-4827` |
| Payment Voucher | `PV260924-4827` | `SPV260924-4827` |
| Other Receivable Invoice | `ARI260924-4827` | `SARI260924-4827` |
| Other Receipt Voucher | `RV260924-4827` | `SRV260924-4827` |
| Supplier Money Back | `SMB260924-4827` | `SSMB260924-4827` |
| Internal Money Movement | `MM260924-4827` | `SMM260924-4827` |
| Journal Entry | `JE260924-4827` | `SJE260924-4827` |
| Manual Journal | `MJ260924-4827` | `SMJ260924-4827` |
| Physical Unit ID | `U1-000-001` | shared with Outright — no `S` prefix |

- **MPR** = Manual Purchase Request; the screen name becomes **`Manual Purchase Request`** (owner,
  2026-09-23). **SMPR** = Subscription Manual Purchase Request. **MP** stays Mattress Protector;
  **PR** stays Purchase Return.
- Subscription documents add **`S`** before the Outright prefix; the order/agreement exception is
  **`SUB`**. Note: Outright `SB` and `SMB` also begin with `S`, so staff read the whole prefix, not
  the first letter.
- A credit note adjusts the amount owed; it does not prove cash was refunded.
- Financial numbering needs accounting and e-Invoice validation before live use. Cross-business
  transfers and company-wide transactions still need a clear ownership rule before their prefixes are
  finalised. **Approved target, may be phased:** one PO/GRN/finance document belongs to one business, so a supplier
  delivering for both businesses receives separate documents.
- **Measured defect to fix with this:** today's Service Case number `SC`+YYMM+`lpad(seq,2)`
  (`0210:126`) truncates at the 100th case of a month; Supplier Claim today also uses `SC-` (`0288:70`).

- Leading zeros allowed: Outright holds **10,000** numbers a month per 4-digit series; Subscription
  **100,000** per 5-digit and **1,000,000** per 6-digit series (Subscription is expected to be the high-volume business; owner benchmark
  Coway ≈ 5,000–8,000 orders/month, Cuckoo ≈ 1,000/month — her figures, not measured).
- `SUB` is the one customer-facing number of a Subscription; it replaces the `RA-` agreement
  number (`RA-` rows are test data). A Subscription customer is never handed a second `SO` number.
- **Width is fixed.** The system never changes the number of digits. Capacity is watched internally
  only; any widening is an explicit owner decision, never automatic.
- Every series draws independently and guarantees uniqueness with collision retry; repeated
  submission identifies the same business request; void numbers are never reused.
- Amendment never changes the base number or its original year/month, including amendments made
  in a later month. The encoded month is the creation month — not delivery, receipt,
  warranty-start or amendment month; use the actual governed dates for those purposes.
- **Unit ID stays ONE shared series for both businesses** — one physical item has one identity.
  **Owner ruling 2026-09-23: keep `U1-000-001` and its sequential allocation** (Purchasing MASTER
  §6.2). Accepted trade-off: a sequential Unit ID can reveal the scale of Unit allocation (not
  order volume, sales or current stock). Revisit only with a proven scan-first workflow; a random
  start with consecutive blocks per PO was considered and rejected (range fragmentation,
  non-PO sources, and a range never replaces checking the physical pieces).

**Acceptance boundary / limitations.** Capacity is finite and must be monitored before exhaustion;
the monthly limits are not a verified forecast or an unlimited guarantee. Fixed random references
conceal a running counter, not every inference from transaction activity, and are never
authorization secrets. Reconcile §9's message-reference rules before cutover; an order display code
does not authorize sending order numbers to suppliers.

**Scope boundary.** This covers document prefixes and the formats shown in full above (DO detail:
`docs/delivery/MASTER.md` §3.1; PO: `docs/purchasing/MASTER.md` §6.1). Every other row uses original document date YYMMDD + four random digits. It does not approve revision, rescheduling, voiding or correction
workflows of other documents, and is not authorization for application code, production writes,
migration or cutover in this PLAN lane.

## One purpose and one navigation home

Sales Orders is the truth/register home of the customer order. It lets an authorised employee find
the transaction, read the customer promise and follow every related fact and document. It is not a
second Purchasing, Warehouse, Delivery, Payment or Work screen.

**Portal navigation — owner approved 2026-09-23 · BUILT 2026-09-23.**

```
Sales Orders
├─ Outright Sales
├─ Amendments
└─ Subscription
```

`Amendments` added 2026-10-22 on Weisiang's decision (Mr Lim, WhatsApp; Jess was not part of this
decision): the approver's queue of every SO amendment, waiting first; a row opens its order.

`Outright Sales` is the existing outright-order register and its governed SO detail/amendment
journey. `Subscription` opens the Subscription-owned journey governed by `docs/rental/MASTER.md`;
the shared navigation parent does not merge contracts, transactions, permissions or calculations.
`Purchase` is rejected for this navigation label because it is confused with Purchasing.
Replace the previous standalone Sales Orders entry; remove the old/legacy order menu entry from
this tree. Menu removal does not delete orders, history, documents or valid existing deep links.
Preserve authorised access to existing records and their canonical identity.

The approved Order list and Monthly overview composition belongs inside Outright Sales; it does
not mix Subscription quantities. Purchasing remains a separate module. This is a navigation ruling,
not approval to implement the remaining Subscription proposals, migrate legacy orders or delay the
independently authorised SO Amendment delivery. Reuse the existing PortalSidebar grammar and role
visibility; never create a second sidebar or expose unauthorised destinations.

**As built (`portal-nav.ts`, `portal-nav.sales.test.ts`).** Neither address moved: `Outright Sales`
is `/operation/orders` and `Subscription` is `?tab=rental` — the Rental/Subscription registry that
row has always opened — so every bookmark, in-page link and ⌘K jump still lands and no permission,
quantity or report changed. The `Subscription` row MOVED out of Customer Care; a copy would be two
rail rows lighting for one page. `Old Orders (temporary)` left the rail while
`/operation/old-orders[/:stage]` stays mounted, so `CaseOrderLink` and every legacy deep link still
resolve. The Admin area's jump to the same register now says `Outright Sales` too — one destination
never carries two words. **Still not built and not approved by this ruling:** the `Monthly overview`
composition, and every inner Subscription destination proposed in the Rental Blueprint.

Delivery Orders belongs under Delivery. Purchase Orders, Receiving Sessions, Stock Units and
Payments stay under their own modules. The Sales Order links to them; it never copies their
editors into Sales.

## The four views of one Sales Order

```
SO-1319 · LIM KUAN YANG

Order | Revisions | History | Order Route
```

- **Order** is the current customer-order truth and its read-only cross-module summaries.
- **Revisions** contains complete approved commercial versions. A pending/rejected proposal is not
  a Revision.
- **History** is the append-only event ledger. It never substitutes for a historical document.
- **Order Route** is one read-only connected map of authoritative facts, risks, documents and open
  actions. It gains no cross-module writer.

The identity/header persists across all four views. There is no invented overall status and no
second View/Edit page state.

### Revisions and History — operator-readable records

Both views obey the shared `ui/MASTER.md` **History + Revision three-rank record grammar**. They do
not place actor, role, event and raw field values on one line merely because every value is present.

```text
REVISIONS

Original order
Rev 1 · Current
Recorded by {real staff name} · Mon, 24 Aug 11:16

HISTORY

Order created
{real staff name} · Principal · Mon, 24 Aug 11:16
No deposit · Online order
```

- **Revisions** remains the complete-version index. `Original order` is Rev 1; each later row names
  the approved/applied change. Selecting a row opens the complete read-only SO version and its
  historical PDF/document truth.
- **History** remains the append-only event ledger. Line 1 states the event in Primary School
  Standard English; line 2 names the actor, role and actual time; line 3 states only the important
  result. A simple event without extra detail uses two lines.
- **STAFF IDENTITY LAW — OWNER RULING 2026-08-27 (Jess).** `Who did it?` is answered by a person,
  never a permission. Every staff member uses an individual authenticated account; `Principal`,
  `Operation` and `Finance` are roles, not names; every Sales Order write stores the individual
  `user_id`, and these views resolve it to the real display name from the authoritative identity
  source — never a hardcoded mapping, never a role dressed as a person. `System` only when the
  event's own facts prove automation. An actor that cannot be recovered — including a write from
  a shared role-labeled login — says `Staff identity not recorded`. The full ruling, approved and
  forbidden displays live in `ui/MASTER.md` § HISTORY + REVISION THREE-RANK RECORD GRAMMAR;
  the account/governance work is `docs/cards/CARD-2026-08-27-individual-staff-identity.md`.
- `0% deposit · online` is raw-field copy. The employee-facing result is `No deposit · Online
  order` when those are the authoritative facts.

**WHO ACTED IS DECIDED ONCE, ON THE SERVER, AND A SHARED LOGIN IS NOT A PERSON — OWNER RULING
2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** Measured on production 2026-09-25: SO-1365
printed `principal · Principal · Wed, 23 Sep 09:33` and `Recorded by principal`; SO-1319 printed
`Operations · Operation`. `actorKindOf` (`apps/api/src/routes/operation/orders.ts:144-153`) calls
any id that resolves to a name `human`, and `principal@carres.com`, `operation@carres.com` and
`operation-test@x.com` carry a name with `app_users.is_person = false`. The rule: an id resolving
to an active `is_person = true` account is `human` and prints the real name; an id resolving to
`is_person = false` (a shared role login, a robot, a test account) is `missing` and prints
`Staff identity not recorded` with the role word kept (`Staff identity not recorded · Principal ·
Wed, 23 Sep 09:33`); `System` only from `metadata.actor = "system"`. History (`:1059`) and
Revisions (`:1228`) read the one function, so both views change together. The cure remains one
account per person (`CARD-2026-08-27-individual-staff-identity.md`); this keeps the screen honest
until then.

**HISTORY TRANSLATES AT THE READ BOUNDARY AND NEVER LEAKS A STORED PHRASE — OWNER RULING
2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** Measured: line 3 printed `awaiting logistics
triage` (the V1 pipeline phrase migrations 0024/0396 store in `order_history.text`), a boolean
correction printed `Address not given yet: — → No`, and a legacy recovery note printed a whole
chat paragraph. The rule: `historyValueWords` carries the complete stored-phrase table — a
`proceed` event keeps `Order proceeded` on line 1 and omits line 3 (the phrase is a pipeline word,
not a result); a stored phrase the table does not know prints `Activity`, never itself. A missing
before-value prints `No {field word, lowercased}` (COPY), and a boolean's missing before-value
prints `Not recorded → No` / `Not recorded → Yes`. A line-3 note longer than one line ends in `…`
and opens whole on hover, focus and click through the engine's `OverflowText` — the Register's
rule, not a second one. The stored event is never rewritten.

## Monthly demand — approved model · composition BUILT 2026-09-28; correctness close-out approved 2026-10-01

**Purpose and placement.** Jess approved a six-month view of the quantities still owed on
accepted Sales Orders, for Operation to plan stock, purchasing and supplier capacity. Sales Orders
provides two views: the existing order list and monthly demand. This is confirmed order demand,
not a portal Dashboard and not an estimate of orders customers have not placed. The approved
monthly view does not replace the flat Register with month/status groups or change its population:
use the existing permission-scoped orders handed from Sales to Operation; unsubmitted/Placed
orders are not silently added. The earlier proposal to default the order list to unfinished orders
is superseded by the approved list filters below; no default unfinished-only population is introduced.

**Time and filters.** The monthly view defaults to the current calendar month plus the next five
months. Offer a chosen starting month and any number of months from one to six (owner re-ruling 2026-09-26: never only three or six — the international demand-planning shape is a start period plus a period count). Always retain separate
buckets for outstanding demand earlier than the selected first month, later than its final month,
and a visible data-quality exception count for demand without a definite requested delivery date;
do not present missing required dates as an ordinary monthly demand category. Assign months using the customer's
requested delivery date, never document date, Proceed Date, supplier ETA or confirmed transport
booking. Do not manufacture a date for ambiguous/missing source data. These buckets preserve
visibility; they do not relax the order-entry requirement for a requested date. The local filter
rail belongs to this monthly view and filters Sales Location, customer delivery region
and product category. Dealer location and customer delivery destination remain different facts.
Both views use the shared rail shell under the following owner ruling.

**Left rail — approved shared composition; built evidence in Scope F above.**
Use the existing `FilterRail` family in `workspace-rail.tsx`, with governed 240px width,
wrapping labels and collapse behaviour. One view selector chooses Order list or Monthly demand;
each view exposes only its own controls. Do not add a second handmade rail.

- Order list: Sales Location; customer delivery State / City; delivery condition (All, Not delivered, Partially delivered, Fully delivered); whole-order
  obligations (All, Outstanding obligations, No action required); linked Service Cases (All,
  Has open cases, Closed cases only, No cases). Dates filter on their own column's ▽, not in the
  rail (owner ruling 2026-09-28). These are read-only factual filters, not a mutable
  overall status, work queue or new status/group column. Service case filters read Service's truth.
  Unknown underlying facts must not be classified as completed or no cases.
- Monthly demand: starting month,1–6-month period with explicit first/last month and year;
  Sales Location, customer delivery State / City, actual catalog product categories.
  The requested-delivery-date basis remains explicit. Delivery/completion/service-case filters
  do not appear here and do not silently carry over from the list.
- No Clear filters button inside either SO rail: this is Jess's explicit instruction, not
  approval inferred from silence. Click a selected facet again to deselect; a select retains All;
  no chosen values means All. Month/period controls retain their selected reporting window.
  This does not remove the shared active-condition/list-toolbar clear control or alter other pages.
- Sales Location and Product category use the single-choice kit controls under the current owner ruling. All retains several locations; a chosen row can be unchosen. A new search interaction requires kit admission before implementation.
- Source classifications are catalog-owned; never print Other goods. Missing classifications are
  traceable data errors, not silently omitted physical demand. Services are separate from Qty.

**Quantity and coverage.** Use the two-block month-row composition in UI, KIT AND SOURCES below.
Effective committed quantities and authoritative actual fulfilment determine the figures; pending
amendments do not. Gifts count in their real category, services are not physical pieces. Coverage
and To buy read the owning Purchasing/Stock calculations without double-counting receipts or
creating an allocation writer. Exact line identity matters; uncertain legacy attribution and
unavailable or unsupported calculations are not known zero. Every month/boundary/no-date door
preserves the same scope and permissions. No category/configuration expansion or coverage strip.

**Forecast boundary.** Confirmed demand is the approved planning baseline. Future sales targets
or predicted new dealer orders would be a separately identified input; no target-entry engine,
forecast model or automatic purchasing based on speculative orders is approved here. Do not blend
unreceived orders into confirmed demand. Delivery, Purchasing, Stock and Payments retain all write
ownership; historical deliveries and documents remain unchanged by the reporting view.
Purchasing MASTER §9.14 holds a weekly stock suggestion page (design handoff 13 Oct 2026). Its
formula and its list of stock models are PROPOSAL / NOT LAW there; it reads sales already
proceeded, never predicted orders, and buys nothing by itself (owner ruling 2026-10-14: it only
sends a Manual Purchase Request for approval). This boundary is unchanged by it.

**Diglant Subscription advance-supply boundary — OWNER-APPROVED TARGET / NOT BUILT,
Jess 2026-09-22.** `../rental/MASTER.md` §4/§5.6 owns the new programme's ruling: an approved
advance PO may exist before any customer SO. Later customer demand first checks eligible stock
and evidenced existing PO supply; only verified uncovered demand goes to additional procurement.
Do not purchase the same covered quantity again when the SO arrives. Expected or unverified supply
is not Ready Stock. This approves the business boundary, not automatic purchasing, a new forecast
formula or a second allocation authority. Existing approval/eligibility rules remain; this does
not change the current page, request form, PO template or confirmed-demand report population. The
subsequently approved handling matrix in Rental §5.6 distinguishes eligible stock, completed goods
held at Diglant, production under an existing PO, verified shortage and unknown evidence. Resolve
unknowns before buying; a timing shortfall is not an automatic quantity purchase; evaluate each SO
line separately. The operating target is approved, not built; expected supply remains non-Ready Stock.

**UI, KIT AND SOURCES — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** The
operating model above is unchanged; this fixes how it is drawn and where every number comes from.

- **Same destination, one rail.** `Sales Orders` keeps Row 1 and Row 2 (Search · Export · Columns;
  no create button — owner 2026-09-27). A 240px `FilterRail` (the Warehouse/Delivery grammar) carries a FIXED
  top region with the kit `Tabs` views `Order list` · `Monthly demand` (owner correction 2026-10-01: stacked 36px navigation rows with icons; Delivery first and initially expanded in Order list; remaining groups initially closed, chosen values remain visible); the scrolling region shows only
  the chosen view's groups. In `Monthly demand`, Search and Columns hide (the matrix's columns are
  months) and Export produces the matrix.
- **Order list groups (Delivery appears first, remaining groups preserve these controls):** `Sales Location` (`All sales locations`) · `Customer Delivery
  Location` (two selects) · `Delivery` (`All` · `Not delivered` · `Partially delivered` · `Fully delivered`) · `Obligations`
  (`All` · `Outstanding obligations` · `No action required`) · `Service Cases` (`All` · `Has open
  cases` · `Closed cases only` · `No cases`). **Monthly demand groups:** `Period` (`Starting month`
  select · `Months` select `1 · 2 · 3 · 4 · 5 · 6`, default 6 — owner 2026-09-26; the resolved window printed beneath: `Oct 2026 – Mar 2027`) ·
  `Sales Location` · `Customer Delivery Location` · `Product category`. No `Clear filters` control in the rail (owner instruction); a chosen row is unchosen by
  pressing it again.
- **The rail uses the shared controls (SO pilot composition superseded by the 2026-10-01 correction below) — OWNER CORRECTION 2026-09-26 (Jess: "left rail is icon +
  title", "not like other pages?").** Every group is single-choice like every other Portal rail
  (icon + 13px/600 title, 36px rows, chosen value in blue at the right, press again to unchoose);
  `Sales Location` is one select (a search box waits for a kit admission); there is NO multi-select
  and NO `FilterRailMultiSelect`; the 2026-09-22 multi-selection line is withdrawn and no kit
  component is admitted. Several sales locations together = `All sales locations`.
- **One page, two blocks, dictionary words only — owner ruling 2026-09-26.**
  ① `This month · {Mon YYYY}` — THREE numbers for the current month (or the month the operator
  chose): `Total Qty` · `Delivered` · `Not delivered`. They never repeat the table's `Total` row —
  they are one month, the table is every month. No unit line; `Qty` is in the word. ② One table,
  ONE ROW PER MONTH (`Before {Mon YYYY}` · each month · `After {Mon YYYY}` · `No delivery date` ·
  `Total`), columns `Month` · `Mattress` · `Bedframe` · `Sofa` · `Accessory` · `Total Qty` ·
  `Delivered` · `Not delivered` · `To buy`. **No bar chart, no legend** (withdrawn — one more thing
  to read); `Reserved` and `Pending Delivery Qty` leave this view and stay SO Batch Purchase's,
  reached by the door. No product/size expansion, no second table under it. A month is a door: it opens `Order list` with `Customer Requested Delivery
  Date` narrowed to that month. Under the table the one door `Open SO Batch Purchase →`. A cell is
  the physical pieces still owed to the customer in that month and category: the current effective
  Revision's `order_lines.qty` less pieces actually delivered (Stock's `delivered` Units bound by
  `reserved_order_line_id`); gifts under their real category; services never; a pending amendment
  never. Month = `orders.delivery_date`; `No date` = legacy `delivery_date_tbd` rows only, with
  `{n} pieces have no delivery date` beside the header. Zero prints `0`; a cell whose source read
  failed prints `Unavailable`. Lines with no catalog row count under `Not in catalog` (never
  dropped, never a kind of goods).
- **The four numbers read their owners and derive nothing:** `Not delivered` = current-Revision
  `order_lines.qty` less Stock's `delivered` Units bound by `reserved_order_line_id`; `Reserved` =
  `ops_stock_items` reserved to these lines; `Pending Delivery Qty` = the PO word, `po_line_sources`
  on non-cancelled POs less received (Rental §5.6's evidenced Diglant supply counted once); `To buy`
  = `soBatchOrderLineOutstandingQty`, SO Batch's one arithmetic. Nothing is bought or reserved here.
- **States:** skeleton = rail groups, the three this-month figures and the 9-column month table; filtered empty `No
  Sales Orders in these months` (the `No delivery date` row still shows); whole failure `Monthly
  demand could not be loaded` + `Try again`; a single failed source prints `Unavailable` in its
  numbers only; permission follows the Register's scope.
- **Responsive:** desktop rail beside the two approved blocks; below the shared rail breakpoint,
  use its existing floating filter control. Preserve all table facts, readable type and keyboard
  access through the shared grid's own scrolling viewport; do not make the whole page scroll
  sideways. Verify 1440 / 1180 / 820 / 743 / 390 with long names and realistic quantities.
- **Flat data-table treatment — owner ruling 2026-09-27:** the month table (9 columns, numbers under
  distinct words) draws NO column separators (tokens §5.1 column-count rule); the Register (11 columns,
  look-alike neighbours) keeps its 1px lines; header filter icons appear on hover, focus or an active
  filter only (UI §6.0 rule 6); rail groups follow the current UI §6.7 rule: title and chosen value, no supporting description.
- Words registered in COPY-STANDARD § Monthly demand words with this ruling.

**Acceptance boundary and remaining design work.** Review must demonstrate a month/year boundary,
previously due outstanding goods, demand beyond six months, undated demand, partial delivery,
gifts, applied cancellation, pending amendment, stock/PO receipt without double counting,
dealer/destination filtering and exact SO drill-down. Fictional sample quantities in the chat are
examples, not business facts. The operating model and composition above are approved; final
English COPY, kit fit, responsive/keyboard behaviour and cross-module source completeness still
require design verification. No application implementation, production validation, Card numbering
or approval of the whole SO Blueprint is implied by this local approval.

## Sales Orders Register — find truth, never assign work

### Accepted register template — authorised BUILD/DELIVERY

The current owner-approved register, quick view and object composition is defined in
“Sales Order accepted shared UI template” below and UI MASTER §6.0 (accepted listing template).
The dedicated controller is authorised through merge, deployment and authenticated verification.
Population, permission, export and business-write ownership remain governed by this MASTER.

**THE REGISTER COMPOSITION — OWNER RULING (Jess, 2026-09-21) · BUILT (SALES ORDERS CARD 12, [PR #1497](https://github.com/wenwei4046/Carres-Portal-v2/pull/1497)) · authenticated production walk OWED.** Overwrites the 2026-09-17 date-first pair
(`SO Date · SO No`), and the 2026-09-18 default order.

```
Proceed Date | SO Doc Date | SO No | Sales Location | Salesperson | Customer’s original requested delivery | Customer Delivery Location | Customer | Items | PO No | DO No
```

- **Population.** Only orders Sales has handed to Operation. A `Placed` order is not on this Register,
  so every row has a Proceed Date.
- **`Proceed Date`** leads: the actual day Sales handed the complete order to Operation
  (`orders.proceeded_at`, the same fact and word as SO Batch Purchase). Never the planned
  production-start field `orders.proceed_date`.
- **`SO Doc Date`** follows: the Sales Order document date (`orders.placed_at`). It replaces the word
  `SO Date` for this fact on every surface — Register, Order info, Order Route, field catalogs (one
  meaning, one word — COPY-STANDARD). The bare word `Ordered` stays Purchasing's (`Ordered` · `Ordered Qty`).
- **`SO No`** is the identity and the door to the order. Proceed Date, SO Doc Date and SO No cannot be
  hidden or moved by personal layouts; SO No pins at every width.
- **No groups, no status.** The Register is one flat list with no status grouping (owner ruling
  2026-09-21). After-sales service can happen at any point, so a Service Case is never a group and never
  a Register column; the order's Service Cases stay on the order and on Order Route `Linked problems`.
- **No absence word for a required fact.** Proceed Date, SO Doc Date, SO No, Sales Location, Salesperson,
  Customer’s original requested delivery, Customer Delivery Location, Customer and Items are required when Sales
  submits the order (Sales Portal entry gate), so every row has them. `Not recorded`, `To be confirmed`
  and `No delivery date` never print in these columns: an empty one would be a system error, not a state
  of the order, and is fixed at its source rather than dressed as data. Only a document that genuinely
  does not exist yet has an absence word (`No PO yet` · `No DO yet`, below).
- **`Sales Location`** sits right after SO No (owner ruling 2026-09-21; the word replaced `Showroom` the same day — "showroom is sales location"): where the order was sold is read with its identity. It is the outlet, else the dealer, so it is always filled.
- **`Salesperson`** follows Sales Location (owner ruling 2026-09-21): the existing Sales-ownership field (`salespersons.name`) promoted to a default. It names who SOLD the order, never an action owner.
- `Items` is a default column (`{first item} + {n} more`).
- **One line, accepted shared-template row height — owner ruling 2026-09-21 (international register practice: Shopify, Linear,
  Salesforce, SAP Fiori, AG Grid).** The accepted shared template uses32px desktop rows and40px touch targets; cells remain one line.
  Every cell is one line. Registry widths are set so most real values fit whole; a value longer than its
  column ends in `…` and opens whole on hover and keyboard focus (engine `overflowText`), and the column can
  be widened. Dates, `SO No`, `PO No` and `DO No` never cut.
- Widths come from the shared field registry (UI MASTER §6.8) and nowhere else; the catalog
  (`sales-order-columns.ts`) types no pixel number.

**How it is built (Card 12, 2026-09-21).**

- **Population** is the server's: the page asks `GET /api/operation/orders?stage=proceeded`
  (every status except `place`) and the `{m}` total is counted the same way. Production on
  2026-09-22 (test data): 27 proceeded orders stay; Placed orders leave the Register.
- **Leading three.** At a grid canvas ≥768px `Proceed Date` leads (engine `leadingColumns.before`)
  and `SO Doc Date · SO No` pin. Below 768px `SO No` leads and pins alone and the two dates follow
  it, all three still locked (none can be hidden or moved): three locked columns plus the control
  gutter need ~400px, which put SO No off-screen at 390. Layout key `carres.salesOrders.register.v6.{role}` retires every saved v5 order.
- **`Items`** and the expansion's **`Item`** read the product name from the catalog (`Cody + 1
  more`; `Cody` / `Super King`); a SKU the catalog does not know prints as itself.
- **Measured widths** — rendered portal shell, 13px Inter, 1440 (fixture; the widest governed value
  + 16px padding): Proceed Date / SO Doc Date `Wed, 28 May 25` 101.5px → **120** (`date`) · SO No
  `SO-1334` 54.6px → **90** (`soNo`)
  · Sales Location `Carres Kota Damansara` (longest live, printed in full as the SO PDF prints it)
  145.4px → **168** (`salesLocation`, new) · Salesperson `Khoo Aik Yean` (longest live) 89.2px; the
  header word + filter icon is the floor (103px) → **120** (`salesperson`, new) · Customer
  Requested Delivery Date → **180** (the two-line header sets it) · Customer Delivery Location
  **176** · Customer **150** · Items `Booqit Hybrid + 1 more` 142.9px → **208** · PO No
  `PO-20260910-4004` 126.8px / DO No `DO-20260915-7020` 125.1px → **170** (`documentNo`). Row height
  40px (`rowHeight={40}`, this page only); no page-level sideways scroll at 1440 / 1180 / 820 / 390 or 200% zoom.
- **Sales Location** is `salesLocationOf` — the outlet, else the dealer, trimmed, in full; the same
  rule as the SO PDF (`sales-order-template.tsx`). Production 2026-09-22: 0 of 27 proceeded orders
  lack it, 0 lack a Salesperson, 0 lack a Customer’s original requested delivery.
- **Engine behaviours it reads, shipped once for every listing by [PR #1492](https://github.com/wenwei4046/Carres-Portal-v2/pull/1492)**
  (merged before this page): a cut value shows whole on hover and keyboard focus, and click/Enter opens
  it to read and select; the §6.9 line starts under the SO row's caret and runs to the goods frame.

**Document absence words and expansion — OWNER RULING (Jess, 2026-09-21): follow the Purchasing design ·
BUILT (Card 12).** `PO No` with no Purchase Order reads `No PO yet` (owner preference 2026-09-21,
kept over SO Batch Purchase's `Not ordered yet`); `DO No` with no Delivery Order
reads `No DO yet`. Both muted, one line. `Not recorded` is never used here. The goods expansion uses the
Purchasing reference geometry (UI MASTER §6.8–§6.9): the §6.9 1px connector from the SO row's caret to a
bordered child frame, 11px/600 child headers, and `Item` as the product name with its configuration on
line two (`Cody` / `Super King`) instead of repeating the SKU. Its columns stay
`Category | Unit ID | Deliver To | SKU | Qty | Item`; `Deliver To` with no PO line reads `No PO yet`.

Search, filters, sorting, Columns and Export remain. Selection scopes output only. The Register
contains no owner, avatar, next-action sentence, Priority or workflow button.

**OVERTURNED 2026-10-22 by Weisiang (Mr Lim): office staff may create Sales Orders (Houzs way).
Jess's earlier rule kept below for history.** Ruled by Weisiang (Mr Lim, "Houzs Weisiang.00") on
WhatsApp 2026-10-22 6:29 PM for the Houzs → Carres port — "just clear Carress rules and Implement
Houzs inside, as long as they can open SO PO DO" — relayed by YH 2026-10-23. Jess, who wrote the
rule below, was not part of this decision. Built: the Register shows `New Sales Order`; it opens
`/operation/orders/so/new` (`OperationNewSalesOrder.tsx`), one page in the kit, which posts the
Sales Portal's own body to `POST /api/orders` → `create_order_from_sales_portal` — the SAME engine
and the same validation the Sales Portal answers to (delivery facts, both dates, payment method,
customer signature, terms), placed under the picked outlet's dealer. Plain catalog lines only; no
configurator, bundle, PWP or free gift. `POST /api/operation/orders` stays a 410 — the office uses
the Sales Portal door, not a second create path.

> ~~**and no `New Sales Order` button (OWNER RULING 2026-09-27, Jess: "add new sales order should
> not be here").** A customer order is the dealer's / showroom's act in the Sales Portal and nowhere
> else; Operation receives it, never creates it, and never opens the Sales Portal — the only order
> Operation places is a Manual Purchase (owner, 2026-09-27). The office create door
> `/operation/orders/so/new` and `POST /api/operation/orders` are retired with the button (measured
> 2026-09-27: every one of the 58 `Order created` events came from principal / operation / bd
> office logins — test data — and none from a dealer or showroom).~~ *(Jess's rule — OVERTURNED
> 2026-10-22 by Weisiang, above.)*

Buying without a customer order
is Purchasing's `Manual Purchase`; a Subscription order is born in Rental (0275). `Scan Order` is
NOT built — its whole purpose was to prefill this door (§11 stays as the record of that decision).
This overwrites Loo's 2026-08-11 line that `New Sales Order` is the one permanently visible primary
action, and the 2026-09-11 "New Sales Order consistency" approval falls with the door. A document number is
a door to its owner: SO → SO, PO → PO, DO → DO.

**REGISTER CLOSE-OUT — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** Measured on
production 2026-09-25 (`6ed021fac`):

1. **The context menu reads `View · Print · ─ Cancel SO` — and NOTHING of Delivery's.**
   ONE ROW MENU — OWNER RULING 2026-10-05 (Jess): every register starts `View · Print` from the
   shared `documentRowMenu` helper; `View` opens the full read-first Sales Order page (Edit is a
   button there, never started automatically), `Print` is the same governed SO paper, and `Cancel SO`
   alone below the divider opens the one `CancelSalesOrderDialog`. Row click (quick card),
   double-click (full page) and the SO No link are unchanged. This overwrites the 2026-09-26
   `Edit · View · Print` order; the `#1838` interim with no menu is closed.
   OWNER RULING 2026-09-26 (Jess: *"sales order request delivery order?"* — no): `Request Delivery
   Order` is Delivery's door (the Monitor row, the DO page; server door `POST
   /:id/delivery-order/request`, `order-control.ts:767`) and a Sales Order surface offering it is a
   second entrance to another module's act (Law C) and a work control on a truth register (§0
   CHARTER). This overwrites the Loo 2026-08-11 fourth row and its 2026-08-16/19 re-wording in §11.
   The word is `Print` (the Export menu already says it). The only
   Delivery door a Sales Order carries is Order Route's `Open Delivery →`.
2. **An empty cell is empty.** The engine prints `—` for a blank value (`DataGrid.tsx:2580, :2592`),
   the banned absent-value glyph (SO-1312 / SO-1313 `Proceed Date`, SO-1312 `Customer Delivery
   Location`). A document that does not exist yet already has its word (`No PO yet` · `No DO yet`);
   every other blank prints nothing — §6.0 rule 3, an empty required fact is a system error, not a
   value. One DataGrid change, every listing alike (UI MASTER §6.0 owns the line).
3. **Fixtures without `proceeded_at` are data, not code.** The two `AutoCount Archive` rows
   (SO-1312, SO-1313) are test data; nothing is backfilled (CLAUDE §6) and the column stays empty.
4. **One population, one predicate.** The list takes `status ≠ place` (`orders.ts:334`) while the
   total counts `place · proceed_order · delivered` (`:376`) and rentals leave in the browser
   (`SalesOrdersRegister.tsx:582`). Both server reads use `status NOT IN (place, cancelled)` with
   rentals excluded there; the Charter's `All` = every non-cancelled handed-over order, defined once.
5. **`Old Orders` stays mounted** until its four boxes move (SALES-ORDER-CUTOVER); Service's
   `CaseOrderLink` still opens it (`CaseOrderLink.tsx:56`) — Service's own round redirects it to
   `/operation/orders/so/{id}`. Not built here; recorded as the cross-module consequence.

Approved and still not built, outside this round: the optional `Guarantee` column (§11) and the
`…` overflow with `Scan Order` (the Intake card).

### Listing Standard — owner approved 2026-09-16

The shared ERP Listing Standard applies to this Register without changing what it is (a record
register: the owner-ruled columns above, the approved SO filter rail, no owners, no action sentences, no
Priority).

```
FILTERS    active search + header filters shown as conditions · one `Clear filters` clears both
           footer `{n} of {m} sales orders` · `1 sales order` · `{m}` = the server's count
           (`salesOrderTotal`: permitted scope, rentals excluded, search not applied);
           unknown total → `{n} sales orders`, never a guessed `of`
IDENTITY   Proceed Date · SO Doc Date · SO No lead (2026-09-21); SO No is a door to the order
FOOTER     `{n} sales orders` unfiltered; `{n} of {m}` only when search, a header filter or a
           rail choice narrows the list (the 500-row cap no longer applies to this Register)
1440       identity + main decision columns fully visible; the rest scrolls inside the grid;
           no auto-hidden default column, no squeezed text
COLUMNS    resize · reorder · hide · visible `Reset columns` · personal, browser storage for now
ACTIONS    every act reachable from the order detail (View = open · Print · Cancel SO; Edit on the page);
           right-click and Menu key / Shift+F10 are shortcuts only · no row buttons
VISUAL     one shared register grammar · NO create button (owner 2026-09-27: orders are born in the Sales Portal)
STATES     skeleton · `Sales orders could not be loaded` + `Try again` · `No sales orders yet` only
           when the permitted population itself is empty (`salesOrderTotal` 0; unknown → the
           unsearched load) · `No sales orders match these filters` + `Clear filters` when a search,
           a header filter or a rail choice left nothing (rail case BUILT 2026-10-06, PR #1942)
NARROW     toolbar wraps and stays usable · grid scrolls itself · no page sideways scroll
```

**Status — BUILT, [PR #1396](https://github.com/wenwei4046/Carres-Portal-v2/pull/1396) (on the
shared register of PR #1395).** The page runs `palette="slate"` and the responsive search; the
page-local hex theme is deleted. Default widths are content-measured (current values in the
date-first block above); Customer and Delivery Location open a cut value whole (engine
`overflowText`). The error state is the kit error inside the work surface, so the toolbar and
`New Sales Order` stay. Keyboard: one Tab stop, ↓/End, Shift+F10 menu, Escape back, Enter opens the order;
search `kimmy` reads `Showing only: Search: kimmy` and `3 of 24 sales orders`, and `Clear filters`
returns `24 sales orders`. **Total follow-up (2026-09-17):** `{m}` is no longer the loaded rows or a
remembered number — `GET /api/operation/orders` returns `salesOrderTotal`, one head-only exact count
under the caller's RLS (same stage/channel, `source_system` null or not `rental`, search not
applied), re-read with every list refresh (create/cancel invalidate the list). Rendered: fixture
total 612 → `24 of 612` and, searching, `3 of 612`; total unknown → `24 sales orders` / `3 sales
orders`. The production SHA is recorded on the PR. **Owed:** the authenticated owner walk in
production of the date-first order (fixture evidence is not production evidence).
**Whole population (§0.0 Register scope, SO A3-3, 2026-10-06) — BUILT, merged with its PR
`【SALES ORDERS】 A3-3`.** The Register no longer reads the one-answer list that stops at the newest
500 orders. It reads `GET /api/operation/orders?paged=1`: the same `listScope`, search clauses and
caller RLS, in pages of 500 ordered `placed_at` desc then `id` desc, each page handing back a keyset
`nextCursor` (its last row); `salesOrderTotal` is counted once, on the first page. The browser
(`useSalesOrderRegisterOrders`) follows the cursor to the last page and answers only then, so the
rail `Order summary`, the footer `{n} of {m}`, `Group by` counts, Table and Cards all count the same
complete population and, while a page is outstanding, print the existing `Loading` treatment, never
a partial number. Export of the current view (Excel and list PDF) is the grid's own filtered and
sorted result over that complete population; ticked-row export stays the ticked rows. Every other
caller of the list (Delivery, Work, Payments, the dashboard, SO Batch's single-order lookup,
`orderId=`, `count=only`) sends no `paged` and keeps its newest-500 answer unchanged. Evidence:
API tests over a 1,203-order in-memory population (three pages, ties straddling both page edges,
an order placed and one cancelled mid-walk — no row skipped or repeated; rows equal the total and
`count=only`); web tests over a 612-order Register (list, summary, footer, groups, Cards, Excel,
PDF, search, ticked export); each fails against the pre-fix source. Measured in the dev preview at
1440 with 600 orders: no page-level sideways scroll. **Owed:** the authenticated production walk
past 500 permitted orders (production holds test data today).

### The two-line cell law

A second line is allowed only when it makes the first fact understandable. It uses the governed
smaller secondary type and never repeats the customer, SO number, owner or action sentence.

```
Thu, 24 Sep
Plan is on time

No delivery date
The customer promise is missing

Thu, 24 Sep
At risk · goods may arrive Fri, 25 Sep

2 Delivery Orders
KL → JB · JB → Singapore
```

The secondary line is a fact or risk, not an instruction. `Ask customer`, `Issue PO`, `Collect`,
owner initials and deadlines live in Work and the action node on Order Route.

The goods expander remains one read-only child table:

```
Category | Unit ID | Deliver To | SKU | Qty | Item
```

It reads Unit ID from Stock and Deliver To from Purchasing. It never infers or writes either fact.

**Table spacing — owner approved 2026-09-14; implementation in [PR #1305](https://github.com/wenwei4046/Carres-Portal-v2/pull/1305).**
[Sales Orders Card 11](../cards/CARD-2026-09-14-sales-orders-11-table-spacing.md) owns this
presentation correction. The [release receipt](https://github.com/wenwei4046/Carres-Portal-v2/pull/1305#issuecomment-5658640695)
records CI, the exact merged/deployed SHA and authenticated read-only production closure; the
implementation and fixture measurements alone do not claim deployment.
Expanded goods has exactly the six columns above: SKU stays separate;
Item is always last. **Every column is a fixed, content-measured width and the table takes their sum;
it never stretches to the sheet, and its frame hugs it (owner review 2026-09-22 — `Item` had grown to
957px):** Category 132 · Unit ID 140 · Deliver To 200 · SKU 210 (longest catalog goods SKU
`MEMORY-FOAM-PILLOW-asd` 191.3px) · Qty 64 · Item 240 (the purchasing goods table's number; a long
configuration wraps) = 986px. Nothing is bold: SKU and the item name are plain 13px, the configuration
is the 11px slate-11 second fact (UI §6.0 rule 5). **One two-line geometry (owner review 2026-09-22, BUILT [PR #1518](https://github.com/wenwei4046/Carres-Portal-v2/pull/1518)):** line 1 the product name, line 2 the configuration on ONE line — a long one ends in `…` and opens whole on hover, keyboard focus and click through the engine's own `OverflowText` (now exported, not copied); a line with no configuration keeps the same empty 14px second line. Rendered at 1440 (fixture): every goods row 51px. Every cell has 8px left and right padding; no empty spacing columns.
Individual Unit IDs and SKUs stay on one line, with full multi-ID evidence in the governed Popover.
**Row heights confirmed by the owner 2026-09-26 ("we got width, not tall"): the Register row stays 40px
and every goods row of the expansion stays 51px** (the two-line Item geometry); UI MASTER §6.8 now
carries 51 as the one shared two-line number. **A Service row prints `Not applicable` under
`Unit ID` and `Deliver To`** (the 2026-08-15 ruling in §0.2, never built — `GoodsMiniTable.tsx:382`
prints `—`, the glyph the owner banned portal-wide on 2026-09-26).
The child follows the Purchasing reference (UI MASTER §6.8–§6.9, owner ruling 2026-09-21): it hangs
flush under its row inside the shared `ConnectedSections` stack, whose 1px line runs to the goods
table's own four-sided bordered frame and ends there. Sales Orders never selects child items.
`Customer’s original requested delivery` and `Customer Delivery Location` render on the shared two-line
header (`Customer Requested` / `Delivery Date`, `Customer Delivery` / `Location`), with accessible
sort and filter controls named by the full label. Dates and SO numbers stay
on one line; Customer and Delivery Location receive usable content widths. Narrow screens use
the grid's own horizontal scroll and keep normal typography and all main columns/functions.
Optional columns and saved widths persist per browser under the layout key; the key moved to v6
with the 2026-09-21 composition so no saved older order returns. Purchasing's
approved details layout and all data provenance/loading/error/missing states are preserved.


**Register correction — owner approved 2026-09-11; implemented in [PR #1227](https://github.com/wenwei4046/Carres-Portal-v2/pull/1227).**
The delivery PR carries the exact release SHA, check results and authenticated read-only closure;
implementation or a sample browser walk alone is not deployment proof.
Incoming Unit IDs with an exclusive PO-source-to-order-line relationship are shown as line evidence.
Reserved/sold Units require Stock’s stored line binding; their original PO is not a substitute.
Order/SKU-only links remain inspectable but say `Unit ID link not verified`; matching a SKU
does not assign an exact Unit to a configured line. Proven IDs exceeding the order-line Qty
say `Unit ID count exceeds order quantity`; never truncate the IDs to make the counts agree.
One verified ID prints directly; multiple IDs open a read-only kit Popover with the full list. The current SO Batch and Delivery readers retain their existing `unitIds`, `unitLines`,
`unitScopes` and Unit-to-PO evidence contract. Sales Orders uses the additional `verifiedUnitIds`
projection for allocation counts and excludes counted stock keys from physical Unit labels.
The newer Purchasing details table remains unchanged by this takeover.
Deliver To uses actual `po_line_sources` quantities and the corresponding PO-line destination,
falling back only to that PO's recorded destination. A current default destination is not an
order fact. A line with no PO line yet reads `No PO yet` (owner ruling 2026-09-21). Loading, failed reads and verified
absence are distinct; failed reads offer Retry and never render `Not allocated`.
The normal toolbar exposes Search, Export and Columns with labels, wrapping on narrow containers.
Server search recognises the displayed `SO-1319` number as well as bare `1319`;
customer names and imported references are not parsed as partial SO numbers.
**Phone search — BUILT 2026-10-06 (SO BUILD-1b, [PR #1942](https://github.com/wenwei4046/Carres-Portal-v2/pull/1942); the PR carries the merge SHA and deploy proof):** a term that is 8–15 digits once spaces, dashes,
brackets and a leading `+` are removed is also a phone. The Worker reads `id, customer_phone` over the
list's own scope through the caller's RLS and matches on digits — typed digits inside the stored
digits, or the shared `phoneKeyMy` national core (leading `60` and trunk `0` removed) inside the stored
one — so `+60123456789`, `0123456789`, `012-345 6789` and a stored `123456789` find each other. A failed
phone read fails the search; it is never answered as no order. Name and SO-number search are unchanged.
**Known gap (shared engine, not in this slice):** the engine still re-filters the server's answer by the
typed text against the row's phone and its digits. On screen, a phone shows when it is typed as stored or
as the stored digits without punctuation, and the Sales Order page's `Existing customer · {n} orders ›`
link (it carries the stored phone) lands on the orders; a different punctuation or the other country-code
form (`+60…` against a stored `0…`) is found by the server and then hidden by that re-filter — and is
still counted in `{n}`, which counts the server's answer, until that re-filter is fixed.
**Several PO numbers — OWNER RULING 2026-10-06 (Jess) · APPROVED · CODE on branch
`fix/so-po-no-every-number`, not merged or deployed; it replaces the 2026-09-27 `{first No} + {n} more`
wording, which is withdrawn.** The `PO No` cell prints EVERY linked PO
number on one line, comma-separated, each number its own link to that PO (the same rule as SO Batch's
`PO No`, Purchasing §9.1, drawn by the one shared cell `PoNumberLinks`), in the shared short form
(`documentDisplayNumber`). No popover and no count-only entry. The column keeps its registry width and
does not wrap; the operator drags the column wider to read more. One PO stays a direct link. **`DO No`
is unchanged** (one DO is a direct link; several open the existing `{n} Delivery Orders` list); it
changes only with the owner's approval.
The footer explicitly labels goods category values as `Qty:`; services print apart as `Services {n}`. **No `Other goods` (owner ruling, Jess 2026-09-22: "no such other goods, write clear").** Every product must carry its catalogue category; an order line the system cannot classify is a data error reported for the catalogue to fix, never printed to staff as a kind of goods. Services never enter `Qty:` — the Register footer prints them as a separate `Services {n}`; the object page and document name them (`Services: Delivery fee · Stair carry`). **Register footer — merged + deployed 2026-09-22 ([PR #1518](https://github.com/wenwei4046/Carres-Portal-v2/pull/1518), `340e5e00`); the live walk found a silent under-count, corrected by [PR #1522](https://github.com/wenwei4046/Carres-Portal-v2/pull/1522) (merged/deployed/live-verified stated there):** `{n} sales orders · Qty: {goods} · Services {n} · Not in catalog {n}` — the last only when a goods line has no catalog row. An unclassified line is never printed as a kind of goods and never vanishes: it is counted apart under the dictionary's `Not in catalog`, and its goods Category cell reads `Not in catalog` (muted). The shared ladder is untouched (Receiving, SO Batch, PO, Delivery Orders read it; their own `Other goods` prints are their rounds). The one live such line is **SO-1206 `M1201F-K`** — no `product_skus` row. Whether it is a wrong order code or a catalogue gap is **undetermined** (owner 2026-09-22: a matching price is not evidence of a typo); no product is added and no data is changed. **OWNER RULING 2026-09-22 (Jess):** keep the approved `Not in catalog {n}` — no `Items to check`. `{n}` is the PHYSICAL QUANTITY of goods lines not matched to the Catalog (never an order or line count); it stays in the quantity reconciliation and is never silently dropped. Clicking it lists the orders, original SKU, product name and qty. No typo inference, no product auto-created. SO Batch and Warehouse Schedule still print `Other goods`: recorded as separate impacts. Object page and document wording follow in their own rounds.
Default column widths fit the eight-column sample at 1180px without shrinking typography;
existing saved column layouts are preserved. Destination header padding and spacing adapt on
narrow screens. Local Edge checks at 1180/390/320px show no document overflow; the narrow grid
retains its own horizontal scroll. The 14-ID sample expands to 85px, with every ID inspectable.
These checks use isolated sample responses and do not establish production data correctness
or Mac browser parity. Old Orders remains because its AutoCount import is still reachable only there.
These are read-only corrections: Purchasing, Stock, Payment and Delivery keep their writers.

## Order view — one page, foreign facts read-only

The Order view keeps the governed object header and one-page document composition.

### THE MERGED ORDER TAB — OWNER RULING 2026-08-26 (Jess) · APPROVED / LOCKED

**This OVERWRITES the seven-section list ruled on 2026-08-20 and the left-pane block order ruled
on 2026-08-15 (§ SALES ORDER OBJECT PAGE V2).** Jess reviewed the built page and ruled it too tall
and too fragmented: *"reduce scrolling need"*, *"put more effort into reducing space occupied on
each card"*, *"make it merge more"*. Eleven cards became seven. **No fact left the system — two
sections left THIS TAB because `Order Route` already owns them.**

**THE CURRENT COMPOSITION — OWNER-APPROVED 2026-09-11.** PR #1222 `a27d2896` shipped
the composition; [PR #1227](https://github.com/wenwei4046/Carres-Portal-v2/pull/1227) preserves it
and corrects payment evidence, line provenance and visible item prices. The baseline deployment
was verified on all five canonical surfaces (`carres-portal` and `carres-pos` Pages, ERP, POS
and the API Worker), including served bundle content. The current delivery PR records its exact
release SHA and authenticated read-only verification; no live version is inferred from a merge alone.

⚠️ **What that original record did not cover:** an authenticated page walk was not performed;
owner-only acceptance does not prohibit engineering from read-only verification. The takeover
walk found SO-1319's positive Paid with an empty transaction list and SO-1357's saved reference
and slip with zero Paid. These findings require the capture/evidence states described below.
The takeover checked the actual 574px detail content pane: both prices, all payment columns,
saved-only/zero evidence, failed reads, keyboard Unit evidence and PDF amount parity.

**Responsive evidence:** the browser viewport override was ineffective, so a temporary same-origin
preview frame rendered the real workspace at measured 390/768/1180px widths. At 390px the
324px goods container scrolls its 542px table internally; the saved payment facts and Paid /
Outstanding remain visible. The PDF canvas changed from 358px to 700px to 557px and back to
358px as the frame changed 390 → 768 → 1180 → 390, directly observing the resize/re-cut path.
The complete 390px PDF, including its balance and signature area, was visible. Body widths
768/1180 had no document overflow. The existing shell header still produces 120px overflow
at 390px (body 390, scroll width 510); this remains a shared shell limitation, not a claim of a
clean mobile shell. The temporary harness is not shipped, and this is Chromium coverage only.

**CARD ORDER AND NAMES — OWNER RULING (Jess, 2026-09-21) · APPROVED / PRODUCTION-VERIFIED 2026-09-23 (`87a83b729`).** Walked signed-in on SO-1365; the measured evidence, before and after, is `docs/orders/SO-OBJECT-PAGE-V2-ACCEPTANCE.md` §9. `Delivery` stays its own card
and answers one question — can we deliver it and how is it carried — so address and access are ONE group
with no `Delivery address` / `Delivery access` headings (international furniture-retail practice); the
billing relationship and billing address move to `Customer` (who pays). `SO info` (renamed from
`Order info`: this is the original Sales Order the showroom opened for the customer) comes FIRST, before
`Customer`; `MONEY` is renamed `Payment`. The left pane and the Sales Order PDF must tally — the same card
order and the same words on both sides (`SO info` · `SO Doc Date` · `Planned production start` · `Customer Requested
Delivery Date` · `Sales Location` · `Salesperson`). **`Sales Location` IS the word for where the order was sold —
OWNER RULING (Jess, 2026-09-21): "showroom is sales location".** It replaces `Showroom` on the page, the Register
column and every field catalog, one word with the PDF; it is the outlet, falling back to the dealer when the order
was not sold from a showroom (0144), so it is always filled. The page reads:
**when (which order) · who · where · what · payment.** Also ruled 2026-09-21: `Goods` → `Items` (the same
word as the Register column and the PDF; `Goods` stays the Order Route readiness word); Dealer, Sales Location
and Salesperson join `SO info` (the Register also reads Sales Location · Salesperson beside SO No) and the
`Sales ownership` heading is retired; **headings have two ranks only** — card title `text-strong` 15px/600 sentence case,
**BLACK BOLD `text-strong` (15/600 slate-12) — owner ruling, Jess 2026-09-27 ("make it black bold", every page), OVERWRITING the 2026-09-22 "remain blue"**: blue is the primary button, links and selection only, and the Sales Order page keeps no title exception; on a white card with a 1px rule (the blue-grey band is retired), in-card label 13px/600 slate-11. Money
amounts never borrow the heading size: every amount is 13px, and `Total payable` and `Balance due` alone
are weight 600 (owner card "KEEP Existing UI Kit Sizes", 2026-09-23 — overwrites "only the balance line").

```
SO info                 SO Doc Date · Planned production start · Customer’s original requested delivery · Sales Location · Salesperson ·
                        Dealer (+ the approval lane) — no `Sales ownership` heading. `Customer reference` is
                        REMOVED from the page (owner ruling 2026-09-21)
  └ Change delivery date  the governed three fields · creates a Revision · needs approval
CUSTOMER                name · phone · email · demographics
  ├ header              New customer / Existing customer — the standing answer, beside the name.
  │                     Existing customer carries `· {n} orders ›` (owner ruling 2026-09-21, BUILT 2026-09-23):
  │                     n = this phone's Sales Orders the reader may see; the link opens the Sales Orders
  │                     Register searched by that phone. No new customer page, no new writer.
  │                     n is what the door opens — the Register's own population and server phone search,
  │                     counted for the same phone and caller (`count=only`); 0 or a failed count shows
  │                     no `· {n} orders ›` (BUILT 2026-10-06, SO BUILD-1c).
  ├ Emergency contact   name · phone · relationship      (own heading, own divider)
  └ Billing             billing relationship · billing address  (moved from Delivery 2026-09-21)
DELIVERY                ONE group, no in-card headings (owner ruling 2026-09-21): the MY address cascade
                        → building type → floor → lift → items needing stair carry + the stair working line
                        → `Services`: Delivery owns the ONE service editor (owner correction 2026-09-24).
                        In Edit, omit the visible `Services` label above the service list (owner correction
                        2026-09-24); retain its accessible group name. Add, quantity, per-unit Size and
                        Remove/Restore operate on the same draft addon rows.
                        Catalogue names, selectable sizes and per-unit size summaries use the Sales Portal
                        contract; no local renaming or invented size category. Server-owned delivery/stair
                        charges are read-only. Items and PDF project the same quantity, configuration and
                        charge; Items has no second Add service or service quantity/removal control.
                        Read mode shows each service's name, configuration and ×qty without prices here.
ITEMS                   the SO document's own table (owner ruling 2026-09-21, BUILT 2026-09-23): **NO category
                        rows on the page (owner ruling, Jess 2026-09-22: "remove every title — mattress,
                        accessory, service")**; the lines run # 1, 2, 3 … in one list · # · Item Code · Description (name, configuration beneath) · Qty ·
                        Unit (RM) · Disc (RM) · Amount (RM) · closing `TOTAL PAYABLE` row — exactly the PDF's
                        COLUMNS AND WORDS. **The PDF's LOOK is not copied (owner ruling, Jess 2026-09-21,
                        answer "A" over a Shopify-style list):** the page keeps the document's table so staff
                        can check page against paper column by column, but draws it in the portal's web style —
                        no black ink header bar (owner: "copied the same black header? … not international"),
                        each item row a soft grey box, the same grey-box treatment as the rest of the page
PAYMENT                 the same money zone as the PDF, one arithmetic (owner approval, Jess 2026-09-22):
                        the payment table (Date · Payment received · Approval code · Collected by ·
                        Amount (RM)) lists the rows only — the duplicate `TOTAL RECEIVED` row is REMOVED
                        from BOTH page and PDF; paid money is totalled once, as `Paid to date`. The totals
                        show goods amount · service amount · `Total payable` · `Paid to date` ·
                        `Balance due` (the goods/service row words are pending COPY review; a combined
                        total is never labelled `Goods total`; SST rows follow the separate SST ruling).
                        Voided payments stay, struck, with the reason, and are never counted.
                        Open this order in Payments →. Items and Payment share ONE table style
                        (`components/so-document-table.ts`): 11px/500 grey headers over a 1px line, 13px rows
                        with 8px cell padding divided by 1px lines beneath, amounts right-aligned with
                        tabular figures, only the closing total bold. Item Code and Approval code are ordinary
                        13px values in the UI font — never monospace. A service's Item Code follows its
                        governed identity, on page and PDF from one rule (`lib/service-code.ts`, the API
                        mirrors it): a service LINKED in the catalogue prints the catalogue Service SKU
                        (`addons.service_sku`, 0172 — `SVC-DISPOSE-MATTRESS`); an unlinked one (`DELIVERY`,
                        `STAIR_CARRY`, bare by design per 0393) or a historical key prints exactly as saved.
                        Nothing is upper-cased or rewritten; `order_addons.addon_key` stays the identity. The SO
                        document payload now carries the code (it printed `ADD-ON` before).
                        Totals: the kit `TotalsSummary` — two columns, 1px line between rows, no outer
                        frame, every figure 13px; `Total payable` and `Balance due` alone are weight 600
                        (owner 2026-09-27)
WHAT THIS CHANGE STARTED ELSEWHERE   only when work exists
```

**New Sales Order consistency (owner-approved 2026-09-11).** Create uses the same shared form template and theme as saved Sales Orders, including typography, colours, section headers and field sizing. The customer-type badge is hidden during creation; saved orders retain the phone-based customer classification.

**WHY EACH MOVED.** `SO info` comes first because the page reads *when (which order) · who · where ·
what · payment*, and the order the showroom opened is the *which*. Dealer, Sales Location and
Salesperson joined it because who sold it is part of which order this is, and a reader answering
*"whose customer is this?"* had to leave the customer to find three names. `Delivery` is one card
because the address and the access conditions are ONE question — *can we deliver it and what will it
cost to carry* — and they were split across two cards. `Billing` moved to `Customer` because who pays
is a fact about the customer, not about the delivery. `Payment` sits below `Items` so the money reads
after the thing it is about.

**THE HEADINGS THAT WERE RETIRED, AND THE ONES THAT SURVIVED.** Superseded by the ruling above:
`Sales ownership` is gone as a heading of any rank, and `Delivery address` / `Delivery access` are
gone with the split they named. `Emergency contact` and `Billing` survive as in-card headings under
`Customer`. `creates a Revision · needs approval` is governed copy carried on the subsection heading
rather than reworded. Held mechanically by `SalesOrderWorkspace.ui-contract.test.ts`, which pins the
card list, its order, the retired headings and the placement of every moved field.

**THE ORDER TOTAL HAS ONE ARITHMETIC.** Every place it prints — the Items `TOTAL PAYABLE` row and the
Payment totals card, which the page now repeats because the PDF does (owner ruling 2026-09-22 overwrites
the 2026-09-11 "stated once" placement) — reads the same `orderMoney({lineSum, addonSum})` value the
register and the document read, never a re-sum of the printed rows (Law D). A service — stair carry included, which is a stamped
`STAIR_CARRY` addon — is counted in that total exactly once and is never charged again as a
separate summary. The stair WORKING LINE on `DELIVERY` explains the charge; it does not levy it.

**THE COLLAPSIBLE FOLD STAYS RETIRED.** A section that is always on screen cannot hide an unsaved
change or a live amendment, which is the only thing the `forceOpen` machinery existed for.

**A SURVIVING SECTION KEEPS ITS NAME.** Where a merge only moves a border, a 24px gap and a second
heading rule, it moves no word — `Emergency contact` and `Billing` read the same under `Customer` as
they did before. Where the owner RETIRED the question a heading answered, the heading goes with it:
that is what happened to `Sales ownership` and to `Delivery address` / `Delivery access`. The names,
and which of them are retired, are governed by `docs/COPY-STANDARD.md` § *Its section names*.

**`DELIVERY JOURNEY` LEAVES THE ORDER TAB.** *"Delivery journey doesn't need to be viewed at order
tab or a SO but keep it at order route tab."* It was a read-only mirror: `Order Route` builds a
`LOGISTICS` node from the same partner name, a `DELIVERY DATE` node carrying the appointment and
its slot, and a `DELIVERY ORDER` node. Removing it also ended a **Law D duplication** — the
customer's promised date printed twice under two labels, `Requested Delivery Date` in Order info and
`Customer promise` here — and retired a banned word: `Journey` was already ruled out in favour of
`Order Route` (COPY-STANDARD:1337, :1453).

**`RELATED DOCUMENTS` LEAVES THE ORDER TAB.** *"Remove related documents."* Every owner it indexed
— PO, Receiving Session, Stock Unit, DO, Payment, Case, Guarantee — is a node with a door on
`Order Route`, and each document stays independently findable in its own Register. The card was a
second index of facts the map already draws, and it cost three network round-trips (Delivery
Orders, Payments, Guarantees) on every open. **The completeness rule that governed it is retired
with it**; what survives is the rule it existed to serve — *a door, never a duplicate* (Law C).

**PLANNED PRODUCTION START CAN BE EDITED — OWNER RULING (Jess, 2026-09-22): "proceed date can edit"**
(the field was then called Proceed date; renamed 2026-10-06). This
overwrites the 2026-08-26 read-only rule. On the SO page it is a grey (editable) field like the rest;
it changes through `Edit` with `Reason for change`, is recorded in History, and — like the other
contractual facts — goes through the governed approval path regardless of supplier commitment. The CREATE door keeps the
picker.

**THE SO PAGE FIELD STANDARD — OWNER RULING (Jess, 2026-09-22) · APPROVED / NOT BUILT.** A grey box
means "this can be changed with `Edit`" and nothing else ("every grey meaning can edit"; "all can
edit"). Every fact on the page is a grey box — customer, delivery, SO info, Sales Location ·
Salesperson · Dealer (approval), catalogue-backed Item Code · Qty · Unit (governed commercial amendment),
Planned production start — EXCEPT three, which print as plain text because they are not this page's to change:
`SO Doc Date` (the order's birth stamp), the payment rows (Payments owns them; the door is `Open this
order in Payments →`) and the computed totals (`TOTAL PAYABLE` · `Paid to date` · `Balance due`).
Type order: card title 15px/600 black (largest) → value 13px dark → label 11px/500 grey (smallest) — the kit's
`text-label`, which `FieldFrame` already rendered; the earlier "12px" wording contradicted the kit and is
overwritten (owner card "KEEP Existing UI Kit Sizes", 2026-09-23). Every section spaces its field groups with ONE
12px body gap (`Block`, SO tone); controls keep the kit's 32px — the page no longer resizes them.

**THE LOCKED STATE — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** The right-hand
real PDF pane and the 50/50 split are untouched by every rule below (Jess, 2026-09-26: *"remain my
current"* — the permanent split was already NOT retired). View and a
historical version (`oldrev`) are ONE locked presentation; Edit and Create are the only states
that draw controls. Measured on production 2026-09-25 (`6ed021fac`, SO-1365 / SO-1319 Rev 1):

1. **A locked goods line prints text.** `Qty` and `Unit (RM)` render as `<Input type="number">` in
   every state and are merely disabled in View (`SalesOrderWorkspace.tsx:2817-2830`), so the
   mattress printed `1399` in a box beside a service printing `RM 50.00`. Locked: `{qty}` and
   `fmtMoney(unit_price)` as plain cells, the same rendering the service rows already use. One
   table, one money spelling.
2. **`Disc (RM)` prints `RM 0.00`, never a dash.** The cell is a literal `—` (`:2832`). `Amount =
   Qty × Unit` proves the line carries no discount, so zero is the fact; the dash was the banned
   absent-value glyph. A real discount prints only when the API carries `lines[].discount`
   (SO-PDF-STANDARD §10), page and paper from one rule.
3. **Edit offers no `Delivery date to be confirmed`.** The checkbox at `:3103-3107` lets an
   amendment return an order to no date, which THE SALES PORTAL ENTRY GATE closed on 2026-08-15
   (`delivery_date_tbd` describes only orders taken before that day). A date changes only into
   another date. A legacy TBD order keeps its amber `No delivery date` in View; its delivery/commercial or mixed Edit requires a
   date before it can commit. Contact-only corrections preserve unchanged delivery facts (owner fix2026-10-02). The dictionary word survives for History translation only.
4. **`oldrev` carries the same lock as View.** `formLocked` excluded it (`:1496`) and the version
   relied on `fieldset disabled` (`:2951`), so a read-only version rendered disabled `Configure` /
   `Remove`, number inputs, `Select` / `Pick a date` placeholders for absent values and the
   `Fill in the building type first…` hint. Locked means: no row writers, no `Add item` / `Add
   service`, absent values through `Fact` as `Not recorded`, hints only in Edit / Create. The
   fieldset stays as the backstop.
5. **The required star belongs to Edit and Create only.** `required` reaches every state
   (`:3291-3323`, `:3480`), so View labels read `Full name *`. A locked field is not a question.
6. **The office create door offers the service editor — OWNER FINDING 2026-09-27 (Jess: "disposal
   missing?").** On `/operation/orders/so/new` the `Delivery` card ends at `Items needing stair
   carry`: the one service editor renders only while `editing` or while a service already exists
   (`:3611`), and `editing` is an object-mode flag, so a NEW order cannot take a disposal service
   here at all. The editor (rows · qty · per-unit Size · `Add service`) renders in Create exactly as
   in Edit — Delivery owns the ONE service editor (owner correction 2026-09-24) on every writing
   state.
7. **The office create door carries no `Address not given yet` tick.** It still draws one while the
   address is blank (`:3424`), which the 2026-09-13 ruling retired at every create door (COPY: *the
   `Fill in address later` tick is RETIRED at every create door*; the refusal is `Delivery address —
   ask the customer for the address before you save the order`). The tick survives only on a legacy
   row that already carries it, read-only, so it can be unticked.

**ADD / CANCEL AN ITEM — OWNER RULING (Jess, 2026-09-22) · APPROVED / NOT BUILT.** Adding and cancelling
items stay (existing Class A rule). The one journey is:
`Edit → change fields / Add / Remove (restorable before commit) → Save or Submit amendment request
opens Your changes → review Before/After and impact, enter Reason for change → confirm → approval
takes effect where required → each owning module handles its part`. The review uses the shared Modal
at submission, not a panel inserted above SO info during typing. Cancel closes the review and preserves
the draft; reason and customer-agreement gates remain unchanged.
1. **Effectiveness follows the 2026-10-01 staff-amendment ruling below.** While editing, a removed
   line is struck through and can be restored. An ordinary change with no issued PO covering the
   changed line takes effect on submission with evidence. Where supplier confirmation or Sales
   Approver is required, the effective order/PDF remains unchanged until those gates pass. Reject
   leaves it unchanged. The former universal `Approve and apply` target is superseded; it remains
   a description of the current built 0564 gate only.
2. **An effective amendment does not "reduce the PO".** Where an issued PO covers the changed
   line, PO Duty first records supplier feasibility under the 2026-10-01 ruling. Purchasing then
   settles the separate PO change with the supplier; goods already made, shipped or received
   are never cancelled as if never ordered. The original PO, Unit IDs and history are never rewritten
   automatically.
3. **The reason, the before/after and the impact are shown before submitting** — which item, what
   quantity, the amount change and the linked PO / Stock Unit / Delivery / Payment consequence — not a
   bare Remove button.
4. **Quantity presentation — owner-approved 2026-09-22:** reuse the category footer on both
   page and document: `Qty: Mattress 2 · Accessory 1`, separately `Services: Delivery fee · Stair carry`.
   List only categories present; there is no `Other goods` (owner 2026-09-22 — an unclassified line is a
   catalogue data error, reported, never printed). Gifts count under their actual
   goods category. Sofa quantities follow real deliverable modules, not sales bundles or packing boxes.
   Remove the displayed `Goods lines` / `Physical pieces` / `Service quantity` summary. Internally keep
   line count, physical quantity and service billing quantity distinct; service never inflates goods.
   Service rows retain their actual billing quantity and amount. Review changed category quantities
   and each changed service's Before/After rather than three unexplained aggregate counts.
   Worked sample (SO-1319): Mattress 2 · Accessory 1; Delivery fee + Stair carry; goods RM3,780.00 +
   services RM350.00 = Total payable RM4,130.00; Paid to date RM1,999.50 (voided RM1,200 excluded);
   Balance due RM2,130.50. This presentation change does not change the money or separate SST rules.
5. **Revisions keep the complete old version.** `{item} · Qty {n} · Cancelled · ({n})` is a
   cancellation mark on the new version, never a substitute for the full old document and its record.

**Refined 2026-09-22 (owner approval of the reviewed plan):**
- **Item contract.** A new line is added with `Add item` (the owner-approved SO object draft exception in COPY-STANDARD) and picked from the catalogue; an Item Code is never free text that leaves a
  mismatched name or configuration. Each line's configuration opens only the fields its model really
  offers (size, fabric, colour, heights, gap, sofa build …); a field the model fixes (e.g. firmness) is
  read-only. Gift / PWP / bundle lines keep their eligibility and source — a generic price or qty box
  never replaces that protection; cancelling a parent item shows the gift consequence.
- **Services follow their own pricing contract:** per-trip charges show qty 1; per-piece charges keep
  their real quantity.
- **Draft line words (owner-approved):** `Remove` / `Restore` before commit (a line is struck and stays
  visible); after approval the line reads `Cancelled · ({n})`. `Cancel item` is rejected — it collides
  with the edit-mode `Cancel` and `Cancel SO`.
- **Before submitting** the reason (required) and a `Before` / `After` review show the category quantities and changed service quantities, the
  amount change and each affected object with its owner: purchase demand, an issued PO or promised
  production (Purchasing settles it with the supplier), received goods and Units (Receiving / Stock),
  DO (Delivery), money and refunds (Payments), and — for Planned production start — the pull-back deadline (it does not set purchasing timing), and —
  for Sales Location / Salesperson / Dealer — ownership and commission. Issued PO, receipts, Units, DOs and
  payments are never rewritten by an SO change.
- **Decisions.** Pending: the effective SO, its official PDF and its signature are unchanged. Reject:
  the order is kept, the reason recorded. Approve: a complete new version takes effect and each owner
  handles its consequence. An applied version is corrected only by a new controlled change, never
  "rejected" afterwards. A version conflict shows the base, current and proposed values and asks for a
  new review — never a silent overwrite.
- **Old versions and signatures.** A revision opens the complete old order and prints its OWN stored
  document; a missing historical file is stated, never rebuilt from current data. A signature belongs
  to the exact version and document the customer signed; a new unsigned version says it is unsigned and
  never borrows the old signature.
  **PARTLY BUILT 2026-09-23, and the two halves are not the same claim.**
  🔴 **THE STORED FILE IS NOT STORED, SO WHAT IS SHOWN IS A REBUILD.** The rule says a revision
  prints its OWN stored document and a missing file is STATED, never rebuilt from current data.
  No issued PDF is retained, so the panel rebuilds the sheet from the version's own saved facts,
  and BOTH the page AND THE DOCUMENT ITSELF say so in the owner-approved words (2026-09-23,
  verbatim, not open to re-wording): *"Reconstructed copy — original issued document
  unavailable."* It prints at the top of the sheet, above `Bill To`, so the reader knows what they
  are holding before they read a figure — measured at x=41.4 y=731.7 on A4 in
  `sales-order-template.rebuilt.test.tsx`, which extracts the text from the finished PDF with
  pdfjs rather than asserting that a field was passed.
  **A printed rebuild and an issued document can now be told apart once they leave the screen** —
  which was the open risk until this shipped. Retaining the issued file is still the other half of
  the rule and remains the outstanding work; a stored original, when one exists, is served as the
  file it is and never passes through this path.
  🟡 **WHICH VERSION THE SIGNATURE COVERS IS UNKNOWN — NOT "UNSIGNED", AND THE DOCUMENT NOW SAYS
  SO.** On the sheet the owner-approved *"Signature version not recorded."* (2026-09-23) **replaces
  the signing box** rather than sitting beside it — an empty dashed box under a `Customer
  Signature` caption is byte-for-byte what a genuinely unsigned document prints, so leaving one
  made exactly the claim this rule forbids. Measured at x=34.0 y=385.3, on the box's own ground, so
  the caption below it does not move. A genuinely unsigned order still prints the empty box, and a
  signature the document is entitled to show still prints. An earlier draft of this
  section asserted the customer signed Rev 1. Nothing records that: `sales_order_snapshot` stores
  no signing fact and `orders.signature_url` carries no capture timestamp. So a historical version
  does not REPRODUCE a mark it cannot attribute, and it does not claim the version was unsigned
  either. The evidence is preserved untouched — the signature stays on the order and still prints
  on the CURRENT document — and the page states the unknown in words. Inferring the version from
  revision order would be invention.
  ✅ **WHAT IS BUILT:** a revision opens the complete old order from its own immutable snapshot,
  and its money is the money DATED on or before that version's day, read from the one payments
  ledger with the one arithmetic. A capture with no date is excluded and said. Named limits: a
  receipt is dated to the DAY, so an afternoon payment counts toward a morning revision; and a
  payment voided later leaves every view, so an old document under-reports rather than over-.
- **Proposal tooling stays out of the product.** Demo switches, role pickers and page-state selectors
  used to review a prototype never enter the staff page.
- The approved SO draft/revision words are registered in COPY-STANDARD: `Add item`, `Remove` /
  `Restore`, `Before` / `After`, `View version` / `Return to current`, `Print this version`,
  `Qty:` with category quantities and `Services:` with service names. `Waiting for management` and
  `Before approval` describe the built 0564 gate. The waiting words for the two 2026-10-01 gates (a
  supplier answer recorded by PO Duty; a Sales Approver decision) are not in COPY yet: they are
  proposed with the staff-amendment build's localhost preview, never invented in code.

### Sales Order amendment — DELIVERED 2026-09-23, production `abbea07a2`

| | |
|---|---|
| PR | #1530, squash-merged as `abbea07a2` |
| Migrations applied | `0564` (the whole change + the customer-agreement gate) · `0565` (an issued version keeps its document) |
| Reconciled after applying | all seven function bodies match `md5(prosrc)` of the same files applied to a throwaway PostgreSQL — **zero transcription drift** |
| In the database now | 6 `customer_agreement_*` columns · both check constraints · `sales_order_revision_documents` · bucket `sales-order-documents` · 2 read policies |
| Deployed | both Pages projects report `abbea07a2`; the shipped bundle carries `/changes`, `/agreement`, `/document/sign`, and all three document sentences |
| Rows touched | **none.** 0 agreements recorded, 0 documents stored, and the one open request (`dde58498`, SO-1308, 2026-08-10) was not altered to make anything look clean. |

**⚠️ OWED: the signed-in production walk.** Everything above is either a database
measurement or an unauthenticated read. A `401` from the Worker proves nothing about routing —
an unknown path returns `401` too, because authentication runs before the router. The walk
belongs to whoever holds a session.

### Customer agreement evidence — APPROVED / LOCKED 2026-09-22 · SERVER GATE BUILT 2026-09-23 (0564)

**The gate is in the database.** `sales_order_amendments` carries the customer agreement as a
governed KIND — `signed_document` · `customer_confirmation` · `original_agreement` — with the
reference it points at, an optional detail, who recorded it, when, and
`sales_order_amendment_terms_hash(proposed_snapshot)`: the fingerprint of the terms it was
recorded against. Two check constraints make the ruling structural rather than remembered: a kind
must be one of the three, and **a kind without a reference is refused** — which is what stops a
manager's assertion, or a tick box, from ever counting as evidence.

`sales_order_decide_amendment` refuses `approve` with detail `customer_agreement_required` when
no kind is recorded, and `customer_agreement_stale` when the fingerprint no longer matches the
proposal being applied, so an agreement can never silently cover different terms. `reject` is not
gated — refusing a change asks the customer nothing. Operation/Sales record it through
`sales_order_record_amendment_agreement`; `original_agreement` must name a revision of THAT order,
checked in the database. The page shows what is on record and disables `Approve and apply` until
it covers the live proposal. Recording a communication reference authorises no contact with
anybody.

A change to the customer's actual agreement must have a recorded, traceable basis for that customer's
acceptance before it takes effect. A signed document or a reference to the relevant customer
confirmation (for example, WhatsApp) is acceptable; a new handwritten signature is not required for
every amendment. A manager's statement or checkbox saying the customer agreed is not sufficient by
itself and cannot substitute for the evidence.

For Staff correction, where the actual customer agreement has not changed, reference the original
agreement evidence instead of asking the customer to agree again. Calling a change Staff correction
never bypasses commercial approval or evidence checks when the agreement actually changes.

The request may remain recorded while evidence is incomplete; it cannot take effect. Sales records
the confirmation basis; the authorised approver checks that it covers the proposed change. Evidence
must remain traceable to the proposal it supports. Following conflict review or a changed proposal,
verify that the evidence still covers the resulting terms; do not silently reuse approval for different
terms. The server enforces this gate together with the existing permission, revision and impact gates.
Recording a communication reference does not authorise contacting customers or external parties.

This evidence gate neither rewrites historical signatures nor turns a WhatsApp confirmation into a
signature. Preserve the actual revision/document association and separately identify unsigned versions.

**BUILT 2026-09-23 — migration `0564`, `sales_order_record_amendment_agreement`,
`POST /api/operation/orders/amendment/:id/agreement`, `SalesOrderAmendment.tsx`.**
`sales_order_amendments` now carries the kind, the reference, the optional detail, who recorded it,
when, and the fingerprint of the terms it was recorded against. Three kinds are accepted and no
fourth is reachable: `signed_document`, `customer_confirmation` and `original_agreement` — the last
being the Staff-correction case, whose reference must name a revision of this order that exists.
**Every kind carries a reference; there is no boolean anywhere in the column set, the schema, the
API or the screen**, which is how "a manager's statement or checkbox … is not sufficient" is made
structural rather than a matter of discipline.

**Built 0564 behaviour (not the new ordinary-amendment target):** SUBMIT writes the request
while evidence is incomplete. The 2026-10-01 staff-amendment target requires evidence before
effectiveness, including ordinary application on submission. REJECT is
unchanged — refusing a change needs no customer agreement. APPROVE is refused
(`customer_agreement_required`) until a basis is recorded, and refused again
(`customer_agreement_stale`) when the recorded basis no longer fingerprints the terms being applied,
so approval is never silently reused for different terms. A decided amendment's basis cannot be
rewritten afterwards. The applied history row names the kind and the reference, so the record
answers what made the change legitimate without a second read.

Proven on a throwaway Postgres by `scripts/dry-run-migrations.mjs` (the whole chain, 0564
applying cleanly): approve with nothing recorded is refused; a blank reference is refused; an
ungoverned kind is refused; a WhatsApp confirmation is accepted and read back as covering the
proposal; changing the terms afterwards re-refuses the approval; reject still succeeds; a covered
approval applies and mints Rev 2; a decided amendment refuses a backdated basis. Screen words are recorded in COPY-STANDARD
§ "Customer agreement evidence" and are explicitly **PROPOSAL / NOT LAW** awaiting owner review —
the ruling settled the rule, not the wording, and writing a word into the dictionary records a
proposal rather than approving it. The approved amendment words it reuses unchanged are
`Management decision reason`, `Reject`, `Approve and apply`, `Waiting for management` and
`Before approval`.

### Old versions and signatures — measured 2026-09-23, corrected after review

**FIXED: a historical version no longer borrows today's signature.**
`snapshotTemplateData` read `base.signed` and `base.signature_url` — the live order's eSign PNG —
so every revision printed the same customer signature under a different set of goods, prices and
dates. A customer could be shown Rev 2 carrying the mark they put on Rev 1.

**AND THE OPPOSITE CLAIM IS ALSO UNPROVEN — the correction this review forced.** Not reproducing
the mark is not the same as asserting the version was unsigned, and an earlier draft of this
MASTER said both (it named Rev 1 as the signed revision, which nothing records). What ships:
the mark is not reproduced on a version it cannot be attributed to · the signature evidence is
preserved untouched on the order and still prints on the CURRENT document · the page states the
unknown in words · the customer document gains no new words and asserts nothing either way.

**UNKNOWN, and deliberately not guessed: which revision a stored signature covers.**
`sales_order_snapshot` stores no signing fact (measured against the live function: its header
carries `so · status · parties · customer · delivery · proceed · instalment · placed_at ·
entry_fields` and nothing about signing), and `orders` carries `signature_url` with **no capture
timestamp** — `pod_signed_at` is Delivery's proof of delivery, a different act.
**Falsifier / the fix when it is wanted:** store the signing fact in the snapshot, or add a
capture timestamp to `orders`.

### Retained documents — BUILT 2026-09-23 (0565), and the notice is the legacy case only

The approved rule is that a revision prints its OWN stored document and that a missing historical
file is **stated, never rebuilt from current data**. Owner correction, 2026-09-23:

> "Legacy PDFs that were never stored: use the approved reconstructed-copy notice. Newly issued
>  versions after this release: preserve their original issued PDFs as required. **A warning does
>  not replace this capability.**"

**A version issued from `0565` onward keeps the file it was issued as.** The moment a version is
minted — by a correction or by an approved amendment — the page renders the document the order is
issuing at that instant and stores it. Reading that version afterwards shows **that file**, not a
re-render of it, and printing opens the same bytes.

| | |
|---|---|
| where the file lives | bucket `sales-order-documents`, key `sales-orders/{order_id}/rev-{n}.pdf` |
| where the record lives | `sales_order_revision_documents` — one row per version, **beside** the revision |
| why beside, not on | `sales_order_revisions` is immutable (`sales_order_revisions_no_rewrite`). The first draft of 0565 added a column to that row and the throwaway replay refused it. |
| written how often | **once.** `(order_id, revision)` is the primary key; a second attempt is `document_already_stored`; there is no UPDATE or DELETE path in the RPC, the policies or the bucket. |
| who names the path | the API, from the order and the version. The browser never names it, and the database checks the same shape again (`document_path_mismatch`). |
| who may read it | `operation · principal · finance · hr · bd`. No dealer, supplier or partner — the sheet carries the customer's name, address and the money. |

**A failed store never blocks a version.** Minting a version is business truth; keeping its paper
is a separate act. If the render or the upload fails, nothing is recorded and that version falls
back to the reconstruction — honestly labelled, which is the same place a legacy version sits.

**LEGACY — every version minted before this release.** No file was ever stored for it, so the page
rebuilds it from the version's own immutable snapshot and says so, on screen and on the sheet:
*"Reconstructed copy — original issued document unavailable."* Its money is the money DATED on or
before that version's day, read from the one payments ledger with the one arithmetic; a capture
with no date is excluded and said. Named limits: dates are day-grained, so an afternoon receipt
counts toward a morning version; and a payment voided later leaves every view, so an old
reconstruction under-reports rather than over-reports.

Guarded by `SalesOrderWorkspace.historical-document.test.ts`, `sales-order-template.rebuilt.test.tsx`,
`orders.revision-document.test.ts` (7 door cases) and three cases in `amendment-lane-0564.integration.test.ts`
proved against a real PostgreSQL.

### Many goods use groups, not one endless horizontal row

```
GOODS · 7 Units

▼ B1201S · King · Qty 3
  ├─ 1 Unit available
  │  Warehouse checks and packs it
  └─ 2 Units missing
     Purchasing buys 2 Units

▶ Essential Memory Pillow · Qty 4
  4 Units need buying
```

The item carrying current work opens by default; other groups may stay collapsed. Quantity/source
forks remain connected to their parent item and rejoin only where the business facts rejoin.

### Route node reading grammar

A current human-action node uses three visually separate rows:

```
No Purchase Order yet
[YJ] Raise the Purchase Order
Have 2 × B1201S at Carres Klang Warehouse by Wed, 20 Aug
```

1. Fact/problem in primary-school English.
2. Structured avatar/initials chip plus the short registered action.
3. Object, quantity, place and actual weekday + calendar date.

Never combine fact + person + action + date on one line. Never repeat the customer name when the
open object already identifies the customer. A completed/read-only node may omit the action row.
A system action says `System` and has no fake avatar.

Visible employee copy does not use generic `Due`, `Next Action`, `Priority`, `Follow up`, `ASAP`,
`Today`, `Tomorrow` or `T−2`. The sentence states the real work and date:

```
Have the goods ready by Wed, 20 Aug
Ask Nice Future for an earlier delivery date by Tue, 18 Aug
```

The engine may retain a structured due field internally; the screen expresses its meaning.

## Singapore Sales Order — two linked Delivery legs

A Singapore delivery address creates one Delivery Journey projection as soon as the SO arrives.
It does not wait for a Ready Stock route or a placed PO before planning begins.

```
CUSTOMER PROMISE (Sales Orders)
          |
          +--> GOODS COVERAGE
          |      available exact Units → dated Warehouse work
          |      missing/too-late qty   → dated Purchasing work
          |
          +--> DELIVERY JOURNEY (Delivery)
                 Leg 1  Carres Klang Warehouse → selected JB partner warehouse
                 Leg 2  JB partner warehouse → Singapore customer (EU or SSY)
```

Delivery owns the one backward calculation:

```
requested delivery date
→ latest stock arrival at the selected JB partner warehouse
→ KL pickup date
→ latest Carres Warehouse ready date
```

Sales Orders reads that calculation and displays promise risk; it never recalculates it. Stock
owns available/reserved/incoming Unit truth. Available exact Units create Warehouse work to check,
pack and hand over by the calculated date. Missing or too-late quantity creates Purchasing work
naming the exact goods and required arrival date at Carres Klang Warehouse. Partial availability
creates both actions for their own quantities.

Each leg has its own Logistics Partner, linked DO scope, dates, handover, **Who has it** fact and
proof. Leg 1 completion means accepted at the named JB warehouse; it never means the Singapore
customer received the goods. Both leg DOs appear as their own lanes' `DELIVERY ORDER` nodes on Order
Route (`Related Documents` is retired). Delivery remains the writer; Sales provides doors only.

Delivery owns confirmed operational arrangement facts. Sales Orders keeps the promised Customer
Delivery date. If the customer request changes the commercial promise, it uses the governed Sales
Order correction/amendment path; Delivery never silently rewrites it.

## Action Owner Engine — an action has an owner; the SO does not have one worker

`SO PIC`, `Action Owner` and `Fault Owner` are separate structured facts.

```
missing customer promise                 → responsible salesperson
available goods to check/pack/handover   → governed Warehouse duty
missing goods / issue PO                 → current PO Duty
supplier date too late                   → current PO Duty contacts supplier
Delivery Journey / partner arrangement   → Sales Order PIC, with Buddy cover
customer date/time confirmation          → Sales Order PIC, with Buddy cover
collect customer money                   → Sales Order PIC, with Buddy cover
create Delivery Order                    → System
```

The Work Engine resolves the person from the owner rule, roster and cover. No manager assigns every
SO to one person, and the Register never repeats those avatars. My Work filters the shared action
set to the current person; Team Work groups the same actions by resolved owner.

A late action is not automatically a staff fault. A fault record exists only after evidence names
the failed fact, affected object, original date, actual event, responsible owner and corrective
action. The UI states the late fact and remedy; it does not display three people as guilty because
three independent actions are open.

## Delivery Order — the system creates the document

**OVERTURNED 2026-10-22 by Weisiang (Mr Lim): office staff may open a Delivery Order from SO lines (Houzs way). Jess's earlier rule kept below for history.** The Delivery Orders register's `New Delivery
Order` opens a DO from this Sales Order's free delivery groups through the same issuing path and
gates; the system still creates the leg's DO by itself when its gate becomes true.

> Jess's earlier rule: Sales Orders has no `New DO`, `Create DO`, `Issue`, `Release` or `Approve` control. Before a leg is
> ready, its Route gate states the outstanding governed requirements in plain English. When the
> Delivery-owned gate becomes true, the system creates the leg's Delivery Order idempotently.

```
✓ DELIVERY ORDER
DO-200826-1234
Created by System
Open Delivery Order →
```

The authoritative Delivery Orders Register and DO object live under Delivery. The SO Register,
Order Route only links to the documents (`Related Documents` is retired). For Singapore, each linked leg keeps
its own DO/document scope; split or rebooked documents remain separate history rather than
overwriting one number.

If a successful Delivery Visit contains an exact supplier-consignment Unit, the resulting
Consignment Sale Notice is created under Purchasing and appears only as a linked Related Document /
Order Route consequence. Sales Order creation, reservation, deposit and planning never create that
notice, and Sales cannot issue or correct it.

## Completion, empty, loading and error truth

There is no fake overall status. Each route states its own truth:

```
Goods       Complete / Open / At risk
Delivery    Complete / Open / At risk
Money       Complete / Open
Service     shown only when a Case exists
Loan        shown only when a Loan exists
```

`Delivery complete` and `Money still open` may both be true. Do not compress them into `Order
pending`. `No Action Required` is valid only when every governed obligation is closed; delivered or
cancelled alone does not prove that.

Empty states teach what creates the fact without inventing a work door:

```
No Purchase Orders yet
Purchasing creates one when goods still need buying.

No Delivery Orders yet
The system creates each Delivery Order when that leg is ready.
```

A failed cross-module read is an error, never an empty truth: `Delivery facts could not be loaded
· Try again`. Loading uses the governed skeleton. Slow or missing data never becomes `No delivery`
or `No Finance hold`. Long text truncates only where the governed Register permits it; the full
fact remains available through the owning object/accessible name.

**A READ FAILURE HAS THREE FACES, AND A PERMISSION REFUSAL NEVER OFFERS `Try again` — OWNER RULING
2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT.** Measured on production 2026-09-25: the object page
prints the raw transport `error.message` under `This sales order could not be opened`
(`SalesOrderWorkspace.tsx:4133`); a 403 on the Register, the object, Revisions, History and the
Route wears the same "could not be opened / loaded" sentence with a retry that can never succeed;
`SalesOrderAbsence` draws its own `<button>` instead of the kit's (`:1188-1202`). One shared
translator (`readFailureWords`, `packages/shared`) answers every read failure on the three
surfaces: **403** → `You cannot view this record` / `Ask an authorised operation user for access.`
with `Back to Sales Orders` and NO retry (the Register's own title: `You cannot view sales orders`,
its footer printing no count); **404 / an invalid parameter** → `Sales Order not found.` +
`Back to Sales Orders`; **anything else** → the surface's existing `… could not be opened / loaded`
+ `Try again`. A transport message never reaches the screen. The absence and failure blocks are the
kit `EmptyState` + kit `Button`, centred, at most 480px wide, full width with 16px gutters at 390.
Loading reserves the final geometry (two panes on the object, the 320px canvas skeleton on the
Route, DataGrid's own skeleton on the Register). Empty, failed and refused never share a sentence.

Keyboard and screen-reader order follows the visual route order. Every document door names its
document, every owner chip exposes the person's full name, state is never colour-only, and pan/zoom
controls remain keyboard-operable.

---

# §0.2 · BUILT IMPLEMENTATION RECORD BEFORE THE 2026-08-20 FINAL BLUEPRINT

This section preserves measured build and production evidence. It is not a second UI authority.
Where its older target wording conflicts with §0.1, §0.1 is the current truth and this section is
read only as implementation history.

## Register

- The default business columns are exactly the eleven of THE REGISTER COMPOSITION (owner ruling
  2026-09-21, top of this MASTER), led by `Proceed Date | SO Doc Date | SO No`.
  The small `▸` is UI chrome, not a business column. There is no invented overall `Current` or
  combined status column.
- The page has a compact destination header/work toolbar, then breathing room, then one flat
  Register. It is neither a giant dashboard card nor one box per row. **Owner correction
  2026-08-31 overwrites the 2026-08-29 four-sided-frame record:** there is no rectangle enclosing
  the toolbar + table + footer. The toolbar divider, table grid and footer divider remain visible;
  the shared Register engine owns this rule and Sales Orders does not override it page-locally.
- Default widths are governed and usable without staff resizing. Optional columns may widen the
  sheet and create horizontal scroll; default columns are never squeezed unnaturally to make an
  added column fit.
- `▸` expands goods only as one clean read-only mini-table beneath the parent row. Its locked
  columns are `Category | Unit ID | Deliver To | SKU | Qty | Item` (re-ruled by the owner on
  2026-08-15 — see THE CHILD MINI-TABLE below, which also governs how the box aligns, how it is
  typeset and when it may carry a checkbox). `Item` consolidates the
  product/configuration facts Operations uses to identify the exact goods; it does not create
  one column per product attribute. Unit ID reads Stock's per-unit register. Deliver To reads
  Purchasing's PO/PO-line result (including quantity splits). Sales Orders stores neither fact.
  Warehouse physical location is deliberately absent and must never be substituted for Deliver To.
  A physical goods line with no allocated Stock Unit says `Not allocated`; a Service says
  `Not applicable` rather than pretending a Unit should exist.
- A consolidated PO does not by itself prove a PO-line-to-SO-line allocation. Without a
  structural source link, the Register shows `Not recorded` for Deliver To and exposes
  order/SKU-only Unit associations as unverified. It never substitutes a current default or
  distributes another Sales Order's quantity or destination by matching SKU alone.
- Search, typed filters, sort, Columns and Export remain useful register capabilities. Selection
  may scope Export; it does not license workflow bulk actions on a truth register.
- Document numbers navigate directly to their authoritative object where the relationship exists:
  SO → SO, PO → PO, DO → DO.
- The approved row interaction is a 2990-style right-click context menu. Preserve useful document
  capabilities. `View` and `Edit` reach the object page in read-only and edit states respectively;
  Preview/Print do not edit. Do not add `Issue PO`, `Issue DO` or
  other operational acts whose owner is Purchasing, Delivery, Money, Stock, Receiving, Claims or
  Work.

## Detail, edit, amendment and document truth

- Sales Portal/POS is the authoritative source for Sales Order form fields and commercial truth.
  The backend detail/edit context reuses that complete contract; it does not invent a second,
  simplified commercial form because 2990 has one.
- Operation may directly correct safe contact and operational facts. A harmless contact correction
  is not the same as a destination or other change that alters a customer commitment.
  **Owner-requested fix2026-10-02:** contact-only changes to customer name/phone/email or
  emergency name/phone/relationship validate the required customer name, then retain unrelated
  stored delivery date, lead-time, building and service facts. Create and any mixed edit retain
  full validation. Server classification, revision reason, permissions and approval gates remain
  authoritative; the contact correction writer receives only changed header keys.
- Sales owns customer/commercial amendments. Operation may submit/route a customer change request.
  Management may approve/reject when authorised; its own commercial changes use the same governed
  request, evidence and approval gates. Every applied change carries a
  structured reason, Before/After, actor and time.
- The same customer transaction keeps the same SO number. Cancel only when that transaction is
  cancelled. A placed PO does not force cancel/reorder; it changes a simple edit into a governed
  Amendment with explicit downstream impact handling. `Staff correction`, `Customer change` and
  `Fulfilment replacement` are different causes and may not be collapsed.
- Version `(1)` is permanently the original SO. A pending or rejected amendment is not a Revision.
  Every approved, applied amendment creates `(2)`/`(3)`/`(4)`… on the same SO number and preserves
  the complete historical version and its PDF/document truth. **Revisions are complete versions; History is an event ledger. They are
  separate views and concepts.**
- Amendment impact is computed before approval across supplier/PO commitments, Unit/warehouse
  allocation, Receiving, payment/commercial difference, delivery commitment, Work, permissions and
  audit. Existing downstream documents and facts are never silently rewritten. Concurrent/stale
  proposals must fail safely and be re-evaluated against the current Revision; rollback is a new
  governed change, never deletion or in-place history editing.
- Detail supports `Current`/`Order` truth, `Revisions`, `History`, actual PDF/document access and
  `Order Route`. `Current` here means the complete current SO version, not an overall lifecycle
  status.

## ORDER ROUTE — ONE NODE MAP · OWNER RULING 2026-08-16 · APPROVED / LOCKED

**This OVERWRITES the two-layer `ORDER TRACKS + GOODS ROUTES + DELIVERY RELEASE` description**
(MASTER OVERWRITE LAW). Three stacked section cards asked the operator to assemble the order in
their own head: the tracks said *what is true*, the goods blocks said *where the work is* and the
release block said *whether it may go*, and nothing on the screen joined them. The route is still
read-only, still derived only from authoritative facts, and still gains no writer. What changed is
that it stopped being a stack and became **one connected map**.

```
SO
├── Goods            forks per goods line and per source quantity
├── Delivery         Journey / LOGISTICS → DELIVERY DATE
├── Payment          collection remains its own route (band and node word `PAYMENT`, owner 2026-09-26)
└── Loan             rendered ONLY when a loan is out

Governed leg facts + any formal Finance hold → DELIVERY ORDER (system) → DELIVER → DELIVERY PHOTO
```

`packages/shared/src/sales-order-route.ts` resolves the map — nodes, edges AND their geometry —
so a connector can be asserted without a DOM. `SalesOrderRoute.tsx` draws it on one pan/zoom
canvas. The box heights in the page and the geometry constants in the resolver are one contract:
change one and a connector stops short of its node.

### The canvas

**One surface, never a stack.** White node cards joined by connector lines on a single pannable,
zoomable canvas. `− + ⛶` sit above and outside the canvas, always visible and keyboard-operable (owner correction2026-10-02). The viewport scrolls to the full transformed route extent so its bottom is reachable; this does not change route facts, resolver or node-card design. Nodes keep
their full anatomy at every width — there is no stacked fallback and no reflow. The Object Header
already names `Order Route` and `SO-number · Customer`; the canvas never repeats either identity.

**THE LOAD FIT HAS A READABILITY FLOOR — owner ruling 2026-08-17.** On load the canvas fits the
whole map, but never below **0.7×**: text scaled past that is an unreadable stripe, not a map. A
map too wide for the floor opens **centred on the Sales Order** and the operator pans; `⛶` remains
the explicit whole-map fit and may go smaller because the operator asked for it.

**CURRENT OVERVIEW — owner24Oct2026.** The Journey line and Purchasing/Supplier, Warehouse, Logistics and Payment party cards replace the old GOODS/DELIVERY/PAYMENT group bands. Use UI MASTER Template1–7. Map may retain source-qualified parallel lanes; do not repeat a generic GOODS band beside the party-card Overview or use historical32/72px band spacing as current visual law.

**The Sales Order is the ONLY root**, and goods, delivery and money leave it simultaneously. The
origin carries its number and labelled SO Date as evidence but **no circular `Open SO-{n} →`
door** back to the object already open.

### Node anatomy

| Mark | What it must carry |
|---|---|
| `✓` complete | the document number, its LABELLED date and an explicit door — `PO-2048 · Issued: Thu, 13 Aug · Open PO-2048 →` |
| `◉` CURRENT | the factual line, the governed action line with the resolved owner initials chip, and the door |
| `○` waiting | primary-school English — `No Purchase Order yet` · `Not received yet` — **never `PO: —`** |
| `⚠` blocked | the reason in words, and the owning door |
| `○` future (dashed) | a step the work has not reached — dashed box AND dashed connector |
| `⚠` unreadable | **the read failed** (owner ruling 2026-09-26 · APPROVED TARGET / NOT BUILT): two plain lines — what could not be read and what that does NOT mean — then `Try again →`. Amber like `blocked`, because it is an exception, just not a business one. **Never a `✓`, never `CURRENT`, never a business sentence:** a failed read is not a position, and `No Purchase Order yet` printed from a thrown read is a false claim in the register the operator trusts most. One branch failing never blanks the map; the other groups draw from their own reads. Not `unknown` — that word already means an unknown MONEY VALUE in the resolver |

**A `✓` costs real completion evidence.** Nothing is ticked because the next thing started.
**State is never colour-only:** complete carries the tick, CURRENT carries its chip and word, future
carries the dashed border, an exception carries `⚠` and says why.

**`CURRENT` is one per ROUTE — up to three at once, never a fourth.** Goods, Delivery and Money each
carry one; a Loan is an obligation, not a position, and never takes one. The action line belongs to
the position being worked, never to a queue of nodes nobody has reached.

**Owners come from the Work Engine roster only** (buddy cover included) — never hand-picked, never
stored by the canvas, never hard-coded. The node shows initials; Team Work shows full names; the
action sentence never repeats the person. **MEASURED BOUNDARY 2026-09-07:** Purchasing and
Receiving read PO Duty and GRN Duty from the shared Workspace resolver. Stock, Delivery, Sales and
Payment render no owner chip until their own governed owner rule is admitted; the page never
invents one.

### Connectors

- **One goods line is ONE LANE — owner ruling 2026-08-17.** A small grey **caption plate** names
  the line (`{product} · Qty {n} · {m} to buy from factory`) at the top of its lane, so a product
  name never sits on a connector. The purchase chain `PURCHASING → SUPPLIER → RECEIVING` hangs
  under the plate — one column per source PO when a line is split across sources — and **every
  chain converges on the line's ONE `STOCK` node**, the lane's tail, which joins the gate. The
  chain order is the physical truth: goods are received, then they become Units. The plate is not
  a station: no state, no action, no door.
- Every segment is orthogonal, leaves the bottom of its source and lands on the top of its target.
- **Completed segments solid; a path the work has not walked is dashed.**
- The one edge fact left is the loan's `collect back`, a small grey label ON its line; route names
  live on the group bands and product names on the plates, never on a connector.
- **One delivery scope is ONE LANE — owner ruling 2026-09-26.** A scope is one `(leg, trip)` of
  `ops_delivery_orders` (a leg of a Journey, or one trip of a split delivery); an ordinary order has
  one scope, no plate, and exactly today's single chain. Two or more scopes each take a lane under
  the `DELIVERY` band with the same grey caption plate grammar GOODS uses — `Leg 1 · Carres Klang →
  JB transit warehouse` · `Trip 2 · Mattress, 1 item` · `Trip 3 · not booked yet` — and each lane
  carries its own `LOGISTICS → DELIVERY DATE → DELIVERY ORDER → DELIVER → DELIVERY PHOTO`. The
  `DELIVERY ORDER` gate is therefore per lane; goods STOCK tails join the gate of the trip that
  carries them (`trip_groups`), and on a Journey every tail joins leg 1's gate while leg 2's gate
  carries the extra requirement `Leg 1 arrived at {stop}`. `DELIVER` and `DELIVERY PHOTO` hang
  below their own gate in a straight line; a transfer leg draws no `DELIVERY PHOTO` (the customer leg
  owes the proof). **The last node of a lane has no trailing line.** `CURRENT` stays ONE for the
  whole DELIVERY group — the earliest unfinished lane — never one per lane.
- No node is ever an orphan, and no two nodes overlap — both are asserted, not assumed.

### THE DELIVERY GROUP READS DELIVERY'S OWN RECORDS — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT

**Measured on production 2026-09-25 (`6ed021fac`, SO-1362):** `orders.status = delivered`, two
`ops_delivery_arrangements` rows (leg 1 NETS · Tue, 15 Sep · 10 AM to 1 PM; leg 2 AL · Thu, 17 Sep ·
2 PM to 5 PM), two `ops_delivery_orders`, two `delivered` attempts — and the map printed `LOGISTICS ·
Logistics not assigned`, `DELIVERY DATE · Not scheduled yet`, `DELIVERY ORDER · NOT READY FOR DELIVERY
· 3 of 5`, with `DELIVER · Delivered: Sun, 13 Sep` beneath it. The cause is the input, not the
drawing: `booking-brief` reads `ops_order_control.booking_stage / confirmed_date` (the V1 two-stage
booking) and `orders.ops_assigned_logistic`, and the workspace hands the resolver one
`orders.do_number` (`SalesOrderWorkspace.tsx:2422-2436`). Delivery's records have lived elsewhere
since 2026-08-24 (Delivery MASTER §8.8). SO-1358 (NETS · Wed, 30 Sep on its arrangement) shows the
same blindness. This ruling overwrites every source the DELIVERY group read before it.

| Node | Reads (Delivery's own record, per scope) | Completion fact | Door |
|---|---|---|---|
| lane plate | `ops_delivery_orders.leg / trip / trip_groups`; before any DO, the arrangement's `leg` | — (a plate is not a station) | — |
| `LOGISTICS` | `ops_delivery_arrangements.partner_id` → `delivery_partners.name` | a partner recorded on the scope | `Open Delivery →` (the Monitor row) |
| `DELIVERY DATE` | `ops_delivery_arrangements.confirmed_date` (+ `confirmed_time`, printed only when recorded) | `confirmed_date` recorded — the time is optional (Delivery §5) | `Open Delivery →` |
| `DELIVERY ORDER` | the 0362 gate predicate per scope; issued = an `ops_delivery_orders` row with `voided_at IS NULL` | the row exists | `Open {DO No} →` |
| `DELIVER` | `delivery_attempts` + `delivery_handover_events` + `delivery_stops` **through Delivery's ONE label function** (`deliveryWorkStatusOf`, Delivery §8.4 — owner ruling 2026-09-25: one function prints the words) | customer leg: attempt `delivered`; transfer leg: attempt `delivered` = arrived at the named stop, never customer receipt | `Open Delivery →` |
| `DELIVERY PHOTO` | `ops_order_control.delivery_photos` filtered by this scope's `doNumber` (`driverSubmissionOf`, the one reader) | a photo on this DO | `Open Delivery →` |

- **`DELIVER` prints Delivery's words, not its own.** Line 1 is the §8.4 rung for the scope —
  `Scheduled` · `Waiting for {partner} pickup` · `Collected by {partner}` · `On the way to customer` ·
  `Arrived at {stop}` · `Delivered to customer` · `Failed Delivery` · `Late` — and line 2 its
  labelled date, ETA or the one reason. The Route's own `Not delivered yet` survives only for a
  scope with no Delivery Order yet (a dashed future node). A second label function on this surface
  is a Law D defect (the register/card split measured 2026-09-25 is the precedent).
- **`DELIVERY DATE` never reads the Sales Order.** `Requested delivery: {date}` on its second line
  is the customer's promise printed for contrast; `Scheduled delivery: {date}` is Delivery's fact.
  Neither is stated as the other (THE CROSS-MODULE DATE CONTRACT).
- **Owner chips stay honest:** Delivery's owner rule is not yet admitted to the shared resolver,
  so these nodes still draw no initials (MEASURED BOUNDARY 2026-09-07 stands).
- **Route facts load only when the Route is open.** Measured: `useSalesOrderRouteFacts` fires on
  every opened order (`SalesOrderWorkspace.tsx:1293`), eleven requests the Order tab never reads.
  The build gates it on `?route=1`.
- The read/write boundary is unchanged: **Sales Order gains no writer.** Every door opens Delivery.

### THE GOODS CHAIN READS PURCHASING, RECEIVING AND STOCK — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT BUILT

**Measured 2026-09-26 (`sales-order-route.ts`, production `6ed021fac`).** SUPPLIER reads
`purchase_orders.expected_ready_date` (`:2405`), NULL on every live PO, so every supplier prints
`Ready date not confirmed` — PO-2033 included, whose immutable `official_delivery_date` is Wed, 19
Aug. RECEIVING drops its count the moment a posted receipt exists (`:646-656`: a record prints the
GRN number and date whether 3 or 5 arrived) and sums `purchase_order_lines.received_qty` itself
instead of asking `receivingSummaryOf`. STOCK offers `Create the Units` — nobody creates Units by
hand; they are minted at PO issue (0426) and become available at posting. `purchaseSlices` pairs a
PO with a line by SKU similarity (`:602-620`) where Purchasing §5.7 rules `po_line_sources` is the
only lineage. The plate says `{m} to buy from factory` for goods already on an issued PO.

| Node | Reads (the owner's record, per line lineage) | Prints | Completion fact | Action (owner) |
|---|---|---|---|---|
| plate | `order_lines.qty` (current Revision) · Σ `po_line_sources.qty` | `Qty {n}` · `Qty {n} · {m} on order` · `Qty {n} · {m} to buy` | — | — |
| `PURCHASING` | `purchase_orders` through `po_line_sources(order_line_id → po_line_id)` — never SKU matching, never `purchase_orders.so` | `{PO No}` · `Issued: {date}` · `Open {PO No} →`; uncovered qty: `⚠ No Purchase Order yet` | a non-cancelled PO line covers the qty AND its CURRENT version is marked `PO sent to supplier` (`po_sends` `confirmed_sent`, 0377; goods already received also prove it) | `Issue PO` (PO Duty, resolver chip); issued but not sent: **`Send {PO No} to {Supplier}`** (Purchasing §5.6, corrected 2026-09-28) |
| `SUPPLIER` | `official_delivery_date` (immutable) · the newest per-line answer through `effectiveArrivalOf` · `tomorrowDeliveryCallOf` | `PO Delivery Date: {d}` · `Expected arrival: {d} · Delayed · {governed reason}` (or ` · Earlier`) · legacy with no date: `Ready date not confirmed` | the answer is `confirmed` or a Supplier DO is recorded | **`Ask {Supplier} for the Supplier DO for {PO No}`** (PO Duty) ONLY while the day-before check is open and the PO was sent — never a standing action (Purchasing §5.7/§5.8; `confirm_ready_date` is retired, corrected 2026-09-28) |
| `RECEIVING` | `receivingSummaryOf` over this line's share of the PO lines · the latest posted `warehouse_receipts` row | `{received} of {order} received` · `Latest: {GRN No} · Received: {date}` · `{k} damaged or wrong` (only when k > 0; the claim itself is on `LINKED PROBLEMS`) · complete: `{GRN No} · Received: {date}` | `pendingDeliveryQty = 0` | `Check in` (GRN Duty, resolver chip) |
| `STOCK` | `ops_stock_items` by `reserved_order_line_id` (0471); eligible Ready Stock by `stock_match_key` | `Warehouse has {n} of {m} Units ready` · line 2 `Carres has not ordered the goods` (no PO covers it) / `Warehouse has not received the goods` (issued, not received) / the Unit IDs when whole — the same words when the goods read is absent | bound Units ≥ committed qty | **`Choose Ready Unit`** (SO PIC) only when eligible Ready Stock exists for the SKU — door `Open Ready Stock →`; otherwise NO action line: the wait belongs to Purchasing or Receiving |

- **The goods gate's partial scope is the lane's `trip_groups`** (THE DELIVERY GROUP ruling), no
  longer `ops_order_control.booking_groups`.
- **A failed Purchasing or Stock read yellows this line's chain only** (`⚠ unreadable`); the
  other lines and groups draw.
- **Retired from the Route:** `Create the Units` · `Estimated ready: {date}` · `{m} to buy from
  factory`. Registered in COPY-STANDARD with this ruling.
- **REAL GAP, recorded and not built here — the direct-to-customer line.** §11's two-path law says a
  purchased line either enters a Carres receiving location or never touches a Carres floor, and a
  direct line must not manufacture a Warehouse node or GRN. No record carries that route today:
  `purchasing_destinations` holds name · warehouse · address and no kind, and the "Operation
  explicitly confirms fulfilment" fact has no table. Without the fact the map neither draws nor
  guesses it; the chain stays `PURCHASING → SUPPLIER → RECEIVING → STOCK` for every PO until
  Purchasing records the route and its completion.

### The DELIVERY ORDER gate — derived, read-only, and NO release button

```
NOT READY FOR DELIVERY · {k} of {n} requirements met
DO2609-4827 · Delivery order issued
```

Requirements are plain sentences, GitHub-checks style, with the met count:
`Goods not ready (0 of 1)` · `Logistics not assigned` · `Scheduled delivery not recorded` ·
`Hold delivery · RM {amount} unpaid` (owner ruling 2026-09-25: the hold word is one on every
surface and every party — `../delivery/MASTER.md` §3). When the confirmed date lands on a refused day the gate adds
`Date falls on a Sunday — pick another day` (Malaysian public holidays take the same pattern).

**When every requirement is met the SYSTEM issues the DO.** There is **no Release button, no Approve
button and no manual bypass** in any state; the gate node then shows the number and turns green.

### THE MONEY REQUIREMENT — OWNER RULING 2026-08-19 · APPROVED / LOCKED

**Money is a gate requirement again.** The 2026-08-16 "decision A" ruling — *outstanding money
does not block the DO; an OPEN Finance exception is the only money blocker* — was **REVERSED by
the owner on 2026-08-19** after a same-day incident (goods delivered, money uncollected, no
approval). The gate's money line asks the same predicate the server and the 0362 database door
ask (Law D — the guard that bound decision B, decision A and this ruling alike: the map and the
engine may never disagree):

```
outstanding = 0   → ✓ Paid
owing             → ✗ Hold delivery · RM {amount} unpaid        (owner ruling 2026-09-25, one word on every surface)
```

**THE PAYMENT NODE AND THE GATE LINE SPEAK IN TWO LINES — OWNER RULING 2026-09-26 (Jess) · APPROVED
TARGET / NOT BUILT.** The node and its band are titled `PAYMENT`, never `MONEY` (owner, same day). The
`SALES ORDER` node prints `SO Doc Date: {date}` and every route date context prints `Customer
requested: {date}` — the dictionary's Route words, not the retired `SO Date` / `Requested Delivery Date`. Measured on production 2026-09-25: the node printed `RM 764.00 still to
collect` and the gate `RM 764.00 still outstanding — collect, or request a payment approval`
(`sales-order-route.ts:829/1028/1044`) — an invitation to a door closed on 2026-09-01, in words
retired on 2026-09-25. The node now reads:

```
owing              Hold delivery
                   RM 764.00 unpaid · by Thu, 22 Oct          ← paymentDeadlineOf (Payment MASTER):
                   Collect  · Open Payments →                     2 working days before Scheduled delivery
                                                                  (else the Requested date), 3 outstation
paid               Paid
                   Open Payments →
OPEN Finance hold  Hold delivery
                   Finance hold · {reason}
                   Open Payments →
no price           No price yet — money does not hold this delivery
```

The gate's money line is `Hold delivery · RM {amount} unpaid` unmet and `Paid` met; the OPEN
Finance exception stays its own second line. **Deleted from the screen:** `still to collect` ·
`still outstanding — collect, or request a payment approval` · `Money in full` · `COD approved —
collect before unloading` · `Payment approval waiting for decision`. A pre-closure approval is
still honoured by the 0362 predicate — a met line then reads `Paid` on the terms recorded, and the
DO prints its COD instruction (Delivery §3) — but no surface invites a new one. The deadline is
one arithmetic with the Work right panel and the Logistics card (`paymentDeadlineOf`,
`packages/shared`); a passed deadline is `Late` in Work and stays `by {date}` on the map.

**RE-RULED 2026-09-01 — the exception is CLOSED.** The owner made money-in-full absolute: the
Delivery Payment Approval door was removed from the screen (PR #1031) and nothing can request
one any more. An approval granted before the removal is still honoured by the 0362 gate —
history honoured, not a live path. The `order_delivery_payment_approvals` record, its doors and
the trigger remain in the database untouched so that restoring the door, if ever re-ruled, is a
revert rather than a rebuild.

**The OPEN Finance exception (0355) is the SECOND, independent money requirement** — it blocks a
fully-paid order, and an approval does not clear it. The full ruling, the approval record's
definition and the COD terms live once in **§8 · Money on an order**.

**An order whose value nobody has entered does not hold anything** (§8 — unknown warns, never
blocks): the gate reads `No price yet — money does not hold this delivery` (the dictionary's one spelling).

**A met goods requirement on PARTIAL goods** is allowed ONLY when an explicit partial-delivery scope
exists **and is displayed** — `Goods ready for this delivery (1 Unit in, 2 Units still open)`. The
scope is the booking's own delivery groups (`booking_groups`), never a guess about which goods the
trip carries.

### LOAN — conditional, and it blocks nothing

Rendered while a loan item is out — and, since 2026-09-13 (Delivery Card 15, `ops_loan_offers`),
while a loan OFFER is open or accepted and no item is out yet (`Loan offered · {what}` / `Waiting
for the customer's answer`, `Customer accepted the loan · {what}` / `Prepare the loan Unit`); a
declined offer renders nothing and stays in the drawer's history. There is no empty box on a
clean order. Amber, with a
**dashed edge into DELIVER labelled `collect back`**. It **never joins the gate**: a loan may not
hold a delivery, and it never blocks delivery completion (Card 6 — an independent obligation; an
open `ops_sofa_loans` row on a delivered order keeps the Loan obligation open, and Card 8's
completion reads it). After delivery an uncollected loan reads `Loan not collected back`.

### `LINKED PROBLEMS` — beside the map, never a node on it

An open Service Case or Supplier Claim renders as a conditional strip beside the canvas:
`SC-1031 · Investigation in progress · Open SC-1031 →`. **It is never a node**, because a node is a
stage every Sales Order passes through and Service is not one. A CLOSED exception does not render.
The status word is the owning module's own translation — no internal enum reaches this screen.

### `PROPOSED CHANGE` — a waiting amendment is announced above the map · OWNER RULING 2026-09-25 (Jess) · APPROVED TARGET / NOT BUILT

Measured 2026-09-24 (the Order Route Blueprint of 2026-09-24, folded into this MASTER on 2026-09-26): the string `amend` appears zero times in
`packages/shared/src/sales-order-route.ts`, so while an amendment waits for a decision the map keeps
drawing the original lanes as if nothing were in flight. Jess ruled on 2026-09-25 that the operator
must see it on Order Route.

- **One banner, above the canvas, never inside it.** The map keeps meaning *what is true now*; an
  amendment is precisely not yet true. It is the same `warning` band kind every Register uses
  (`role="alert"`, amber, zero height while absent) — no new kit component.
- **It says who asked, what changes and who decides (owner ruling 2026-09-27 — Jess could not see
  what the Sales Order changed).** Line 1 names the sender and the approver; up to three rows print
  `{field}: {before} → {after}`; the last sentence stops the wrong reading — *the map shows the
  order as it stands today, not the change.*
- **One arithmetic (Law D):** the rows are the `Order` tab's own request rows, handed to the Route;
  the full Before/After and the decision stay on the `Order` tab, which the banner opens. No proposed lane is drawn in a ghost style on the canvas — two truths on one surface
  is the defect the 2026-08-16 ruling removed.
- **Reads:** `sales_order_amendment_live` (the same read the Order tab makes) — status `submitted`
  or `stale`, submitted by, submitted at. A `rejected` or `applied` request renders nothing.
- Exact words live in `docs/COPY-STANDARD.md` § The Order Route words (registered with this ruling).

### The scenario matrix — what renders, and what deliberately does not

| Scenario | What the map draws |
|---|---|
| Ready stock | the line's STOCK fork only; **the purchase chain is omitted entirely** |
| On order | `PURCHASING → SUPPLIER → RECEIVING`, plus the line's STOCK fork |
| No PO yet | the chain still draws, `PURCHASING ⚠ No Purchase Order yet` and the rest dashed |
| Split quantity | one fork per Purchase Order, each in its own column |
| Partial receiving | `3 of 5 received` · `Latest: {GRN No} · Received: {date}` — the count rides the factual line and stays after a receipt is posted; RECEIVING holds the goods CURRENT until `pendingDeliveryQty = 0` |
| Received with damage | RECEIVING adds `{k} damaged or wrong`; the Supplier Claim is a `LINKED PROBLEMS` strip, never a node |
| Short, and Ready Stock exists | STOCK is CURRENT with `Choose Ready Unit`; otherwise STOCK waits with `Carres has not ordered the goods` / `Warehouse has not received the goods` and no action |
| Two lines of one SKU | two lanes; each PO joins the lane its `po_line_sources` row names |
| Service lines | no goods fork; a linked case appears on the strip only |
| Cancelled line | one node, `{item} · Qty {n}` + `Cancelled · ({n})`, **no chain and no gate edge** |
| Amended line | the map always reflects the CURRENT effective Revision |
| Delivered | DELIVER complete with its date; DELIVERY PHOTO becomes the open step |
| Singapore / any Journey | one DELIVERY lane per leg with its plate; every goods tail joins leg 1's gate; leg 2's gate adds `Leg 1 arrived at {stop}`; the transfer leg draws no DELIVERY PHOTO |
| Split delivery (`trip > 0`) | one lane per trip naming its goods; each goods tail joins its own trip's gate; `Trip {n} · not booked yet` for a trip with no DO |
| A change waiting for approval | the `PROPOSED CHANGE` banner above the canvas; the map draws the CURRENT effective Revision only |
| A read failed | that group's nodes carry the `⚠ unreadable` mark; the other groups draw; nothing is ticked and nothing is CURRENT in the failed group |

**A PO WHOSE GOODS ARRIVED IS STILL ITS LINE'S ROUTE.** The fork is keyed on the PO's ORDERED
quantity, not its still-open quantity — keyed on the latter, the whole fork vanished the moment
`received` caught up with `qty`, at exactly the step where the work sat.

### Accessibility

Every node is focusable with an aria-label reading its lines in order
(`SUPPLIER — Ready date not confirmed — Yu Jun: Confirm the ready date`). **Tab order is reading
order** — SO → goods → delivery → money → gate → tail. Enter and Space open the node's door. The
zoom controls are keyboard-operable, the focus ring is the token ring, and panning respects
`prefers-reduced-motion`.

### Components and ownership

`PageShell` + kit blocks + one absolutely-positioned canvas with an SVG connector layer. **No
`<table>`**, no new kit component invented page-locally, and the loading state uses the kit
`Loading`. Only the colour steps `tailwind.config.ts` publishes exist — a step it does not publish
renders NOTHING (`kit-palette.test.ts`), so the node BOX stays on the neutral ramp and the MARK
BADGE carries the state colour. Type is the governed scale (`text-body` 13/18, `text-label` 11/14);
no size is chosen on this page. A timestamp is reduced to its governed date before display; machine
ISO time never reaches the operator. The owner chip reuses the same `personInitials` / `avatarColor`
primitives the Team board and the PO duty chips already use. The reading model is copied from
org-chart / parcel-tracking / GitHub-checks **patterns only**; every colour, font, spacing and
component is the Carres UI Kit. **Sales Order gains no writer.**

**DELIVER's words are Delivery's** — see THE DELIVERY GROUP READS DELIVERY'S OWN RECORDS above
(owner ruling 2026-09-26). The earlier boundary note that the route "does not read those statuses
today" is retired with that ruling; until built, the shipped node still prints its own
`Not delivered yet` / `Delivered: {date}` and reads the V1 booking fields.

## Owner UI acceptance corrections — 2026-08-14

- The Sales Order object uses the shared Object Header: `← Sales Orders`, `SO-number · Customer`,
  governed actions, then `Order · Revisions · History · Order Route`. The identity and navigation
  persist in View and Edit; `Order Route` is the fourth view of the same object.
- The one Settings Workspace remains the sole Settings home. Sales Order Settings uses readable
  `Order Entry` and `Payment Methods` summaries, then focused per-item Edit with Save/Cancel inside
  editing context. It preserves the verified config writer, validation and permissions.
- Payment config `followUps` are checkout questions/required information, not Work/Human Follow-up;
  user-facing Settings copy must call them `required information` (or the exact field label), never
  `Follow-up`.
- These are owner UI acceptance corrections to the existing production slice, not new business
  rules. **CLOSED / PRODUCTION-VERIFIED 2026-08-14:** PR #771 merged as `5fed50d3`; PR #773 fixed
  the known-goods category fallback and merged as `4934826d`; PR #776 closed the final
  object-route/Settings presentation mismatches and merged as `30fa407b`. Deploy run `31768870907`
  converged all governed production surfaces on exact SHA `30fa407b`; the authenticated acceptance
  list passed at 1440×900. `docs/ui/MASTER.md` §6.6 records the reusable Shell/Register/Object proof.
- **FINAL OWNER VISUAL ACCEPTANCE — CLOSED / PRODUCTION-VERIFIED 2026-08-14.** PR #787 merged as
  `b7d68eed`; its production acceptance exposed only the Edit notice occupying a document column.
  PR #788 corrected that composition and merged as `ebc8fb5d`; deploy run `31790978222` proved the
  exact final SHA. Authenticated checks covered the Register and approved goods expansion, Object
  View/Edit/Revisions/History/Order Route, and coexistence with My Work open. Planned production start (then called Proceed date) used the
  pre-existing Operations writer — **superseded 2026-08-26: it is read-only on an existing order,
  see § THE MERGED ORDER TAB**; Requested Delivery Date remains read-only and Delivery's Confirmed
  Delivery Date remains distinct. No new address, access, delivery-date or destination field was
  created. `docs/ui/MASTER.md` §6.6 records the final reusable UI proof.
- **FINAL OWNER VISUAL CORRECTION — PRODUCTION-VERIFIED / LOCKED 2026-08-14.** Owner review
  reopened the preceding acceptance record. The final correction is PR #795, merged as
  `759d49efaee6c643bd9d8e1840cb991dee2b7015`; CI run `31804608716` passed the complete gate and
  deploy run `31805501074` converged the exact
  SHA on the governed production surfaces. Authenticated acceptance proved: Requested Delivery Date
  remains a date fact with exact missing value `No delivery date` and separate two-line guidance;
  Register location is concise and collapses duplicate city/state; the six-column goods mini-table
  remains unchanged, with `Carres Klang` shown without quantity for a single destination; the
  object exposes the governed goods truth, keeps Requested Delivery Date read-only and Sales ownership
  governed; Save and Discard disappear in Revisions, History and Order Route and dirty navigation
  is refused safely; Activity translates logistics and
  stock ETA events into governed operator terms; and Order Route retains its per-goods architecture
  with confirmed/no-date copy and formatted dates in operator English. Normal Register states,
  selection/footer, expansion,
  row actions, all four Quick Rail views, Object views and medium desktop with Quick Rail open were
  verified in authenticated production. The Print control remains present and enabled; automated
  activation of its blob preview was blocked by the acceptance browser security policy, while the
  governed print handler, focused tests and production build passed. This record supersedes the
  earlier closure and locks Owner Visual Acceptance without changing business authority.

## THE THREE DELIVERY DATES — the split ruled 2026-08-15 (Jess); fact #1 re-ruled 2026-08-27 (owner) · APPROVED / LOCKED

**One cell has been carrying three different business facts.** Sales Order owns exactly one of
them. This section defines all three so that no screen, import or job may substitute one for
another.

> ### ⛔ WHAT `Requested Delivery Date` IS — OWNER RULING 2026-08-27
>
> **The date the customer is currently asking Carres to deliver on.**
>
> It is **NOT** Carres' latest-delivery commitment · **NOT** the delivery Logistics has confirmed ·
> **NOT** the date the goods actually arrived. Those are three other facts with three other owners
> — see § THE CROSS-MODULE DATE CONTRACT below.
>
> **Retired, and banned from reuse:** `Customer Delivery` · `Deliver By` · `Promised Delivery` ·
> `Customer 1st Requested Delivery`. **`Delivery Window` may never name this date** — `window`
> already carries another meaning in the Delivery authority.

| # | Name | What it is | Who writes it | Where it shows | May it be overwritten? |
|---|---|---|---|---|---|
| 1 | **`Requested Delivery Date`** | The date the customer is currently asking Carres to deliver on. | Sales at order entry; Operation only through the governed revision/amendment path, which records who, when and why | `Requested Delivery Date` column · Object Header · every customer-facing document | **NEVER automatically and NEVER silently.** Only through the governed revision path, which preserves the original and every previous requested date. |
| 2 | **`Requested Delivery Window`** | What the customer answered when they have no firm date — `Mid September`, `This month`, `Customer will call` | Sales, at the Sales Portal, at the moment the customer cannot give a date | The same `Requested Delivery Date` cell, **marked as a window, never rendered as a date** | Replaced by #1 the moment a firm date is agreed. Never by a job. |
| 3 | **`Estimated delivery`** | When Carres **believes** it can deliver, derived from goods arrival and logistics facts. **Not what the customer asked for.** | Nobody types it. Derived from Purchasing/Delivery facts. | Order Route and Delivery surfaces; in the Register cell only as the third fallback, **always labelled `Estimated`** | Recomputed freely — it is derived, never committed |

### FALLBACK ORDER — what the `Requested Delivery Date` cell shows

```
1  a requested date exists           →  show the date
2  else a customer window exists     →  show the window, marked as a window
3  else goods/logistics facts exist  →  show it, labelled `Estimated`
4  else nobody has asked the customer→  the fact, then the action
```

### TWO HARD RULES

- **`Estimated delivery` is never presented as `Requested Delivery Date`.** It is always labelled
  and always visually quieter. A derived guess may not wear the customer's own words — a
  customer-facing document carries #1 and nothing else.
- **No process, import, scheduled job or screen may overwrite an existing `Requested Delivery
  Date`.** Changing it is a governed revision: it has an owner, a reason and a history entry, and
  **History preserves the original requested date and every previous one.** The active Register
  column shows the LATEST requested date and **never carries `First` or `Original` in its name.**

### THE WRONG ATTRIBUTION THIS RULING CORRECTS

Measured on production 2026-08-15 — 11 not-delivered orders carry no `Requested Delivery Date`:

```
8  delivery_date_tbd = TRUE    the customer WAS asked and answered "not sure yet"
3  delivery_date_tbd = FALSE   nobody has asked
```

The Register prints the identical two lines on all 11 — `No delivery date` / `Confirm delivery
date`. That sends the operator to ask 8 customers who have already answered, and it attributes to
the customer a silence that is in fact ours. **Those 8 must read as *the customer answered, no firm
date yet*; only the 3 may read as work to do.** No data is rewritten — `delivery_date_tbd` already
carries the distinction and the screen discards it.

`Estimated delivery` does not exist as a stored fact today and is not invented by this ruling; it
enters the fallback only where Purchasing/Delivery already own the facts it derives from.

## THE CROSS-MODULE DATE CONTRACT — OWNER RULING 2026-08-27 · APPROVED / LOCKED

**Four different dates, four different owners. No surface may substitute one for another, and no
module may rename another module's date.**

| Canonical label | What it means | Owner |
|---|---|---|
| **`Requested Delivery Date`** | Customer requested this date. | **Sales Orders** |
| **`Scheduled delivery`** | Logistics and the customer agreed to this delivery day (owner ruling 2026-09-24 renamed `Confirmed Delivery`). | **Delivery** |
| **`Scheduled time`** | Logistics and the customer agreed to this time range — optional since 2026-09-24 (renamed `Confirmed Time`). | **Delivery** |
| **`Delivered`** | The goods were actually delivered. | **Delivery result** |

**Sales Orders owns `Requested Delivery Date`. Delivery may READ it and may NEVER silently
overwrite it.**

### When the customer requests another date

- the current Sales Order shows the **latest** `Requested Delivery Date`;
- the change follows the governed Sales Order revision / amendment path;
- History preserves the original requested date, every previous date, **who** changed it, **when**
  and **why**;
- **`First` and `Original` never appear in the active Register column name.**

### The Purchasing connection

SO Batch Purchase reads `Requested Delivery Date` and derives purchasing timing from it:

```
Requested Delivery Date − 14 Safety days                          = Goods Must Arrive
Goods Must Arrive − Supplier × Category production working days   = Order By
```

**Purchasing must NEVER wait for `Scheduled delivery` before ordering.**

### The Delivery connection

Delivery keeps the three apart and prints them apart:

```
Requested Delivery Date  |  Scheduled delivery  |  Scheduled time
```

`Scheduled delivery` and `Scheduled time` are Delivery's words since the owner ruling of 2026-09-24 (this 2026-08-27 contract renamed nothing; Delivery later did).
**No confirmed-logistics column is added to the Sales Orders Register by this ruling** — that
placement requires separate owner review.

### Required UI wording — every surface, one label

Register · Object Detail · create/edit flow · document preview · Revisions · History · Order Route
· filters · exports · every cross-module reader print the same canonical label:

```
Requested Delivery Date
Thu, 24 Sep
```

Where a second explanatory line helps, and **always smaller than the fact line**:

```
Customer requested this date
```

A legacy record with no date:

```
No requested delivery date
Ask the customer which date they want
```


## THE SALES PORTAL ENTRY GATE — OWNER RULING 2026-08-15 (Chai) · APPROVED / LOCKED

**Two things must be true before Operation may receive a Sales Order.** Both are enforced in the
wizard AND at the create door, because a rule that lives only in the browser is a rule a stale tab
can break.

### 1 · Requested Delivery Date is mandatory at order entry

**If the date is not confirmed with the customer, Operation must not receive the order.** The
`(TBD)` / `Confirm later` option is REMOVED from the new-order wizard's Step 3; a real date
respecting the existing earliest-sell floor is required to submit. `createOrderInputSchema` refuses
`dateTbd: true` and refuses a missing `delivery.date`, so `POST /api/orders` answers 400 with
*"Delivery date is required. Ask the customer for the date before you save the order."*

This closes the gap the THREE DELIVERY DATES ruling above exposed from the other end. That ruling
says the Register must stop attributing OUR silence to the customer; this one stops minting the
silence. **Together they mean `delivery_date_tbd` describes only orders taken before 2026-08-15.**

- **Legacy no-date orders are untouched.** They stay readable, keep the governed `No delivery date`
  value with its two-line guidance, and keep `POST /orders/:id/date` + `ConfirmDateModal` as the
  door that closes them. Nothing is backfilled, repaired or cleaned up — every current row is test
  data and go-live starts clean (`CLAUDE.md` §6).
- **The retired flag stays on the wire.** `WizardDraft.delivery.dateTbd` and the
  `CreateOrderInput` field remain in the shape so old sessionStorage drafts still parse;
  `loadDraft` normalises a restored `true` to `false`, and nothing sets it any more.

### 2 · A Sales Order must contain goods; service never sells alone

**A service line must attach to a product on the same order.** A cart of nothing but
service/guarantee lines is refused at submit — in the cart drawer, at the last gate before
CONFIRM, and at the create door with 422 `goods_required`. **Standalone service belongs to the
Service channel**, which already owns that intake (`Report a problem` → Service Case).

This GENERALISES the Guarantee attachment law (`docs/guarantee/MASTER.md`: *"a guarantee only
sells attached to the item it covers"*). It does not weaken it: `guarantee` is one of the two
attachment-only categories, so a guarantee still cannot be the whole order.

**The recognition is POSITIVE, and that is the rule, not an implementation detail.** Only a line
the catalog positively resolves to `service` or `guarantee` may be refused; an unresolved,
legacy or not-yet-catalogued SKU counts as GOODS. The inverse would make every uncatalogued line
silently unsellable — the same failure `line-category.ts` D9 exists to stop. A catalog read error
fails OPEN for the same reason; the client gate is the primary UX and the door is defence in depth.

`ATTACHED_ONLY_CATEGORIES` + `cartHasGoods` in `packages/shared` are the ONE arithmetic both sides
read (ownership Law D), and `sku-categories.ts` is the ONE catalog join the lead-time floor and the
goods gate share.

### Final submit is the handoff — owner correction 2026-08-27 · APPROVED / LOCKED

When the existing Proceed facts are complete, Sales Portal final submit creates the Sales Order and
hands it to Operations automatically in one database transaction. There is no routine second
`Move to Proceed` step. If a governed fact is still missing — for example payment is below 50% —
the valid order stays `Placed`; the later payment, address, date or governed correction retries the
same transition automatically. `Move to Proceed` remains only as recovery for a legacy/raw record.
`orders.sales_final_submitted_at` is the authoritative Sales Portal final-submit fact. Raw, office,
rental and imported orders do not receive it. Historical Portal and raw records cannot be separated
truthfully from creator role or completeness, so legacy recovery accepts only exact IDs confirmed by
Principal, requires a written reason, rejects office/rental/imported records and records
History + Audit before using the canonical transition. No missing fact is manufactured. Every later
retry runs after the transaction's final header, line and add-on state, never midway through a
revision.

`orders.proceeded_at` is the actual Sales-to-Operations handoff timestamp. It is separate from
`orders.proceed_date`, which remains the salesperson's planned production-start date.

## REGISTER AND OBJECT COMPOSITION — OWNER RULING 2026-08-15 (Chai) · APPROVED / LOCKED

From an authenticated top-to-toe production review at 1364px and 924px. Everything below is
presentation over facts the Sales Order already owns. **No new writer, no new stored fact, no new
query.**

### Register

- **The default columns are THE REGISTER COMPOSITION** (owner ruling 2026-09-21, top of this
  MASTER) — eleven, led by `Proceed Date | SO Doc Date | SO No`. `Sales Location` READS the Sales-ownership fact the
  order already carries (the word is `Sales Location` since 2026-09-21: `outlets.name`, else `dealers.name`); it has been a declaration in the register's catalog since
  Stage 1 and is promoted, not invented. It is read-only and the register may never gain a writer
  for it.
- **An absence is quieter than a fact.** `Not recorded` / `Not given` keep their words — a blank
  may never carry two meanings — and render in the secondary token so real document numbers stand
  out. `No delivery date` is deliberately excluded from the MUTED treatment: it is a
  warning FACT, printed in the amber problem ink — and since the owner ruling of 2026-08-18 it
  carries NO action clause (a register lists documents; the act lives in My Work / Team Work /
  the Order Route).
- **Identity survives horizontal scroll.** When optional columns widen the sheet, the selection,
  expand and `SO No` columns pin to the left edge. Built as a capability of the register ENGINE, not
  as a page-local hack — see the correction recorded in `docs/ui/MASTER.md` §4.
- **The footer speaks the dictionary and counts everything it sees.** Only the governed category
  words may print, so no unruled abbreviation (`M.P`, a supplier's code) can reach the screen. The
  previous shape ALSO under-counted: its word list was both the order and the filter, so any label
  outside it — `Disposal`, any unrecognised accessory — was silently dropped from a tally that
  claims to describe the filtered result. ⛔ The `Other goods` fallback is RETIRED (owner 2026-09-22): an
  unrecognised line is a catalogue data error reported for correction, never a printed kind of goods. The line truncates rather than wrapping (the footer is one line by
  law) and carries the full sentence in its title.
- **The search placeholder fits its box.** The box is a governed 200px at every width, so the
  four-item placeholder clipped on a wide window as well as a narrow one — it was never a
  breakpoint problem. `Search sales orders…` is the ruled string; the ▽ per-column filters say what
  each column matches.
- Everything else in §0.1 stands unchanged: context menu, all-orders scope, search
  placement beside Export, no overall status column, the two-door navigation. The goods expansion
  is re-ruled below.

### THE CHILD MINI-TABLE — OWNER RULING 2026-08-15 (Chai) · APPROVED / LOCKED

**One implementation, and it is shared.** The box `▸` opens is a single component
(`pages/operation/components/GoodsMiniTable.tsx`). A second page adopting it switches a
CAPABILITY on; it does not copy a table. This overwrites the older column order and every earlier
description of the expansion's alignment and typography.

**COLUMN ORDER**

```
[☑] │ Category │ Unit ID │ Deliver To │ SKU │ Qty │ Item
```

`Item` is ALWAYS LAST and is the only flexible column — a flexible column in the middle moves every
column after it and destroys the alignment the fixed widths exist to buy.

**ALIGNMENT — the box's left edge IS the `SO No` column's left edge.** The parent ☐ and `▸` cells
stay EMPTY beside the child rows; that indent is the parent-child link. The box's right edge ends
with the parent table. This is drawn by the register ENGINE, as real empty gutter cells in the
expansion row, never by a padding a page computes: a `<td>` width is a hint and this grid stretches
its columns, so at 1440 the declared 30px ☐ and 32px `▸` render 41 and 43 and any arithmetic on the
declared numbers lands short. Every child column but `Item` is a FIXED width, identical on every
expanded row, with the parent grid's own 8px cell padding — a 16px minimum gap between columns, and
the first child value lands directly under the parent's `SO No` text.

**THE BOX IS A BOX — owner correction 2026-08-15.** The child of a record is its OWN object, and the
frame is what says so. It carries a full `rounded-control` border on all four sides over the
expansion band, with **12px of air above and below** so it is visibly separated from the parent row
above it AND from the next parent row below it. The first shipped version fused it into the sheet —
two horizontal rules and nothing else, the child header sitting directly against the parent row —
and it read as more of the same table. The air is the ENGINE's (vertical padding on the expansion
cell) so every register's expansion sits the same way; **the padding is vertical ONLY**, because
horizontal padding is exactly what the empty gutter cells replaced. Left and right edges are
unchanged by the frame.

**TYPOGRAPHY — TWO LEVELS, NEVER THREE.** The header row is 11px grey in the parent header's own
treatment and carries NO checkbox. EVERY value is 13px, in one ink. `Unit ID` and `SKU` keep the
mono family at that same 13px; an ABSENCE inside them reverts to the body face, because
`Not allocated` is a word and not a code. `Category` is written the way a person writes it —
`Mattress`, never `MATTRESS`. Governed absences stay muted at 13px.

**SELECTION IS A CAPABILITY, SWITCHED PER PAGE.** The leading ☑ column exists only on a page that
BUYS from these lines. **The Sales Orders Register passes no selection and therefore has no ☑
column inside the box** — a truth register selects nothing (§0 CHARTER). Where the capability is
on: one checkbox per purchasable line, `—` on a line nothing can be bought for (select-all skips
it), never a checkbox in the header row, and the whole-order switch is the PARENT row's box with
its three states `☐ none · ▣ partial · ☑ all`.

### Sales Order object

- **`More actions` carries `Copy to new Sales Order`.** It opens the SAME route the register's
  right-click menu already opens — one implementation, two doors. A second copy path would be two
  record-creating forms for one business act (ownership Law C).
- **The MONEY card gains ONE read-only door to Payments, scoped to this order.** Sales Order
  summarises money and may never gain a form for it (Law B), so the one thing it adds is the way
  out to the desk that owns collection. The scope overrides Payments' `To collect` view on purpose:
  a settled order must not open an empty desk, because *"the order you asked for is not here"* is
  the one answer a door may not give. It is clearable through the same chip as every other
  narrowing.
- **Identity survives narrow width.** The header identity was ONE truncating span, so below medium
  desktop it collapsed to a bare icon. The SO number never shrinks; the customer name is the part
  allowed to truncate away. Identity persists in View AND Edit (§0.1).
- **The customer-money word is `Outstanding`**, on the object MONEY summary and on the register's
  MONEY column. It was already the dictionary's word (`CLAUDE.md` §7 — what the CUSTOMER owes HQ).
  `balance` remains the ruled GOODS word for short-delivery quantity and is untouched. The column
  KEY stays `balance`: a label is presentation, an identifier is a contract.
- **No Chinese on an operator screen.** `AutoCount Archive (旧账)` reached the screen through the
  Edit → Order dealer picker. **The string was never in the code** — it is a `dealers` row, which is
  why every English-only sweep walked past it. Migration `0353` renames the row; masking one value
  in the display layer would have left the next one to be found by eye. `dealers` is configuration,
  which survives go-live (`CLAUDE.md` §6), so the row had to be right. The rename is a display label
  only; the id, channel and every attributed order are untouched, and the HR scoreable-store
  exclusion derives from staff, not from that name.

### Order Route — delivery line

**Superseded by the node map above** (ORDER ROUTE — ONE NODE MAP, 2026-08-16).
`Promised this day, no date yet` was overwritten here because it named a day and denied it in the
same breath; its replacement, `Customer date {date} · Delivery not arranged`, is in turn replaced by
the map, which separates the same two facts onto two nodes rather than two clauses:

```
DELIVERY DATE node   Not scheduled yet · Requested delivery: {date}
                     /  Scheduled delivery: {date} · {time, only when recorded}
DELIVERY ORDER gate  · Scheduled delivery not recorded  (a gate requirement)
```

**What survives unchanged is the RULE the wording existed to enforce:** the customer's promise and
the arranging of the trip are two facts owned by two modules, and neither is stated as the other.
Dates in a route fact are still rendered through the ONE date spelling (`fmtDate`), and a route date
now additionally carries its meaning label.

## SALES ORDER OBJECT PAGE V2 — OWNER RULING 2026-08-15 (Chai) · APPROVED / LOCKED

**This overwrites the Edit composition recorded on 2026-08-14.** `Edit operational details |
Order context`, the `?edit=1` URL state and the Edit/View pair are retired by explicit owner
re-ruling after ASCII/mock rounds on 2026-08-15. Nothing else in §0.1 moves: the write boundary,
the amendment machinery, the goods truth and the Order Route architecture are unchanged.

### One page, one state

- **VIEW FIRST, EDIT ON PURPOSE — OWNER RULING (Jess, 2026-09-21) · BUILT 2026-09-23.** Overwrites the
  2026-08-15 "one page, one state" rule (international ERP practice — SAP display/change, Odoo and
  NetSuite Edit/Save — and the 2990 reference). The Order tab opens READ-ONLY. A dark primary `Edit`
  in the page header enters edit mode; edit mode offers `Cancel` and ONE commit button that the SYSTEM
  chooses — never the employee, and never from "is there a PO" alone (**owner approval, Jess 2026-09-22,
  overwriting the 2026-09-21 supplier-commitment split**): `Save` only for a permitted correction that
  changes no commercial commitment; `Submit amendment request` for any change to items, configuration,
  quantity, price, service, the delivery/proceed promise or protected ownership (Sales Location ·
  Salesperson · Dealer). A mixed change goes to review whole — nothing is partly saved behind the
  employee's back. When a linked fact (PO, receipt, Unit, DO, payment) cannot be read, the draft is kept,
  the error is stated and submitting pauses. `View` and `Edit` on the Register's context menu open
  the read-only and the edit state respectively. Leaving edit mode with unsaved changes still refuses
  safely. Who may press `Edit` is the existing permission; this ruling changes no permission.
  **Amendment notice (owner, 2026-09-21):** while a supplier commitment exists, one lock-icon notice sits
  under the header in BOTH states: `This SO is already ordered from the supplier. Your change goes for approval first; the order changes only after it is approved.`
  It is absent when no supplier commitment exists.
  **Page header (owner, 2026-09-21, from the 2990 reference):** one line `SO-{n} — {CUSTOMER NAME}` at page size — no facts line under it
  (owner, 2026-09-21: SO Doc Date lives in SO info, Rev in Revisions); right side: `Print ▾` · dark primary `Edit` · **`⋮` LAST, ICON ONLY — owner ruling
  (Jess, 2026-09-21): no visible word beside the three dots** ("English not good does not mean cannot read 3 dot";
  Gmail, Google and SAP print no word on it). It stays last because it is the drawer that grows; its accessible
  name and tooltip are `More actions`, and it keeps `Cancel SO`. **No amount in the header (owner ruling
  2026-09-21)** — the order total is stated once, as the Items table's `TOTAL PAYABLE` and in `Payment`.
  **BELOW 768px THE HEADER IS TWO ROWS — OWNER RULING 2026-09-26 (Jess) · APPROVED TARGET / NOT
  BUILT.** Measured at 375px on production 2026-09-25: `SO-1365` and `Print ▾` overprinted each
  other (`SalesOrderTabs.tsx:41-77` is one 44px row whose back link, SO number, actions and
  global icons are all `shrink-0`; only the customer name may truncate). Under the phone shell's
  breakpoint (#1646) the header becomes row 1 `← Sales Orders` + the global icons, row 2 the
  identity (`SO-{n}` never shrinks, the customer name ends in `…` with its full name in the
  accessible label) + `Print ▾` · `Edit` · `⋮`, then the four views. Below 480px `Print` is its
  icon with the accessible name `Print`; `Edit` keeps its word (the page's one blue); `⋮` stays
  last and 40px. The Delivery Order object shares this header and takes the rule with it.
  Tabs stay `Order | Revisions | History | Order Route`. Rejected from 2990: an
  overall status pill (a Sales Order has no overall status), `Relationship Map` (Order Route is that view)
  and a standalone `Cancel SO` button.

  **⚠️ PROTECTED OWNERSHIP IS NOT YET IN THIS LANE — MEASURED 2026-09-23, TARGET UNCHANGED.**
  The ruling above stands exactly as approved: a change to `Sales Location` · `Salesperson` · `Dealer`
  belongs to `Submit amendment request`. **The implementation does not do that yet, and this entry
  exists so nobody reads the ruling as a description of the code.**

  ```
  APPROVED TARGET   the three ownership facts travel with the rest of the whole-page edit,
                    through ONE commit the system chooses, into ONE amendment request.
  BUILT TODAY       they are deliberately EXCLUDED from `classifySalesOrderChange`
                    (`packages/shared/src/sales-order-change.ts`, stated in its own header
                    comment) and keep the separate governed attribution lane (0329):
                    submit → approve/reject → apply, with its own approver (GATE 3) and its
                    own withdraw door. The whole-page SAVE door REFUSES a change carrying any
                    of the four attribution fields before the database is asked.
  ```

  **Nothing is missing and nothing is ungoverned.** The capability exists, the approval is real, and
  `apps/api/src/routes/operation/attribution-lane.test.ts` covers submit · approve · apply · withdraw ·
  the permission boundary · and the save door's refusal of each field. What differs is the LANE, and
  therefore what the operator experiences: changing a salesperson is a second request with a second
  approval, instead of riding the one amendment the ruling describes.

  **THE REMAINING DIFFERENCE, stated so it cannot be lost:** folding 0329 into the amendment lane —
  one submission and one request, with the required scoped approvals and an applied revision only
  when the linked changes may take effect together (2026-10-01 ruling below), with the attribution approver's GATE 3
  right preserved. It is a **design change, not a missing check**, so it is not done inside a test or
  evidence card. It needs its own owner decision before it is built; until then this entry is the
  honest record and the 2026-09-22 ruling remains the target, not a claim about today.
- **Two panes, 50% / 50% — in BOTH states (owner, 2026-09-21: the preview remains).** Left is the form, right is the document. Each pane scrolls on its
  own and the page itself does not scroll at desktop widths. Below ~1024px the panes stack, form
  first, and the page scrolls normally.
  **⭐ AND THE DOCUMENT NEVER SQUEEZES THE FORM — OWNER RULING (Jess, 2026-09-23) · BUILT.**
  *"1440 宽下不能靠隐藏 Amount 或强制收起菜单才能操作"* — at 1440 with the portal menu OPEN the
  page's own box is 1156px, so a 50/50 split left the form 578px while the editable Items table
  needs 594px: `Amount (RM)` fell off the edge. The split is now measured on the page's own box:
  50/50 while each half carries the table (`FORM_MIN_WIDTH` 660), then the form keeps that minimum
  and the document takes the rest down to `MIN_PDF_WIDTH` (320), then the governed stack, form
  first. Measured after the change, menu open, every column visible and no page-level sideways
  scroll: 1920 half · 1536/1440/1366/1280/1180 form-first (form 660) · 1024/820 stacked. At phone
  width the table scrolls inside its own box with the DataGrid's fade and one step button.
- **The left pane's block order** was `CUSTOMER → ORDER INFO → AMEND DELIVERY DATE →
  EMERGENCY CONTACT → DELIVERY ADDRESS → MONEY → SALES OWNERSHIP`. ⛔ **OVERWRITTEN — see
  § THE CURRENT COMPOSITION (2026-09-11), which is the only current card list.** What survives
  from this ruling is the rest of the sentence — **`ITEMS` is not a form.** **OWNER RULING (Jess, 2026-09-21):**
  the object page's Items table is the Sales Order document's own table (see the card list above); `Unit ID`
  and `Deliver To` leave it (international practice: a unit and its destination belong to fulfilment, and
  neither exists when the order is taken). Those Stock and Purchasing facts stay readable on Order Route and in
  the Sales Orders Register's goods expansion, so no governed truth is lost.

  **THE OBJECT PAGE'S GOODS TABLE ALSO STATES THE MONEY — APPROVED + IMPLEMENTED 2026-09-11.**
  `Unit price` and `Line total` share a two-line money column to the right of those six;
  the unit price is above the emphasized line total. The six keep their ruled order and alignment.
  The earlier separate money columns clipped the line total in a measured 574px content pane;
  grouping the two figures preserves both without changing the permanent PDF split. This is the OBJECT page only. **The register's `▸` child mini-table stays
  at exactly six** (§ the goods expander, and `GoodsMiniTable.tsx`) — a register answers *what
  records exist*, and a price column there would re-open the sheet the register deliberately is
  not. The reason the object page earns them: an operator could not read what the customer agreed
  to pay per line without opening the PDF beside it, which is a document, not a field.

  ⚠️ **`DISCOUNT` IS NOT AVAILABLE AND IS NOT INVENTED.** The 2990 reference prints a discount
  column; `order_lines` carries `sku · qty · unit_price · attrs · source_po` and no discount of any
  kind. A discount column here would have to be derived from nothing. **Not built** — recorded as a
  gap, not as a field. The same applies to COST and MARGIN: they are a management view and this is
  the page an operator opens in front of a customer.
- **A dark save bar appears at the bottom of the form ONLY when something changed**
  (`⚠ {n} changes · Discard · Save`). Save is unreachable until dirty; dirty navigation still
  refuses safely.

### The preview IS the document

**ONE SALES ORDER DOCUMENT — OWNER RULING (Jess, 2026-09-21) · BUILT (#1493, `d0047846`).** The Sales Order PDF
is the owner-accepted `SO-FINAL` document, and **`docs/pdf/SO-PDF-STANDARD.md` is its only authority** — layout,
widths, words and the pagination mechanism live there, not here. The Sales Portal (new-order step 3) and this
page render through the one `sales-order-template.tsx`; never a second layout. In short: Carres mark beside the
legal name and SSM; the SO number with `SALES ORDER` beneath it on the right; `BILL TO` · `SALES ORDER INFO`
(SO No · SO Doc Date · Planned production start · Customer Requested / Delivery Date · Sales Location · Salesperson; Access
removed — it is a Delivery Order fact); the category-banded box table closing on `TOTAL PAYABLE`, its column bar
repeated on every goods page; the payment table listing its rows with no total row (`No payments recorded.` when none);
the totals card whose words `docs/pdf/SO-PDF-STANDARD.md` §7 owns; the customer signature box; the five terms from
`lib/order-terms.ts`; footer `{SO no} · Issued by {creation actor}`. **Open (standard §10):** the API must send
`issued_by`, `lines[].category` and `lines[].discount`. The PDF prints the planned `proceed_date` under
`Planned production start` (owner 2026-10-06); the earlier open item to print `orders.proceeded_at` is withdrawn.

- **The right pane renders through THE SAME template call the Print/PDF path uses.** One
  `renderSalesOrderPdf` call, one blob; pdf.js paints those bytes and `Print ▾` opens that same
  blob. There is no second lookalike renderer, and there is no toolbar on or above the paper —
  `Print ▾` stays in the page header. The paper is centred at a 700px maximum.

  **THE PAPER IS CUT TO THE PANE'S CONTENT BOX, AND RE-CUT WHEN THAT CHANGES — FIXED
  2026-09-11.** Two defects, and either one alone clipped the document:
  ① the pages were scaled to `pane.clientWidth`, which INCLUDES the pane's own `px-4` padding, so
  every page was drawn 32px wider than the box it had to sit in — at every width, on every order;
  ② the render effect depended on `[data, paneEpoch]` only, so nothing watched the pane and any
  later width change (dragging the window, opening a side panel) left a bitmap cut for the old
  width hanging over the new one. A `ResizeObserver` now feeds the measured CONTENT width into the
  effect's dependencies.
  - The redraw is coalesced on a **timer, deliberately not `requestAnimationFrame`** — measured in
    a hidden tab, neither rAF nor ResizeObserver delivery runs at all, so a width change that
    happened while the tab was away would never be applied and the operator would come back to a
    clipped page. The frame loop may make it smooth; it may not be what makes it correct.
  - Below `MIN_PDF_WIDTH` (320px) the page stops shrinking and the PANE scrolls, which is the same
    rule the tables follow. The pane therefore carries `overflow-auto` at **every** width, not
    `lg:` only: below the split breakpoint the panes stack, the document is at its narrowest, and
    the old `lg:overflow-auto` let a too-wide page push the PAGE sideways instead of scrolling
    inside its own box. The page never scrolls horizontally; its containers do.
  - ⛔ **The permanent 50/50 split is NOT retired.** Replacing it with an on-demand comparison was
    proposed and is **not an approved layout change**; the pane, its live redraw and its Print path
    stay exactly where they are. Only the clipping was a defect.
  - ⚠️ **Unverified:** the re-cut-on-resize path could not be observed end to end in the preview
    harness, because a hidden browser tab delivers neither `ResizeObserver` callbacks nor
    `requestAnimationFrame` (measured: `visibilityState: "hidden"`, zero deliveries). The
    padding arithmetic that caused the clipping is unit-tested
    (`SalesOrderWorkspace.pdf-width.test.ts`) and the observer wiring is pinned by the contract
    suite; the live redraw itself wants one human resize to confirm.
- **Typing updates the preview immediately** (300ms debounce), and while unsaved changes exist the
  paper carries a light diagonal `UNSAVED` watermark. The watermark is preview chrome painted over
  the canvas; it never enters the PDF.
- **A submitted, not-yet-approved amendment NEVER appears in the document body.** The preview
  always renders the current effective Revision. A pending amendment shows only as a banner strip
  above the paper — `⚠ Amendment pending approval: delivery date → {date}` — and the body switches
  on approval. A customer may not be handed a document stating something nobody has agreed to.
- **The document address and the editable address parts are ONE fact.** The structured MY parts
  compose `customer_address` on save through the same `composeAddress` the Sales Portal submits
  with. Before this ruling the parts were editable while the printed string stayed on whatever was
  imported. A row with no structured parts keeps its imported string untouched.

### Field completeness — one contract with the Sales Portal

- **Every field the Sales Portal collects appears in the left form.** The authoritative list is
  `POS_FORM_BUILTINS` plus the wizard's own sub-fields, not a list retyped in a card, and the
  object page renders from the SAME `order_entry_config` contract the POS renders from (0219) —
  including the operator's custom fields, per tab. Held mechanically by
  `SalesOrderWorkspace.ui-contract.test.ts`, which walks the POS registry and fails when a field
  exists on one surface only.
- **The emergency contact is THREE validated fields** — name · phone · relationship — over the one
  `customer_emergency` text column. The three-fields-⇄-one-column codec lives in
  `packages/shared/src/sales-order-form.ts` and is the same one the POS composes with, so a legacy
  or hand-typed string round-trips character for character when nobody edits it. ⛔ The section note
  `Used only if we cannot reach the customer on delivery day` is RETIRED (YH, 2026-08-27) — the
  section carries no note.
- **Stored data is never normalised, repaired or back-filled by this ruling.** Migration `0354`
  widens what the writer may correct; it rewrites no value and asserts no row count.
- **The writer widened to the portal's remaining questions.** `sales_order_save_revision` now
  accepts `customer_race · customer_gender · customer_birthday · customer_address_unknown ·
  customer_billing_same · delivery_stair_items · entry_fields` (the 0219 bag carrying the building
  type and the operator's custom fields). `entry_fields` MERGES — a config field retired last month
  is not erased by an unrelated save.
- **The write boundary is unchanged.** Goods, price and `Requested Delivery Date` are never a direct
  write here; `SO Date` and `Requested Delivery Date` render as read-only facts. Attribution still moves
  by request (0329). `Customer type (auto)` is derived from the same phone probe the POS runs and
  is read-only on both surfaces.

### Amend delivery date · money · ownership · actions

#### Amendment review ownership — OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT

**Submit once; the system routes the reviews; linked changes take effect together.** This
replaces the assumption that one request necessarily means one approver, not the single
whole-page submission or the rule against silently saving part of a draft.

- Staff submit one amendment with the reason and Before/After. The system shows its review
  destinations before submission and resolves the responsible people through the governed
  Staff & Duties mechanism. Never hard-code a name, let the requester arbitrarily choose the
  approver, or treat a department label as a person's identity. Where approval is required under
  the later staff-amendment ruling, its role qualification remains required. Submission follows
  the any-Operation ruling below; Sales Approver self-approval follows its scoped ruling below.
  An assignment alone grants no additional approval permission.
- Product amendments follow the later **Staff amendments and Sales Approver** ruling below:
  ordinary changes do not require owner approval; issued-PO coverage requires supplier confirmation.
  Requested Delivery Date changes follow the approved date ruling below, with no PO Duty or
  supplier-confirmation step for the date itself. No blanket Purchasing commercial approval is
  granted.
- Where a submission contains dependent changes, the relevant reviews may proceed in parallel,
  but the linked changes take effect together only after all required approvals. Example:
  “change the bed only if it can arrive on Friday” must never become an approved bed change
  with the Friday condition rejected. A rejection must not silently apply the other half.
- Do not automatically create one independent amendment per department or assume every field
  can take effect separately. One live amendment per order remains the rule. This approval does
  not authorise arbitrary partial application within a mixed request.
- Delivery may update its own actual delivery arrangements through its governed door, retaining
  audit evidence. It may not thereby overwrite the Sales Order's Requested Delivery Date,
  customer promise or customer address. Sales Orders owns those facts; Delivery reads them.
- Preserve reasons, Before/After, requester, actual reviewers, decisions and times, historical
  documents, and the effective approved revision. Pending changes do not enter the effective
  SO document. Linked PO, Stock, Delivery and Payment records remain with their owning modules;
  an SO approval is not permission to silently rewrite those records.

**Reference boundary:** Houzs `ecce2e9676acc555efa8b2c30e78052b2ab54749`,
`backend/src/scm/shared/amendment-lane.ts`, supplies evidence of automatic routing, a separate
price lane and special handling that keeps related date removals together. It is code evidence,
not proof of runtime acceptance or a Carres authority. The unconditional split-and-apply model
and Logistics self-approval of Carres customer promises are not adopted.

**Delivery boundary:** this is an approved business-model delta only. No application code,
production operation, Card, complete field-to-Duty matrix, or production-verification claim is
created by this entry. Existing implementation still classifies mixed drafts as a whole;
scoped multi-review routing remains target work, not a shipped capability.

#### Staff amendments and Sales Approver — OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT

**This ruling REPLACES both earlier pastes:** the approval matrix and the “Sales Approver
approves every amendment” ruling. Neither remains a ruling or proposal of record. There is one
Duty, **Sales Approver**; the earlier name SO Approver is retired.

**OWNER-REPORTED OPERATING REALITY (Jess, 2026-10-01):** staff decide and make ordinary order
changes themselves; Jess does not approve those changes. This is the owner's account of actual
operations, not a newly observed production-system test. The built Principal-only gate in
`0564_the_amendment_carries_the_whole_change_and_the_customers_agreement.sql` does not match
that operating model. The code remains unchanged; the following is the approved target.

1. ~~**Ordinary SO amendments do not need owner approval.** Staff submit once: one amendment
   request and one final decision/outcome.~~
   **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): every SO amendment waits for an approver, the Houzs way.**
   Submission writes nothing on the order; the amendment waits as `Waiting for management` in the
   **Sales Orders → Amendments** queue (`/operation/amendments`) until the approver records
   `Approve and apply` (it applies through the existing 0564 engine and mints the next revision)
   or `Reject` (nothing on the order changes). Approver today: the Principal role, the built 0564
   gate; whether it narrows to a Duty is an open question for Weisiang. Preserve the existing 0564 customer-agreement evidence
   gate (signed document, customer confirmation reference or original agreement, with its governed
   evidence/reference rules). No evidence-free application is authorised.
2. **Route from the changed line's actual PO coverage**, not another line's PO:
   - ~~No issued PO covers the changed line: an ordinary amendment takes effect on submission
     with the required evidence, subject to the expressly undecided scopes below.~~
     **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): no amendment takes effect on submission. With or without an issued PO
     it waits in the Amendments queue for the approver (item 1).**
   - An issued PO covers the changed line: **PO Duty must first record the supplier's answer
     that the change can be made**. Only then may it take effect. If the supplier has not answered
     or the supplier date is unknown, it waits; it never takes effect by default.
   - This is supplier-feasibility confirmation, not blanket commercial approval for PO Duty.
     The original PO is never rewritten automatically. Purchasing settles the PO change with
     the supplier and retains its own documents and actual-actor evidence.
3. **Only these exceptions require Sales Approver before effectiveness:** a price decrease
   (Carres collects less from the customer); a refund to the customer; cancelling a whole SO
   after Proceed. Required supplier confirmation and customer evidence are not bypassed by this
   approval. Refund execution remains with the owning money workflow; this is not a second
   refund writer or automatic payout. The cancellation approval requirement is now decided;
   this entry is not evidence that a complete post-Proceed cancellation implementation exists.
4. **Sales Approver** is a new target Duty in
   `packages/shared/src/workspace-duties-catalogue.ts`, with the existing qualification pattern
   `roles: ["principal"]`. Holder and any cover must be active Principal people, assigned only
   through **Settings → Staff & Duties**. Resolve people through the shared mechanism, never a
   hard-coded name or a module roster. An unresolved required approval cannot silently pass.
   This PLAN adds the word to COPY-STANDARD but does not modify catalogue code or live assignments.
5. Keep who submitted, Before/After, reason, customer evidence, who confirmed and when. Linked
   changes take effect together only when all applicable confirmations/approvals and evidence
   gates are satisfied, never as independently effective department fragments. Delivery
   arrangements never overwrite the customer's Requested Delivery Date.

**Accepted trade-off:** no second person checks an ordinary product change before it applies;
its audit record identifies who changed what. Supplier confirmation remains necessary where an
issued PO covers the affected line. Submission eligibility is now settled by the scoped ruling below.

**NOT DECIDED — each requires its own owner decision:** service-price exceptions beyond the
system-priced delivery-charge scope settled below;
salesperson/dealer/sales-location changes and whether the 0329 lane folds into the amendment.
Ordinary-address amendment restrictions after Proceed were not
resolved by this ruling either; do not infer them from the floor/lift/stairs rule.

**Sales Approver self-approval — OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT.**
The person currently resolved as Sales Approver through Staff & Duties (eligible holder or dated
Principal cover) may decide their own submitted SO exception request. This is a specific SO
approval rule, not permission for every Principal to bypass the resolved Duty or for Operation
to approve commercial exceptions. Retain the decision reason, required customer evidence,
actual submitter, actual approver and their timestamps; show the real same-person record rather
than inventing a second reviewer. Required supplier confirmation and linked-effectiveness gates
remain. The owner accepts the absence of a second-person review for this SO decision.

Actual refund/payment execution retains its existing owning-module controls; this decision does
not override Finance controls, Purchasing Approver's own-request prohibition, or other Duties'
self-approval rules. No live approval, assignment, code or production verification is performed
by this PLAN entry.

**System-priced delivery charges — OWNER-CONFIRMED 2026-10-01 / TARGET NOT BUILT.**
Operation does not decide the delivery price or collect the customer's money personally; the
customer pays the company through the existing governed money workflow. At order entry the
system calculates the delivery charge. During an amendment, changed address or added delivery
services are inputs to the same governed pricing rules: the system recalculates, not the employee.
Staff cannot manually set, discount or waive this charge. Accordingly there is no separate manual
delivery-charge approval step on this SO amendment path. Do not build the withdrawn proposal's
Delivery Charge Approver discount/waiver lane here. The existing Duty is not deleted or repurposed
for unrelated governed actions.

Preserve customer-agreement evidence, Before/After, reason, actual actor and PIC notification.
A correct system recalculation, including a lower calculated delivery charge, is not a discretionary
product-price reduction. The Sales Approver gate for a customer refund remains, and refund execution
stays with its owning money workflow; lower recalculation never automatically pays money out.
Product-price reductions and the other previously approved exception gates remain unchanged.
This does not authorise editing price rules through the SO, removing ordinary goods/PO checks, or
setting arbitrary non-delivery service prices. No new live payment, application change or Duty
assignment is made by this PLAN. Current code is not certified to enforce this target.

**Requested Delivery Date changes — OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT.**
This resolves the formerly open date-change decision. Preserve the earlier readiness and
storage-witness clarification; this is not a claim of implementation or production verification.

1. **Customer asks for an earlier date:** the order's required goods must already be in the
   warehouse and genuinely ready under the existing readiness definition, not merely located
   there or forecast to arrive. When ready, staff submit the SO amendment with the required
   customer evidence and it takes effect. If not ready, refuse the amendment; staff tell the
   customer Carres will contact them when the goods arrive. Do not chase a supplier to pull the
   customer date forward or promise an earlier date before stock is ready. Actual delivery still
   requires the existing delivery, money and release conditions; changing the SO date is not a DO
   or goods-release authorisation.
2. **Goods ready early; Carres initiates:** once the previously approved readiness and existing
   delivery/money/release conditions are satisfied, Logistics calls to offer earlier delivery.
   If the customer accepts, record their reply with **WhatsApp evidence** and arrange it. This is
   a Delivery arrangement, **not an SO amendment**; the SO Requested Delivery Date stays unchanged.
   If they decline, keep the original date. Declining early receipt while retaining the original
   agreed date/window is not customer delay and cannot itself start storage charges.
3. **Customer asks for a later date:** staff submit the SO amendment with customer evidence and
   it takes effect. A later date is never a silent edit. Payment's existing written-request /
   storage evidence, actual Storage Start, free periods and waiver-authority rules remain
   unchanged; a changed date alone does not prove the storage trigger or grant free storage.
4. **No PO Duty or supplier confirmation forms part of a date change.** This date-only rule does
   not remove the separately approved supplier-feasibility gate when the same submission also
   changes goods/specifications/quantity covered by an issued PO. Linked changes still take effect
   together after their applicable gates pass; do not apply a dependent date half on its own.

Use the existing single SO amendment and evidence path, actual submitter/Before/After/reason/time
records and PIC notification target. Delivery arrangements never overwrite the SO promise.
No storage rates, waiver rights, live charges, code or implementation Cards change in this PLAN.

**Who may submit — OWNER-APPROVED A, 2026-10-01 / TARGET NOT BUILT (PIC notification).**
Any Operation staff member with the existing order access may submit an SO amendment; submission
is not restricted to that order's PIC. Principal submission remains permitted. Salespeople and
Dealers remain unable to submit through this Operations amendment door and ask Operation to make
the change. This changes no other record-access or approval right.

The system automatically notifies **that order's PIC** about the amendment, using the governed
shared notification/activity mechanism rather than a module-specific task engine. Keep the actual
submitter, Before/After, reason, customer evidence and times; the PIC is not falsely recorded as
the actor when a colleague helped. Helping does not transfer the order's PIC responsibility. The
notification must make clear whether the amendment is still waiting or effective; notifying the
PIC is not another approval gate. Existing supplier-confirmation, customer-evidence, exception
approval and linked-effectiveness rules still apply.

This preserves coverage when the PIC is away or busy. Repeated incidents where PICs are unaware
are grounds to review notification delivery and this policy with the owner, not permission to
automatically switch to PIC-only submission. Existing broad submission capability does not prove
that automatic PIC notification is built or verified. No code, live notification or permission
change is performed by this PLAN entry.

This is a scoped PLAN ruling, not approval of the whole module blueprint, implementation Cards,
BUILD, a migration or production changes. Workspace owns assignment/cover; Orders owns amendment
policy. Current implementation notes elsewhere describe the built 0564 behaviour, not a competing
approved target. Neither the earlier all-Principal target nor the withdrawn matrix may be used
as implementation authority.

- **Delivery-date changes belong to the whole-page draft**, not a competing date-only form.
  Preserve customer-request date, reason, Before/After, actor/time and historical document truth.
  One live amendment per order remains the rule. Customer-request date remains distinct from the
  submission timestamp (`sales_order_amendments.customer_asked_on`); it is not inferred from prose.
- **The MONEY block is read-only, and its three amounts are ONE SIZE** — Total · Paid ·
  **Outstanding, red whenever any of it is still owed**. The red is the 2026-08-15 owner ruling
  and it stands; it overrides `docs/ui/MASTER.md` §6.4 challenge C1's narrower "only when
  genuinely late". **The `Total large · Paid medium · Outstanding loudest` half of that ruling
  is RETIRED (YH, 2026-08-28).** It never reached the amounts: `<Money>` renders every value at
  its `row` tone, so all three digits were always the same size and only their CONTAINERS
  differed — three line-heights under `items-end`, which is why the three numbers never sat on
  one line. Weighting that only moves the box around the number is not weighting. Colour does
  the separating now, which is the half that was always visible.
  ⛔ **`Total` LEFT THIS BLOCK — 2026-09-11.** It is stated once, under the `GOODS` table that
  produces it. What MONEY answers is the collections question, so it carries the LEDGER, `Paid`
  and `Outstanding`, the two right-aligned beneath the rows they summarise.

  **THE PAYMENT LEDGER — APPROVED + IMPLEMENTED 2026-09-11.** MONEY prints the `order_payments`
  rows the collections desk owns: `Date · Method · Amount · Reference · Receipt · Slip ·
  Recorded by`. It is a SUMMARY and may never gain a form (Law B): recording, voiding, refunding
  and allocating stay Payment's acts, reached through the one `Open this order in Payments` door,
  which is unchanged.
  - **Nothing on this card is summed from those rows.** `Paid` is `orders.paid` through
    `orderMoney` — the figure every gate reads. A re-sum would be a second arithmetic for one fact
    (Law D) and would go wrong on exactly the rows that look most ordinary: a
    `counted_in_paid: false` history mirror of a deposit the create door already banked, and every
    `storage` collection, which is a different debt with a different clock.
  - **A VOIDED row stays, struck and stamped with its reason.** A void is a stamp, never a delete
    (0343/0347); `isLivePayment` is the one predicate and no reader spells `voided_at` itself.
  - **Amounts print to the cent** through `fmtMoney`. The rounding `<Money>` recipe would show
    `RM 2,500` against a ledger row of `RM 2,499.50`, and the receipt would disagree with the
    screen.
  - **Slip presentation — owner confirmed 2026-10-04:** use the existing attachment icon plus `Slip`, replacing `View slip`. Keep the at-sale and transaction slip doors, their saved-file sources, permissions and the existing Payment layout; this is a label/icon correction only.
  - **`Receipt` is `receipt_no`; `Slip` is `receipt_url`** — the mapping the order drawer already
    uses (`viewSlip`). `recorded_by` resolves to a name from `app_users`, fail-soft, the same
    lookup the SO PDF does; an unreadable name prints `Not recorded` and never costs the ledger.
  - **A 403 is not a zero.** A reader whose role cannot see the ledger is told so. Printing
    `No payment has been recorded` there would state, as a fact, that the customer has paid
    nothing.
  - **The at-sale plan is stated only where it was recorded** — `installment_months` +
    `payment_method`, as an ORDER fact above the ledger. **No monthly figure is derived**: a month
    count and a total do not say what the customer's bank charges, and a number this screen
    invented would be read as one Carres agreed to. ⚠️ There is no Account Sheet equivalent. Saved `orders.approval_code` is the at-sale reference;
    `orders.payment_slip_url` is the at-sale slip in `orders-attachments`. They appear with the
    saved method/months under `Payment details recorded at sale`, separate from transactions.
    These saved details use three labelled read-only fields (`Method · Reference · Slip`),
    with the same FieldFrame, resting border, body text and insets as Delivery; narrow views
    stack the fields. Actual transactions retain the shared Items/Payment table. The totals
    are the kit `TotalsSummary` (UI §6.0 TABLE RECIPES, owner 2026-09-27): two columns, a 1px line
    between rows, 13px, 8px insets, NO outer frame — the 2026-09-22 bordered frame is retired;
    Total payable and Balance due remain bold.
    Delivery uses two equal field columns throughout (single column on narrow screens):
    address lines, state/city, postcode/building, floor/lift, stair count/services.
    Labels, control sizes and the 12px field gaps stay governed by the existing kit.
    In View, Delivery Services uses the same framed read-only presentation, one active service
    per line with its saved configuration and quantity. In Edit, Delivery owns the single
    service editor described above; Items projects those same draft rows without another writer.
    The service editor spans the field grid so per-unit size controls remain readable. Existing wording,
    missing-value labels and evidence notes stay unchanged; no transaction fields are inferred.
    No payment amount, paid date or collector is inferred from the order's cumulative Paid or
    current salesperson. When no transactions exist, a positive Paid keeps the saved capture visible and explains that
    individual transactions are unavailable. A saved reference/slip with zero Paid flags the
    inconsistent records and points to Payments. Only an order without those facts gets the
    neutral empty-transaction state. Saved evidence survives a failed transaction read. The
    detail GET explicitly carries all four capture fields. The page never substitutes an
    inferred amount or creates a payment as a rendering side effect.
  - **Read-only source findings, 2026-09-11:** SO-1319 records Paid RM 1,250 but no canonical
    transactions. SO-1357 records Paid RM 0, reference FT2083020 and a slip attachment; its
    creation history also says 0% deposit. The authenticated Sales Portal My orders drawer
    confirms `Paid so far RM 0 / 2,874` and `0% collected`; its additional-payment input
    pre-fills 2,874 but is not a submitted payment. The attachment cannot establish a paid
    amount. No business rows were changed. At the initial investigation the Sales Portal create
    did not post its deposit through the canonical writer and raw create used a best-effort
    mirror. PR #1219, subsequently merged into this delivery base, supplies migration 0476:
    both create wrappers use `_order_create_deposit` in the order transaction. That writer
    correction belongs to Finance; this read-only change does not apply migrations or backfill
    historical payments. Historical reconciliation still needs verified source amounts and
    the governed Payments correction path; the saved zero is never replaced with a guess.
  - **Old revisions use their own lines and services.** SKU/configuration and service amounts
    cannot be paired with current rows by position. Current Unit IDs/destinations do not prove
    historical allocation. Current partially allocated lines preserve all recorded Unit IDs,
    including explicitly unverified links, while still showing the short quantity. Stock's saved
    `reserved_order_line_id` takes precedence over the original PO source after reassignment;
    an unknown explicit line is never replaced with a same-SKU or PO guess.
- **`SALES OWNERSHIP` is read-only for Operation — no button.** A management-authorised role
  (principal or HR, the same lane GATE 3 lets decide it) sees the one door, worded
  **`Change salesperson`** (⛔ the `— needs approval` suffix ruled here on 2026-08-15 was retired
  2026-08-26: it was the third statement of one fact around an unpressed button, and the rule is
  carried once by the modal the button opens). A pending request stays visible to everyone: it is
  truth, not an action.
- **`Report a problem` moved into `More actions`**, beside `Copy to new Sales Order` and
  `Cancel SO`. The permanent Problems card is deleted; the order's Service Cases remain on
  `Order Route`, which already reads them from the route facts.

### DELIVERY RECORD — 2026-08-15 · SHIPPED AND DEPLOYED · OWNER ACCEPTANCE OUTSTANDING

**Read the last line of this record before quoting the ones above it.** Three PRs carry the whole
2026-08-15 scope, each merged only after the authoritative gate passed on its exact source:

| PR | Merged as | Scope |
|---|---|---|
| #804 | `aeeca966bf7243c21fc6b5e06ddd4f8e1f28ca0e` | THE SALES PORTAL ENTRY GATE — mandatory date, goods gate |
| #805 | `8c1ce2b3143a54fca6197ea67a1292151ec0d982` | REGISTER AND OBJECT COMPOSITION + migration `0353` |
| #806 | `38f8b0b84dea2191db21784aca4ea4ad18f88d42` | A pill is a capsule (`01-design-tokens.md` §4 · §4.1) |

Each deploy run converged its exact SHA on all five governed surfaces — both Pages projects, both
custom domains and the API Worker `/health`. Migration `0353` was applied from the exact merged
repository file (never retyped) and verified: `dealers` now holds `AutoCount Archive`, the id and
channel are unchanged, its 43 attributed orders are intact, and no function or view depends on the
old literal.

**What production has actually PROVEN, unauthenticated:** the SHA convergence above; the migration
result read back from the database; and — on the public `/ui` showcase — the computed
`border-radius` of every pill class, `StatusPill` · `Badge` · filter chip · toast glyph · skeleton
all at `9999px` while the checkbox holds `4px`, with the swatch labels reading from the record.

**🔴 WHAT REMAINS: the AUTHENTICATED owner acceptance pass.** The register, the goods expansion,
the object View/Edit, More actions, the Payments door, Order Route and the wizard all sit behind a
login the delivering chat could not use, so **no one has yet looked at them in production.** The
card's acceptance list is therefore OPEN, not closed. Until someone signs in at 1440×900 and ~920px
and walks it, this scope is **SHIPPED AND DEPLOYED, NOT PRODUCTION-VERIFIED** — and no later chat
may promote it to `PRODUCTION-VERIFIED / LOCKED` on the strength of a green pipeline. A passing
gate proves the code does what its tests say; only the walk proves it does what the owner asked.

## Guided operations and Service Case boundary — CLOSED / PRODUCTION-VERIFIED 2026-08-14

- ⭐ **RE-RULED 2026-08-18 (owner): the fact is said ONCE per surface, and never as a lecture.**
  A missing Requested Delivery Date prints the amber fact (`No delivery date`) with no action
  clause in the Register cell — **a register lists documents; actions live in My Work /
  Team Work / the Order Route.** The SO object page's seven-answer guidance banner
  (Why · Who must act · Who to contact · What to ask · What to use · What to record · What
  happens next) is **DELETED** — it lectured instead of working and said one thing in three
  places. What survives: the amber field-level note on `Requested Delivery Date`, the cell's
  who/phone/ask hover, and the owned action in My Work / Team Work / the Order Route. This
  overwrites the 2026-08-14 guidance-block ruling under the MASTER OVERWRITE LAW. The guidance
  stores no second action or delivery truth.
- `Report a problem` is the one Sales Order entrance for a customer, product, delivery or
  installation problem. It pre-links the current SO/customer/items into the canonical Service
  Case guided intake and preserves that writer's evidence, permission and follow-up contract.
  Sales Order only lists linked Service Case number/status and deep-links to Service Cases; it
  owns no investigation, Claim, Return, Replacement, Collection or Refund workflow.
- The pre-existing production-verified Register, goods expansion/footer, Object Detail/Edit,
  Revisions, History, Order Route, Print and Quick Rail composition remain unchanged except for
  these governed guidance and Service Case read/door additions.
- **PRODUCTION PROOF:** PR #790 merged as exact main SHA `dac20ce5`; deploy run `31794862393`
  repeated the authoritative gate, deployed both Pages projects and the API Worker, then proved
  all three production surfaces reported that SHA. Authenticated acceptance on SO-1318 passed at
  1440×900 and 1130×820 with zero console errors: Register seven-column composition, goods
  expansion, filtered-result goods footer, missing-date two-line action and all seven detail
  answers, Object View, Operations Edit, Revisions, History, Order Route, seeded canonical
  `Report a problem` Service Case intake (no second lookup/writer), and Quick Rail open. The
  Service Case deep-link/list remains the sole Sales Order read-back boundary when a linked case
  exists. **SALES ORDER VISUAL + GUIDED OPERATIONS COMPLETION — PRODUCTION VERIFIED / MASTER
  CLOSED.**

## Object/domain completeness sweep — 2026-08-13

Evidence inspected: current Carres register/workspace/API/schema and migration surface; live 2990
Sales Orders register and SO detail; the Carres architecture, UI/copy/action/PDF authorities. 2990
is evidence only. AutoCount-style grid power already exists in Carres; Linear-style slab layout and
Shopify-style transaction/version discipline add no unresolved business rule.

| CAPABILITY | CARRES CURRENT / OWNER | 2990 / REFERENCE EVIDENCE | VERDICT | DEPENDENCY / GAP |
|---|---|---|---|---|
| Register normal + selected | Built DataGrid; Orders owns truth; selection scopes Export | 2990 has checkbox rows, dense grid and totals | **ADAPT** | Replace default target with ruled seven columns and bounded surface; keep selected state non-operational |
| Search/filter/sort/Columns/export | Built server search, typed column filters, chooser, XLSX, resize/reorder/layout memory | 2990 exposes search, per-column filters, 42-column chooser and Excel | **KEEP / ADAPT** | Govern widths/default order; optional columns may overflow; remove `Current` as a candidate overall pointer if it implies status |
| Inline goods expansion | Built one line-item disclosure | 2990 expands nested goods | **ADAPT** | Locked six-column read-only mini-table; Unit ID from Stock, Deliver To from Purchasing; no nested register controls or cross-module status |
| Context actions + bulk | Built right-click `Open · Edit · Print PDF · Copy SO No`; bulk Export only | 2990 proves right-click document action pattern | **KEEP / ADAPT** | Rename/open semantics to explicit View/Preview where needed; add no execution acts; preserve selection only for truthful export |
| View / Preview | Built workspace presents saved truth and the actual PDF; explicit Edit changes context | 2990 detail is read-only until Edit | **KEEP / ADAPT** | PR #754 production-verified 2026-08-13; direct SO/PO/DO lineage completeness remains in the later dependency scopes |
| Edit / field contract | Built UI and API restrict Edit to safe customer/contact/address/access/proceed-date corrections; items and promised delivery remain read-only | 2990 has a comprehensive backend form | **KEEP / IMPROVE** | PR #754 production-verified 2026-08-13; authoritative Sales Portal/POS parity and the complete role matrix continue through Amendment/Approval |
| Amendment request + approval | Request/apply foundations and stale detection exist; current UI places amendment beside items | 2990 has separate Amendments and amend fields | **ADAPT / BUILD** | Sales ownership, operation routing, management approval/rejection through the governed gates, structured Before/After/reason; impact preview across all owners |
| Revisions | Revision snapshots and historical rendering/PDF exist; current UI combines `History / Revision`; Rev 1 may be minted only on first save | 2990 exposes Revisions and current document identity | **ADAPT / BUILD** | Backstop original Rev 1 at transaction birth; only approved applied amendment mints next Rev; separate complete-version view |
| History / audit | Order history and revision events render together; actor/cause coverage is partial | 2990 has History | **ADAPT / BUILD** | Separate append-only event view; actor/time/reason/Before/After and permission decisions |
| Actual PDF + Print | One live renderer and historical snapshot rendering exist; Print opens same blob | 2990 has Print PDF | **KEEP / ADAPT** | Archive/address stable current + per-Revision document truth; follow `SO-PDF-STANDARD.md` |
| Copy to new SO | Built as a governed seed of the authoritative create form; the register keeps `Copy SO No` as a separate clipboard act | Mature document systems copy into a new draft/transaction, never duplicate identity | **KEEP** | PR #764 production-verified 2026-08-13 (SO-1303 → SO-1320 · Rev 1); money, promised/proceed dates, history, payments and PO/DO/unit links are excluded by construction |
| Cancel SO | Built as the ONE governed door — register + Workspace both reach the single existing writer; migration 0350 adds the owner-impact read, the required reason and the pre-write impact stamp | 2990 detail exposes Cancel SO | **KEEP** | Production-verified 2026-08-14 (SO-1320 cancelled, SO-1313 refused). Place-only fails safe; the proceeded-cancel approval lane stays Card 7's deferred item |
| Scan / import | Not built. The AutoCount CSV importer stays on frozen Old Orders and is NOT the answer here — different act, different source, and it retires at go-live (CLAUDE.md §6) | 2990's `ScanOrderModal` + `scan-so.ts` prove the source exactly: a photo/PDF of the **handwritten showroom sale-order slip** | **BUILD — own card** | Source and write boundary now settled (§11 · Sales Order Intake). Depends on Sales Order Settings (the extractor matches ACTIVE option lists) and on a vision credential only the owner can set |
| Settings / Maintenance | Built as `Sales Order Settings`, a section of the one Settings Workspace reached from the Page Header gear; `SO Maintenance` retired | 2990 exposes SO Maintenance and global Settings | **KEEP** | Owns Order Entry fields, payment methods and the option lists Sales Orders actually controls. Another module's master data is named and linked, never edited here; a source guard holds "never an edit door into historical Sales Orders" |
| Permissions | RLS/API roles exist; direct-edit/amendment/cancel matrix is incomplete | 2990 Super Admin surface does not prove Carres roles | **BUILD** | Explicit view, safe-correct, request, approve/reject, direct-amend, cancel, PDF/export permissions; enforce server-side |
| Numbering + lineage | SO identity, DO fields and PO relations exist; register lacks ruled PO/DO lineage columns | 2990 shows Current SO and related document modules | **ADAPT / BUILD** | Same SO across revisions; direct SO/PO/DO links; define multi-PO/multi-DO compact cell + overflow interaction without inventing one Current |
| Order Route | Built as the governed read-only fact-derived map with durable entry and owner links | 2990 Relationship Map is evidence for lineage, not specification | **KEEP** | PR #762 production-verified 2026-08-13; Orders remains a reader and gains no cross-module writer or overall status |
| PO / supplier consequences | Purchasing owns issue/cancel and promises; SO amendment foundations do not yet resolve every commitment | 2990 co-locates procurement modules but ownership differs | **RELOCATE / BUILD** | Impact rows link to PO/supplier owner; no silent PO rewrite |
| Unit / warehouse + Receiving | Unit allocation truth is built; Receiving owns receipt ledger | Mature ERP keeps serial/unit and receipt history immutable | **KEEP / BUILD** | Amendment impact must preserve/release/reallocate through governed owners; received facts are never rewritten |
| Delivery | Delivery owns carrier/trip/DO/proof; booking promise remains with order | 2990 shows read-only DO status and Delivery Planning | **KEEP / ADAPT** | Route and amendment show consequences/link; Delivery remains writer; split DO/positions supported |
| Money / Loan / other commitments | Payment and loan surfaces own their obligations; unified current truth is not complete | 2990 detail shows payments/balance | **KEEP / BUILD** | Amendment computes price/payment/refund/loan delta; no silent financial rewrite; surface other open commitments |
| Claims / Issue Tracker / Work | Claims and Work are separate owners; old Orders page contains duplicated journey/work signals | Reference suites route exceptions to owner queues | **RELOCATE / BUILD** | Route shows linked facts; amendment/cancel raises owner work; register never becomes queue |
| Concurrency / rollback | Amendment stale detection exists; revision writes lock rows; end-to-end policy incomplete | Mature versioned documents use optimistic concurrency and compensating revisions | **ADAPT / BUILD** | Revision token/hash on edit/apply; stale conflict UX; rollback by new approved Revision, never delete |
| Reporting / export | Register XLSX exists | 2990 exports Excel and KPI totals | **KEEP / ADAPT** | Export selected/filtered truth with stable column semantics; cross-module operational reports belong to Reports/owners, not SO KPI cards |

**Genuine owner decisions:** none remain in this sweep. The owner has already settled register
purpose, amendment ownership, revision identity, cancellation meaning and Order Route semantics.
Open items are dependency and implementation decisions, so engineering proceeds without inventing
official Card numbers.

## Ready implementation slices — unnumbered

1. **CLOSED / PRODUCTION-VERIFIED 2026-08-13 — Sales Orders Register + Document Actions** — PR
   #751 merged as `60ba6324`; no schema migration or new writer. Web bundle
   `index-C7_GK70Y.js` was deployed to both governed Pages projects (`carres-portal` `fdbb7496`;
   `carres-pos` `db39d1c6`) and all four canonicals converged on that exact asset. Production Worker
   version `5c669747-8a6b-4998-9643-fcc39604c69d` serves the API change at 100%. Authenticated
   production verification on `erp.carresofficial.com/operation/orders` proved the exact default
   order **SO No / SO Date / Requested Delivery Date / Customer / Delivery Location / PO No / DO No**,
   bounded bordered surface, preserved Search / typed filters / Columns / Export,
   inline goods-only grouped disclosure (SKU/model/size/quantity), direct SO document
   navigation, and the 2990-style right-click actions **View / Edit / Preview PDF / Print PDF / Copy
   SO No**. No overall Current/status or Register work-queue behavior is present. Type checks, design
   guards and the 82-test Orders API suite passed before merge. The 2026-08-14 owner touch-up in
   PR #771 removed the permanent Columns count and made the utility compact; PR #773 maps known
   legacy goods to their real category before fallback. Authenticated production proof on SO-1319
   rendered `B1201S-K` under `MATTRESS`, not `OTHER GOODS`.
2. **CLOSED / PRODUCTION-VERIFIED 2026-08-13 — Sales Order Detail + Authoritative Edit Contract** —
   PR #754 merged to `main` as `3bdc7ada`. Authenticated production verification on SO-1318 proved
   the saved Current/Order truth, explicit Edit context, one-page current PDF with no render error
   and the enabled Print PDF control. A safe phone correction saved as immutable Rev 5; restoring
   the fixture's original value saved as immutable Rev 6. Items and promised delivery stayed
   read-only in Edit. The first forged promised-date API probe exposed a stale Worker, so main was
   deployed as Worker version `53442e20-7024-4b69-81bf-f1ba68b06bbd`; the repeated authenticated
   probe then failed at the API boundary with 422 `invalid_param` before the revision RPC. The
   `/health` check returned 200 `{"ok":true}`. The complete 2,186-test API suite and API typecheck
   passed at the merged source before deployment. No Register or settled business decision changed.
3. **CLOSED / PRODUCTION-VERIFIED 2026-08-13 — Amendment / Approval / Revision / History** —
   PR #756 merged the routed proposal, read-only owner impact, principal approve/reject, stale
   refusal, atomic apply, complete immutable versions, separate event History, historical PDFs and
   rollback-as-new-proposal; PR #758 closed the strict CI finding. Migration 0348 was applied and
   its RPCs/constraint/audit column probed. Production verification on SO-1318 submitted a proposal
   from Rev 6, computed impact across every owner, rejected it under an active principal identity,
   preserved Rev 6 and showed both the submission and rejection in History. The live PO schema
   exposed its `so` linkage during that probe; the function was corrected in production and the
   immutable repo correction is migration 0349 (PR #761). Exact main `f17f85ff` converged on both
   Pages projects, both custom domains and Worker version `5bca7fff-693a-40db-8396-ccf43fc38e6e`.
4. **CLOSED / PRODUCTION-VERIFIED 2026-08-13 — Order Route** — exact source commit `519a3fa2`
   passed the 7,250-test repository gate and PR #762 CI, then merged without alteration as parent of
   `55642ea4`. Automatic deployment run #710 converged that exact merged-main SHA across both
   governed Pages projects (`carres-portal` deployment `1f3cd3a7`; `carres-pos` deployment
   `38d66340`), both canonical domains and Worker version
   `95d15d76-5517-4f02-a52e-bb46b7d17553`. Authenticated production verification on SO-1318
   proved the durable `?route=1` entry survives reload; live document/Revision lineage; the
   goods-position read; all five **Goods / Delivery / Money / Loan / Other
   Commitments** lanes; and real owner handoffs, including the selected-order Delivery link. It is
   fact-derived and read-only: no manual checklist, giant overall status or foreign writer was
   introduced.
5. **CLOSED / PRODUCTION-VERIFIED 2026-08-13 — Copy to new Sales Order** — exact source commit
   `f6a51d59` passed PR #764 CI, then merged without alteration as parent of `6c43c5c6`. The
   `Deploy production` run repeated the authoritative gate (`ci:migrations` · lint · typecheck ·
   the 7,250-test suite · build) on that exact merged SHA, deployed both governed Pages projects
   and the production Worker (Version ID `53b74bc3-7cdd-42fc-a220-c162a157a0b8`), and
   `verify-production.mjs` proved all five canonical surfaces — both Pages projects, both custom
   domains and the API Worker — report `6c43c5c6`. No schema migration and no new writer: copy
   seeds the existing authoritative create form, which already owns the birth door.
   Authenticated production verification on `erp.carresofficial.com` opened the register row
   context menu on **SO-1303** and used `Copy to new Sales Order`. The draft opened as
   `New Sales Order` carrying the badge `Copied from SO-1303 · review before creating`, with
   customer, contact, address, dealer/showroom/salesperson and the goods lines (RM 2,499) copied.
   **The copy boundary held on every excluded fact:** the source's `paid` RM 1,250 rendered as
   `Paid RM 0`, and its fixed `2026-08-30` promised delivery and `2026-08-09` planned production start both
   rendered empty — a copy inherits goods and counterparty, never money, never a promise, never
   execution. Completing the draft minted **SO-1320 · Rev 1** as a NEW identity with
   `paid = 0.00`, `delivery_date = null`, `delivery_date_tbd = true`, `proceed_date = null`, zero
   payments and zero PO/DO/unit links, while **SO-1303 was left unchanged**. Identity is never
   duplicated; a copy is a new transaction.
6. **CLOSED / PRODUCTION-VERIFIED 2026-08-14 — Cancel SO** — exact source commit `1fbcf2a3` passed
   PR #767 CI, then merged unaltered as parent of `bea6d0a5`. The `Deploy production` run repeated
   the authoritative gate on that exact SHA, deployed both governed Pages projects and the
   production Worker (Version ID `8cdb5b60-81a4-4086-ac77-df3167d4e355`), and
   `verify-production.mjs` proved all five canonical surfaces report `bea6d0a5`. Migration **0350**
   was applied and probed before the UI shipped.

   **The act was already governed; what was missing was the DOOR.** Card 7 measured the
   cancellation lineage true in 2026-08-11, and this slice adds no new writer: the register's
   `Cancel SO` and the Workspace's `Cancel SO` both reach the one existing
   `POST /api/orders/:id/cancel`. 0350 adds the READ (`sales_order_cancel_impact`, reporting the
   SAME seven owners the amendment preview reads) and two rules on the act — **the reason is now
   REQUIRED**, and the history row carries the actor plus the impact snapshot taken *before* the
   write. **The place-only guard is unchanged and deliberately so:** a proceeded order fails safe,
   and the governed proceeded-cancel remains Card 7's named, deferred approval lane.

   **0350 also repaired a measured drift.** The repository's only definition of `cancel_order` was
   `0011`, which still read the renamed `dl` column and admitted the retired `logistics` role;
   production had been running a corrected body **no migration in this repository contained**, so a
   fresh database would have built a broken function. The current governed body is now in the
   repository.

   **One door, not two.** `CancelOrderDialog` was exported and rendered by NOTHING — the D10
   pattern — and was the only door that permitted a blank reason. It is deleted rather than kept as
   a second form for one act (ownership Law C). Both live callers, the POS and raw-entry Stripe
   pending-order paths, already passed a real sentence, so tightening the schema regressed nothing.

   Authenticated production verification on `erp.carresofficial.com`: the row context menu ends in
   `Cancel SO`, alone below a divider. On **SO-1320** the dialog refused to act while the reason was
   blank and enabled only once one was typed; cancelling stamped `status = cancelled`, the reason in
   both the history text and `metadata.reason`, `by_role = operation`, a non-null `by_user_id`,
   server time, `metadata.impact` capturing `status = place` and `paid = 0.00` **as at the moment of
   the decision**, one `audit_log` row, and **every order line kept**. On the proceeded **SO-1313**
   the same door showed `Only an order still at Placed can be cancelled here.` with **no reason box
   and no destructive action at all** — the screen fails safe exactly where the database does.
7. **CLOSED / PRODUCTION-VERIFIED 2026-08-14 — Sales Order Settings** — exact source commit
   `ea9b344a` passed PR #768 CI, then merged unaltered as parent of `b9b2cf95`. The `Deploy
   production` run repeated the authoritative gate on that exact SHA, deployed both governed Pages
   projects and the production Worker (Version ID `4d21f4f0-d315-4f6a-a21b-c782e69bd5d2`), and
   `verify-production.mjs` proved all five canonical surfaces report `b9b2cf95`. No schema
   migration: the config rows already existed; what was missing was the owned home.

   Authenticated production verification on `erp.carresofficial.com`: the Page Header gear on Sales
   Orders now opens the launcher — `Sales Order Settings` first, then `All System Settings` — and
   the `Coming soon.` placeholder is gone. `Sales Order Settings` opens the one Settings Workspace
   with its section navigation (`Sales Order Settings` · `Purchasing Settings`) and renders the
   Order Entry editor live: payment methods (`online` · `credit` with its Bank follow-up ·
   `installment` · `cash`, plus the system `stripe` row) and the POS Customer-step form fields with
   their locked spine. The page states *"These settings are shared by everyone, and they never
   change an order that is already saved."* The `NOT SET HERE` panel names the five lists this page
   refuses to edit and their owners — **Dealers and showrooms — Stores · Salespeople — HR · Item
   groups and products — Operation Catalog · Warehouses and locations — Stock · Logistics companies
   — Delivery** — and register columns/saved views are stated as belonging to the person, on the
   Register.

   **One 🟡 found in production and fixed in the same closeout:** `Purchasing Settings` rendered
   inside the Workspace brought the whole Purchasing tab bar with it, so the operator saw two
   navigations at once. It now takes the same `embedded` flag `OrderEntryPage` does; the standalone
   Purchasing tab is untouched.
8. **NOT BUILT — Scan Order / Intake.** The accepted source is now settled by evidence and is
   recorded under §11; the capability keeps its own card. See *Sales Order Intake* below.

**Recommended build sequence:** Register + document actions → authoritative Detail/Edit → Amendment/
Revision/History → Order Route → Copy → Cancel → Sales Order Settings → Scan Order. Settings precedes
Scan Order because the extractor may only answer an option field by matching the ACTIVE list a
settings surface owns. The first two establish the
single field and navigation contract; the amendment slice establishes immutable version truth before
route and cancellation consume it.

---

# ✅ SALES ORDERS REFERENCE IMPLEMENTATION — STAGE A CLOSED 2026-08-10

The official Sales Orders destination now follows the approved UI Constitution. This card
changed composition and the reference-grid visual baseline only; it did not reopen the
business engine or the route cutover.

```
DestinationHeader  44px  one Sales Orders identity; no duplicate tab/title
Work Toolbar       45px  View · Search · Export · Columns · Scan · New · overflow;
                          selection replaces this same governed row
Work Surface             DataGrid owns both scroll axes + one fixed status footer
```

The DataGrid follows the current Register Template: rendered 36px header, 38px single-line parent
rows, 32px fixed status footer and 8px outer frame gaps, with frozen Carres typography, a flat
grid, faint dividers and no zebra. It preserves
server Search, typed column filters, Columns, Excel Export, resize, reorder, the existing
browser layout key and expanded order lines.

**Measured against the production bundle shape at 1920 · 1440 · 1130:** every target rendered
exactly; one destination identity, Search and Work Toolbar; zero Sales Orders tabs; no outer
scroll. At 1130 the 846px toolbar fit one row with no clipped child, while the 1,152px grid
kept its own 306px horizontal overflow. Search returned the matching orders; a Customer filter
reduced 74 rows to 1 and Clear restored 74; Phone remained visible after reload; expansion
opened one line-item disclosure; Export downloaded an XLSX file; browser console errors: zero.

**Owner accepted this as the first production reference implementation of the approved Carres
destination/listing architecture. Stage B is not started.** Expansion + virtualization is an
acknowledged DataGrid engine debt; it does not block the ERP UI migration unless measured
production scale or performance proves otherwise. Sales Order Workspace, Old Orders execution,
Delivery, Payments and Purchasing are unchanged.

## §0.2 · TWO DOORS — the production cutover, owner ruling 2026-08-10

**The Orders module has TWO routes, and neither may serve the other's page.**
Ruled in [`docs/SALES-ORDER-CUTOVER.md`](../SALES-ORDER-CUTOVER.md), which is the
authority for the dismantling; this section only records what is wired.

```
/operation/orders[/:stage]      SalesOrdersRegister      OFFICIAL "Sales Orders"
/operation/orders/so/new|:id    SalesOrderWorkspace      the order itself
/operation/old-orders[/:stage]  OperationOrdersControl   "Old Orders (temporary)"
```

**The old page is NOT deleted and NOT hidden.** It still carries every Delivery,
Payment and Purchasing signal there is, plus the AutoCount import — and that
import, being the only import surface, is what blocks the final delete. It is
FROZEN: blocker and data-defect fixes only, no new features, no UI changes.

**The word `(temporary)` is load-bearing**, in the sidebar and on the nameplate
both. A legacy surface that looks permanent becomes permanent. When the last box
on the cutover map is empty, that nav item and that route are DELETED — never
renamed into something that sounds permanent.

**The temporary door is `/operation/old-orders`, never `/operation/orders/old`.**
The sidebar decides its highlight with `pathname.startsWith(item.path)`, so a
sub-path of the register would light BOTH items at once.

**A REGISTER-ONLY IA RECOMMENDATION WAS DRAFTED 2026-08-08 AND NOT APPROVED.** It is
deliberately NOT recorded here: it was reasoned from the source and the measurements, which is
exactly the method that produced this checkpoint. **The next chat starts from the operator.**

---

# ✅ CUSTOMER OBLIGATION TRUTH — SO V2 CARD 1, SHIPPED 2026-08-11

**The question this card installed:** for any Sales Order, *what is the
customer's CURRENT committed order, and how did it become this?* — answered
without reading a PO, warehouse notes, the Issue Tracker, `operation_stage`
or the drawer PipelineStatus.

```
CUSTOMER COMMITMENT  =  orders + order_lines + order_addons  (the live rows)
LINEAGE              =  sales_order_revisions  (immutable, 0327)  + change_type (0340)
THE ONE READ         =  sales_order_commitment_bundle → resolveCurrentCustomerCommitment
                        (packages/shared/src/sales-order-commitment.ts ·
                         GET /api/operation/orders/:id/commitment)
```

**Authority flows DOWN — commitment → purchasing/fulfilment → PO/unit/delivery.
It is NEVER inferred backwards.** The bundle reads nothing from
`purchase_orders`, units, receiving, booking, stages or `status='delivered'`,
and the negative control proves it: forcing legacy status words on an order
changes nothing in the answer (run live 2026-08-11, `bundle_identical = true`).

**A contractual change now states its cause** (`sales_order_revisions.change_type`):

```
Staff correction   the RECORD was wrong — the customer's agreement never changed
Customer change    the customer asked for something different
```

A save that moves items or the promised date REFUSES without one
(`change_type_required`); a contact/address-only fix defaults to Staff
correction. A FULFILMENT REPLACEMENT is deliberately NOT a cause — a failed
delivery never revises the customer's order (that truth is Card 2/Card 5's).

**The SAVE door got the floors it always claimed** (0340): GATE 7
(delivered/cancelled → contractual fields frozen), the received floor and the
invoice floor now BLOCK at `sales_order_save_revision`, with the evaluator's
own sentence — they were previously a read-only advisory the write ignored.
And the 0257 `line_in_production` gate now guards this door too: removing or
re-SKUing a line that carries an `order_supplier_threads` row refuses — the
thread, born at ops confirm, is the only production-commitment fact there is,
and no new one was invented.

**Legacy authority retired from this decision (spec §11):** `operation_stage`
· drawer PipelineStatus · `Done` · `orders.status='delivered'` · booking stage
· PO existence · receiving status · `line_stock_status` — none of these may
determine current customer commitment. The columns remain; their AUTHORITY
over this question is gone.

**Known boundaries, reported not hidden:**
- POS doors (`add_order_lines` · `replace_order_lines` · `edit_order_addon` ·
  `update_order`) still mint NO revision — their lineage lives in
  `order_history` + `order_change_requests`. An approved+applied change
  request IS the customer-change record on that lane. Unifying them onto the
  revision ledger is a later card.
- ~~The Stage-3 amendment lane stays walled; until it lands, the governed path
  for a customer change is the SAVE door.~~ **SPENT 2026-09-02 — its own
  condition expired, and it is struck under Law 3 rather than left to
  contradict the "read-only facts" rule above.** The lane LANDED:
  `sales_order_submit_amendment` and `sales_order_decide_amendment` ship
  (`0348`, `0354`), the route calls the first
  (`apps/api/src/routes/operation/orders.ts:1884`), and `Change delivery date`
  is on the object card (`SalesOrderWorkspace.tsx:2283`).
  **THE GOVERNED PATH FOR A CUSTOMER DATE CHANGE IS THE AMENDMENT.** `0415`
  makes the save door refuse it (`promise_moves_by_amendment`) — which is what
  this paragraph had been quietly authorising for as long as it outlived its
  own "until".
  **The reading lesson, and why this is struck rather than removed:** a
  sentence that says "until X lands" stops being law the day X lands, but it
  goes on READING like law for as long as nobody re-measures X. This one
  outlived its condition and became the only text in the repository
  authorising a silent move of a customer's promised date.
- Cannot answer "how much is physically fulfilled" — that is Card 2 (units)
  + Card 5 (delivery attempts), on purpose.

**Evidence order SO-1318** (`CARD-1 EVIDENCE`) carries the proven chain: Rev 1
original → Rev 2 Staff correction → Rev 3 Customer change → Rev 4 contact fix
(auto Staff correction). Keep until Card 1 is owner-accepted, then it may be
cleaned with the other fixtures.

---

# ✅ UNIT / STOCK ALLOCATION TRUTH — SO V2 CARD 2, SHIPPED 2026-08-11

**The question this card installed:** for any Sales Order, *which real Units
exist for it, where are they, in what condition, which SO holds them, which PO
bore them — and how much of the current commitment is still unallocated?*

**THE TRACE CAME FIRST, AND IT CHANGED THE BUILD.** Every Unit door was read
before a line was written, and the measured answer is that **the approved
physical spine already runs on production**:

```
PO placed        _operation_create_po_inner mints one unit_code per physical
                 piece (id-abc123456), status incoming — 0153/0154, live body
                 verified 2026-08-11; 47 live po_mint units. The governed
                 purchasing_issue_pos_batch (0337/0339) reaches this same helper,
                 so every governed Issue births its units.
Receiving        office_receive_post / warehouse_receipt_check_in both call
                 operation_receive_po_with_do (live-verified): incoming→free,
                 damaged/wrong→on_hold + auto supplier claim (0288/0299),
                 replacement shortfall re-minted (R4).
Cancel           operation_cancel_po: incoming→voided.
Location         warehouse_id + condition per unit; 0307's trigger moves
                 incoming units when the PO destination moves.
Offer → human    the drawer's Ready picker and To Order's Reserve both end in
                 ops_stock_pool_draw — ONE governed draw door: ref required,
                 six locked reasons, pool-usage ledger + audit + order activity
                 in the same transaction (0292/0322).
Release          ops_stock_release: reserved→free, ref → ref_history.
```

**What the trace found BROKEN against the approved law — four defects, all
closed this card:**

```
①  operation_attach_do_and_deliver picked sold units FIFO from
   ('incoming','free','reserved') with NO ref filter — a delivery could
   silently sell a unit reserved to a DIFFERENT customer.       → 0341: the
   pick takes THIS order's reserved units FIRST and never touches any other
   ref (another SO, a LOAN).
②  autoReserveReceivedToSourceOrder silently reserved WHOLE-POOL free units
   to a PO's source order on every receive — no human, no ledger.
   → scoped to po_no = this PO: labelling the goods bought FOR the order is
   the purchase intent honoured; allocating EXISTING stock stays human-only.
③  A wrong / surplus / released / customer-rejected unit had NO route to
   Hold (0299: entry from incoming only, exit claim-keyed only).
   → 0341: the INSPECTION doors — ops_stock_hold_unit (free|reserved →
   on_hold, reasons customer_return · inspection, NO claim; the old ref moves
   into ref_history) and ops_stock_resolve_unit_hold (back_to_stock ·
   written_off). A claimless hold can NEVER leave as returned_to_supplier —
   supplier returns walk only with a claim, so the claims engine keeps its
   single Receiving entrance.
④  DELETE /ops/stock/:itemId hard-deleted ANY non-held unit, reserved or
   sold included. → 0341's guard: only incoming | free | voided rows (mis-key
   fixes) may leave the register; a committed unit is resolved, never deleted.
```

**THE ONE READ** (the half Card 1 deliberately could not answer):

```
UNIT ALLOCATION  =  resolveUnitAllocation
                    (packages/shared/src/sales-order-allocation.ts ·
                     GET /api/operation/orders/:id/allocation)
```

Committed quantities come from Card 1's commitment resolver; the physical side
comes from the per-unit register — **the register is the authority, never a
rollup**. Matching runs under `normalizeSkuKey` (the same rule the picker and
the labelling use); a bulk row (0218) counts its `qty`; a unit reserved/sold to
this SO that matches no committed line is **surfaced in `unmatchedUnits`,
never hidden**. The read touches no stage, booking state or legacy status
word, and the reservation match is the EXACT ref `SO-{n}` — `LOAN SO-{n}` is a
different obligation and is excluded by construction.

**PRODUCTION EVIDENCE — run 2026-08-11, not described.** Migration 0341
applied; nine probes as the real `authenticated` operation user inside one
transaction, aborted at the end — register identical before and after
(91 free · 43 incoming · 1 returned_to_supplier, zero probe rows):

```
P1 free → on_hold (customer_return), claimless, held_at stamped     PASS
P2 resolve back_to_stock → free, hold_released_at stamped           PASS
P3 governed draw → hold: old ref into ref_history, ref cleared      PASS
P4 incoming refused the inspection door (P0001)                     PASS
P5 claimless hold → returned_to_supplier refused by the guard       PASS
P6 reserved unit hard-delete refused (unit_committed_not_deletable) PASS
P7 'returned' refused as a claimless outcome                        PASS
P8 delivery pick: this SO's reserved unit FIRST, other SO's
   reserved unit EXCLUDED                                           PASS
P9 negative control: forcing legacy delivered words on the order
   changed NOTHING in the register answer                           PASS
```

**Deploy.** PR #727 merged as `9b530498` · API Worker version
`1e8e8427-1ae8-4076-9477-309ec910c5a6` · `/health` 200 `{"ok":true}` ·
`GET /:id/allocation`, `POST /ops/stock/hold`, `POST /ops/stock/hold-resolve`
all mounted and 401 unauthenticated. No web deploy: Card 2 ships no UI.
Tests: shared 2244 · api 2171 · api tsc clean.

**Known boundaries, reported not hidden:**
- The loan flow still reserves/releases by direct PostgREST update
  (`order-control.ts:1666/1703/1929`, ref `LOAN SO-{n}`) — human-decided and
  guard-protected, but outside the pool ledger. Card 6's lane.
- `transferred` has no writer anywhere — multi-hop warehouse transfer is
  unbuilt (Stock's future movement door).
- **Supplier labelling surface is owed**: unit codes exist from PO placement
  and `GET /operation/pos/:id/units` returns them, but no supplier-facing
  document prints them. The PO PDF is frozen; this belongs to a PO-document
  card, not here.
- Reservation identity remains the exact text ref `SO-{n}` (the booking gate
  and every reader key on it). A governed FK was considered and dropped —
  the resolver `_activity_log_order_id_from_ref` already maps ref → order,
  and a second identity column nobody reads is the defect, not the fix.
- Splitting a bulk row on partial reserve stays Stock MASTER §8 evolution.
- Out-for-delivery / delivered / returned movement states are Card 5's.
- No UI was added: Card 2 is a truth card. The Work engine (Card 9) and the
  register surfaces decide what the operator sees; the doors are governed
  RPCs behind `POST /api/ops/stock/hold` · `/hold-resolve`.

**Stock MASTER §6's "entry from incoming only" was overwritten in this same
PR** — the entry rule and the way out moved in the SAME change, exactly as
that rule demanded: claim quarantine (damaged · wrong_item) still enters only
from `incoming` at Receiving; the claimless inspection hold enters only from
`free`/`reserved` and exits only back_to_stock / written_off.

---

# ✅ EARLY LOGISTICS ASSIGNMENT + CUSTOMER BOOKING — SO V2 CARD 3, SHIPPED 2026-08-13

> **This record OVERWRITES the 2026-08-11 Card 3 entry (MASTER OVERWRITE LAW).**
> That entry shipped migration `0342` (the call window 1 → 3 working days) and the
> Delivery page's un-passed `queueLeads` fix — **both remain true and are kept
> below.** It then declared the approved flow "already unblocked" on the strength
> of the ENGINE permitting early assignment. The 2026-08-13 ruling restated Card 3
> in full, and re-tracing it against production found that reading was wrong where
> it mattered: the engine permitted the work, and the operator's own workspace
> never showed it. Git is the history; this section is the one current truth.

**The question this card installed:** logistics is assigned as soon as the
fulfilment route is known, the customer conversation happens **three actual
working days** before the promised deadline **whether or not the goods are in**,
and the operator holding the phone has the four facts in front of them.

## The measured gap — the reason the earlier reading was wrong

```
Production, 2026-08-13:   86 live orders
                          51 with a logistics company assigned
                           0 customer appointments EVER confirmed
```

**Early assignment was happening. The booking conversation was not, and had
never once been recorded.**

The Delivery board scoped its rows with `nextActionOf` — **Layer 2**, the ONE
action that LEADS a row across all three tracks. `ACTION-FLOW-STANDARD` Law 4
ranks goods work (`issue_po` 31 · `confirm_ready_date` 30) ABOVE delivery
preparation (`assign_logistics` 40 · `confirm_delivery_date` 41). So for every
order whose goods were not yet in, the headline was a goods action and **the
order was invisible on the logistics operator's own page** — which put two of
the ruling's permanent rules out of reach in practice:

```
Rule 1  "Assign Logistics early ... do NOT wait until stock is physically ready"
Rule 2  "Customer contact happens at T−3 ... regardless of stock readiness.
         Got stock or no stock, Logistics still starts the conversation."
```

**The 2026-08-11 entry named this and deferred it as "a display-priority
re-ruling of Law 4".** That was the wrong diagnosis, and naming it is the
point of this overwrite: Law 4 governs **which action leads a SALES ORDER
ROW**. It was never the right rule for **which orders are delivery work** —
and this module's own MASTER §3 already says so: *"the Orders list sorts by
risk to the PROMISE; this page sorts by risk to the TRUCK."* Membership was
still being decided by the other page's lens. **Nothing about Law 4 changed,
and no word on any screen changed.**

## What shipped

```
MEMBERSHIP        the Delivery board reads the DELIVERY TRACK of the same
                  Layer-1 output (`openActionsOf(...).find(track==='delivery')`)
                  instead of the cross-track headline. One engine, one signal
                  mapping, one set of words — the Orders list runs the identical
                  call, so the two pages still cannot name a step differently.
                  · PayHold survives BY CONSTRUCTION: a money-held order's
                    delivery track is silent (`deliveryHeldOnMoney`), so it
                    leaves the board without a rule saying so — exactly as before.
                  · Queue-less rows still build and still carry the ORDER's
                    headline, so a held order reads `Collect RM … 🔒` here
                    exactly as it does on the Orders list.
                  · For an ordinary domestic order, the measured implementation
                    still begins assignment when *"Ready Stock route known OR
                    Purchase Order placed"*. **That trigger does not govern a
                    Singapore Journey.** A Singapore address creates its Journey
                    Plan as soon as the SO arrives; Delivery works backwards and
                    creates the dated owner work before a PO or DO exists (§0.1).

THE BRIEF         `resolveBookingBrief` (packages/shared/src/booking-brief.ts ·
                  GET /api/operation/orders/:id/booking-brief) — the ONE
                  arithmetic for the T−3 call, composed from the authoritative
                  owners and never re-derived: Card 1 commitment → Card 2
                  allocation → the overlay's booking + supplier dates → the
                  partner roster → `logistics_call_working_days` through the
                  SAME `deliveryQueueLeads` helper both other surfaces read.
                  It answers the ruling's own list — customer promised deadline ·
                  latest expected arrival · expected delivery scope · what IS
                  and IS NOT expected in — and it renders with an EMPTY
                  warehouse, which is the whole of Rule 3: *"Stock ETA informs
                  the conversation; it does not decide whether it happens."*

THE APPOINTMENT   migration `0347` · `ops_order_control.confirmed_partner_id`.
NAMES ITS         Three of the four facts the ruling requires of an appointment
CARRIER           were already stored — `confirmed_date` + `confirmed_time_slot`
                  (0277) and `booking_groups` (0282). The CARRIER was not stored
                  at all: every reader took whichever company sat on
                  `orders.ops_assigned_logistic` right now, so a reassignment
                  silently rewrote which company the customer's agreed day
                  belonged to, and the trips archived in `delivery_trips` named
                  no carrier even in principle. Now stamped ONCE at confirmation
                  (FK to delivery_partners, CHECK-enforced whenever the stage is
                  `confirmed`), archived with the superseded trip, logged to the
                  order timeline BY NAME, and never re-read. The confirm door
                  refuses with no assignment (`booking_no_logistics`) — not a new
                  gate on the conversation (the engine already opens the call
                  only once logistics is assigned), but a refusal to record an
                  appointment that cannot say who is driving.
                  · DRIFT IS SHOWN, NOT SWALLOWED: when the assigned company and
                    the agreed company differ, the pane names both and names the
                    fix, per the delivery-rule word law.

KEPT FROM 0342    `logistics_call_working_days` = 3 (the owner's "three actual
                  working days"), its ledger row and audit sentence, and the
                  Delivery page's fixed `queueLeads` pass-through. Both still
                  true; neither is re-done.

WORDS             COPY-STANDARD gained "The booking-call words" — `Before you
                  call` · `Call by {date}` · `Not in yet` · `Everything is on
                  hand` · `Expected arrival` (and the rule that **`Stock ETA`
                  may not reach the screen** — `ETA` is an abbreviation).
                  NO `Appointment` noun was minted: the screen already spells
                  that fact `{logistics} · confirmed {date} · {slot}`, and a
                  second noun for one fact is the synonym rule 8 forbids.
```

**Production evidence — run 2026-08-13, not described.** `0347` applied; six
probes as the real operation user in one aborted transaction — the register
identical after (86 control rows · 0 confirmed · 0 carrier stamps · 51 assigned ·
0 carrier timeline rows), and the probe order's original logistics company
untouched:

```
P1 a confirmed booking with NO carrier refused by the CHECK          PASS
P2 with a carrier it is accepted and the carrier is stored           PASS
P3 reassigning logistics left the customer-agreed carrier alone      PASS
P4 the timeline records the carrier change by NAME                   PASS
P5 the FK refuses a carrier that is not a delivery_partners row      PASS
P6 below `confirmed` there is no appointment to attribute            PASS
```

Tests: shared **2291** · api **2183** · web `OperationDelivery` **21** (five new,
one per rule) · shared/api/web `tsc` clean · web build clean.

**Deploy — verified live, not assumed.** main `2c2beb4f` · API Worker version
`d82b059f-19f9-4b55-af5e-20cab71dbdc5` · `/health` 200 `{"ok":true}` ·
`GET /:id/booking-brief` mounted and **401** unauthenticated (as is
`POST /:id/booking/confirm`). Web bundle `index-CuV1kkhk.js` deployed to
**both** Pages projects and confirmed serving on all four production hosts —
`pos.carresofficial.com` · `erp.carresofficial.com` · `carres-portal.pages.dev` ·
`carres-pos.pages.dev`. *(`carres-portal` alone leaves the POS domain on the old
bundle — checked, caught and fixed during this deploy rather than reported as
done.)* The live bundle was then grepped for the card's own strings: `Before you
call` · `Not in yet` · `Everything is on hand` · `booking-brief` · the drift
sentence — all present.

**Known boundaries, reported not hidden:**
- **The brief is rendered on the Delivery workspace only.** The Sales Order
  Workspace and the Work feed (Cards 9/10) read the same endpoint when their
  surfaces call for it; the registry is the contract, and no second arithmetic
  may be written for them.
- **`assign_logistics` still has no early DEADLINE** — its backstop stays
  `promised date − 3 working days`. Assignment is now VISIBLE from the moment
  the route is known, which is what Rule 1 asks for; anchoring a deadline on
  PO-placement day would mark every order late on day two. If the owner means
  it as a deadline, the anchor is one line in `delivery-queue.ts`.
- **The board still cannot show `issue_delivery_order`** — it is a delivery-track
  action with no queue of its own (the four queues are fixed), so an order
  waiting only on the document is queue-less. It reaches the pane through the
  calendar. A fifth queue is a business decision, not a defect.
- **Capacity is still only WARNED, never reserved.** The ruling's *"expose /
  reserve future delivery capacity"* is served today by the carrier's own
  `daily_capacity` warning and the calendar's per-carrier day counts
  (Delivery MASTER §4/§5). A HELD slot — capacity consumed before the customer
  says yes — would be a new record, and §6.2 (the trip is a derived view)
  is the ruling it would have to reopen. Not this card.
- Pre-existing and untouched: the design guard reports 98 grey hovers against a
  baseline of 96. Verified identical in the committed tree and this working tree
  (120 occurrences both), so the two are earlier debt on `main`, not this card's.

---

# ✅ MONEY TRUTH + COLLECTION GATE — SO V2 CARD 4, SHIPPED 2026-08-11

**The question this card installed:** payment is recorded ONCE, changes money
truth ONCE, every reader derives the same answer — and the balance is pressed
on the working calendar (T−3 · T−2 attention, T−1 final deadline) because
logistics ask for the DO the evening before and the DO door refuses while
money holds.

**THE TRACE CAME FIRST — what already stood, verified not assumed:**

```
ONE calculation      orderMoney (orders.paid is the truth) — four readers
DO hard gate         deliveryOrderIssueGate refuses on money (422, tested)
PayHold              🔒 + "you do not arrange a delivery you may not make"
Delivered ≠ paid     collect survives delivery; money red after delivery
Dead columns         ops_order_control.paid_amount 0 rows · payment_status 1 row
                     · order_payments 0 rows — writers, no reader of truth
```

**And the violation:** the desk's Record-payment door wrote ONLY the dead
ledger — an operator could record a customer's balance and `orders.paid`, the
figure every gate reads, never moved; the DO stayed refused. Void was worse:
it hard-DELETED the ledger row.

**What shipped (migration 0343 + the routes over it):**

```
payment_record   the ONE payment writer. Ledger row + orders.paid bump
                 (payment/deposit) or the storage gate stamp (storage) in ONE
                 transaction. `counted_in_paid` on the row tells void what to
                 reverse. (The raw-create deposit MIRROR this once recorded is
                 retired by 0476 — the deposit is now a counted payment.)
payment_void     principal only. A STAMP (voided_at/by/reason), never a
                 delete; reverses exactly the contribution the record made;
                 a storage void closes the gate only when no live storage
                 collection remains.
door closed      the FOR ALL write policy dropped; authenticated lost
                 INSERT/UPDATE/DELETE on order_payments. Reads stay internal.
receipts         the LOCKED scheme at last — RC-DDMMYY-NNNN via docNumber
                 (the ONE TS helper; the RPC never spells it), seeded
                 {orderId}:{seq} so a reprint matches. The ledger held ZERO
                 rows, so retiring R{so}-{n} cost nothing.
collection clock packages/shared/src/collection-clock.ts — ONE arithmetic:
                 due = delivery − 1 working day (Mon–Sat + MY holidays),
                 attention t3/t2/t1/late; anchored on the CUSTOMER's confirmed
                 day, else the promised date; TBD stays silent. Wired on the
                 collections desk (`balance due {date}` beside the collect
                 pill, tone ramps t3→late); Card 9's work engine consumes the
                 same module.
```

**Production evidence — run 2026-08-11, not described.** 0343 applied; seven
probes as the real operation/principal users in one aborted transaction —
ledger 0 rows and Σ orders.paid RM 54,100.00 identical before and after:

```
P1 record as operation: orders.paid +123.45, ledger row, counted   PASS
P2 mirror row (counts=false): paid untouched                       PASS
P3 operation cannot void (42501)                                   PASS
P4 principal void: paid reverts EXACTLY, the row survives stamped  PASS
P5 double void refused                                             PASS
P6 storage kind: gate stamps, orders.paid untouched                PASS
P7 direct INSERT as authenticated: 42501                           PASS
```

## CARD 4 · THE CLOSING SLICE — SHIPPED 2026-08-13 (migration 0347)

**Card 4 was re-audited top to toe against production before anything was
written**, and it found the defect its own 0343 had planted: **turning VOID
from a DELETE into a STAMP was right — money history is never erased — but
every READER of that ledger was written when a void deleted the row.** Four
of them counted and printed a reversed payment:

```
SO document       `PAYMENTS RECEIVED` listed voided rows — on the page the
                  CUSTOMER reads
Order drawer      the storage-collected sum, the receipt list, `Print receipt`
                  and the history row all treated a voided payment as money
Collections desk  the storage sum, through summarizePayments
```

**The ledger holds 0 rows on production, so nothing was wrong on screen — all
of it would have gone wrong on the first void.** Fixed by ONE predicate,
`isLivePayment` (Law D): no reader spells `voided_at` for itself, and
`summarizePayments` — the one roll-up — skips a voided row. The drawer keeps
the row visible, struck through and labelled `Voided`, with no receipt to
print and no second void to attempt.

**Two more competing money truths closed in the same slice:**

```
payment_status  the desk read a HAND-TYPED word for its facet, its row pill
                and its "still to collect" predicate — a second money truth
                beside the arithmetic. Measured: ONE row of 88 carries the
                column, so the facet said `Unset` for 87 orders while 25 had
                money in. Now DERIVED (Overdue · Unpaid · Partial · Paid ·
                No price yet) from orderMoney + the collection clock; the
                dropdown is gone, the column keeps its data and loses its
                authority. `Follow Up` retired — never a money fact.
receipt number  `count + 1` seeding mints the SAME number for two payments
                recorded in one instant, and nothing stopped it being stored.
                Now a partial unique index + a 3-attempt retry in the route
                (an index without a retry is a 500 at the till).
```

**And money now leaves a trace on its own order**: `payment.received` /
`payment.voided` (declared in the taxonomy 2026-07-10, never written by
anyone) are stamped inside the same transaction as the money, carrying the
amount, the kind, the receipt number and the void reason. The timeline prints
the figure — `RM 3,500.00 · RC-130826-4821` — because a bare "Payment
received" on a row whose whole purpose is the amount is the vague wording the
standard bans.

**Production evidence — run 2026-08-13, not described.** 0347 applied; nine
probes as the real operation/principal users in two aborted transactions —
`order_payments` 0 rows, Σ `orders.paid` RM 55,350.00 and 0 `payment.*`
activity rows, identical before and after:

```
P1 record as operation: orders.paid +123.45                        PASS
P2 payment.received written to the ORDER activity with its figure  PASS
P3 duplicate receipt number refused by the index (23505)           PASS
P4 storage kind: gate stamps, orders.paid untouched                PASS
P5 operation cannot void (42501)                                   PASS
P6 principal void: orders.paid reverts EXACTLY                     PASS
P7 the voided row survives, stamped with who and why               PASS
P8 payment.voided on the order activity, with amount + reason      PASS
P9 voiding the only storage collection closes the gate again       PASS
```

Tests: shared 2276 · api 2174 · web +9 (the derived money state, the money
timeline line, the drawer's four void readers). The two
`OperationPurchaseOrders` failures under the full web run are a pre-existing
parallel-load timeout — that file passes alone and touches no money code.

**Known boundaries, reported not hidden:**
- **`online` prints as "Online" on the SO document and "Online payment" on
  screen** — COPY-STANDARD's payment-method row names `Online payment` and bans
  "e-wallet"; the drawer and the Sales Order payment card both read it through
  `methodLabel` (lib/payment-methods). The SO document word is still its own,
  so the activity line keeps omitting the method until the document follows.
- **Money is bilateral; the REFUND record arrives with Card 7** (change /
  cancel / refund lineage) — "an approved but unpaid refund means Carres still
  owes the customer" needs the lineage that card owns; minting a refund store
  without it would be an unowned record.
- `ops_order_control.balance` keeps its one legitimate role: the hand-keyed
  OUTSTANDING for imported rows with unpriced lines (orderMoney's fallback).
  `paid_amount` (0 rows) and `payment_status` (1 row) keep their columns and
  lose nothing further — they never had authority over the gates.
- `top_up_order` / `record_stripe_checkout_payment` still write orders.paid on
  their own lanes (POS top-up · Stripe webhook). Each records once and changes
  truth once on its own evidence; folding them into payment_record is a later
  unification, not a defect — neither double-writes the ledger.
- The desk's promise-to-pay (`balance_due_date`) and the Card 4 clock coexist:
  one is the customer's word, the other is the business deadline. Both print.

---

# ✅ DELIVERY ATTEMPT + DELIVERY EXCEPTION — SO V2 CARD 5, SHIPPED 2026-08-11

**The question this card installed:** every vehicle run for an order leaves a
record; a non-completed run is ONE Delivery Exception; the Unit moves with
reality; bed-delivered-while-sofa-remains is partial fulfilment, never a
whole-order delivered word.

**THE TRACE FOUND THE FIRST GENUINE ENGINE GAP of this programme:** no attempt
store, no exception store, and the one success door
(`operation_attach_do_and_deliver`) flips the WHOLE order delivered — a failed
run left nothing but a rebooking, and a partial delivery had no truthful
record at all.

**The model, and why §6.2 ("the trip is a derived view") survives untouched:**
an ATTEMPT is what the portal OBSERVED happen on one run FOR ONE ORDER — a
fact about the order's delivery, never about the van. No trip record exists;
the §6.2 upgrade clause stays untriggered.

**What shipped (migration 0344):**

```
delivery_attempts        append-only (trigger-refused UPDATE/DELETE, no direct
+ delivery_attempt_units writes — RPC only, read internal). One row per run:
                         result delivered · partial · failed; a non-success
                         MUST carry reason_key + where_goods (CHECK).
delivery_attempt_record  the partial/failed door. The exception's reason is
                         the T4 REASON LIBRARY key (never a second word list —
                         the library gained `customer_rejected_goods` and
                         `delivery_failed`); where_goods ∈ returned_to_warehouse
                         · still_with_logistics · with_customer. Delivered
                         units flip to sold ONLY from `reserved to THIS SO`
                         (the Card 2 law, enforced again here); returned units
                         walk Card 2's own doors IN THE SAME TRANSACTION —
                         ops_stock_release → Available, or the customer_return
                         inspection hold → Hold. The ORDER STATUS is untouched:
                         partial stays Scheduled (the 5-stage lock).
success door             `operation_attach_do_and_deliver` now captures the
                         unit ids it sells and mints its own 'delivered'
                         attempt + unit rows — every trip leaves an attempt,
                         the success too. 0341's reservation-honouring pick is
                         preserved verbatim (sanity-asserted).
API                      POST /api/operation/orders/:id/delivery-attempt ·
                         GET /:id/delivery-attempts (history with unit
                         outcomes). No UI in this card — a truth card; the
                         Work engine (Card 9) and the delivery surfaces render
                         it, and any on-screen words need COPY-STANDARD
                         entries first.
```

**The four exception questions, answered by OWNERSHIP not by prose:**

```
1  What happened?              result + reason_key (+ note)
2  Where are the goods now?    where_goods + the unit doors the same
                               transaction walked
3  What does Carres still owe? DERIVED — Card 1 commitment − Card 2 allocation
                               (GET /:id/allocation). Never stored as prose.
4  Who does what next?         the Work engine's (Card 9), derived from these
                               facts. An attempt stores facts, not to-dos.
```

**Production evidence — run 2026-08-11, not described.** 0344 applied (one
type defect — `ops_assigned_logistic` is a uuid — caught by the probe itself,
fixed in the repo file and the live bodies before any commit); seven probes as
the real operation user in one aborted transaction — attempts 0 rows and the
register (91 free · 43 incoming · 1 other) identical after:

```
P1 failed attempt: exception recorded; one unit released → free, one
   → on_hold customer_return, in the same transaction               PASS
P2 the exception does NOT touch the order status                    PASS
P3 partial attempt: named reserved unit → sold to THIS order,
   attempt_no increments                                            PASS
P4 delivering a unit not reserved to this SO refused                PASS
P5 an exception without where_goods refused                         PASS
P6 history is append-only (UPDATE refused by trigger)               PASS
P7 direct INSERT as authenticated refused (42501)                   PASS
```

**Known boundaries, reported not hidden:**
- The Issue Tracker may record the same incident for accountability and
  learning; it cannot replace the attempt, the unit movement or the remaining
  obligation — the three-system law, applied.
- An `out_for_delivery` unit status was considered and NOT minted: the run is
  same-day, the attempt row is the observation, and a tenth status would touch
  every `('free','reserved')` filter in the portal for a state nothing reads
  overnight. If a multi-day in-transit reality appears, that is one status and
  one guard extension.
- A partial success still leaves `orders.status` untouched; Card 8's derived
  completion is where "everything delivered" becomes a whole-order answer.
  The success door's whole-order flip remains correct for the full-success
  path it gates.
- Attempts have no void lane — a wrong attempt is corrected by the next one
  (Receiving's Amend/Void pattern is the upgrade path if the business needs
  it; silently editable history cannot be un-shipped).

---

# ✅ LOAN MATTRESS / LOAN SOFA OBLIGATIONS — SO V2 CARD 6, SHIPPED 2026-08-11

**The question this card installed:** a temporary item is an INDEPENDENT
obligation — the real goods arriving does not close it — and a recovered
Carres loan unit reaches the sellable pool only through inspection.

**THE TRACE FOUND THE LANE ALREADY STRUCTURED — nearly all of Card 6's
approved rule was measured live** (`ops_sofa_loans`, 0209 generalised by
0217/0242):

```
Two loan kinds, distinct  source warehouse (identified unit, item_id) ·
                          source supplier (borrowed_sku/label + supplier_id)
Separate facts            returned_at (customer recovery) is NOT
                          returned_to_supplier_at (supplier return, its own
                          door, source-guarded, with supplier_return_due /
                          supplier_return_ref) — the exact split the card
                          demands, already enforced with 409s
Structured, never notes   the obligation is a row with its doc (loan_note_no
                          + signed stamp), out-leg routing and dates — no
                          free-text return date anywhere
Human decides             every door is an explicit operator act
```

**The ONE violation, fixed:** `POST /:id/loan-return` freed the recovered
unit STRAIGHT back to the sellable pool (a direct `status='free'` write).
The rule is *recovered → Warehouse inspection → Available / Hold* — a used
loan mattress must be looked at before it can be sold again. The route now
walks 0341's governed inspection door (`ops_stock_hold_unit`, reason
`inspection`; the LOAN ref moves into `ref_history`), and the unit reaches
Available only through `ops_stock_resolve_unit_hold` — or is written off.
**No migration: Card 2 built the doors; Card 6 made the lane use them.**

**Production evidence — run 2026-08-11.** Two rolled-back probes as the real
operation user: free → LOAN-reserved → inspection hold (ref in history, ref
cleared) → back_to_stock → free. Both PASS; zero residue. Tests: api 2171
(the loan-return test now asserts NO direct `ops_stock_items` write and the
inspection RPC call), tsc clean.

**Known boundaries, reported not hidden:**
- The loan CLAIM (`loan-sofa`) is still a two-write client sequence (direct
  reserve + loan insert with a manual rollback) — human-decided and
  transition-guarded, but non-atomic; its own comment documents the stranded-
  unit failure mode. Folding claim+record into one RPC is a later hardening,
  not a business rule.
- "The system may SUGGEST a loan when the real goods will miss the
  commitment" is the Work engine's (Card 9) — the delay radar already
  computes the miss; the suggestion is a derived work item, never an
  auto-loan.
- "Final delivery states both deliver + recover" is DERIVED: an open
  `ops_sofa_loans` row on a delivered order keeps the Loan track open —
  Card 8's completion reads it; no second status is minted.

---

# ✅ CHANGE / CANCEL / REFUND LINEAGE — SO V2 CARD 7, SHIPPED 2026-08-11

**The question this card installed:** the whole chain survives — original
order → governed revision/cancellation → fulfilment consequences →
replacement/released stock → financial consequence — and a cancelled goods
obligation can become a MONEY obligation with its own record.

**THE TRACE MEASURED THE LINEAGE LARGELY ALREADY TRUE**, built by the six
cards before it:

```
Change lineage     the immutable revision ledger (0327) + change_type (0340)
                   + the order_change_requests lane (Card 1's boundary)
Cancel             cancel_order stamps actor + reason + server time, deletes
                   nothing — and it structurally refuses a proceeded order
                   (only 'place' cancels), which IS §3.14's "cancel is not
                   allowed by default". operation_cancel_po cancels the
                   document, voids only never-arrived units, keeps every row.
Fulfilment chain   delivery_attempts append-only (0344) · unit ref_history
                   survives every move · a committed unit cannot be deleted
                   (0341) · GATE 7 (0340) freezes a cancelled order's
                   contractual fields.
```

**What did not exist anywhere: THE REFUND RECORD** — bilateral money's
second direction, deferred here by Card 4 by name. Migration `0345`:

```
order_refunds        requested → approved | rejected → paid. Amount + reason
                     required at birth; decision stamps (who · when · note,
                     note MANDATORY on reject); payout stamps (method ·
                     reference · who · when). CHECK constraints make a
                     stage without its stamps unrepresentable. Rows are
                     NEVER deleted (trigger) — a wrong ask is rejected.
refund_request       operation/principal.
refund_decide        THE PRINCIPAL ONLY — releasing money is a manager
                     decision (the storage-waiver law, applied again).
refund_mark_paid     approved → paid only. The payout never touches
                     orders.paid — that column is money IN against goods;
                     the refund is its own record, and an APPROVED, UNPAID
                     row is exactly "Carres still owes the customer",
                     which Card 8's derived completion reads.
API                  GET/POST /:id/refunds · POST /:id/refunds/:rid/decide ·
                     POST /:id/refunds/:rid/paid. No UI — a truth card.
```

**Production evidence — run 2026-08-11.** 0345 applied; eight probes as the
real operation/principal users in one aborted transaction — `order_refunds`
0 rows after:

```
P1 operation requests (requested)                              PASS
P2 operation cannot decide (42501)                             PASS
P3 an undecided refund cannot be paid                          PASS
P4 principal approves; approved+unpaid = open obligation       PASS
P5 payout: approved → paid, method recorded                    PASS
P6 a rejection without a note refused                          PASS
P7 a refund row can never be deleted                           PASS
P8 direct INSERT as authenticated refused (42501)              PASS
```

**Known boundaries, reported not hidden:**
- The Issue Tracker may hold the story of a cancellation or refund; it is
  never required to make the transaction lineage true (three-system law).
- §3.14's full cancel flow for a PROCEEDED order (approved cancel → the PO
  finishes → GRN into stockpile → the engine reassigns) has no dedicated
  door — today a proceeded order simply cannot be cancelled through
  `cancel_order`, which fails SAFE. When the business needs the governed
  proceeded-cancel, it arrives as an approval lane on `order_change_requests`
  (the same pattern the POS change lane uses), not as a loosened RPC.
- Refund money does not yet appear in the collections desk's figures — the
  desk shows money IN; the refund obligation is read by Card 8's completion
  and surfaced by Card 9's work engine.

---

# ✅ DERIVED COMPLETION — SO V2 CARD 8, SHIPPED 2026-08-11

**The question this card installed:** when is a Sales Order truly finished?
**Derived, never stored, never pressed:**

```
Goods clear + Money clear in BOTH directions + Loan clear (incl. supplier
return) = No Action Required
```

**Delivered ≠ Complete. Cancelled ≠ Complete.** Both are properties of the
arithmetic, pinned by tests — not of any column. No `completed` status was
minted anywhere; `Delivered` stays a physical fulfilment fact.

**What shipped — code only, no migration** (the four tracks were already
owned by Cards 1–7; Card 8 composes them):

```
resolveOrderCompletion   packages/shared/src/sales-order-completion.ts —
                         the ONE arithmetic (Law D). Reads:
                         GOODS      committed − sold (Card 1 − Card 2); a
                                    reserved-but-undelivered unit keeps it
                                    open; a cancelled order owes no goods but
                                    a unit still reserved to it is unfinished
                         MONEY IN   orderMoney.outstanding — survives
                                    delivery; UNKNOWN never blocks (the
                                    gates' own rule)
                         MONEY OUT  order_refunds — requested OR
                                    approved-unpaid keeps the SO open
                         LOAN       un-recovered loans AND supplier borrows
                                    not yet returned — two separate facts
                         Several open tracks are ALL reported — one never
                         hides another (the Law-1 shape, applied here).
GET /:id/completion      composes the four authoritative reads server-side:
                         commitment bundle → allocation → orderMoney (with
                         storageHold) → refunds → loans. The one legacy word
                         it may read is status='cancelled' — a CONTRACT fact
                         (GATE 7 freezes it), not a fulfilment summary.
```

**Evidence:** nine shared tests pin the arithmetic — the two ≠-Complete laws,
both loan halves, rejected/paid refunds not holding, unknown money never
blocking, multi-track reporting. api 2171 · shared 2263 · tsc clean; endpoint
mounted and 401-gated on production after deploy.

**Known boundaries, reported not hidden:**
- "Every refund / replacement / collection / other explicit commitment
  clear" — replacement obligations have no store of their own yet; a
  replacement today IS a goods obligation (the commitment still owes the
  line), so the goods track carries it. A distinct replacement record would
  arrive with the Service/claim execution lanes, not here.
- Sales Orders LISTS truth; it does not become the work queue — surfacing
  `No Action Required` and the open-track badges is Card 9/10's rendering,
  and any on-screen words need COPY-STANDARD entries first.

---

# ✅ UNIFIED WORK ENGINE — SO V2 CARD 9, SHIPPED 2026-08-11

**The question this card installed:** Work reads module facts and produces governed action. Every
engine rule names its trigger, owner rule, action, due rule and completion fact or does not enter;
COPY-STANDARD supplies the complete operator-facing sentence. The current structured Owner Engine
and two-line presentation law supersedes the PIC-for-every-action business assumption: resolved
owner and source object remain structured context, while the semantic lines state the fact/problem
and concrete action with any required recipient/result and actual working weekday/date. The
implementation gap is recorded below rather than rewriting this shipped evidence.

**THE TRACE:** the per-module engines already exist and stay the owners of
WHAT is open (`order-actions` two-layer engine · the purchasing calls ·
`poCurrentActionOf` · `claimNextMove`) — V1's best idea, kept whole. The
signal mapping (`orderActionSignalsOf`) lives web-side as ONE mapping;
re-deriving it server-side would be a second signal mapping that drifts, so
Card 9 composes rather than re-derives.

**What shipped — shared code only** (`packages/shared/src/work-engine.ts`):

```
WORK_RULES         the FIVE-PART registry: Trigger · Owner · Action · Due
                   rule · Completion fact, as typed data. Tests enforce:
                   every key the order engine can raise has an entry; every
                   completion fact names a store or arithmetic (never a
                   tick); cross-module owners are DUTY-derived words
                   (PO-duty · GRN-duty offset−1 · claim = opening month's
                   holder), never a stored assignee.
workItemsForOrder  composes the engine's Layer-1 output into work items:
                   owner = the PIC (§2.2's former rule — this is now a measured
                   implementation gap, not current business authority) · due through the
                   ONE shipped clock per key (assign/chase/deliver/photo →
                   delivery-queue with the Card 3 leads · delay clocks →
                   order-action-due, office week · collect AND
                   issue_delivery_order → the Card 4 T−1 clock, one
                   arithmetic two consumers) · `Thu 6 Aug` weekday+date
                   labels (never a bare Today) · workingDaysLate over the
                   ORIGINAL due, which never moves. Purchasing-owned clocks
                   (issue_po · confirm_ready_date) are NOT respelt — their
                   dues live on their own surfaces, pinned by test.
No Done button     structural: items exist only while their engine's facts
                   hold them open. Human follow-ups stay `ops_tasks` —
                   explicitly created, labelled human, explicitly
                   completable, OUTSIDE this registry.
```

**Evidence:** ten shared tests — the five-part enforcement, PIC ownership,
weekday+date spelling, late-keeps-original-due (with the working-day count),
the shared T−1 arithmetic, no-anchor-never-late, and the
no-respelt-purchasing-clock pin. shared 2273 · api/web tsc clean. No API or
DB change — nothing to deploy; Card 10 wires the surface.

**Known boundaries, reported not hidden:**
- The composed feed covers the ORDER track today. The purchasing / receiving
  / claims items are REGISTERED (five parts, completion facts) and render on
  their own surfaces; they join the one composed feed when their server
  feeds are wired — that is Card 10's surface work, and the registry is the
  contract it renders.
- The working calendar is still `myHolidaySet()` until the Settings company
  calendar lands (purchasing MASTER §10) — every clock takes it by injection.

---

# ✅ MY WORK / TEAM WORK — SO V2 CARD 10, SHIPPED 2026-08-11

**The question this card installed:** one operator opens the portal and sees
exactly what to do. Its then-current visible formula included **WHO + ACTION/OBJECT + RECIPIENT +
REQUIRED RESULT + WHEN**. The 2026-08-14 Owner Engine ruling supersedes that presentation only:
owner and object are now structured context; the semantic lines state fact/problem and concrete
action with required recipient/result/date. A manager sees the same set grouped by resolved owner.

**Built under the Production UI Execution Law** (owner ruling 2026-08-11,
[`../ui/MASTER.md`](../ui/MASTER.md) §1.1): proactive design judgment inside
the locked tokens/kit/COPY laws, asynchronous owner review of the live
surface. The prior synchronous gates ("ASCII mock first, wait for yes" · the
localhost "Layout Approved" hold) were overwritten in their own governing
files in the same PR — MASTER OVERWRITE LAW, no new document. *(The ruling
arrived in-session; a referenced commit `6084aeba` does not exist in this
repository, and that is recorded rather than cited.)*

**What shipped — `OperationWork.tsx` (`/operation?tab=work`, sidebar `Work`
directly under Sales Orders):**

```
TWO FILTERS, ONE SET   My Work · Team Work over the SAME composed items —
                       never two datasets, never another dashboard. §2.2's
                       starting-view law verbatim: a non-manager lands on
                       My Work, a manager on Team Work, both can switch.
WHAT is open           the same openActionsOf the Orders list runs — one
                       signal mapping, two surfaces that cannot disagree
                       (the Delivery page's own assembly law, applied again).
WHO + WHEN             Card 9's workItemsForOrder: the PIC's name · each
                       key's ONE shipped clock · groupWorkItemsByDay (days
                       ascend · broken first · `No date` last).
THE ROW                the party-named orderActionLine (identical words to
                       the Orders row), SO ref + customer, the 🔒 on held
                       money, owner name in Team view, `{n} working days
                       late` against a due that never moves.
WRITES NOTHING         no Done button exists structurally; a row is a DOOR to
                       the Sales Order Workspace. Human follow-ups stay
                       ops_tasks and are not on this page.
WORDS                  COPY-STANDARD gained "The Work module words" — Work ·
                       My Work · Team Work · No date · the clear sentence —
                       cited to the 2026-08-11 ruling.
```

**Evidence:** five page tests (starting-view law by role · one-set/two-filters
with owner scoping · weekday+date grouping — never a bare Today · the row is
a door (navigate spy) · the quiet clear sentence) + the Card 9 engine's 11.
Full web build + design guard pass. shared 2274 · web 2717 passed (the 10
web failures on this machine are a pre-existing Windows path-separator
artifact in the file-scan tests — `\` vs `/` — my files appear in none of
their caller lists). Deploy + bundle verification below.

**Asynchronous review owed:** this surface is live for Jess/Loo to review in
production; their verdicts land as ordinary re-rulings on the next commit.

**Known boundaries, reported not hidden:**
- The set covers the ORDER track (the SO V2 programme's own scope). The
  purchasing / receiving / claims items keep their own surfaces and join
  this feed when their server feeds are wired — the Card 9 registry is the
  contract.
- `Completed` orders contribute exactly what their engines still hold open
  (the photo · money that survives delivery) — nothing else re-enters.

---

# SALES ORDER V2 — CURRENT APPROVED TARGET AND BUILD CHECKPOINT

> **OWNER RULING, 2026-08-11. This is current target truth under the MASTER OVERWRITE LAW.**
> It records the approved business destination, not a claim that every capability exists.
> Do not append an alternative blueprint beside it. When the owner changes a ruling, overwrite
> the obsolete rule here; Git is the history.

## Status — TARGET is not BUILT

| Card | Approved target | Built / verified |
|---|---|---|
| **1** | Customer Obligation Truth | **COMPLETE** — `dae94301`, migration `0340`, production verified 2026-08-11; exact implementation record immediately above |
| **2** | Unit / Stock Allocation Truth | **COMPLETE** — migration `0341`, production verified 2026-08-11 (nine rolled-back probes); exact implementation record above. The spine (unit birth at PO · receiving flips · governed draw) was measured ALREADY LIVE; the card closed the four violations of the approved law |
| **3** | Early Logistics Assignment + Customer Booking | **COMPLETE** — migrations `0342` + `0347`, production verified 2026-08-13 (six rolled-back probes); record above, which OVERWRITES the 2026-08-11 entry. 0342's ruled call window and lateness fix stand; the re-trace found the workspace hiding both early assignment and the T−3 call whenever the goods were not in, and built the booking brief the call needs |
| **4** | Money Truth + Collection Gate | **COMPLETE** — migrations `0343` + `0347`, production verified 2026-08-11 and re-verified 2026-08-13 (seven + nine rolled-back probes); record above. The gates and the one calculation were measured already live; the card converged the write (one payment writer, void as a stamp) and shipped the T−3/T−2/T−1 collection clock. **The 2026-08-13 closing slice taught every reader that a voided row is not money, retired the hand-keyed `payment_status` from the collections desk, made a receipt number unique, and gave money a trace on its own order** |
| **5** | Delivery Attempt + Delivery Exception | **COMPLETE** — migration `0344`, production verified 2026-08-11 (seven rolled-back probes); record above. The first genuine engine gap of the programme: attempt + exception stores built, units move through Card 2's doors in the same transaction |
| **6** | Loan Mattress / Loan Sofa Obligations | **COMPLETE** — no migration (Card 2 built the doors; Card 6 made the lane use them); production verified 2026-08-11; record above |
| **7** | Change / Cancel / Refund Lineage | **COMPLETE** — migration `0345` (the refund record), production verified 2026-08-11 (eight rolled-back probes); the rest of the lineage was measured already true; record above |
| **8** | Derived Completion — No Action Required | **COMPLETE** — code only (no migration): `resolveOrderCompletion` + `GET /:id/completion`, 2026-08-11; record above |
| **9** | Unified Work Engine | **COMPLETE** — shared code only: the five-part WORK_RULES registry + workItemsForOrder composition, 2026-08-11; record above |
| **10** | My Work / Team Work | **COMPLETE** — `OperationWork` (`?tab=work`), built under the Production UI Execution Law with asynchronous owner review owed; record above. 2026-08-11 |

Build truth before work. **Cards 2–10 are approved business rules, not permission to describe
their screens, schema, RPCs or production state as implemented.** Each card first traces the
existing read/write doors, reuses proven authority, then builds only its boundary and records
production proof here. A card must stop at its boundary; completing one does not authorise the
next.

## The three-system law

```
MODULES       = TRUTH
WORK          = ACTION
ISSUE TRACKER = ACCOUNTABILITY + MEMORY + LEARNING
```

- Sales Order, PO, Receiving, Unit, Delivery, Money and Loan preserve what is true.
- Work translates authoritative facts into **structured Owner + structured Object + Fact/Problem +
  Action/Object + required Recipient/Result + WHEN (actual working weekday/date)**. It owns no
  duplicate transaction form or free-standing completion status.
- Issue Tracker records the incident, accountability, financial consequence, recovery and
  learning. It never substitutes for operational transaction truth.

## Card 1 · Customer Obligation Truth — approved and built

For every SO, answer: **What did the customer CURRENTLY commit to buy? How did it become this?**
Authority flows customer commitment → purchasing / fulfilment → PO → Unit → delivery, never
backwards from PO, stock, booking or a legacy delivered word.

```
Staff correction        the record was wrong; the customer agreement did not change
Customer change         the customer later requested a different commitment
Fulfilment replacement  the commitment stayed correct; an attempt to satisfy it failed
```

These are never collapsed. A fulfilment failure does not revise the SO. Physical fulfilled and
remaining quantity must not be guessed from `orders.status='delivered'`; authoritative fulfilment
waits for Card 2 Unit truth and Card 5 Delivery Attempt truth. The shipped implementation and
known door boundaries are preserved in the Card 1 record immediately above.

## Card 2 · Unit / Stock Allocation Truth — approved and built

The physical spine is:

```
PO placed → Unit ID born → supplier can label it → Receiving confirms arrival
→ goods bought for this SO line: reserved to it on receipt (owner ruling 2026-10-05)
→ other stock: Warehouse location / condition → system offers suitable stock → human decides
→ reserve to SO or keep purchasing demand → out for delivery → delivered / returned
```

Unit ID is born when the official PO is issued — in the PO's own transaction, one per ordered
piece of a Catalog-traced (exact-unit) SKU, bound to the PO line — before receiving, and the same
identity follows the physical item through supplier labelling, Receiving, Warehouse, reservation,
Delivery, return, inspection and reuse. Catalog quantity goods (interchangeable accessories) are
born with no Unit ID and are reconciled by count; Receiving verifies IDs and never creates one
(owner ruling 2026-09-07, Purchasing §6.2). The register answers which real Unit exists, where it is, its condition,
which SO it is reserved for and the PO it came from.

**Ready Stock law:** the system may offer compatible existing warehouse stock; a human decides
whether to allocate it (`Reserve stock`). Never silently auto-allocate or reallocate. The one
automatic reservation is not reallocation: goods bought for an explicit SO goods line
(`po_line_sources`) are reserved to that original line when Receiving posts the accepted usable
quantity (owner ruling 2026-10-05, APPROVED / NOT BUILT; Stock MASTER §4 holds the full rule). A wrong, surplus, released or
customer-rejected Unit returns through location + inspection to **Available or Hold**; it does not
disappear with the old SO. The original SO continues to owe the correct commitment.

## Card 3 · Early Logistics Assignment + Customer Booking — approved and built

```
Domestic order: fulfilment route known → assign logistics early → watch Stock ETA
→ contact customer early → confirmed operational arrangement

Singapore order: SO arrives → create the two-leg Journey Plan immediately
→ work backwards to actual Warehouse/Purchasing/Delivery dates → confirm both legs
```

Do not wait for stock to be ready before assigning logistics. Keep three independent facts:
**assigned logistics** (who is responsible), **Stock ETA** (when goods are expected) and
**customer-confirmed date + slot** (what was actually agreed). Early visibility lets logistics
plan capacity while Operations knows the ETA. Booking begins as the delivery becomes credible;
the target call window is three actual working days before delivery, calculated with the
applicable working calendar and public holidays.

## Card 4 · Money Truth + Collection Gate — approved and built

Payment is recorded once, changes money truth once, and every reader derives the same answer.
Money is bilateral: customer → Carres outstanding, or Carres → customer refund.

```
delivery becomes real / Stock ETA usable
→ begin balance collection
→ T−3 and T−2 working-day attention
→ T−1 final deadline
→ unpaid: hold delivery and refuse DO
→ paid: delivery / DO gate may proceed
```

Use actual dates and the working calendar, not calendar-day subtraction. The T−1 deadline exists
because logistics commonly requests the DO the day before delivery. Delivered does not mean paid;
an unpaid delivered order remains open. The current split among `orders.paid`, `order_payments`,
`ops_order_control.balance`, `paid_amount` and `payment_status` must converge on one authoritative
write and calculation before any reader or gate claims completion.

## Card 5 · Delivery Attempt + Delivery Exception — approved and built

Every vehicle trip is a Delivery Attempt with a result. Success records the specific obligation
and Unit delivered. A non-completed attempt records one Delivery Exception and must answer:

```
1  What happened?
2  Where are the goods now?
3  What does Carres still owe the customer?
4  Who does what next?
```

The Unit must move with reality: Out for delivery → Delivered, or Returning → Warehouse received
→ Inspection → Available / Hold. A failure cannot leave the Unit falsely reserved or in transit.
Bed delivered while sofa remains is partial fulfilment, not a whole-order delivered conclusion.
Issue Tracker may record the same incident for accountability and learning, but cannot replace
the attempt, Unit movement or remaining customer obligation.

## Card 6 · Loan Mattress / Loan Sofa Obligations — approved and built

A temporary item is an independent obligation. The customer receiving real goods does not close
the loan; the temporary item must be recovered. Distinguish:

- **Carres stock loan:** identified Unit → customer → recovered → Warehouse inspection →
  Available / Hold.
- **Supplier loan:** identified temporary item → customer → recovered → returned to supplier →
  supplier return confirmed.

Customer recovery and supplier return are separate facts. The system may suggest considering a
loan when the real goods will miss the commitment; a human decides whether and which loan to use.
Once created, the obligation is structured, never inferred from notes or a free-text return date.
Final delivery should state both **deliver real Unit** and **recover loan Unit**; failure of the
second leaves Loan open even when Goods and Money are clear.

## Card 7 · Change / Cancel / Refund Lineage — approved and built

Preserve the complete chain: original customer order → governed revision / cancellation → every
fulfilment attempt and Unit consequence → replacement or released stock → financial consequence.
Never delete a historical PO, Unit or commercial commitment merely because the current SO changed.

A cancelled or changed goods obligation may become a money obligation. Goods no longer owed does
not mean the SO is clear: an approved but unpaid refund means **Carres still owes the customer**.
Structured actor, reason, approval and server time survive; Issue Tracker may hold the story but
is never required to make transaction lineage true.

## Card 8 · Derived Completion — approved and built

Do not create or press a new `completed` status. Derive completion:

```
Goods clear
+ Money clear in both directions
+ Loan clear, including supplier return
+ every refund / replacement / collection / other explicit commitment clear
= No Action Required
```

**Delivered ≠ Complete. Cancelled ≠ Complete.** `Delivered` is a physical fulfilment fact;
`No Action Required` is the derived whole-SO result. If any track remains open, show that truth and
let Work derive the next action. Sales Orders lists truth; it does not become the work queue.

## Card 9 · Unified Work Engine — approved and built

Work reads module facts and produces one open work set. Every system rule must define exactly:
**Trigger · Owner Rule · Resolved Owner · Action · Due/calendar · Completion Fact · Source Object ·
Cover Rule**. If it cannot name an authoritative completion fact, it does not enter the engine.

```
STRUCTURED OWNER + STRUCTURED OBJECT + FACT/PROBLEM + ACTION/OBJECT
+ REQUIRED RECIPIENT/RESULT + WHEN (ACTUAL WORKING WEEKDAY/DATE)
```

Resolve the person from the action's Owner Rule plus roster/cover and show that identity as avatar,
metadata or Team Work group, never repeated sentence copy. Use a shared station such as Warehouse
only when the work genuinely belongs there. Deadlines come from approved business rules and the
applicable working calendar, including public holidays. Staff see weekday + date, never only
`Today`, `Tomorrow` or `T−2`. Late work remains on its original due date with working days late;
do not manufacture `follow up`, `check`, `monitor` or escalation duplicates.

System work is completed only when its owning module records the completion fact; there is no
Done button. A separate **Human follow-up** may exist when a person explicitly promises an action
whose completion has no structured business fact. It is labelled as human-created and may be
completed explicitly; it never becomes module truth.

## Card 10 · My Work / Team Work — approved target, not built

`My Work` and `Team Work` are two filters over the same open work set, never two datasets and
never another dashboard:

```
My Work    owner = current user
Team Work  all open work, filterable by actual owner
```

Rows are grouped by actual working date and state the owner, concrete verb, counterparty/amount
where relevant, and SO / PO / Unit context. Opening a row goes to the owning module's existing
workspace: PO work → Purchasing; Receiving → Receiving; Unit → Warehouse; customer commitment →
Sales Order; collection/refund → Money; loan → its obligation surface. Work never copies those
forms. Team Work makes responsibility visible without reducing people to KPI cards; My Work tells
one operator exactly what to do.

## Issue Tracker · accountability and cost-recovery boundary — approved target, not built here

> The complete approved Issue Tracker operating model now lives once in
> [`../issue-tracker/MASTER.md`](../issue-tracker/MASTER.md). This section preserves the Sales Order
> consequence only and may not become a second Issue Tracker specification.

Issue Tracker preserves **incident + accountability + financial consequence + recovery +
learning**. Never collapse these identities into one `Owner`:

| Identity | Question |
|---|---|
| **Fault Owner** | Who or which party caused it? |
| **Action Owner** | Who must solve it now? |
| **Cost Bearer** | Who should ultimately pay? |
| **Service Provider** | Who actually performed the extra work? |

If NETS performs an RM80 extra trip caused by a supplier, preserve two transactions: Carres owes
NETS RM80 incurred cost; the supplier owes Carres RM80 recoverable. **Never net them off.** Track
cost incurred, amount recoverable and amount recovered separately, including dates and links to
the originating incident and financial records.

The tracker must remain exportable/analyzable by supplier / logistics / internal / other fault,
exact fault owner, action owner, cost bearer, service provider, issue type, incurred cost,
recoverable amount and recovered amount. Internal staff mistakes are named, not hidden. Repeated
cases become Wednesday-meeting evidence, training and eventually SOP. SO / PO / Unit / Delivery /
Payment remain the authority for what operationally happened.

## Restart / read order — the next chat starts here

1. Read root `CLAUDE.md` / `AGENTS.md` for the Constitution and MASTER OVERWRITE LAW.
2. Read [`../ERP-ARCHITECTURE.md`](../ERP-ARCHITECTURE.md) for cross-module ownership.
3. Read this section and the Card 1–10 shipped records immediately above it.
4. **ALL TEN CARDS ARE COMPLETE.** What remains of Sales Order V2 is not a card — it is the
   owed follow-through, in this order: ① Jess/Loo's ASYNCHRONOUS REVIEW of the Card 10 Work
   surface (§1.1 of the UI MASTER — verdicts land as ordinary re-rulings) · ② wiring the
   purchasing / receiving / claims feeds into the one composed work set (the Card 9 registry is
   the contract) · ③ the deferred items each card's own record names (supplier labelling
   surface · loan-claim atomicity · the proceeded-cancel approval lane · refunds on the desk ·
   the Settings working calendar).
5. **Do not invent Card 11 or later. Do not stop planning either.** A fresh Sales Orders/Register
   Plan/Design chat does not resume from the last local question. Apply the Constitution's
   OWNER-APPROVED OBJECT / DOMAIN ARCHITECTURE COMPLETENESS LAW and `../ui/MASTER.md` §1.2
   automatically: cover the whole relevant Sales Order lifecycle; object-level function-mine
   2990 (including `SO Maintenance`), AutoCount and useful mature/international ERP references;
   maintain one reference-to-Carres capability matrix; and trace consequences through PO/Supplier,
   Receiving, Stock/Unit, Delivery/DO, Payment/Finance, Claims, Issue Tracker, Work, permissions,
   audit and versioned customer documents. Maintain an explicitly **PROPOSED**, unnumbered roadmap
   and dependency order. Call a decision **NEXT** only after the pass explains why it is next.
   Approved Sales Order truth is baseline, never a question for Jess to approve again. Jess does
   not supply the research list. This Plan restart licenses no Sales Order/Register/UI/application
   code; continuous build remains governed separately.
6. Re-measure current code and production before quoting implementation state. Preserve unrelated
   dirty work. Do not reopen the approved business flow merely from preference; raise only a real
   repo/production contradiction or implementation impossibility.
7. **Do not start new architecture from this section.** The next structural work (Issue
   Tracker's four identities · the cross-module work feeds) gets its own owner-approved card
   first.

---

# §1 · Overview

**One table. One row = one customer order.** Every order in the business lands here; a click
opens the drawer, which has full control.

## 1.1 · MEASURED REALITY — 2026-08-06, and this is the baseline

> **How it was measured.** `packages/shared/src/order-actions.ts` (496) · `order-money.ts` (145)
> · `order-action-due.ts` (169) · `order-action-checklist.ts` (168) · `storage-hold.ts` (124)
> **read end to end.** `OperationOrdersControl.tsx` (5,121) — **all logic read end to end**
> (lines 1–2740: stage derivation, readiness, money, the ladder mapping, every facet, every
> bulk action); the JSX render was read structurally (rail groups, column defs, cell order).
> `OrderDetailDrawer.tsx` (7,717) — **read structurally, not line by line**: its tab union, all
> 44 panel titles, its two-column shell, every hook and every endpoint it writes. Database
> figures are live SQL.

```
orders                65      live (not AutoCount)      28
ops_order_control     65      with a PIC                65    ← the assignment sweep works

booking confirmed      0      delay_decision             0     delivery_photos    0
do_number              0      delivered                  0     order_payments     0
storage_from           0      balance keyed              0     line_etas          3
open ops_tasks         1
```

> ### 🔴 THE HEADLINE: **everything after "assign logistics" has never run.**
> Zero confirmed bookings · zero delivery orders · zero deliveries · zero photos · zero
> payments through the ledger · zero storage · zero delay decisions. **Roughly half of this
> module is shipped, tested and unexercised.** Every rule below about booking, the DO, the
> delivery day, the photo, storage and the delay clocks is proved by tests and by rolled-back
> transactions — **not by one real order having been through it.**

**Of the 28 live orders:** 22 carry a promised date · 1 is past it · 14 have a logistics
company · 18 have taken some money · 25 are priced · **19 are covered by a real purchase
order** · **0 carry `order_lines.source_po`.** That last pair is §5.1 — **the defect it caused was FIXED by D1 on 2026-08-06**, and the numbers are kept because they are what the fix was measured against.

**There is no single overall Order Status, and there never will be.** Business facts, actions,
module stages and exceptions are stored independently — `booking_stage`, `line_received`,
`delivery_photos` each record their own thing — and the view is COMPUTED at read time. **No row
carries one word claiming to summarise it.**

**An order can have several open actions at once**, computed independently so one never hides
another. The row shows the highest-priority one plus `+N`; the drawer shows them all.

**Pages that re-cut these orders by another angle are VIEWS, not modules.** The Delivery page
has its own sidebar item because operators live there all day, but it owns no records and
raises no actions — it renders §7's actions through the same shared computation this list runs.
**The same action is never defined in two files.**

---

# §2 · Shared architecture

## 2.1 · The action engine — two layers

**Layer 1** computes THREE TRACKS independently — goods · delivery · money — one action each at
most. The rungs inside a track are states of the same question, not parallel work.
**Layer 2** picks which one leads, giving every key its own rank inside its priority rung so the
sort is TOTAL — two actions can never tie and flip between renders.

**A broken commitment jumps every rung**, modelled as a FLAG rather than a rank: broken is a
fact about the ORDER, not about the kind of action.

```
1  Broken commitment or the day's run   Deliver on {weekday, date} · Upload delivery photo
2  The customer must be told — THROUGH LOGISTICS, never by us
                                        Call {logistics} / Arrange a new delivery date
3  Goods are not secured                Call {supplier} — confirm ready date · Issue PO
4  Delivery preparation                 Assign logistics · Call {logistics} / Confirm the
                                        delivery date · Issue delivery order
   (a Delivery sentence is two structured lines, act with recipient then required result —
    owner ruling 2026-09-13; the `/` above separates the two lines)
5  Money                                Collect RM {amount} from {customer}
```

**Money shows last and it is not a demotion** — you do not chase payment for goods you cannot
deliver. It never disappears: always in the drawer list and the Owing filter.

**Every action carries TWO strings** — a party-free QUEUE word for the facet row, the filter
chip and the count (a queue holds many suppliers, so it cannot name one), and a party-named ROW
line for a single order. Both come from ONE module, `packages/shared/src/order-action-words.ts`,
so a queue and a row **structurally cannot spell one action two ways**.

**Every open action opens the steps that close it** (`order-action-checklist.ts`). Each step is
one of the portal's OWN actions, so it is worded by that action's BUTTON string; **the last step
is the action's own outcome and is never ticked**, so an open action can never show a fully
ticked list. **No checkbox, no tick, no writer** — the state is READ from the same signals the
ladder just read.

## 2.2 · Ownership — three identities; Action Owner is resolved per action

**Sales Order PIC** = the person accountable for the order/customer relationship. **Action
Owner** = the person or duty responsible for one current action, resolved automatically from that
action's Owner Rule and current roster/cover facts. **Case Owner** = the stable owner of a linked
Service Case. These identities may coincide, but the system never treats them as one field.

The Sales Order does not turn its PIC into the owner of every cross-module act: Purchasing,
Receiving and approval work retain their governed Duty rules. The PIC does own this order's
Operation journey from the moment it arrives through delay decisions, logistics, delivery contact,
delivery result/proof, loan return and ordinary collection. Missing customer commitment on an
admitted legacy row remains with the responsible salesperson. Owner identity is displayed
structurally and is not repeated inside every action sentence.

The Action Owner Engine registry carries a structured `ownerRule` beside the prose. The approved
target uses `order_pic` for the order's Operation, Delivery and ordinary collection work;
`delivery_duty` remains only the no-PIC fallback. Purchasing, Receiving, approval and system rules
keep their own precise keys, and `workItemsForOrder` resolves the person per rule:

- **Purchasing's order-track work (`Issue PO` · `Confirm ready date`) lands on the month's
  PO-duty holder** (`ops_po_duty`, the one rostered duty that exists) — in the holder's My Work,
  their Team group and their Quick Rail counts. A dormant duty layer leaves the duty word
  `Purchasing` standing; the PIC is never borrowed for Purchasing's work.
- **The missing customer promise composes `Ask for the delivery date` for the responsible
  salesperson** (§0.1 row 1) — a NAME from Sales ownership grouped as a person in Team Work, not
  an ops account; the fallback duty word is `Sales`, exactly as the register's hover guidance
  falls back. Composed only for the rows nobody asked (`delivery_date` null AND
  `delivery_date_tbd` false — the 3, never the 8; owner ruling 2026-08-15) on an unfinished
  order. The ladder never raises it, so no register cell or drawer headline changed.
**Measured legacy response-contract gap — 15 Oct 2026; policy unchanged.** The admitted
`ask_delivery_date` registry still names a governed no-date answer as a completion outcome, while
the later edit ruling (§ above: no `Delivery date to be confirmed`) requires a real date for a
legacy delivery/commercial edit. The current SO page has no no-date answer entry; direct revision
writes retain `promise_moves_by_amendment`. A genuinely eligible legacy row must not be excluded
solely to hide this missing writer. The specific production no-date proof is blocked by this
contract conflict. A new legacy response writer or eligibility change remains a scoped proposal,
not an authorised implementation. The source lane reports in `8a911c1d1` that a local synthetic real-date API/PostgREST/source-ledger slice
passed on 15 Oct (not rerun by the 16 Oct document publication); it proves neither the no-date outcome nor production/browser completion.

- **The PIC owns the order's Operation journey from beginning to end** — delay decision, logistics
  choice and calls, delivery date/time, today's result, proof, Failed Delivery next step, loan
  return and ordinary collection. Delivery, Payment and Warehouse still own their business facts;
  action ownership does not transfer those write boundaries.
- **`collect` reads Payment's effective collection-responsibility ledger and formal handover**,
  not a fresh assignment from the SO PIC. Preserve the normal collection owner, the current
  qualified cover assignee and the actual executor as separate facts. Orders displays that
  resolution; it does not create another collection owner or reset the ledger.
- Completion facts, clocks, the two-line presentation and the duty-word honest-gap rule
  (`Delivery staff` · `Finance`) are unchanged. `WorkItem` gained `ownerUserId` so My Work
  filters on the RESOLVED account, and Team Work groups by account, then named person, then duty
  word.

**Measured boundaries, reported not hidden:** a partner company without a personal login cannot
own or close portal Work. The Sales Order PIC remains the normal owner; the PIC's Buddy cover is
today's actor during absence and never rewrites history. An order with no PIC falls back to the
Delivery Duty word until that exceptional owner is resolved.

**How the PIC is decided** (LIVE, migrations 0232 + 0235;
`ops_order_control.assigned_staff / assigned_by / assigned_at` + `ops_staff_settings`):

- **One order, one owner, decided when the order arrives.** The system never moves an order off
  a person mid-flight on its own.
- **Opening an account is joining; disabling it is leaving.** An operation account joins the
  pool on its FIRST login and is dealt a share on that same page load. A generic, non-person
  account never joins. **Managers are never dealt orders.**
- **OWNER SCOPE — ruled by Jess 2026-08-07, and it replaces the two sentences that used to sit
  here and in §3 saying opposite-sounding things.**
  ```
  Sales Order is a SHARED REGISTER: every authorised operator may view and open
  every order.

  On first load a NON-MANAGER defaults to My Orders.
  A MANAGER defaults to Everyone.

  The owner filter is a STARTING VIEW, never an access restriction.
  The operator may switch to Everyone at any time.
  ```
  **The PIC says who is answerable, not who is allowed.** The old pair —
  *"no per-owner row filter"* beside *"a non-manager is defaulted to their own PIC filter"* —
  read as a contradiction and was not one; the missing word was **starting view**.
  Verified in code the same day: `OperationOrdersControl.tsx:2295-2307` defaults a non-manager
  to their own `staffFilter` once (ref-guarded, `if (isManager) return`), and the `TEAM` rail
  group renders for everyone — only `TeamPopover` (pool management) is manager-gated.
  **Nothing in code changes; this freezes what already ships.**
- **Only a manager may assign by hand** (`ops_manager`; the web hides the control, the API
  answers 403).
- **THE DEAL IS ONCE, AND IT STICKS (owner ruling 2026-09-13; migration 0504).** The sweep
  deals only orders **nobody carries** — never assigned, or the SYSTEM put it on an account that
  may not own one. An order already resting with an active individual is never touched again: not
  by a later login, not by an absence, not by a re-run. An order a human assigned never moves at
  all. The plan is deterministic, so two operators triggering it at once produce the same plan,
  and it levels the REAL workload — the loads count every open order a person already carries.
  **This replaces the sentence that used to sit here**: *"orders with `assigned_by` NULL are
  re-split evenly on every sweep"*. That contradicted *"one order, one owner, decided when the
  order arrives"* two lines above, and the redistribution won in code — which is why
  `assigned_staff` had become an actor of the day rather than an owner, and why 100 production
  orders sat on a test account nobody was answerable for.
- **ONLY A PERSON CARRIES A CUSTOMER.** An account may be dealt an order only if it is an active
  INDIVIDUAL — a People record with a `staff_code`. A shared login or a robot account records
  evidence and never owns; the manual assignment door answers 422 and the sweep skips it. The
  old guard was an email list (`isOpsGenericAccount`), which `operation-test@x.com` walked
  straight past.
- **Absence is governed cover, not a new SO owner.** Read the current People/Workspace
  leave, qualification and availability contract rather than deriving absence from a missing
  heartbeat here. Under the owner’s 9 Oct ruling, all leave currently requires no approval;
  today’s submitted absence starts qualified available cover immediately, and future absence
  starts on its date. Normal owner, current cover assignee and actual executor stay distinct.
  Cover does not silently return or ping-pong on the employee’s return. These are approved
  operating dependencies; implementation of this latest policy is not verified by this section.
- **A permanent change is a formal handover.** Management reassigning the order, and the
  `Hand over collection` door, write the same two facts — the assignment and the append-only
  responsibility ledger (`payment_collection_owners`: previous owner · new owner · reason ·
  changed by · changed on · effective from). Neither can move one without the other.

## 2.3 · Row order

```
Primary    risk to the promise — overdue → due today → due next working day →
           commitment broken → stock will miss the window → action due soon → normal
Secondary  the customer's promised date
Tertiary   order value, high to low — a tie-breaker ONLY
```

**A large order weeks away never outranks a small one going out tomorrow.**

## 2.4 · The three dots

Three independent facts beside the stage pill. **Each dot carries its own icon** (goods
`package` · delivery `truck` · money `wallet`, 14px), so the dots need no header of their own;
the `Status` header belongs to the pill. **Never emoji, never a bare circle** — a colour nobody
can name without looking elsewhere is not a signal.

| | green | amber | red |
|---|---|---|---|
| goods | all in | waiting goods arrival | no PO raised, or the supplier's date is late against the deadline |
| delivery | the CUSTOMER confirmed | logistics gave a date, customer has not | past the deadline and still unconfirmed |
| money | settled | still owing, not late yet | still owing AND late — the balance due date passed, or the goods are delivered |

**A delivered order never alarms on goods or delivery. Delivered is not paid** — once the goods
are out, owing money is always RED: there is nothing left to wait for.

## 2.5 · What is deliberately NOT an action

- Anything a trigger already does by itself (a number the database stamps).
- Any step nobody records — *"goods loaded"*, *"driver departed"*.
- **Any tick-box that would only record "I say I did it."**
- **Waiting states are not actions.** Nobody does anything while one is true. A wait becomes an
  action when it EXPIRES or a human decision is required.
- **"Everything is ready, the day has not come" is not an action.** Goods in · logistics
  assigned · the date confirmed · that date still ahead — there is nothing for a human to do,
  which is why the old `Confirm delivery with {customer}` was the one drawer row **no button in
  the portal could close.** It is a quiet FACT — `Delivering 27 Jul · 9–11 AM` — and
  the delivery-day action (`Deliver on {weekday, date}`) takes over on the day.

## 2.6 · What the flow reads

| Signal | Where it lives |
|---|---|
| the customer's promised date | `orders.delivery_date` (+ `delivery_date_tbd`) |
| goods ordered / not | `purchase_orders` for this order |
| the supplier's ready date | `ops_order_control.line_etas` |
| goods physically in | `ops_stock_items` reserved to this order · `line_received` |
| logistics chosen | `orders.delivery_partners` / `ops_assigned_logistic` |
| the booking | `ops_order_control.booking_stage` + `confirmed_date` + `confirmed_time_slot` |
| delivery photos | `ops_order_control.delivery_photos` |
| the building we deliver to | `orders.entry_data → fields.building_type` — **it decides half-day vs full-day** |
| money | **`orders.paid`** — the one money truth. Shared rule: `packages/shared/src/order-money.ts` |

---

# §3 · The Orders list

### MISSION
One daily-driver table where every order lands, ordered by risk to the customer's promise.

### WORKFLOW
Six stage tabs map the Master Sheet's logistics-remark flow onto the live pipeline. **`Pending`
is a banned word** (pending on WHAT?) and **a date logistics proposed is not a booking**, which
is why the middle two are named as they are.

```
All · Placed · Proceed · To book · Customer confirmed · Delivered
```

- **Placed** — submitted but still missing a governed Proceed fact, or a legacy/raw recovery record.
- **Proceed** — being arranged. **Includes AutoCount-imported orders** by the agreed entry rule
  (AutoCount import → Proceed; a complete Sales Portal final submit → Proceed automatically).
- **To book** — past placement, goods and/or the customer's date still outstanding.
- **Customer confirmed** — stock in AND the customer confirmed a date + slot.
- **Delivered** · **All**.

### WHAT IS ON SCREEN TODAY
`apps/web/src/pages/operation/OperationOrdersControl.tsx`, **5,152 lines** ·
route **`/operation/old-orders`** since the cutover (§0.2) — it was `/operation/orders`
when this was measured · ***measured 2026-08-06 — every line of logic read end to end;
the JSX read structurally.*** It merges three legacy surfaces — the 6-column kanban, the
AutoCount triage Inbox and the flat read-only feed — into one table.

**The table itself is `kit/DataTable` since S1 (2026-08-07).** The page owns the columns, the
cells, the sort order and the 30-row window; the `<table>`, the `<tr>`, the widths, the 40px,
the sticky head, the select box and the column rules are the kit's. **Orders is no longer the
one register in the portal outside the kit.**

**The nine rail groups, in render order:** `QUEUES` (danger) · `DELIVERY` · `TEAM` ·
`DEADLINE` · `LOGISTICS` · `SUPPLIER` · `REGION` · `CATEGORY` · `FIX DATA`.
`FILTERS`, `FIX DATA` and `CATEGORY` start **collapsed**.

**QUEUES holds, in order:** `Late` · `Owing` (with the money total) · the four STOCK action
queues (`Issue PO` · `Confirm ready date` · `Delay planning` · `Arrange new delivery date`) ·
`Supplier late` · `Follow-up` · `For manager review`. **A row with a count of zero is not
rendered.** The two delay queues carry a `N · M late` tail from their own office-calendar
deadline; the other queues carry none.

**Every count runs over `liveScope`** = the current tab, minus completed, minus the AutoCount
archive. **`Owing` and the delivery-photo queue are the two deliberate exceptions** — both span
delivered orders, because the money and the proof outlive the delivery.

**The bulk bar writes:** assign logistics (loops the ops-assign endpoint) · create follow-up
tasks · mark completed (**server-scoped to AutoCount rows only**) · the legacy **No storage**
direct write (`storage_fee_override = 0`) · CSV · Print. **The direct No storage write is measured
legacy behaviour, not target authority, and must retire:** `payment/MASTER.md` owns written request,
tiered duty and exact-end-date waiver. Orders may never silently forgive the charge.

**The auto-assign sweep is SERVER-SIDE and fires once per page load from ANY operation
session** — a staff member receives their share the moment THEY open the portal, with no
manager session. **The owner scope on first load is §2.2's OWNER SCOPE rule; it is stated
once, there.**

### DATE SCOPE — ruled by Jess 2026-08-07
```
No default date window.
`All` means every non-cancelled order the server returns.
NEVER default Sales Order to This Month.
```
**Sales Order is the REGISTER; SO Batch Purchase is the work queue and defaults to the current
purchasing window.** An order that is old AND still unpaid, undelivered or in service is
exactly the one a month window would hide, and it is the one that must not disappear quietly.
**AutoCount already separates these two uses and its own screens are the evidence** — its
`Sales Order` register loads all 1,567 with no filter chip; its `Sales Order Batch Posting`
opens on `Processing Date · Is this month · Record 31 of 31`
(`../research/grid-findings.md` F43 · F43a).

**How the page performs while showing everything is an ENGINEERING problem and may never
narrow this scope.** It is a gate on the build, not a reason to re-open the ruling.
**Verified unchanged in code:** `OperationOrdersControl.tsx:1561` defaults the tab to `all`,
`:1903-1906` returns `orders` unfiltered on that tab, and `liveScope` (`:1918`) narrows the
FACET COUNTS only, never the rows.

> 🟡 **The one gap this ruling exposes, reported not fixed.** The rule says *"the operator may
> switch to Everyone at any time"*, and today **`Everyone` is not a control with a name** — it
> is the cleared state, reached by clicking the ALREADY-ACTIVE `TEAM` row a second time
> (`OperationOrdersControl.tsx:2985`). Access is real; discoverability is not. **Whoever next
> touches the TEAM rail owes it a named row.**

```
FACET RAIL     QUEUES (the module's open actions, danger group first) ·
               DEADLINE (Late · Due ≤3d · This week · Next week) ·
               TEAM (per PIC) · LOGISTICS · CATEGORY · FIX DATA · Owing
TABLE          ☐ · Follow-up · Status(pill + 3 dots) · Order · Customer ·
               Deadline · Stock · Delivery · PIC · Actions(verb-led line + `+N`)
               rows 40px · default order = risk to the promise
FOOTER         the count band, and the `Loading more…` statement while the
               30-row window is short of the total
```

**Measured on production 2026-08-05 at 1440×900:** table 1012px in 951px available, 32 clipped
cells of 300 (all `Actions`, which needs 249px on every row and gets 208.5), 16 fully visible
rows. **The residual truncation is ACCEPTED** — the verb and the party are visible, the full
text is in the `title` and in the drawer. **`Actions` is still 208.5px after S1 and its
truncation is unchanged**; what S1 moved is below, measured the same way.

### ✅ S1 · SHIPPED 2026-08-07 — the list renders through `kit/DataTable`

**The migration is done and the card is closed.** `OperationOrdersControl.tsx` no longer
hand-writes a `<table>`: the eight business columns are `Column` objects, the header word is
typed once in the column def, and the `<tr>`, the widths, the 40px, the sticky head, the
select box, the row washes and the column rules are `kit/DataTable`'s. Same eight columns,
same data, same 30-row window, same risk order.

**WHAT WENT WITH THE HAND-WRITTEN TABLE**
```
carres.orders.hiddenCols  the localStorage store of column visibility.
                          Loo RULED against it 2026-08-04 (grid-findings F58 ·
                          F61) and the kit has nowhere to put it. The `⋮ Show
                          columns` popover and its `N/M` chip went with it —
                          the ⋮ held nothing else.
the <tr> sentinel         the append trigger moved onto the SCROLLER, through
                          `DataTable.rootRef`, at the same 240px threshold.
                          The `Loading more… (N of M)` statement moved to the
                          FOOTER count band — same words, beside the number it
                          qualifies.
the page's own <Th>       and its header hex, its colgroup and its wrapper
                          frame (P16: a list grid is a SHEET, not a card).
```
**Measured, not asserted:** the design guard's rule L — *"a browser-persisted UI-shape key in
`pages/**`"* — fell **8 → 6**. Rule G (*a hand-rolled table*) fell 682 → 678. No guard rule
rose.

**WHAT IS AVAILABLE BUT NOT WIRED, AND WHY.** Header-click sort and the per-column ▼ are one
prop away now, and S1 passes neither. `CLAUDE.md` §2: *"a feature is wired only if it makes the
operator finish faster today; 'the kit has it' is not an answer."* Sort needs the PAGE to
reorder rows against `compareBySlack` — the page's own answer to *what is most urgent* — and
what an operator should be allowed to sort away from that is a decision, not a prop. **It is
the next card's question and it is now cheap to answer.**
**→ S2.1 answered it on 2026-08-08 and sort is now wired; the ▼ is S2.2's.**

# ✅ S3 · SHIPPED 2026-08-08 — the width card, and it unblocked S2.5

> **Everything waited on this, and all of it is now paid.** S2.5 was blocked on it (measured,
> #692) and **shipped the same day S3.2 freed its 42px**; the ⚑ regression was it (`8340b0f0`);
> and `Actions` truncating on 30 of 30 rows had been marked ACCEPTED on an arithmetic this card
> overturned.

**⭐ THE DECISION, AND IT IS NOT A NEW ONE — IT IS TWO OF LOO'S OWN RULINGS, OPPOSED.**

```
Orders    2026-07-09  the table is ALWAYS exactly the container width, NEVER scrolls
                      sideways; long content ellipsis-truncates
To Order  2026-08-06  below its own width the grid SCROLLS SIDEWAYS, never truncates —
                      "deleting a business column, or shrinking one below its measured
                       content, to avoid a scrollbar is FORBIDDEN"
```

**One owner, two rulings, opposite directions, two pages — and the older one has now produced
the failure the newer one exists to forbid.** Measured on production at ~1130px: `Order` reads
`S(`, `Customer` reads `W. K.`, `Stock` reads one letter. **Every one of those is a column
shrunk below its measured content, which the 2026-08-06 ruling names and bans.**

> **S3 applies the LATER, MORE SPECIFIC ruling to Orders.** This is not a new law and not a
> reversal on the merits — it is the same owner's own rule, applied where its own stated
> failure has now appeared. **If Loo wants Orders to keep truncating instead, that is one
> sentence and S3 stops.**

```text
BUILD CARD · S3.   git pull, then read CLAUDE.md + docs/orders/MASTER.md §3.

S3.1 ✅ SHIPPED — Orders columns are CONTENT-SIZED — sizing="content", px widths
      measured in a real browser against each column's worst live string,
      exactly as To Order and Purchase Orders already are. Below the sum the
      grid scrolls sideways. It stops squeezing.
      ⚠ MEASURE AT ≤1130px. Every earlier width reading in this programme ran
        at 1440x900, where the defect is invisible (8340b0f0).

S3.2 ✅ SHIPPED — FREED THE ⚑'s 72px. It holds a 15px flag; it costs 72 because its HEADER
      needs the word. That needs `Column.label` to stop being `string` —
      A KIT CHANGE, reaching three FROZEN pages, so it is OPTIONAL and
      additive or it does not ship. If the kit refuses, S3.2 STOPS and reports;
      S3.1 stands on its own.

S3.3 ✅ SHIPPED — RE-OPENED `Actions`. §3 marks its 30-of-30 truncation ACCEPTED on the
      premise that all eight columns must be visible at once. S3.1 removes
      that premise. Re-measure and state whether ACCEPTED still holds.

DO NOT TOUCH   queues · business rules · the action ladder · the drawer ·
               permissions · api · row height · row ORDER (§2.3 is frozen,
               and S2.4 was refused on it).

THEN  test → self-review → PR → merge → deploy → verify production.
```

### ✅ S3.1 · SHIPPED 2026-08-08 — the columns stop being a share of the window

**Every column is now a MEASURED PIXEL and the grid scrolls below their sum.** The eight
business columns, the ⚑ and the kit's select box total **1,198px**; below that the kit's own box
scrolls sideways, and above it the slack goes to the kit's filler — **no column grows and none
shrinks.**

**THE MECHANISM WAS THE DEFECT.** A percentage makes a column's width a function of the WINDOW
instead of its CONTENT, so a narrow window silently spends C14's measurements down to nothing.
That is `Order` reading `S(`. `sizing="content"` + px widths ends it, and
`REFERENCE_TABLE_PX` · `GUTTER_DEFICIT_PCT` · `DEFICIT_SHARE` are **deleted** — all three
existed to answer *which business column pays for the gutters*, and the later ruling says
nobody does.

### ⭐ C14's METHOD WAS RIGHT AND THREE OF ITS NUMBERS WERE SHORT — ONE CAUSE

Re-measured in Chromium in each cell's **real markup**, 2026-08-08:

```
column     C14   S3.1   the measured cell                              why it moved
Status     133 → 139    pill + gap + three 14px dots      = 122.3      padding
Order       74 →  87    `CR0925 +2` mono 13/600           =  70.2      + string
Customer   185 → 189    `MyHouse Management PLT`          = 172.5      padding
Deadline   147 → 154    heat badge + gap + `Wed, 22 Jul 26` = 137.9    padding
Stock       50 →  54    `ETA —`                           =  37.6      padding
Delivery   147 → 160    `logistics said Mon, 20 Jul`      = 143.9      + string
PIC         58 →  58    the chip 24; header + arrow 34                 unchanged
Actions    207 → 253    verb line + `+N`                  = 236.2      + string
```

**Every width is `measured cell + 16px`, and 16 is the cause.** C14 budgeted 8–12px of cell
padding; **the kit's uniform `px-2` is 16.** S1 already recorded that four-pixel loss —
*"the kit's uniform `px-2` costs every column 4px of content box"* — and S3.1 is where it is
finally paid rather than absorbed. Two strings also simply measured wider than C14's note
(`CR0925 +2` is 70.2, not 65; `logistics said Mon, 20 Jul` is 143.9, not 135).

### MEASURED, NOT ASSERTED — AT FOUR WIDTHS INCLUDING LOO'S OWN

```
table container   1400    1022    890 (~1130px window)    850
table width       1398    1198    1198                    1198
scrolls?           no     YES     YES                     YES
columns off their declared px          NONE at any width
CELLS CLIPPED                          ZERO at any width
header row                             40px, no wrap, at every width
```

At 1400 the FILLER takes the slack — the columns stay exactly their measured pixels instead of
inflating, which is the half of `sizing="content"` that makes a measurement mean something on a
1920 monitor as well as a 1280 laptop.

> ✅ **AND IT CLOSES S2.1's REPORTED 🟡 FOR FREE.** `Stock` at 54px now holds its own sort
> arrow: S2.1 measured the arrow needing 46px against a 37.9px content box and being painted
> over by `Delivery`'s header. Nothing was done about it — the column simply stopped being
> squeezed.

### ✅ S3.2 · SHIPPED 2026-08-08 — the flag column costs 30px, and the kit did not refuse

**72px → 30px. 42px back to the eight business columns, and the word did not move.**

The cell was always ONE 15px flag. It cost 72 because `Column.label` is a `string`, so the head
had to SPELL it — `Follow-up` is 52.4px + the kit's 16. `8340b0f0` is what that bought: on a
~1130px window this column kept its 72 while `Order` collapsed to `S(`. **The column that
survived was the one answering nothing.**

### THE KIT DID NOT REFUSE, BECAUSE IT WAS NOT ASKED TO CHANGE A SIGNATURE

Widening `label` to `ReactNode` was the obvious fix and it is impossible — it reaches three
FROZEN pages. **`Column.headerContent?: ReactNode` is OPTIONAL and additive**, which is the same
door S1 used for `selection.rowLabel`: *"a changed signature reaches a frozen page; a new
optional prop cannot."*

**The word is not lost, and §10.1 is why it may not be.** `label` stays required, stays the
column's NAME, and is still the accessible name and the `title`. **Measured: the header's
accessible name reads `Follow-up` before AND after.** A screen reader and a hover get exactly
what they got; only the pixels changed. A kit test asserts both halves — that a caller passing
nothing emits **byte-identical markup**, and that a drawn header still answers to its name.

```
                        before            after
th width                72px              30px
content box             56.0              14.0
header needs            52.4 (the WORD)   14.0 (the drawn flag)
wraps?                  no                no
accessible name         Follow-up         Follow-up
table width             1198px            1156px
```

> ### ⭐ AND THE 42px IS EXACTLY WHAT S2.5 COSTS — TO THE PIXEL
>
> #692 measured the expansion chevron at 3% of a percentage-sized table. **Orders is
> `sizing="content"` since S3.1, and at content sizing the kit fixes that gutter at a flat
> `42px`** (`expansion && <col style={{ width: fills ? "42px" : "3%" }} />`). S3.2 freed
> **42px.** The gutter is paid for and not one business column pays anything.
>
> **S2.5 is unblocked.**

### ✅ S3.3 · SHIPPED 2026-08-08 — ACCEPTED does not hold, and C14's string was the wrong one

**`Actions` is 331px. The verdict §3 recorded is overturned — but not by re-running C14's
measurement. By finding that C14 measured the wrong string.**

Measured 2026-08-08, the `+N` chip included, + the kit's `px-2`:

```
Collect RM 1,234,567.00 from MyHouse Management PLT   397.9   UNBOUNDED
Call Nice Future Bedding — confirm ready date         330.1   ← the widest BOUNDED
Call HOUZS — arrange new delivery date                293.4
Collect RM 2,250.00 from Tan Ah Kow                   275.8
Delivering Mon, 20 Jul · 12pm–3pm                     256.4
Check in from Nice Future Bedding                     255.1
Call NETS — confirm delivery date                     252.2   ← C14's, and every
Issue PO to Nice Future Bedding                       238.3     card sized to it
```

> **THE WIDTH IS A FUNCTION OF THE PARTY, NOT OF THE TEMPLATE** — and C14 measured on a day
> whose live party was `NETS`, four characters. **Seven of the eleven reachable lines are wider
> than the 253 S3.1 derived from it**, and C14's own string is nearly the NARROWEST of the
> party-named family. The "widest LIVE content" method is right for a column whose content is
> data; it is wrong for one whose content is COMPOSED from a template and a configuration list.

**331 HOLDS EVERY BOUNDED LINE WHOLE.** Logistics companies and suppliers are CONFIGURATION
(`CLAUDE.md` §6 — *"what must survive is configuration: suppliers, SKUs, production days,
rates"*): a short, known, slow-changing list. Every action naming one of them now fits.

**THE ONE THAT STILL TRUNCATES IS `Collect … from {customer}`, and it is the right one to
accept.** A customer name is UNBOUNDED, so **no number retires this** — and it is the only
action line whose information is fully repeated on the same row: the customer is two columns
left, and the money is in S2.3's footer total and the `Owing` rail. Every other line names a
party that appears nowhere else on the row.

**So ACCEPTED is replaced, not renewed.** It used to mean *"every row truncates and we cannot
afford otherwise"*; it now means *"one action line truncates when one customer's name is long,
and its content is on the row twice already."*

**WHAT THIS UNBLOCKED — and S2.5 spent it the same day.** #692 measured the expansion chevron at
3% — **−24 to −28px taken from the eight business columns, `Actions` worst.** At `sizing="content"`
that gutter is a flat 42px instead, and S3.2 freed exactly 42. **S2.5 shipped on it, and every
one of the eight widths below is unchanged** — re-measured in Chromium at 1130px with the gutter
present (§3 · S2.5).

---

### 🔴 S1 REGRESSION, SEEN BY LOO ON A NARROW WINDOW 2026-08-08 — `Follow-up` NO LONGER SHRINKS

**Observed on production, not measured in a harness, and that is the point.** On a ~1130px
window the eight business columns collapse to a few characters each — `Order` reads `S(`,
`Customer` reads `W. K.`, `Stock` reads one letter — **while `Follow-up`, which holds one flag
icon, is among the widest columns on the sheet.**

```
BEFORE S1   ⚑ was 3% — a SHARE. It shrank with everything else.
AFTER  S1   ⚑ is 72px — FIXED. It keeps its space while the data loses theirs.
            (S1 had to: `Column.label` is a string, so the icon became the word
            `Follow-up`, and at a percentage it wrapped to `Follow-` / `up`.)

→ the narrower the window, the LARGER the share one flag icon takes.
  At a ~550px table that is ~13% for the flag plus 4% for the checkbox:
  a sixth of the sheet is control columns.
```

**Why no measurement caught it:** every width reading in `../research/grid-findings.md` §4.7
and every S1/S2.1 harness ran at 1440×900 or wider, where the loss is invisible. **The defect
only exists below the measured window, so an operator's eye found what the instrument could
not.** Re-measure at ≤1130px before claiming any width is safe.

**NOT FIXED HERE, and it is not S2's.** S2 wires grid powers and changes no width. This is the
first line of the width card (S3), and it joins the same defect family already measured in
Purchasing: `../research/grid-findings.md` §4.8 F71–F73 — three width mechanisms, two
scrollbars, and on four of six tabs **the column that falls off the edge is the one answering
the tab's own question.** Here the column that survives is the one answering nothing.

**🟡 SEEN IN THE SAME PASS, in the drawer, which every current card names DO NOT TOUCH:** the
items table's `PO` and `ITEM` headers render on top of each other (`PIOEM`). Recorded so it is
not lost; it belongs to whoever next opens §4.

### ⚠ THE WIDTH BUDGET MOVED, AND THE CARD'S "SAME WIDTHS" COULD NOT HOLD

The card said *same widths*. **It is arithmetically unsatisfiable and the build measured why**,
so the record is here rather than in a chat:

```
kit/DataTable OWNS the select column at a FIXED 4%   (the page spent 3%)
`Column.label` is a `string`, so ⚑ takes a WORD.
   `Follow-up` measures 54.4px at the th's text-label + the kit's px-2
   → the column is 72px, IN PIXELS                   (the page spent 3%)
────────────────────────────────────────────────────────────────────────
at C14's 1012px reference that is 7.11%, so the two control columns
cost 11.11% where they cost 6%
→ 5.11% MUST come out of the eight.  The only question is WHICH.
```

> ### ⛔ AND THE ⚑ COLUMN IS SIZED IN PIXELS, WHICH ONLY A REAL BROWSER COULD TELL US
>
> **S1 first shipped that column as a percentage — 7.25%, tuned to the 1012px table C14
> measured — and the header WRAPPED the first time the page was opened in Chromium.** At
> 1440×900 with the nav EXPANDED the table is **850px**, and 7.25% of that is 61.6px against a
> word that needs 70.4px. `Follow-up` rendered as "Follow-" over "up".
>
> **All 155 unit tests passed while it wrapped, and they always would have: jsdom has no
> layout engine.** A percentage of a table that changes width cannot protect a word whose width
> is fixed — only a pixel can. The kit already documents the recipe (`Column.width`: *"a string
> = raw CSS width — fixed interior columns … the international recipe"*).
>
> **The rule this leaves behind: a column whose HEADER is the widest thing it will ever hold is
> sized in pixels, not percent.** The unit test now pins `72px` and says why — it cannot catch
> the wrap, it can only hold the pixel that prevents it.
>
> **Measured in Chromium after the fix, both nav states, live dev server:**
> ```
> nav EXPANDED   table  850px   ⚑ 72px, one line   no sideways scroll
> nav COLLAPSED  table 1022px   ⚑ 72px, one line   no sideways scroll
>                Status 134.9 · Order 75.5 · Deadline 151.1 · Stock 54.0 ·
>                PIC 59.4 · Actions 210.5   ← every one of C14's, to the pixel
>                Customer 106.7 · Delivery 116.3   ← the two that pay
> ```
**Answered by measuring in Chromium at the real 1012px, on C14's own worst-case strings,
before and after in the same harness.** Two allocations were built and rejected first:

```
ALL ON `customer`, per C14's own deficit rule   →  123px → 77px,
    and `Tan Ah Kow` truncates.  REJECTED — an ordinary human name is
    not an edge case, and a rule written to absorb 50px does not
    survive being asked for 95px.
EVEN SPLIT customer + delivery                  →  `Tan Ah Kow` still
    loses 5px.  REJECTED — a symmetrical number is not an argument.
1 / 2 · `delivery` pays TWICE `customer`        →  SHIPPED
    customer 123 → 105px  ·  delivery 150 → 114px
    Actions · Deadline · Status · Order · Stock · PIC keep C14's
    width TO THE DIGIT, and the budget still lands on the whole table.
```
**`delivery` pays the larger share because it carries the least, and this module already ruled
why:** §3's frozen rule is that *"the `Delivery` cell never repeats the sentence `Actions`
already carries"* — the row says what to DO about missing logistics one column to the right,
every time — and C14 records this column's live exposure to its sizing string as **zero of 65
orders**. A customer's name is read on every row and nothing else on the row says it.

**C14's reason for not squeezing `delivery` was a hazard the kit REMOVES** — *"neither date
line carries `truncate`, so under-sizing this column does not ellipsise, it OVERFLOWS into
PIC."* The kit clips every cell, so nothing can bleed into PIC; all three of that cell's lines
now carry `truncate` + a `title`, so the clip shows an ellipsis instead of half a glyph.

**AND THE KIT'S UNIFORM `px-2` COSTS EVERY COLUMN 4px OF CONTENT BOX.** The page's cells padded
8–12px each. Measured deltas, same strings, before → after:
```
Actions   −135 / −78 / −78  →  IDENTICAL.  The column is 208.5px in both.
Status    −19 → −24   Order −34 → −43   Deadline −8/−5/−18 → −12/−9/−22
Stock       0 → −2    (`ETA —`, and it ellipsises)
Customer  −85 → −108  (the deficit; the name is in the title + drawer + search)
```
**Every one of those cells already truncated before S1** except `Stock`, and the MASTER already
marks the residual ACCEPTED. **`Actions` — the one thing on the row a human acts on — is
untouched**, which is what the card asked for and what was verified first.

> 🟡 **REPORTED, NOT FIXED — and the next card that re-tabulates this page starts here.**
>
> **① A 15px flag icon now occupies 73px, because its HEADER needs the word.** `Follow-up` is
> the widest thing that column will ever hold and it is in the HEAD, not the data — the cell is
> one tooltipped icon whose colour is the whole state. 7.25% is more than `Stock` (5.28) or
> `PIC` (5.81) get, on a table C14 measured **50px SHORT of its own content**. Either the kit
> learns an icon header (`Column.label` would have to stop being a `string`, which reaches
> three FROZEN pages) or the flag stops being a column. **S1 does not decide it** — the
> migration was approved with the word, and a build card does not reopen an approved rule.
>
> **② `Deadline` is clipped and deliberately has NO `truncate`.** S1 added one and took it back
> out: the ellipsis reserves its own width, so `Wed, 22 Jul 2` became `Wed, 22 Ju…` and the
> operator lost the MONTH to gain a signal they could already see. A date is read left to right
> and its tail is the year. **Re-measure before reaching for that again.**
>
> **③ `Actions` still truncates on every row**, exactly as before. The MASTER marks it ACCEPTED
> on an arithmetic that assumed all eight columns must be visible at once, and **a frozen
> identity gutter would change the assumption.** Still open, still not this card's.

### ONE KIT CHANGE, AND IT WAS A DEFECT REPAIR

Card 01 mapped 28 capabilities and found nothing missing. **It missed one, and the build
found it:** `selection` names the select-all box but had no word for a ROW's box — that name
was built from `rowId`. Orders keys its rows by the database uuid, as every write on the page
does, so the migration would have had a screen reader announce `Select 0f3a…` on all thirty
rows and would have LOST the operator's own name for the row.

`selection.rowLabel?: (row) => string` is now an optional prop, passed here as
`Select SO-1221`. **Optional is the kit's own rule for exactly this reason** — *"a changed
signature reaches a frozen page; a new optional prop cannot"* — and the three pages that pass
nothing emit byte-identical markup. **Card 01's verdict stands: zero ENGINE changes. This is a
missing word, and the kit's own §10.1 says a word is never the kit's to supply.**

# ▶︎ S2 · APPROVED TO BUILD 2026-08-08 — wire the powers S1 made reachable

> **S1 was INFRASTRUCTURE. It replaced the table renderer and deliberately wired nothing.**
> S2 is IMPLEMENTATION, not another research card. **Do NOT create a new Orders page** — keep
> amending `OperationOrdersControl.tsx`, which is where the business lives.

```text
BUILD CARD · S2 · connect the grid powers.   git pull first.
READ ONLY   CLAUDE.md  +  this §3.   Card 01 already returned READY.

ONE CAPABILITY PER COMMIT, IN THIS ORDER. Never one huge PR.
   S2.0  Make main GREEN         → ✅ SHIPPED 2026-08-08, recorded below
   S2.1  Header sorting          → ✅ SHIPPED 2026-08-08, recorded below
   S2.2  Header filter dropdowns → ✅ SHIPPED 2026-08-08, recorded below
   S2.3  Footer totals           → ✅ SHIPPED 2026-08-08, recorded below
   S2.4  Grouping                → ⛔ REFUSED 2026-08-08, recorded below
   S2.5  Expansion               → ✅ SHIPPED 2026-08-08, recorded below

S2 IS CLOSED. All five capabilities are answered — three wired, one refused,
one shipped once the width card paid for it.

COPY 2990's behaviour. Do NOT redesign any of them.
   2990s/apps/backend/src/components/DataGrid.tsx  (+ MfgSalesOrdersList.tsx)

DO NOT TOUCH   Queues · business rules · Actions · the drawer · permissions · API.
               Only rendering behaviour INSIDE the grid changes.
               Everything outside the grid stays OperationOrdersControl's.

IF A CAPABILITY CANNOT BE COPIED FROM 2990 — STOP AND REPORT.
Do not invent a replacement without approval.
```

**TWO CONFLICTS ARE ALREADY MEASURED. They are reported here so the build does not discover
them at the keyboard.**

**🔴 S2.3 · 2990 HAS NO FOOTER TOTALS. Nothing to copy.** Verified first-hand 2026-08-08:
`tfoot` · `totalRow` · `footerTotal` · `sumRow` return **two hits in 1,551 lines and both are
`totalRows`, a GROUP's row count** (`DataGrid.tsx:761-763`), not a totals strip. The source for
S2.3 is therefore **Carres' own kit** (`DataTable.totals`, D0.5d power 4) **and To Order's live
usage of it** — not 2990. **That is a source change, not an invention, so it needs no approval;
but the card may not claim it copied 2990.**

**🟡 S2.4 · GROUPING REORDERS ROWS, AND ROW ORDER IS FROZEN.** §2.3 rules the order is *risk to
the promise* — `compareBySlack` — and the kit emits a group header whenever the key CHANGES
from the row above, so **grouping and the frozen order cannot both hold.** Purchasing hit this
exact wall and its answer is on record (`../purchasing/MASTER.md` §3: re-cluster after every
sort so an order's items stay together). **Grouping an Orders row by anything is a BUSINESS
question — what an operator may be allowed to reorder away from risk — so S2.4 STOPS and asks
before it builds.**

> ### ⛔ S2.4 IS REFUSED, 2026-08-08 — and NO new ruling was needed to refuse it
>
> **§2.3 already answers this, and it is already frozen.** The card was right to stop; it was
> wrong that a decision was owed. Grouping is not a new question awaiting approval — it is a
> request to REVERSE a frozen rule, and **nobody has offered a reason to.**
>
> ```
> §3  MISSION      "ordered by risk to the customer's promise"
> §2.3 FROZEN      primary = risk · secondary = the promised date · tertiary = value
>                  "A large order weeks away never outranks a small one going out tomorrow."
>
> Grouping puts whatever sorts first at the top. The most urgent order sits
> wherever its group landed. That is the ONE thing this page exists to prevent.
> ```
>
> **AND THE PAGE ALREADY HAS WHAT GROUPING BUYS.** The facet rail is nine groups —
> `QUEUES · DELIVERY · TEAM · DEADLINE · LOGISTICS · SUPPLIER · REGION · CATEGORY · FIX DATA` —
> and a click filters to one. S2.2 added four header ▼ on top. **Grouping would be a tenth door
> onto facts that already have one, which is the duplication §3's own frozen rule bans.**
>
> **WHY 2990 HAS IT AND WE DO NOT — the standing rule, applied.** 2990's Sales Order list has
> **no facet rail and no action ladder** (§2 F22: *"no owner, queue or next-action concept
> anywhere in the 1,669 lines"*). It groups because grouping is the only way to find anything
> in a flat register. **We are not missing its power; we already solved the problem it solves,
> better. Copying it would be copying the ASSUMPTION.**
>
> **What would REOPEN it:** an operator observed doing a job the rail cannot do — needing every
> logistics company on screen AT ONCE rather than one at a time. **That is an observation of a
> person, not an argument about a grid**, and none exists. The owner may reopen §2.3 at any
> time; nothing here asks them to.
>
> **S2.4 is CLOSED. Go straight to S2.5 · Expansion.**

**SORTING'S DIVISION OF LABOUR DIFFERS AND THAT IS NOT A DEFECT.** 2990 sorts INSIDE its grid
(`sortedRows`, `col.sortFn`, `DataGrid.tsx:685-689`); Carres' kit states *"The PAGE sorts the
rows; the kit only shows the arrow."* **So S2.1 copies 2990's BEHAVIOUR — asc ⇄ desc ⇄ off —
into the page's own comparator, and does not move sorting into the kit.** The third click
already returns to `null`, which is `compareBySlack`, so §2.3 survives sorting by construction.

**THEN** test → self-review → PR → merge → deploy → verify production **per capability**.
**Do NOT come back for approval on engineering.** The four reasons to interrupt are the
Constitution's, and a truncated cell is not one of them.

### ✅ S2.0 · SHIPPED 2026-08-08 — main is GREEN, and the tests were the ones that were wrong

**231 files · 2,700 tests · 0 failures.** Was 16 failures across 4 suites, reproduced on a
clean `d0cede0c` checkout, so they predate S2 entirely. **Every one was a test asserting UI a
RULING had removed, and no component was touched** — `git status` on the whole card lists four
`.test.tsx` files and nothing else.

```
OperationOrders          7  the drawer's ActionBar buttons
OhanaSofaTab             4  "the Receive button is absent"
OrderCustomerCard        4  "the card has an Edit button"
NiceFutureMattressTab    1  "the row shows the supplier + warehouse"
```

**ONE RULING CAUSED NINE OF THE SIXTEEN.** Jess, 2026-07-11 — *every panel's actions live in
its header ⋮; the redundant inline button is gone.* The drawer's stage actions moved into the ⋮
(`OrderDetailDrawer.tsx:7266-7269`: *"the per-stage 'next step' lives in the ⋮ now — no sentence
row"*) and so did the customer card's Edit. **Test 15 in that same file had already followed the
move a card earlier; the stage tests never did**, which is exactly how a suite rots one ruling at
a time. The words moved with them: `Assign delivery partner` → **`Assign logistics`** ·
`Issue POs` → **`Issue PO`** · `Attach DO & mark delivered` → **`Mark delivered`** (from the
action dictionary, not spelled in the test) · `Transfer to ready (stock on-hand)` →
**`Transfer to ready`**. `Waiting for them to push it to operation` greps **0 times in `src`** —
the sentence row it belonged to was deleted, so that test was reading for a string, not a
behaviour.

**THE OTHER SEVEN WERE THREE MORE RULINGS.** Loo's **Direct-Receive escape hatch** (2026-05-11)
put a `Direct receive →` link on every non-terminal state, so *"the receive testid is absent"*
became false **and correct** — the receive RPC only requires `status='open'`, so operation can
legitimately receive whenever the DO arrives via the supplier. Loo's **row redesign C+D**
(2026-05-18) dropped the Supplier column (*"redundant per supplier tab"*) and the Warehouse
column (*"only 1 WH currently, zero info"*).

**NOTHING WAS DELETED TO GO GREEN — THE ASSERTIONS WERE INVERTED OR RE-AIMED.** A deleted
assertion lets the removed thing quietly come back; an inverted one fails the day it does and
names the ruling that would have to be reopened first. The three tests guarding real
`update_order` behaviour — PATCH only the changed field · a too-short name is refused · a no-op
Save just closes — were **kept exactly as written** and simply enter through the door that
exists (`startEditRef`, which IS the ⋮'s handle). **Three control cases were added** so the new
assertions cannot pass vacuously: a completed order offers no Abandon, a delivered partner does
offer the primary check-in, and the supplier name is asserted ABSENT rather than not-asserted.

> ### 🔴 AND THE CARD FOUND SOMETHING THAT IS NOT A TEST PROBLEM — **D9**
>
> Four of these tests could not reach the branch they named **no matter what stock the fixture
> declared**, and the reason is a live rule: `lineCategory()` reads `SOFA-NORD-3S` as an
> **accessory**, and §7 rules that accessories never block a delivery. So the line reported
> `1/1 ready` on **zero units**, `allReceived` went true, and the drawer's ladder answered
> `ready` — *goods secured* — for an order with no goods. **In a test that wasted a day; in
> production that is an order told it can be delivered.** Filed as **D9 🔴** with its live
> exposure named as the open question. **Not fixed by S2.0** — it reaches Stock and Purchasing,
> and that card's mandate was the tests. **It is fixed now; the two blocks below are the
> measurement and the build.**
>
> ### 🔴🔴 THE OPEN QUESTION IS ANSWERED. D9 IS LIVE, AND IT IS 1 IN 6 ORDERS.
> **Measured on production 2026-08-08** by replaying `lineCategory()`'s exact branches in SQL
> over every line of every non-cancelled order:
> ```
> live orders                                              77
> orders touching a MISREAD sku                            17
> orders whose EVERY line classifies as `acc`              12   ← 16% of the register
> misread lines                                            36
> ```
> **Those twelve orders can never fail a stock check.** Every line reads as an accessory, §7
> says an accessory never blocks delivery, so the ladder answers *goods secured* without ever
> asking the warehouse. **The build chat's guess that canonical SKUs are safe was right and
> beside the point — the damage is in the free-text ones, and they are the majority of the
> sofa book.**
>
> **What is being misread, verbatim from production:**
> ```
> SOFA MODULES read as accessories — 10 skus
>   5539-1A(LHF) · 5539-1B(LHF) · 5539-2A(RHF) · 5539-2B(LHF) · 5539-CNR ·
>   5539-L(RHF) · 5539-STOOL · LYYAR-1A(LHF) · LYYAR-1A(RHF) · TELLUC-1S
>   (LHF/RHF = left/right hand facing · CNR = corner. These are the SAME
>    strings Purchasing prints on live POs — PO-2031 carries `5539-2A(RHF)`.)
>
> MATTRESS-SHAPED read as accessories — 3 skus
>   M1201F-K · N1001S-Q · GRT-MATTRESS-15Y
>   `M1401F-K` IS classified mattress because the list holds `m140`.
>   `M1201F-K` is one digit away and falls through. One product family,
>   two answers.
> ```
> **THE CAUSE IS THE SHAPE OF THE RULE, NOT A MISSING ENTRY.** `lineCategory()` ends in
> `return "acc"` — an unknown SKU is silently declared an accessory, and an accessory is
> declared safe. **The default is the most dangerous of the four answers.** Adding `5539` and
> `lyyar` to the keyword list fixes today's twelve orders and rebuilds the trap for the next
> model Ohana names. **D9 had to decide what an UNRECOGNISED sku is allowed to claim** — and
> *"it does not block delivery"* could not be it. **It now claims nothing.**
>
> **Bounded honestly:** `CLAUDE.md` §6 rules every live row is TEST data, so 12/77 is evidence
> about the CODE, never about business volume. **It is not evidence about severity, which is
> the same at any volume.** Re-run the query at go-live.
>
> ## ✅ D9 · SHIPPED 2026-08-08 — an unrecognised SKU no longer claims it is safe to deliver
>
> **Live on `a7daf937`** — web bundle `index-CTbZKTLN.js` across all four canonicals, Worker
> version `fa58a642`. **The Worker was owed even though D9 changed no `apps/api` file**:
> `order-control.ts` imports `bookingConfirmGate`, and the gate's answer moved. Deploy proof in
> [`ENGINEERING.md`](../ENGINEERING.md) §9.
>
> **The headline number, re-measured before the build and again after it:**
> ```
>                                                    before      after
> live orders                                            77         77
> orders that could NEVER fail a stock check             20   →       0
> lines answering `acc` because nothing recognised them  45   →       0
> lines re-classified into anything OTHER than unknown         →      0
> ```
> **The last row is the one that says the fix is safe.** Not one line was promoted into a new
> category. Everything the rule already recognised answers exactly what it answered yesterday;
> the ONLY thing that changed is that a line nothing recognised stopped calling itself an
> accessory. The card's own 77 / 17 / 12 / 36 replicated to the digit — the counts were re-run,
> not inherited.
>
> ### THE FIX IS A SHAPE, NOT A KEYWORD
> `5539` and `lyyar` were deliberately **not** added. Adding them clears twelve orders and
> rebuilds the same trap for the next model Ohana names — and the classifier mirrors the
> server's `resolve_demand_category` (0148) verbatim, so a keyword may not move on one side
> alone. The defect was never a missing entry. It was **one word carrying two facts**: `acc`
> meant both *"this is an accessory"* and *"I do not recognise this"*, and §7 rules the first
> one safe.
>
> ```
> lineClass(sku)   mattress · bedframe · sofa · acc · UNKNOWN
>                  `acc` is now EARNED by an accessory word. Nothing reaches it
>                  by elimination. The fallthrough is `unknown`, which is
>                  §2.5's third state — it raises nothing and claims nothing.
> ```
>
> **Where the third state actually bites, because a type nobody reads is not a fix:**
> - `lineReadiness` — the `acc ⇒ always reserved` shortcut is now spent only on a RECOGNISED
>   accessory. `unknown` is checked **last**, so it yields to every piece of real evidence
>   (units reserved to the SO · free matching stock · an open PO) and only ever replaces the
>   bare guess. It is deliberately **not** `no_po` — *"nobody ordered it"* is a claim about a
>   thing you can name, and the action here is to say what the line is, not to raise a PO.
> - `bookingConfirmGate` — a groupless line used to be walked past, and an unrecognised line
>   WAS a groupless line. It now collects `unknownSkus`, `goodsReady` goes false while any
>   survive, and they are repeated into `notReadySkus` so the 422 an operator already reads
>   names them instead of going silent. **A fully-reserved bed set is held back by one
>   unplaceable line riding along**, and `splitAvailable` goes false — there is no honest
>   answer to *"which trip does this go on"* for a thing nobody can classify.
> - `importAccessoryKind` — an unrecognised SKU is no longer forecast as a container of pillows.
>
> **Three ownership facts kept the blast radius honest.** `deliveryGroupOf` still returns `null`
> for both a pillow and an unknown line, so `null` now means two different things — the module
> exports `isOutsideTheTrip` and `isUnknownGood` to tell them apart, and a bare `null` may never
> again be read as "harmless". `lineCategory` was NOT widened: two screens group their rows by
> it, and both are files this card was forbidden to touch, so it survives as a documented
> three-answer VIEW of `lineClass` that folds `unknown` into `acc`. Every SAFETY reader was moved
> to `lineClass`.
>
> **What that fold still costs, stated rather than hidden:** an unrecognised sofa module still
> prints under the `Accessory` header in the drawer and in the list's items chip. **The label is
> still wrong. The claim is not** — nothing reachable from that fold can call goods ready.
>
> ### 🟡 THE TWO FOLLOW-UPS THIS CARD REFUSED TO FAKE
> 1. **Delete `lineCategory`.** Move `OperationOrdersControl.tsx:1542` and the drawer's
>    `groupCatOf` (`OrderDetailDrawer.tsx:3506`) onto `lineClass`, give `unknown` its own header
>    and its own pill word. Today an unknown line renders `No PO` — true, but not the sentence
>    the operator needs. **Blocked only by file ownership, not by design.**
> 2. **Name the sixteen SKUs** — 10 Ohana sofa modules, 3 mattress-shaped, and the rest. This is
>    a Purchasing/Stock card, not an Orders one: the keyword list and migration 0148 must move
>    together, and until they do those lines correctly read `unknown` rather than incorrectly
>    reading safe. **`M1401F-K` classifies and `M1201F-K` does not — one product family, one
>    digit, two answers**, and that is the argument for a catalog lookup instead of a longer
>    regex.
>
> **PROPOSAL, NOT LAW — and its falsifier.** *An unrecognised good must block, while unknown
> MONEY does not* (§8: "unknown warns, never blocks"). The asymmetry is deliberate: unknown money
> is a number nobody entered, and holding a customer's goods over our own missing data entry
> punishes the customer for our gap. An unknown good is a physical object that has to be on the
> truck. **This is overturned the day an operator is blocked on a line that turns out to be a
> genuine accessory** — the observable event is an order stuck at `unknown` whose line, once
> named, classifies as `acc`. Follow-up 2 is what closes that, and `Leg 4"` (1 live line) is the
> candidate to watch.

### ✅ S2.1 · SHIPPED 2026-08-08 — the operator sorts, and the third click gives the risk order back

**Eight of the nine columns sort. The cycle is 2990's** — `asc ⇄ desc ⇄ OFF`, and **`OFF` is not
"no sort", it is `compareBySlack`**, so §2.3's frozen row order is one click away and is never
something an operator has to rebuild by hand. **The sort runs on `visible`, never on the 30
rendered rows** — sorting a window shuffles the rows already on screen and silently claims to
have ordered 65; a test pins it with the smallest value deliberately placed outside the window.

**The division of labour is Carres', not 2990's, and the card said so before the build.** 2990
sorts inside its grid; `kit/DataTable` rules *"the PAGE sorts the rows; the kit only shows the
arrow"*. So **2990's COMPARATOR** (`DataGrid.tsx:689-699` — numeric when both sides are numbers,
`localeCompare` otherwise, **blanks LAST in both directions**) lives in the page, one sort value
per column, and **nothing about sorting moved into the kit.** The default order is applied first
and `Array.prototype.sort` is stable, so **`compareBySlack` survives inside every tie.**

**THREE RULES, and every column obeys one:**
```
a WORD   sorts A → Z          Order · Customer · PIC · Actions
a STATE  sorts WORST FIRST    Status · Deadline · Stock · Delivery — so the FIRST
                              click never buries the work at the bottom
a BLANK  sorts LAST in BOTH directions — Excel's rule, and 2990 spells it too
                              (`(a || '~')`, `:682`). Without it, ascending
                              `Deadline` opens on every undated order there is.
```
**A rank is never typed twice:** the stage rank IS `TABS`, the stock rank IS `STOCK_BUCKETS`
(Law D — a derived fact has ONE arithmetic). **A TBD date sorts with the blanks**, because it is
no date, not a late one.

### ✅ S2.5 · SHIPPED 2026-08-08 — the expansion, and the label was a different column than the card thought

**The list can now answer *what did they buy* without losing itself.** The drawer *"renders IN
PLACE of the list, not as an overlay"*, and the Items column was removed from this table
entirely (`itemRollup` survives only in the CSV/print export) — so until this card there was
**no answer to R4 on this screen at all**. Expand is the one grid power that buys something the
drawer structurally cannot.

**IT COST NO BUSINESS COLUMN ANYTHING, AND THAT IS THE WHOLE REASON IT COULD RUN.** #692 blocked
it on a number: the chevron is a third gutter at **3%** of a percentage-sized table, −24 to −28px
taken off the eight business columns with `Actions` worst. S3.1 made every column a measured
PIXEL, where the kit fixes that gutter at a flat **42px**; S3.2 freed exactly **42px** off the ⚑.
**Measured in Chromium at 1130px — Loo's own regression width — after the change:**

```
expand      42.0    select    32.0    ⚑ Follow-up  30.0
Status     139.0    Order     87.0    Customer    189.0    Deadline  154.0
Stock       54.0    Delivery 160.0    PIC          58.0    Actions   331.0
                                              table 1276px in a 1130px viewport → scrolls
```

**Every business width is byte-identical to S3.3's.** The width test asserts the gutter and the
eight together, so the trade cannot be silently un-paid later.

### ⭐ THE OPEN ITEM: `variant` WAS THE WRONG COLUMN, AND `description` WAS ALREADY ON THE WIRE

**#692 flagged one thing to settle first — `order_lines` carries `{ sku, qty, unit_price }` with
no description, R4 requires *"human words, not codes"*, and it named the catalog's `variant` as
the human label. Measured on production, `variant` carries no human word at all.** It is a SIZE
or a MODULE CODE:

```
sku            variant     product_skus.description
B1201S-K       King        Mattress B1201S 183X190CM
CODY-Q         Queen       Bedframe Cody 152X190CM
5539-CNR       CNR         Sofa Booqit CNR
5539-2A(RHF)   2A(RHF)     Sofa Booqit 2A(RHF)
```

**`description` is the label.** 209/209 filled, equal to neither the sku nor `name + variant` on
any row, and the only field carrying R4's three parts at once — the noun (*what it is*), the
model, and the spec (*the physical size*). **This is S3.3's lesson a second time: the method was
right and the column was wrong.** C14 measured the wrong string; #692 named the wrong field.

**It cost no fetch, no route and no migration.** The API already generates it for bed sizes and
the catalog admin may type it (`catalog.ts:754`); it already rides `GET /api/catalog` through
`productSkuFromRow`; and this page **already** called `useCatalog()` for the SUPPLIER facet. The
whole change is three fields on a map that existed.

### THE FALLBACK IS A WHOLE POPULATION, NOT AN EDGE — AND IT IS NOT A DEGRADATION

**Measured 2026-08-08 over 184 live lines. The split is by SOURCE, not by chance:**

```
source        orders   lines   matched a catalog row
autocount         37      94     0      ← none. not "some".
native (POS)      32      82    81
rental             8       8     8
```

**Zero of 94.** A fallback that shrugged would blank half the list. It does not have to:
**the AutoCount "SKU" IS free text a human typed** — `Breeze FirmCare-B1201F-Q` · `Essential
Memory Pillow(L)` · `Mattress Disposal` · `No Lift Per Floor Charge` — and on that population it
is frequently MORE human than a catalog label would be. **So it is printed verbatim, and the
card's instruction *"do not invent a name"* is obeyed literally**: nothing is composed out of
`lineClass` + `lineSize` to dress a line the record cannot name. When nothing is known, the
string that IS there is what is shown.

> **FALSIFIER, and it already has one instance.** A NATIVE line whose sku has no catalog row
> prints a bare code with no human word in it. Live today: **1 of 82** — `M1201F-K`, and no
> `M1201F%` sku exists at all, so it is a deleted-catalog artefact of the trial data §6 throws
> away at go-live. **If a second appears from the POS path, the fallback stops being cosmetic
> and `order_lines` must store the description AT SALE** — a line should not be renamed by a
> later catalog edit anyway.

### WHAT WAS COPIED FROM 2990, AND THE THREE THINGS THAT WERE NOT

**The SHAPE is 2990's** — the expand is the record's line items, every caller, no exceptions
(`MfgSalesOrdersList.tsx:574`). Three of its parts were left behind, each for a stated reason:

| 2990 has | Carres does not | Why |
|---|---|---|
| `UNIT COST · LINE COST · MARGIN` | — | §4 **R5: never cost, never margin.** A test asserts no money word reaches the panel. |
| a fetch, with loading + error states | — | `order_lines` is already embedded in the list response the row was drawn from. **A state that cannot occur does not get a branch.** |
| a full grid — sort, group, resize, persisted layout | — | Measured: **77 orders hold 1–8 lines, median 2**; only 3 carry more than five. A configurable grid over two rows is furniture, and F61 forbids persisting a layout. |

**Nor does it carry stock, PO or GRN state.** R4 *"proves nothing"*; the row's own `Stock` and
`Actions` cells already answer that, and a second home for one fact is ownership Law C.

**No de-duplication and no rollup.** Two lines of the same SKU is what AutoCount booked (one live
order carries `Essential Memory Pillow(L)` twice) and merging them would show a record that does
not exist — so the panel keys by INDEX, not by sku. `itemTags` stays where it is: it answers
*what kind of goods* in one line for the CSV and **cannot** answer *which mattress*, which is the
question R4 opens on.

**The control's word is `Show items in SO-1221`** — the operator's own name for the row, the same
reason `selection.rowLabel` exists. `aria-expanded` carries open/closed, so the word never flips.
An order with no lines gets **no control at all**, which is the kit's own rule rather than a dead
chevron. Nothing is remembered across a remount (§0.4).

> 🟡 **FOUND IN PASSING, NOT FIXED HERE — the drawer's Items panel keys its rows by `l.sku`**
> (`OrderDetailDrawer.tsx:3327`), and a sku is NOT unique within an order. Two real lines collapse
> to one React child on exactly the live order above. **The drawer is DO-NOT-TOUCH for every S2
> card**, so it is recorded rather than taken; it is one word (`key={i}`) whenever a card owns
> that file.

### SALES ORDERS STATUS FOOTER — APPROVED / LOCKED (Loo, 2026-08-11)

Sales Orders uses the Register Template's one rendered 32px fixed status footer inside the table
frame. It combines orientation and the page-owned business summary in one sentence; there is no
second count strip. Its three states are:

```
RESTING    75 orders · RM 48,101.50 outstanding · 12 not priced
FILTERED   2 of 75 orders · RM 1,680.00 outstanding · 0 not priced
SELECTED   2 selected orders · RM 480.00 selected outstanding · 0 not priced
```

The figures are shapes, not fixture values. Resting and filtered money closes over the whole
current filtered list, never the virtualised/rendered window, so scrolling cannot change the
answer. Selected money closes over the selected Sales Orders. `orderMoney` unknown remains
`not priced`, never RM 0; the caveat stays explicit even when its count is zero. `fmtMoney`
remains the single currency formatter.

The footer is one line and does not wrap or own horizontal scroll. The table frame preserves the
Register Template's 8px bottom gap outside the footer. Rows remain consecutive while more results
exist; genuine empty data space appears only when the complete result set is shorter than the
viewport. The footer never contains Reset layout or any action.

### ✅ S2.2 · SHIPPED 2026-08-08 — the header ▼, on the four columns where it is a DOOR and not a second home

**FOUR columns filter from their header. Four deliberately do not, and that split is this
module's own frozen rule doing its job**, not a shortcut:

> **Nothing on the list says the same thing twice.** … `Late` has exactly ONE home
> (the QUEUES rail).

2990 puts a funnel on **every** column (`DataGrid.tsx:342-345`, Commander 2026-05-29 —
*"没有 drop-down 菜单让我去做选择"*), and the kit already renders the popover Jess approved on
2026-08-01. What could not be copied wholesale is WHICH columns, because **almost every column
here already has a rail facet.** So the test is not *does 2990 have a ▼* — it is **does this ▼
create a second FILTER, or a second DOOR onto the one that exists**:

```
order      no rail facet             →  the ▼ owns its own state      WIRED
customer   no rail facet             →  the ▼ owns its own state      WIRED
deadline   DEADLINE   Set<DueBucket> →  the ▼ WRITES THE RAIL'S SET   WIRED
delivery   LOGISTICS  Set<string>    →  the ▼ WRITES THE RAIL'S SET   WIRED
──────────────────────────────────────────────────────────────────────────
dots       the stage TABS own it     →  a THIRD home for the stage    NOT WIRED
stock      stockFilter  — SINGLE-select
pic        staffFilter  — SINGLE-select
next       nextFilter   — SINGLE-select                               NOT WIRED
```

**`Deadline` and `Delivery` do not keep a set of their own.** Ticking `Due ≤3d` in the header
is the same act as clicking it in the rail; clearing either clears both. **One truth, two
doors** — the architecture's Law C is about two RECORDS, not two surfaces onto one. A test
asserts it **in both directions**, which is the only way to tell that apart from two states
that merely agree today.

**THE CASCADE IS EXCEL'S, AND TO ORDER ALREADY SHIPPED IT.** Each ▼ lists the values that
survive every OTHER narrowing, so an option a menu offers is an option that can return a row.
**With one correction the rule needs:** a column's ▼ is computed with **its own filter LIFTED**.
Filter it by itself and ticking one value makes every other value vanish — no way back except
Clear. Pinned by its own test.

> ### ⛔ THE LAST THREE ARE A CARD BOUNDARY, NOT A JUDGEMENT
>
> `stockFilter` · `staffFilter` · `nextFilter` are `T | null` — clicking a second PIC in the
> rail REPLACES the first. The kit's ▼ is a multi-select checklist, so wiring it to those three
> means **widening them to sets, and that changes what the RAIL does.** The S2 card is explicit:
> *"DO NOT TOUCH Queues … Only rendering behaviour INSIDE the grid changes."* Widening a rail
> facet from single to multi-select is not rendering behaviour inside the grid — and three of
> the four are QUEUES rows by name.
>
> **Whether an operator may hold two PICs or two stock states at once is a real question with a
> real answer, and it belongs to the card that owns the rail** — not to a grid-wiring card that
> would answer it as a side effect.

**MEASURED IN CHROMIUM AT FOUR WIDTHS, and the fourth is there because of `8340b0f0`** — the
S1 regression Loo caught at ~1130px, whose lesson was *"re-measure at ≤1130px before calling any
width safe."* The ▼ button is **24px**. The header row stays **40px** and every label stays on
**one line** at all four:

```
table width   1022 (nav collapsed)   890 (~1130px viewport)   850 (nav expanded)   700
order            fits, 3.4 spare        +7.0 into padding      +10.2  ▼ 2px clipped   +22.2 ✂
customer         fits, 13.1 spare       +1.7 into padding      +6.2   fits inside     +23.0 ✂
deadline         fits, 62.6 spare       fits                   fits                   fits
delivery         fits, 30.8 spare       fits                   fits                   +8.6  ✂
```

**At the width Loo actually reported the ▼ fits** — the spill at 890px is into the `th`'s own
8px padding, not past its border. `Order` is the tightest column and the first that would lose
its ▼ if anything else joined the header.

> 🟡 **REPORTED, NOT FIXED — below ~800px the `Order` ▼ is clipped by its neighbour.** Same
> class as S2.1's `Stock` arrow: the label stays whole, the control is what gets overpainted.
> **It is not fixed here because the fix is a WIDTH**, and `8340b0f0` already rules widths out
> of S2 (*"S2 wires grid powers and changes no width"*). It joins that card's list.

### ⛔ ⚑ `Follow-up` DOES NOT SORT, AND ONLY A REAL BROWSER COULD SAY SO

**Measured in Chromium, both nav states, with the arrow actually in the DOM** — a sortable
header renders its chevron only on hover or once sorted, so measuring the resting header proves
nothing. The harness renders the real `kit/DataTable` at the two live table widths and
reproduces C14's columns to the digit at 1022px.

```
column      content box        label      verdict
            850 / 1022 px    + arrow
Follow-up    56.0   56.6       68.4     WRAPS "Follow-" / "up" — at BOTH widths
Stock        28.1   37.9       46.0     arrow 17.9 / 8.1 past the content box
PIC          32.5   43.3       34.0     0.2–1.6 over at 850, absorbed by the padding
Order        45.8   59.4       46.0     — and both stay on ONE line
Status · Customer · Deadline · Delivery · Actions   fit at both widths
```

**`Follow-up` is the one label on this table with a HYPHEN, and a hyphen is a break
opportunity** — which is why being over the content box is not on its own the test. `Stock`,
`PIC` and `Order` are all over it at 850px and every one stays on one line: a single word with
no break opportunity can only overflow. **S1 shipped that wrap once and pinned 72px to stop it;
sorting the column would hand back the pixel S1 paid for.** Nothing is lost — the QUEUES rail
already carries `Follow-up` and `For manager review` as FILTERS, and **a filter beats a sort for
*show me my flags*: it removes the other rows instead of stacking them underneath.**

> 🟡 **REPORTED, NOT FIXED — `Stock` loses its arrow at ONE of the two widths.** With the nav
> EXPANDED the arrow runs 9.9px past the column's border and `Delivery`'s header background
> paints over it; with the nav COLLAPSED it lands flush against the rule, tight but whole.
> **Kept sortable on purpose:** the rows visibly reorder and `aria-sort` is correct for a screen
> reader, and the alternative is losing worst-first stock ordering over 9 pixels at one window
> size. There is no cheap width to take them from — C14 sized every column to its CELLS.

**Measured, not asserted:** every design-guard rule is byte-identical to `d0cede0c` with and
without this change — **no guard rule rose.** `tsc` clean, `v4-guard` clean, the page's suite
**165 passing**.

> 🔴 **AND THE WEB SUITE WAS ALREADY RED BEFORE THIS CARD OPENED.** 16 failures across
> `OperationOrders.test.tsx` (7) · `OhanaSofaTab` (4) · `NiceFutureMattressTab` (1) ·
> `OrderCustomerCard` (4), **reproduced on a clean `d0cede0c` checkout — identical set, identical
> count.** They are stale tests asserting UI their components no longer render (`OrderCustomerCard`
> looks for an `Edit` button on a card that is now read-only rows, which may be §4's *"the right
> panel does not edit"* landing correctly and the test never following). **Not fixed here** —
> the S2 card names the drawer and business rules as DO NOT TOUCH, and deciding which side is
> out of date is a card, not a line. **A red suite on main means every future card starts unable
> to tell its own failures from the inherited ones.**

### API + DATA
`GET /api/operation/orders` is the single source of stage derivation — the control table is the
kanban-as-table, so stage logic lives in one place. `ops_order_control` carries the operational
columns. **Cancelled orders are excluded server-side**, so `All` means every LIVE order.

### FROZEN RULES
- **The AutoCount archive is excluded from WORK, never hidden from the record.** `liveScope`
  drops `source_system='autocount'` from every queue, group and tile, and a facet click drops
  them from the table — but with NO facet engaged they stay visible, openable and searchable.
  **A facet may never print a number its own click cannot produce.**
- **Nothing on the list says the same thing twice.** The `Delivery` cell never repeats the
  sentence `Actions` already carries; `Late` has exactly ONE home (the QUEUES rail);
  a LOGISTICS row counting zero is not rendered. A current staff member with zero work remains
  visible because a person on the roster is not a filter statistic; a departed staff member does not.
- **Every money figure is `fmtMoney` from `packages/shared/src/money-format.ts`.** One spelling,
  asserted by identity, never by two implementations agreeing.
- **The stage pill and the dots sit side by side.** The pill says WHERE the order is; the dots
  say WHICH PART has trouble.

---

# §4 · The order drawer

### MISSION
Everything about one order, in the order a human's brain asks for it.

### WORKFLOW — the six questions, and the order is the point

**~80% of openings end at step ②.** Every step must finish its job ALONE, and **three different
people enter at three different steps** — so the six are an order you may ENTER AT ANY POINT,
not a path you must walk.

```
①  Whose order is this? Does it concern me?
②  What do I have to do now?          ← 80% stop here
③  Why?
④  What did they buy?
⑤  Is there a money problem?
⑥  What has happened?
```

**One tension, ruled rather than left to layout:** money is step ⑤ when READING (催钱前先看货)
and the FIRST SECOND when SPEAKING — so the figure travels independently of the step that
explains it.

### THE LAYOUT LAW — L1 to L4, frozen 2026-07-28

**L1 — six REGIONS OF RESPONSIBILITY** (not places). Each carries a contract, and **the
"does NOT answer" half is the load-bearing one**:

**R1 · Identification** — *whose order is this, does it concern me?*
Done when ONE plain sentence carries both halves: whose (customer · the Ref they recognise · the
date we promised) and my role. Fed by identity, the promised date **as identification only,
never as a judgement**, and the outstanding figure as a persistent fact resident here.
**Never judges urgency and never chases.** One exception: a missing building type is handed to
R2 as WORK, because it blocks a booking. No date → *"date not set"*; no prices → **"not priced",
never RM 0.** **Never absent — all three readers enter here.**

**R2 · The work** — *what do I have to do now?*
Done when EVERY open item is listed, each saying what · with whom · by when. Fed by the actions,
the verdict (how late → order and tone) and the DOOR that closes each item, which travels with
it. **It never asks the reader to work out what to do** — the engine computed it, and making a
human re-derive it wastes the computation. **When empty it must SAY SO plainly: silence is a
failure**, because a blank reads as *"I have missed something."* **Never absent.**
**Records do NOT feed this region** — the engine reads the same stored signal and raises the
action itself. **There are ZERO cross-region channels.**

**R3 · Explanation** — *why?*
Done when there are **THREE INDEPENDENT ANSWERS — goods · delivery · money, one line each, and
they may never be merged into one summary.** Fed by commitment ⟷ reality subtracted per track.
**It never tells anybody to do anything**, and it does not lay out evidence — PO numbers, unit
identifiers and working-day arithmetic are the SECOND sentence, not the answer. **A track that
is fine does not explain itself**, and when nothing is wrong on any track **the region does not
draw at all**: a block that says *"nothing is wrong"* spends height to say nothing. Unknown IS
an answer — *"the factory has not given a date."*

**R4 · Contents** — *what did they buy?*
What · how many · which spec, **in human words, not codes.** It proves nothing. **Its normal
state is UNREAD, and that is correct, not failure** — three things trigger it: the customer is
asking · goods must be counted for a PO or a delivery document · R3 did not add up.

**R5 · Money** — *the EXPLANATION half of the money question.*
What was collected · how storage accrued · whether the due date passed · whether a manager
released it. **It does NOT answer the figure itself** — that is a persistent fact resident in
R1, because the SPEAKING order needs it before the READING order arrives. **Never cost, never
margin.** **Half of it cannot be built today**: the payment breakdown reads a ledger with no
reader and can contradict the figure, so until that is fixed it states only what can be computed
exactly.

**R6 · Record** — *what has happened?*
Who · when · what they did, in time order, **with what was said kept verbatim — plus what is
missing.** It records what a PERSON did, never the system's own bookkeeping. **It produces a
SIGNAL and stops**; the engine decides whether that signal is work. Documents have **three**
states: exists · cannot exist yet (**renders nothing**) · should exist by now (says *missing*).
**What is empty does not appear at all.**

**Progress is a VIEW of R2, not a region.**

**Three things are deliberately NOT regions and never may be:** Evidence · Doors · an overall
status.

**L2 — information depth.** Four depths; every region is placed on one; three depth rules cross
regions.

**L3 — states.** **Two states, not five**, and **states are never stored and never reach the
screen.** `Unknown` is an ATTRIBUTE, not a state.

**L4 — the slot contract.** Six slots. **The shell never receives a state.** `DetailShell` has
no `state` prop and never may have — seven constraints are enforced as TYPES, checked by `tsc`,
not by the test runner. **`ProgressSlot` carries no events, actor, timestamp, KPI or actions**,
so *"Progress carries no buttons"* is a type rather than a hope.

**Persistent Facts is RESERVED, not law.** A persistent Outstanding would turn R1 into
Header-Everything, because *"you need it in the first second of a call"* is equally true of four
other facts — convenience is a gradient and gradients do not hold. **It is an independent
concept, not a member of any region**, and its admission test admits no new member today.

**Gap is RESERVED, not built**, with its upgrade trigger written down.

### WHAT IS ON SCREEN TODAY
`apps/web/src/pages/operation/components/OrderDetailDrawer.tsx`, **7,717 lines** ·
***measured 2026-08-06 — read STRUCTURALLY, not line by line***: its tab union, all 44 panel
titles, its two-column shell, every hook it calls and every endpoint it writes were read; the
individual panel bodies were not. **It is the largest file in the web app and nobody has read
it end to end, including this audit.**

**It renders IN PLACE of the list**, not as an overlay — the sidebar and right rail stay.
`‹ n of m ›` steps through the SAME filtered, sorted list the table shows.

```
FULL-WIDTH BAND    save bar (renders nothing until something is edited)
                   the journey strip · the OPEN ACTION LIST with its C6 checklists
                   the Delay-planning FORM — only while the ladder has that action open
                   the operator's own free-text note

LEFT 280px         ① Identity          CustomerIdentityCard
(collapses to 56)  ② Current Action    CallsPanel        — ALWAYS visible, never hidden
                   ③ Current Issues    CurrentIssuesPanel — renders NOTHING when healthy
                   ④ Progress          JourneyCard (the spine)
                   ⑤ the section rail  Loan · Documents · [Cases] · Activity

RIGHT              the selected tab owns the whole column
```

**EIGHT tabs, and FOUR of them live on the SPINE, not the rail** — `items · delivery ·
balance · storage` are spine steps; `loan · documents · cases · activity` are the rail's
utilities. **`Cases` is the only tab that comes and goes**: an order with no case shows
nothing, because a permanent tab reading `0` on every clean order is the empty box the law
forbids.

**Sub-components measured:** `OrderJourneyHeader` 420 · `OrderDocuments` 303 ·
`DelayPlanningPanel` 132 · `BookingSpine` 69 · `CustomerIdentityCard` · `CallsPanel` ·
`CurrentIssuesPanel` · `JourneyCard` · `MoneyCard` · `StorageCard` · `PaymentForm` ·
`BookingBlock` · `PartnerRulesEditor` · `DeliveryPhotoRow` · `ReceiveLineModal` ·
`LoanSofaModal` · `ActionsMenu`.

### WHAT THE DRAWER WRITES — the full list, and it crosses four modules

| Hook | Endpoint | Whose record |
|---|---|---|
| `useSaveOrderControl` | `PUT /operation/orders/:id/control` | Orders |
| `useUpdateOrder` · change requests | `/orders/:id/...` | Orders |
| `useRecordPayment` · `useVoidPayment` | `/operation/orders/:id/payments` | **Payment** |
| `useConfirmBooking` | `/operation/orders/:id/booking/confirm` | **Delivery** |
| `useIssueDeliveryOrder` | `/operation/orders/:id/delivery-order` | **Delivery** |
| `useUploadDeliveryPhoto` · `useDeliveryPhotos` | delivery photos | **Delivery** |
| `useSetPartnerDeliveryRules` | partner rules | **Delivery / carrier config** |
| `/api/ops/stock/release` · reserve picker | stock register | **Stock** |
| `useLoanSofa` | `/operation/orders/:id/loan-sofa` | **Stock** |
| `useRecheckStockMutation` | re-derives readiness | Stock (read) |

> ✅ **D2, 2026-08-06 — the third receiving door is GONE.** `useReceiveLine` and
> `POST /operation/orders/:id/receive-line` are **deleted**, with the modal and its suite.
> It booked units into the stock register and stamped `line_received` **without opening a
> Receiving Session** — no `warehouse_receipts` row, no `receiving_events` entry, and it never
> moved `purchase_order_lines.received_qty`. **That is a second RECORD of one act, not a second
> door onto it.** Measured before removal: **used zero times** (`line_received` empty on all 65
> control rows, 0 units reserved to an SO) while the Receiving Workspace had posted 3 sessions.
> **The route was deleted rather than left unrendered** — Purchasing's own C1 ruling: *a live
> route with no caller is a bypass one curl away.* The received count STAYS on the Items tab as
> a FACT; the hand-over is the PO row's existing `Check in` link.

**The drawer is NOT migrated to `DetailShell`, and that is a RULING, not a gap.** L4 requires a
4-tuple of persistent facts; on the live drawer those four sit in four different blocks, and the
header carries the ruling *"ZERO order data here — the identity lives in the Customer card
below."* Rendering it through the shell would create a facts strip that does not exist —
a visual change, permanent height, and a reversal of a frozen ruling.

### FROZEN RULES
- **The action engine is the ONLY source of actions.** Everything else produces SIGNALS. An
  action born elsewhere has no due, no owner and no measured completion.
- **A Follow-up is NOT an Action**, and the two may never share a list.
- **"Missing" splits in two:** a human can fix it → an action. Nobody can fix it → a fact, and
  a defect. Never a task.
- **The right panel does not edit.** One editing surface per fact.
- **The drawer's action list is built from the SAME call as the row's pill**, so its first row
  IS that pill structurally, not by careful agreement.

---

# §5 · Goods on an order

### MISSION
Know whether the goods this customer is waiting for are secured, and chase the factory when
they are not.

### WORKFLOW

**`Issue PO to {supplier}`** — **defined ONCE, in
[`../purchasing/MASTER.md`](../purchasing/MASTER.md) §3. Orders DISPLAYS it; it never re-states
it.** Task owner: the PO-duty holder.

**`Call {supplier} — confirm ready date`**
- **Trigger** — ready date missing · due for re-confirmation · passed with no goods in · later
  than the customer's date · changed by the supplier.
- **Checklist** — production status · ready date · ready quantity · any delayed item · record
  the latest ready date · record the outcome.
- **Completion** — the latest ready date AND the outcome are recorded.
- **Due** — red once inside the arrival window. **The window and every number in it are owned
  by [`../purchasing/MASTER.md`](../purchasing/MASTER.md) §2.3.**
  `arrival window = customer date − production working days − order-by buffer`.

**Supplier exception** — goods short, damaged or wrong. One shared vocabulary:

```
Receiving Exception Created → Call {supplier} — confirm what happens next
    → Waiting Supplier Reply → Waiting Goods Arrival → Goods Received → Exception Closed
                             ↘ Supplier Cannot Fulfil → Case Owner Decision Required
```

**`Case Owner Decision Required`** is the one action that is never delegated.
**If either outcome pushes the goods past the promised date it does not invent a second customer
conversation — it opens §6 stage 1.**

### FROZEN RULES
- **A held unit is not "on the way."** A damaged unit becomes `on_hold` and stops counting as
  future supply (0299), or the planner keeps believing goods are coming that never will.
- **Orders never re-states a Purchasing number.** Production days, the buffer and the PO days
  have one home.

### 5.1 · ✅ THE LIST SEES PURCHASING'S PURCHASE ORDERS — fixed by D1, 2026-08-06

**"Has anything been ordered?" has TWO sources and the list now reads both**, through ONE
helper (`orderHasPurchaseOrder`) that the Stock cell and the drawer's journey strip share, so
they can never answer it differently again:

```
order_lines.source_po     the AutoCount importer's PO
po_skus                   the SKUs a REAL purchase order covers, linked the drawer's own
                          way — purchase_orders.so OR so_refs[] — batched over the page
```

**What it was before, and why it is written down rather than forgotten.** The only evidence on
the wire was `source_po`, a column **only the AutoCount importer writes**;
`order_supplier_threads`, the other link the list already selected, holds **ZERO rows**.
Measured on production: **19 of 28 live orders were covered by a real purchase order and 0
carried `source_po`**, so **`SO-1206` · `SO-1213` · `SO-1216` · `SO-1257`** showed a red
*"Stock — no PO raised yet"* dot and an **`Issue PO`** instruction over goods Purchasing had
already bought — while the drawer, which read both sources, disagreed with its own list.

**FROZEN RULES this adds**
- **`po_skus` ABSENT is UNKNOWN, never "no PO."** The three-way discipline `photoOnFile` and
  `deliveryOrderIssued` already follow: a browser on a new build against a pre-D1 Worker
  reproduces the pre-D1 answer exactly rather than accusing an order of something it cannot see.
- **An EMPTY `po_skus` array is a real answer** — no purchase order names this order.
- **ONE consolidated purchase order serves EVERY sales order it names.** The consolidated PO is
  the normal case here, so each SO in `so_refs[]` gets the same SKU set.
- **ONE batched query for the whole page, never one per order** — asserted by a test.

**VERIFIED ON PRODUCTION, and the gap is named rather than papered over.** The app serves the
new bundle with its stylesheet applied (computed font **Inter** — the guard against an unstyled
page reporting a clean pass), `po_skus` greps **0 → 1** on downloaded bundles, and the four
orders are still covered at the database: **SO-1206 → PO-2036 · PO-2037 (7 SKUs)** ·
**SO-1213 → PO-2036 (4)** · **SO-1216 → PO-2036 · PO-2037 (7)** · **SO-1257 → PO-2047 (2)**.
**What was NOT verified with eyes: the authenticated Orders screen.** The browser pane holds no
operator session and entering a password is a red line, so those four rows reading differently
rests on the tests, the two negative controls and the bundle greps.

---

# §6 · Delay planning

### MISSION
Decide what to do about a factory slip **before** anyone talks to the customer.

### WORKFLOW — a state machine with a gate

> **The principle: the customer is the LAST to know.** A supplier saying "12 Aug" is not yet a
> delay — we may have the item in ready stock, or another supplier may cover it. **Only when we
> have tried and failed does anyone reach the customer.**

**The word is `Delay planning`. `Recovery` is banned on screen** — staff say *"this order going
to delay"*, and nothing is being recovered yet.

**Stage 1 — Delay planning**
- **Trigger** — the latest supplier ready date **>** the customer's promised date.
- **Owner** — Operations. **The customer is not contacted in this stage.**
- **Checklist** — confirm the supplier's real ready date · check ready stock or another supplier
  · check available dates with logistics · decide the best delivery date · **decide whether the
  customer needs to be told at all.**
- **Completion** — the delay decision is recorded.
- **Due — 2 WORKING DAYS** from the day the supplier's date first overshoots the promise.
  **That day was stored nowhere**, so 0305 stamps `delay_detected_at` + the supplier date it is
  about (`delay_detected_eta`) **with a database TRIGGER** — `line_etas` has three doors, and a
  stamp written by one route is a stamp two doors walk around. Server-owned, so nobody can move
  their own deadline. **Office calendar.** Two days is not slack: Operations must confirm the
  real date, check ready stock, check another supplier and check dates with logistics before
  there is anything worth saying.

**The gate — can we still make the promised date?**

```
YES → continue the original delivery. The customer is never told.
NO  → Call {logistics} / Arrange a new delivery date   (two Work lines, owner ruling 2026-09-13)
```

**Stage 2 — Logistics arranges the customer's new date** (opens only on NO)
- **Owner** — Operations. **The CONVERSATION is logistics'; the ACTION in this portal is ours.**
- **Completion** — a customer-confirmed date AND a time slot are recorded.
- **Due — the SAME WORKING DAY the decision was recorded** (`delay_decision_at`, 0304), not the
  supplier's slip. A Friday-afternoon decision is due that Friday and turns late on Monday.

**Why Operations owns it:** eight logistics companies are in use, **only NETS has a login**, and
the partner portal has no appointment screen. A task owned by "Logistics" would be one nobody
can see or close. It moves to them the day that portal covers appointments.

**Stage 3 — the system records it.** No human step.

### FROZEN RULES
- **THE PROMISED DATE NEVER MOVES.** `orders.delivery_date` stays at what was sold, so every
  late/overdue/on-time figure keeps measuring against it and a delay can never be tidied away.
  **The delay flow must never call `set_order_date`** — that RPC exists to correct a date typed
  wrong at the counter, not to rewrite history. **The route never opens the `orders` table at
  all**, so it is unreachable even by accident, and the panel has no date input.
- **NOT the customer's extension fields.** 0196 caps `extension_count` at 1; writing a
  Carres-caused delay there **silently spends the customer's only extension**, so the day they
  genuinely ask to postpone the portal refuses them for our factory's fault.
- **`delay_decision_eta` earns its column.** A decision is about ONE supplier date; if the
  factory slips again the pair stops matching and Delay planning re-opens by itself. Without it
  one answer would close every future delay on that order.
- **Two clocks, and they never overlap.** Operations gets two days to find out whether there is
  really a delay; the moment it decides there is, the customer hears the same day.

---

# §7 · Delivery on an order

> **The delivery WORKSPACE is [`../delivery/MASTER.md`](../delivery/MASTER.md) and it OWNS the
> delivery ARRANGEMENT** (owner ruling 2026-08-24): the Logistics company, Scheduled delivery,
> Scheduled time, expected arrival, logistics note, reply proof and driver/vehicle are Delivery's
> writes on `ops_delivery_arrangements` (0386). **This section defines the ORDER's own delivery
> facts once** — the customer promise, the booking gate and the order-lifecycle Work triggers.
> Sales Orders may never write an arrangement fact, and Delivery may never write a Sales fact.

**`Assign logistics` — OWNER-APPROVED 2026-09-29 / APPROVED TARGET / NOT BUILT.** For a delivery
with no company assigned, the action opens on the PO issue day, or the day a stock-source order without a
PO enters Operations. Staff may assign immediately; this opening trigger is not a same-day deadline.
Delivery owns the configurable deadline and earlier partner-requirement precedence in
[`../delivery/MASTER.md` §2.1](../delivery/MASTER.md#21--logistics-assignment-timing); Orders reads
that one calculation. Completion is **a company recorded on the delivery scope, never acceptance by
the company**. Current Work assignment and actual actor remain separate under the shared resolver.

**`Call {logistics}` over `Get the scheduled delivery date`** (two structured Work lines, owner
rulings 2026-09-13 / 2026-09-24; never joined with an em dash) — trigger: logistics assigned but
no Scheduled delivery date is recorded · completion: **a Scheduled delivery date exists; the time
is OPTIONAL (owner ruling 2026-09-24). `Requested another date` from logistics is a fact, not a
schedule** · due: a settable number of
working days before the date (**2 — the Logistics card's `2 working days before` check,
owner ruling 2026-09-24**) · the checklist adds driver name, driver phone,
vehicle number and lift/registration requirements **for condominiums**.

**Issuing the delivery order is NOT a person's action** (owner ruling 2026-08-16, blueprint
card §3/§7 — this OVERWRITES the four-condition `Issue delivery order` action that ruled here).
The SYSTEM issues the document at whichever door completes the gate — booking confirm · stock
reserve · Finance-exception clear · payment-approval approve — under §8's requirements. **No
Issue, Release or Approve button exists anywhere, and no worklist raises it as work.** The
number follows the 2026-09-23 ruling (`DO2609-4827` Outright / `SDO2609-48271` Subscription,
random, unique across all orders — `docs/delivery/MASTER.md` §3.1); the stored number is reprinted,
so a reprint always matches the signed original. A REBOOKED trip is a NEW document (card §6): an un-run document is voided
`rescheduled` by the system; a failed one keeps its `Failed Delivery` / `Partially Delivered` and reason forever and simply stops
being the active number; a delivered one is untouched history.

**`Request Delivery Order` — the ONE governed manual door (owner ruling 2026-08-19, card §5).**
For outstation trips the partner schedules the customer, so the DO is needed BEFORE a confirmed
booking exists. The door walks the SAME single issuing path with the SAME gates — goods
Ready/Reserved, the §8 money gate, no OPEN Finance exception — merely without waiting for the
booking-confirm trigger; a confirmed date that exists is still refused for Sunday and public
holidays. It is never a free-form create: no editable customer, goods, price or number. If a
gate fails, the door refuses and names the gate; the request and the issuance are recorded like
every other issue event (`… — on Request Delivery Order`). It lives on the drawer's
Delivery-order row.

**`Deliver on {weekday, date}`** (the delivery-day action; never displayed as `Deliver today` —
the Delivery UI dictionary bans Today/Tomorrow) — trigger: the confirmed date is today and
nothing has been delivered ·
completion: **Delivered**, or a **Delivery Exception carrying its reason** (customer
unreachable · customer rejected the date · driver absent · vehicle breakdown · condominium entry
refused · lift booking not done · delivery failed). **Every module fails the same way: one
Exception plus a Reason, never a family of failure words.**

**`Upload delivery photo`** — trigger: delivered, no photo · due: 1 working day after delivery.

**`Collect the loan item`** over **`Bring back {Unit ID} on the delivery day`** — blueprint card §7
(owner-approved 2026-08-16; two-line grammar 2026-09-13) · trigger: a loan item is still out
(`ops_sofa_loans`) and the delivery day has arrived · owner: the Sales Order PIC, with Buddy cover
when absent and Delivery Duty only when no PIC exists · due: the delivery day itself · completion:
the loan row reads returned.
Composed by the Work engine from the loan fact; it never blocks a delivery (Card 6's law is
untouched). **THE LOAN OFFER IS A RECORD OF THIS MODULE (Delivery Blueprint, owner ruling
2026-09-13):** Carres Operation offers the loan and records the customer's answer on the Sales
Order — `Loan offered` · accepted · rejected — as an approved-target record beside
`ops_sofa_loans`; Logistics never makes the commercial offer, Warehouse prepares the exact Loan
Unit, Delivery transports it, and Order Route holds the whole loan history while Monitor prints
only the current loan line. The offer record is not built yet.

**THE REQUIRED SALES FACTS FOR A DELIVERY (Delivery Blueprint, owner ruling 2026-09-13).**
Delivery address, state, building type, floor, lift, access and the requested delivery information
are required Sales Portal facts of a valid new order. **BUILT 2026-09-13 (Delivery Card 18):**
`createOrderInputSchema` and `rawCreateOrderInputSchema` refuse a missing address (the
`addressUnknown` escape is retired at entry), state, building type (`entry_data.fields.building_type`),
floor, lift and requested date with ONE wording per fact (`DELIVERY_FACT_REFUSALS`,
`docs/COPY-STANDARD.md` entry-gate words); the POS wizard's address sub-step and the office create
door (`PrincipalNewOrder`, now with its own Building type field) refuse the same facts before the
round trip. Legacy rows keep `addressUnknown`/`Address not given yet` as read-only history; Monitor's
`Order details incomplete` line therefore applies to legacy rows only.

**`Resolve the payment exception`** — NEW, blueprint card §7 · trigger: an OPEN Finance
exception holds the delivery (0355) · owner: the resolved `Payment Approver` Duty holder, with
evidence · due: immediately · completion: the exception reads cleared. Composed by the Work
engine; a duty with no roster holder yet shows its duty word, never a borrowed PIC.

### FROZEN RULES
- **The slot length comes from the BUILDING TYPE** — condominium, apartment and office take a
  half-day; landed and retail take a full day.
- **Grouping:** a bed set (mattress + frame) can never be split · a sofa may travel on a second
  trip only if the customer agreed · accessories never block a delivery. **The default is one
  trip**, and the split question is asked only when the sofa would hold the bed set back.

---

# §8 · Money on an order

> **The collections DESK is [`../payment/MASTER.md`](../payment/MASTER.md). The GATE and the
> arithmetic are here, because they decide whether goods move.**

### THE ONE NUMBER

```
outstanding = Σ order lines + add-ons + chargeable storage fee − orders.paid
```

**ONE rule, `packages/shared/src/order-money.ts`, and FOUR readers** — the ladder's lock, the
row pill, the drawer strip and the collections desk. Before it existed, three surfaces asked
three different questions and each pointed at a column nobody wrote.

**Four facts a chat will get wrong unless it reads them here** (measured live 2026-08-13):

- **THERE IS ONE PAYMENT WRITER, and the ledger is not it.** `payment_record` (0343) writes the
  `order_payments` row AND moves `orders.paid` in one transaction; the direct write door is
  closed (`authenticated` has no INSERT/UPDATE/DELETE). **`orders.paid` stays the money truth
  and the ledger is never summed into an outstanding.** **The deposit taken with a new order is
  a payment like any other (0476):** `create_order_from_sales_portal` and `create_raw_order`
  create the order at RM 0 and record the deposit through the one writer
  (`_customer_payment_post`, via `_order_create_deposit`) in the SAME transaction — a counted
  row, a receipt, the journal entry Dr money account / Cr 1210. A deposit the writer refuses
  (no method, a method with no money account) fails the create; nothing is swallowed. The old
  API-side MIRROR copy (`counted_in_paid = false`, written after the create and its error
  ignored) is gone.
- **A VOID IS A STAMP, NEVER A DELETE** (0343), so **a voided row is not money** (0347). Every
  reader asks the ONE predicate, `isLivePayment` — the SO document's payments block, the
  drawer's storage sum, its receipt list and the collections desk. A second spelling of
  `voided_at` is how four readers drift apart.
- **`ops_order_control.balance` means what the customer STILL OWES** (0165), not the total.
  Anything that subtracts payments from it subtracts twice.
- **An order whose value is UNKNOWN never holds anything.** A number nobody knows may not stand
  between a customer and their goods — **unknown warns, never blocks.**

**`ops_order_control.payment_status` and `paid_amount` have NO authority over money.** They keep
their columns (1 row and 0 rows live); the collections desk derives its `Overdue · Unpaid ·
Partial · Paid · No price yet` from the one arithmetic and the collection clock, and its
hand-keyed dropdown is retired (0347). A money state a human can type is a money state that can
contradict the figure.

### THE COLLECTION CLOCK — one arithmetic, T−3 attention · T−2 deadline (re-ruled 2026-08-19)
`packages/shared/src/collection-clock.ts`. The final deadline is **2 working days before the
delivery** on the Mon–Sat delivery week with Malaysian public holidays, anchored on the
**customer's confirmed day, else the promised date**; no anchor → no clock, because a step that
cannot be late is not urgent. `t3` is attention, **`t2` is the deadline** — logistics takes the
DO at T−1 and the DO door refuses while money holds (the 2026-08-19 money gate), so a balance
uncollected at T−2 is a delivery about to slip; T−1 and later while owing is `late`. Two
consumers, one module: the collections desk and the Work engine's `collect` due. The full
ruling lives below in this section.

### `Ask the customer to pay`
Trigger: outstanding > RM 0 · completion: outstanding = RM 0 ·
**survives delivery** — a delivered order that still owes keeps this action and its red dot.
Amount and customer are structured row/card facts; action owner is metadata/avatar. They are not
duplicated in the action sentence.

### MONEY LEAVES A TRACE ON THE ORDER
`payment_record` and `payment_void` write `payment.received` / `payment.voided` into the order's
own activity in the same transaction as the money (0347), each carrying its amount, kind,
receipt number and — on a void — its reason. The two event types were declared in the taxonomy on
2026-07-10 and had never had a writer, so `orders.paid` could move with nothing on the order
saying who moved it.

### THE GATES — different from display order

**A gate REFUSES an action. Display order only decides what is read first.**

## ⭐ MONEY IN FULL BEFORE DELIVERY — OWNER RULING 2026-08-19 · APPROVED / LOCKED
## (SUPERSEDES the 2026-08-16 "decision A" money-leaves-the-gate ruling)

**Reversed on the owner's own evidence:** on 2026-08-19 an order was delivered with money
uncollected and no approval — exactly the exposure the 2026-08-16 rule permitted. The SOP:

```
Money in full BEFORE delivery. That is the only default.
Operation cannot proceed on its own word. The exception is a recorded
approval — black and white in the system, never verbal.
```

**A Delivery Order issues only when, for the trip's Sales Order:**

```
✓ a Scheduled delivery date is recorded (the time is optional — owner ruling 2026-09-24)
✓ the date is not a Sunday and not a Malaysian public holiday
✓ every goods line is reserved to this order (accessories pass automatically)
✓ logistics chosen
✓ Amount needed = RM 0 (an APPROVED Delivery Payment Approval recorded before the 2026-09-01
  closure is still honoured as history; none can be raised — 0486)
✓ no OPEN Finance exception (0355 — NOT retired: the second blocker)
```

**And the SYSTEM issues the DO when every requirement is met** — no Issue, Release or Approve
button on the DO path, in any state. Paid alone never issues a DO — the date and goods gates
still hold (owner re-confirmed 2026-08-19: *"已付清也要有 ETA 才发 DO"*). The one governed
manual door is `Request Delivery Order` (§7) — the same path, the same gates, merely not
waiting for the booking-confirm trigger.

### `Delivery Payment Approval` — OWNER DEFINITION 2026-08-19 · **DOOR CLOSED 2026-09-01**

**The owner closed the exception on 2026-09-01 (PR #1031): money in full before delivery is
absolute, the raise/decide surface was removed from the screen, and nothing can request an
approval any more. On 2026-09-12 the owner re-affirmed it — there is no live unpaid-delivery
approval or Payment Exception release door, and it may not be reintroduced — and migration `0486`
shut it in the database too: `delivery_payment_approval_request` / `_decide` lost their EXECUTE
grant and `POST /api/operation/payment-approvals/*` answers 410.** The definition below is
retained because the record and the 0362 trigger stay in the database untouched: an approval
granted before the closure is still honoured by the gate as history, and restoring the door — if
ever re-ruled — is a re-grant, not a rebuild.

One append-only record owned by Sales Orders (`order_delivery_payment_approvals`, 0362), beside
the Finance exception it mirrors:

```
RAISE           Operation or the salesperson, on the order — reason required,
                requester + time recorded. Raising changes nothing else.
DECIDE          the configured approver ONLY — today that is Jess. The approver
                list is DATA (principal role, or the delivery_payment_approver
                duty on a position), so managers join later without a code change.
                The decision records approver, time and reason, append-only.
APPROVED        opens the money gate for that order's DOs
PENDING/REFUSED keeps it shut
```

**⭐ THE APPROVER IS THE PRINCIPAL ONLY — OWNER RULING (YH, 2026-08-28). CHANGEABLE.**
The `delivery_payment_approver` duty above describes the *intended* shape and is **not reachable
today**: the key was never created. `org_duties` holds exactly six seeded keys
(`0260:30-41` + `0286:74-79`) and this is not among them; `org_position_duties.duty_key` is
`references org_duties(key)` (`0260:46-51`) and `hr_set_position_duty` raises `duty_not_found`
before it would insert (`0260:203-204`). A holder row is therefore impossible, the HR team screen
shows no checkbox for it (its column list is read live from `org_duties`), and
`delivery_payment_approver_gate()` is behaviourally **identical to `role = 'principal'`**.

**This is deliberate, not a defect.** Carres has ~8 registered users and the departments that
would hold the duty are not set up yet, so a second approver has nobody to be. The UI's
`canDecide = role === "principal"` and the RPC gate admit exactly the same person, and they agree.

⚠️ **Do not "fix" the UI to read the duty.** That was raised as a gate mismatch by the Sales Order
Workspace field audit (2026-08-28) and **refuted on measurement** — see
`docs/audits/SO-WORKSPACE-FIELD-AUDIT.md` §5 G-4. Reading a duty nobody can hold changes nothing
and adds a branch that cannot be tested against a real holder.

**WHEN THIS CHANGES.** The ruling is explicitly temporary and turns on Carres's org, not on the
code. When a manager should approve COD without Jess, the order of work is: ① seed the
`delivery_payment_approver` key into `org_duties` and add it to `DUTY_KEYS`
(`packages/shared/src/schemas/org-duties.ts:18-29`, a closed tuple pinned by its own test);
② grant it to a position through the HR team screen; ③ only then widen `canDecide` to read the
duty. Steps ① and ② are owner/HR decisions; ③ is the code change, and it is the smallest of the
three. Until ① happens, the duty branch in the RPC is correct-but-dormant and must stay.

Nobody else may create, edit or delete a decision; deletion is refused by trigger and a decision
is never re-decided (the 0355 pattern). **The database asserts the money law on the mint
itself** (0362's `BEFORE INSERT` trigger on `ops_delivery_orders`): no document can be born for
an owing order with no approved approval, whichever path writes it — including the legacy 0098
dispatch backstop. Since `0442` (2026-09-07, payment/MASTER.md §2 convergence) the trigger's
outstanding also counts the SO's live ISSUED Storage / Additional Storage Invoices, with `paid`
subtracted exactly once from the combined obligation — an unpaid storage paper blocks the mint;
a voided one (the waiver path) does not; the LEGACY C9 storage columns stay asserted by the TS
API gate as before.

### WHAT AN APPROVAL MEANS — COD, defined by the owner 2026-08-19

```
1. Goods load and travel to the customer's house.
2. The customer may SEE the goods first — on the truck, before unloading.
3. BEFORE the driver takes the goods down: the customer pays the full
   balance by ONLINE TRANSFER. No cash.
4. Transfer confirmed → unload and hand over.
   Not paid → the goods do not come down; the trip returns.
```

Purpose: the customer can never hold the goods hostage — *"fix the problem first, then I pay"* —
after installation. **The DO document prints the instruction** when issued under an approval and
money is still owed: `COLLECT RM {amount} BY ONLINE TRANSFER BEFORE UNLOADING — NO CASH.`
(registered in `COPY-STANDARD.md`; the amount is the live outstanding through the one
arithmetic). A paid order's DO renders no COD line.

### `Finance exception` — OWNER DEFINITION 2026-08-16 · APPROVED / LOCKED · the SECOND blocker

```
WHAT IT IS      an explicit record, linked to the Sales Order (0355)
IT CARRIES      creator · reason · status · timestamps · clear evidence
WHO CREATES     resolved Payment Approver
WHO CLEARS      resolved Payment Approver
STATUS OPEN     blocks the DO gate — regardless of payment, and an approval
                does NOT clear it
STATUS CLEARED  removes the block
```

- **One record, one owner (Law A).** Money In owns the exception record and completion evidence;
  the resolved `Payment Approver` performs its governed create/clear actions. Sales Orders READS it
  to answer the gate; Delivery READS it; neither may write it, and no surface may offer a second
  door onto the act (Law C). The current Finance/principal-only implementation is a convergence gap,
  not authority to keep a module-local person or role list.
- **`clear evidence` is a required field, not a nicety.** A block liftable without saying why is the
  hand-keyed `payment_status` defect this MASTER already retired once.
- **It is a decision, never a derived state.** Opening one is a judgement; owing money is a fact.
  Deriving either from the other builds a second gate under a new name.
- **It renders on the Order Route as a blocking fact with its reason**, through the existing gate
  requirement grammar — as does the money requirement.

**SUPERSEDED RULINGS, stated exactly so nobody restores one by accident:**

| Superseded rule | Ruled | Status |
|---|---|---|
| *"outstanding money does not block the DO; an OPEN Finance exception is the ONLY money blocker"* (decision A) | 2026-08-16 | **REVERSED 2026-08-19** on the owner's evidence: same-day incident — goods delivered, money uncollected, no approval. The exception record survives as the SECOND blocker |
| *"MONEY IS A GATE REQUIREMENT (decision B)"* | pre-2026-08-16 | **SUPERSEDED by decision A, then substantively restored 2026-08-19** — with the approval door decision B never had. Its Law-D guard (map and engine may never disagree) bound every version |
| *"The emergency override — the manager approves it, nobody else"* | 2026-07-27 | **SUPERSEDED.** The approver is the OWNER (data-listed), the record is append-only, and it authorises COD terms — not a button on the DO path |
| *"An unpaid storage fee … no softer rule"* as a separate blocker | 2026-07-27 | **FOLDED IN** — the storage fee rides `outstanding` through the one arithmetic, so it blocks exactly as goods money does |

**WHAT SURVIVES:**

- **A RELEASE NEVER FORGIVES MONEY.** An APPROVED COD order still OWES: the collect action stays
  open with its red dot, and the driver collects before unloading. **The collect action survives
  delivery** exactly as it always did.
- **The WAIVER is untouched.** Writing off a receivable remains a money decision, manager-gated,
  owned by Money In, with amount, reason, actor and time.
- **An order whose value is UNKNOWN still never holds anything** — unknown warns, never blocks
  (`orderMoney` reads an unpriced order's goods owing as 0).
- **Operations is still told by the work itself.** No separate alert engine.

### THE COLLECTION CLOCK MOVES TO T−2 — OWNER RULING 2026-08-19 · APPROVED / LOCKED

`packages/shared/src/collection-clock.ts` — same calendar (Mon–Sat + Malaysian public holidays),
same anchor (customer-confirmed date, else promised), same no-anchor-no-clock rule. **Only the
deadline day changed: `delivery − 2 working days`.**

```
T−3  attention — chase begins
T−2  DEADLINE — money in full; since 2026-09-01 there is no exception path
T−1  logistics takes the DO; the trip is scheduled
T    delivery
```

The T−1 deadline was one day too late: logistics takes the DO at T−1 and the DO door refuses
while money holds, so the money must already be settled before that day. `t1` is retired from
the attention type — one working day out is already `late`. Both consumers (the collections
desk, the Work engine's `collect` due) follow automatically because there is one arithmetic.

### CURRENT IMPLEMENTATION — DELIVERY MONEY GATE + OWNER APPROVAL + COD (card 2026-08-19)

Built as one change across every reader (Law D), superseding the 2026-08-17 decision-A build
and its acceptance walk (git holds that record; its "an owing order issues its DO" result is
the behaviour this ruling reversed):

- **Migration `0362`** — `order_delivery_payment_approvals` (append-only, no-delete trigger,
  decided-stamped + decision-reasoned constraints), the two DEFINER doors
  (`delivery_payment_approval_request` — operation/salesperson/principal;
  `delivery_payment_approval_decide` — `delivery_payment_approver_gate()`: principal, or the
  `delivery_payment_approver` duty as data), and the **database money door**: a `BEFORE INSERT`
  trigger on `ops_delivery_orders` refusing a document for an owing order with no approved
  approval (goods arithmetic mirrors `orderMoney`; the date-walked storage accrual stays in the
  one shared TS arithmetic, asserted by the API gate).
- **`deliveryOrderIssueGate`** takes `gate.outstanding` + `paymentApprovals` and refuses through
  the shared spellings (`delivery-payment-approval.ts`); the Finance exception is the second,
  independent refusal. `waitBookingConfirm: false` is the `Request Delivery Order` door's mode.
- **The route canvas** gained the `money` gate requirement back (five requirements), asking the
  same predicate — met by `Money in full` or `COD approved — collect before unloading`.
- **The collections desk and Work dues** follow the T−2 clock automatically (one arithmetic;
  `t1` retired from the attention type).
- **`print-do-data`** carries `cod_instruction` when an approved approval exists and money is
  still owed; the DO template prints it as a bordered band above the goods table.
- **The approval doors on screen** live on the Sales Order object page's Money block (raise —
  operation/sales; decide — the approver), and the drawer's Delivery-order row carries the
  `Request Delivery Order` door.

PR/SHA and the authenticated production walk are recorded on the card
([`../cards/CARD-2026-08-19-delivery-money-gate-approval.md`](../cards/CARD-2026-08-19-delivery-money-gate-approval.md));
the owner walk (owing order blocked → request → approve → DO with COD line → clock at T−2) is
owed to Jess — a build chat cannot perform login-gated acceptance.
- One stale-cache false alarm was investigated and closed: a pre-deploy tab showed the old
  four-requirement gate; a fresh load of the same orders showed `✓ No Finance hold`. Stale bundle,
  not a regression.

### SLICE 2 · AUTOMATIC DO ISSUANCE — PRODUCTION-VERIFIED 2026-08-18 · PROGRAMME CLOSED

**The system now issues the Delivery Order; nobody presses Issue.** The booking-confirm and
finance-clear tails call the same governed issue door — idempotent, `docNumber` scheme unchanged,
scope still re-verified atomically. The fallback manual door and the work-engine safety net remain.

| PR | Merged as | Scope |
|---|---|---|
| #835 | `1826a0f8` | Slice 2 — auto-issue on booking-confirm and on finance-clear; the work engine stops naming the PIC as owner of an act nobody performs |
| #837 | `0d19337c` · Deploy production run `32088232163` SUCCESS | Slice 4 — a focused node pans itself into view on the transformed canvas; accessibility assertions extended |

**AUTHENTICATED PRODUCTION ACCEPTANCE — walked 2026-08-18 on `erp.carresofficial.com`, PASS.**
Staged on **SO-1322** (`IT WALK SLICE2 AUTO` · JAGER-SS ×1 · RM 1,500 outstanding · NETS ·
deliberately no requested delivery date beforehand — the gate does not need one):

- Old Orders drawer → Delivery panel → `Confirm with customer` → **Thu 20 Aug + Afternoon
  (12pm–3pm)** → `Record confirmation`. The DELIVERY ORDER row filled **by itself** with
  **`DO-180826-3035`** (recorded 18 Aug 09:47) — no human pressed Issue.
- Money behaved per decision A: the toast read *"RM 1500.00 outstanding — collection is still
  open"* and the worklist's next action switched to `Collect RM 1,500.00 …` — collection stayed
  open while the delivery moved. The journey advanced `✓ Booking → ● Delivery`.
- Database proof: `orders.do_number = 'DO-180826-3035'` (no upload actor — system-issued);
  `ops_order_control.booking_stage = 'confirmed'` · `confirmed_date = 2026-08-20` ·
  `confirmed_time_slot = 'Afternoon (12pm–3pm)'` · partner NETS; `order_finance_exceptions`
  empty for the order — no OPEN exception, so nothing held.

🟡 **One defect found by the walk, filed as its own follow-up:** the Old Orders drawer's
CURRENT ISSUES line *"No delivery date confirmed"* and the NETS chase line gate on
`logistic_eta` alone, so after a customer confirmation they contradict the journey bar —
two arithmetics for one fact (Law D). Fix = fold the customer-confirmed state into the same
predicate the journey uses (`OrderDetailDrawer.tsx` ~2327/~2405).

With this, every slice of
[`../cards/CARD-2026-08-16-order-route-implementation-plan.md`](../cards/CARD-2026-08-16-order-route-implementation-plan.md)
is delivered and production-verified; that card carries the execution record and the Order Route
decision-A programme is **closed**.

### THE DELIVERY ORDER BECOMES A DOCUMENT WITH A REGISTER — blueprint card 2026-08-16 · SLICE 1 BUILT

The DO stopped being a bare column: `ops_delivery_orders` (0356) holds one row per trip's
document, materialised by ONE trigger on `orders.do_number` so every mint path produces the row.
The **Delivery Orders Register lives under Delivery**. Sales contains only `Sales Orders` and
`Old Orders (temporary)`. Document numbers remain doors both ways — the SO register's `DO No`
cell, Related Documents and the Order Route's issued gate node open the DO object; the DO page's
`Open SO-{n} →` returns. An old bookmark resolves to the same document with Delivery highlighted.
**docs/delivery/MASTER.md owns the document model** (status arithmetic, void law, failure-keeps-
its-exception); this MASTER keeps only the gate. Two Law-D repairs rode the slice: the canvas
gate now prints the number from `orders.do_number` (it used to read attempts alone, so a
system-issued DO with no run showed a ready gate with no number), and the ISSUED gate node gained
the door its own complete-node anatomy law requires — a door to the document, never a control.

### THE LAST PRESS RETIRED + THE REBOOKED TRIP — blueprint card §§3/6/7 · SLICE 3 BUILT

- **Every gate-completing door now attempts issuance through ONE path**
  (`apps/api/src/lib/delivery-order-issue.ts` + the extracted `booking-context.ts`, Law D):
  booking confirm · **stock reserve — the door that was missing** · Finance-exception clear. The
  manual POST endpoint survives as an idempotent BACKSTOP wired to no button.
- **The engine stopped raising `issue_delivery_order` as work** (`order-actions.ts`): the
  all-arranged row is C3's quiet `Delivering` fact again, the drawer's Issue button is deleted on
  both surfaces that mounted it (`useIssueDeliveryOrder` removed), and the work-engine rule names
  the SYSTEM. The un-issued drawer row reads the governed sentence, and an issued number is a
  door to the DO object page.
- **A rebooked trip is a NEW document** (card §6): on a booking confirm that no longer matches
  the active document, an un-run document is voided `rescheduled` through the ONE void door, a
  failed one keeps its exception forever, a delivered one is untouched — and in every case the
  mirror empties so the mint writes the new number (same-day re-issue takes the repeat letter).
- **A cancelled order voids its un-delivered documents** in the same transaction
  (`cancel_order`, migration `0357`) — reason + actor + time, delivered documents untouched.
- This work supersedes PR #838 (the race-losing duplicate of #835); its sound structure —
  the issue lib, the stock doors, the engine retirement — was adopted and extended here.

**AGREEING a date is softer than ISSUING.** It WARNS about goods, money and the calendar so
nobody promises a day the goods cannot make, but it refuses only two things:
**Sunday and Malaysian public holidays** (no company runs), and **a missing building type**
(a condominium can only take a half-day, so the date cannot be agreed without it).
Everything else warns: a company's own working days, closed dates, capacity, notice period —
**a phone call beats a calendar.**

---

# §9 · Documents, evidence and messages

### DOCUMENTS
`OrderDocuments.tsx` (303 lines) lists the document KINDS an order carries.
**A missing delivery photo is NOT a health line** — `Upload delivery photo` already says it with
a due date attached, so the health line was the same fact in the voice of a problem. Invoice and
delivery order MUST still be stated as missing, because **nobody can DO a missing one.**

### THE MESSAGE RULES
Most actions are performed by sending a message, so the message is part of the action. The
bodies live in `apps/web/src/lib/wa-templates.ts`; **the rules live here.**

- **A customer message never carries a delivery date** except the governed exceptions: the
  approved outstation confirmation (ERP-ARCH §6.5) and a Carres notice of a known delay (Workspace
  §5.10). The logistics company agrees the day (owner correction 2026-09-25); if a customer asks us,
  we give them the logistics company's contact. The delivery-eve reminder on an order still owing
  money may say `today` / `tomorrow`.
- **No pressure phrasing to a customer** — never *"settle by"*, never *"deliver on time"*.
- **The salutation is never guessed.** Preferred-name field when set, otherwise the customer's
  own name in Title Case. **Never infer `Mr` / `Ms`.**
- **An outside party never sees the SO number.** A supplier message leads with the PO; a
  logistics and a customer message lead with the CR/TCF ref.
- **Every order named in a message carries its own REF** — that is what makes a group reply
  traceable back to one order.
- **One counterparty, one message.** A bulk send produces ONE message per supplier and per
  logistics company, never one per order: a supplier message aggregates by SKU; a logistics
  message keeps each delivery as its own block, because each has a different customer, address
  and day.
- **Two tones per audience** — `Remind` before the date, the firmer `Call {party} — …` once it
  has passed. Not a third vocabulary.

### THE OBSERVATION LAW
**The portal records only what it OBSERVED.** Pressing a channel button records that the
channel was OPENED — a real send or receipt may only be recorded by something that watched it
(an API, a portal, a read receipt). **This binds the RECORD, not only the screen:** a page can be
re-rendered, a written row cannot be un-written.

---

# §9.5 · MODULE OWNERSHIP — where the record and the completion evidence live

**Orders may SHOW and TRIGGER cross-module work. It owns the record only where this table says
so.** Audited 2026-08-06 by tracing every write the list and the drawer make.

| Concern | Orders is | The RECORD lives in | Completion evidence |
|---|---|---|---|
| the customer order · stages · PIC | **THE OWNER** | `orders` · `ops_order_control` | the stage and the assignment stamps |
| the action engine | **THE OWNER** | nothing stored — derived | an action closes when its own outcome is recorded |
| delay planning | **THE OWNER** | `ops_order_control.delay_decision*` (0304/0305) | the decision + the supplier date it was about |
| storage hold and its release | **THE OWNER** | `ops_order_control.storage_*` | `storage_waiver_status` + `storage_fee_override` |
| the money GATE and the arithmetic | **THE OWNER** | `orders.paid` | `outstanding = 0` |
| collecting the money | **a trigger** | `order_payments` — [`../payment/MASTER.md`](../payment/MASTER.md) | **0 rows: the ledger has no reader; `orders.paid` is the truth** |
| buying the goods | **a SUMMARY, and a broken one** | `purchase_orders` — [`../purchasing/MASTER.md`](../purchasing/MASTER.md) | the PO exists · `received_qty` |
| receiving the goods | **a SUMMARY** — the count is read, never written (D2) | `warehouse_receipts` · `receiving_events` — Purchasing | a posted Receiving Session |
| reserving / releasing a unit | **a trigger** | `ops_stock_items` — [`../stock/MASTER.md`](../stock/MASTER.md) | the unit's status + `reserved_ref` |
| booking a delivery | **THE OWNER of the customer promise** | `ops_order_control.booking_*` | a customer-confirmed date **and** slot |
| the delivery ARRANGEMENT (partner, confirmed operational date/time, ETA, note, reply proof, driver/vehicle) | **Delivery's write** — this MASTER only reads it | `ops_delivery_arrangements` (0386) — [`../delivery/MASTER.md`](../delivery/MASTER.md) | — |
| carrier rules | 🟡 **a duplicated editor** | the partner's own config | — |
| a customer complaint | **a link** | `service_cases` — [`../service/MASTER.md`](../service/MASTER.md) | the customer confirmed |
| a supplier claim | **not present** | `supplier_claims` — Purchasing | — |

**Two ownership defects, both reported and neither fixed here:**

✅ **Receiving was genuinely duplicated and is FIXED (D2, 2026-08-06).** The Orders drawer's
write door is deleted; the Items tab reads the count and hands over to the Receiving Workspace.

🟡 **`PartnerRulesEditor` edits carrier configuration from inside one order's drawer** — RELOCATED
by the Delivery Blueprint (owner ruling 2026-09-13) to central `Settings → Delivery → Logistics
Partners`, an approved target not yet built; the drawer editor is implementation debt until that
surface exists. A
carrier's working days and capacity are not a fact about this customer's order.

---

# §10 · Cross-object decisions

| Decision | Ruling |
|---|---|
| **No overall Order Status** | Facts are stored independently and the view is computed. A single summarising word would be a fifth source of truth. |
| **The engine is the only source of actions** | Everything else produces SIGNALS. An action born elsewhere has no due, no owner, no measured completion. |
| **A second page is a VIEW, never a module** | It renders these actions through the same shared computation. **The same action is never defined twice.** |
| **One rule, many readers** | Money has ONE module and four readers; words have ONE module and every surface. Two implementations that merely agree is the arrangement under which a third, wrong one grows unnoticed. |
| **Widths are MEASURED in a real browser** | jsdom has no widths. A guessed number is never written down. |
| **Imported archive rows are excluded from WORK, never hidden** | And no card may propose a backfill for them. |

---

# §11 · Approved Evolution — decided, deliberately not implemented

## Sales Orders post–Card 10 capabilities — APPROVED / LOCKED (Loo, 2026-08-11)

The owner explicitly reopened the Sales Orders header/action surface after reviewing the
2990 reference. The absence of a capability in the current repository is not a reason to
refuse it: governance prevents an agent from inventing product scope; it does not prevent the
owner from approving useful new scope. These decisions supersede any earlier proposal that
excluded them merely because they were not already implemented.

- **Scan Order is approved as a new capability after Card 10.** It receives its own scoped
  product/build card before implementation. Because Carres uses it infrequently, the Sales Orders
  Register exposes `Scan Order` inside the page-owned `…` overflow rather than as a permanently
  visible Toolbar action. The card must define the accepted source, extraction/validation,
  duplicate handling, operator review and the final write boundary. A reference product proves
  the door, not Carres business rules or visual styling.
- **✅ SALES ORDER SETTINGS — BUILT 2026-08-14.**

  The gear was a `Coming soon.` placeholder — a promise about the product on an operator's screen —
  and the settings §11 names had no owned home. Now: the one Settings Workspace at
  `/operation/settings`, a section per module; the gear is the permission-filtered launcher
  `ui/MASTER.md` rules (current module's settings, then `All System Settings`) and never an editing
  form; and `Sales Order Settings` is the section Sales Orders owns.

  **It is deliberately SMALLER than the name it replaces, and the reason is the finding.** §11 names
  three things — Sales Order-controlled option pools · Order Entry fields · payment-method choices —
  and on the evidence **all three ARE the Order Entry config**. Migration 0174's `config.options`
  look like the option pools and are not ours: its own header calls them *display/filter aids*, and
  its `option` columns are `status` (the order state machine, not a pool), `dealer_name` ·
  `salesperson_name` · `warehouse_name` · `delivery_partner_name` · `item_group` (master data owned
  by Stores, HR, Stock, Delivery and Catalog) and `payment_method` (owned right here). **Curating
  another module's master data from the Sales Order settings page would be a second editor for one
  record** — the defect ownership Law A/C exists to stop. They are not edited here; the page names
  the owner of each instead.

  Order Entry was RELOCATED, not copied: it was reachable at `/principal?tab=order-entry` and from
  the POS sidebar, and both now lead to the one Settings Workspace over the same single config row.
  Register columns and saved views stay on the Register — they belong to the person, not the
  business. A **source guard** asserts the page reaches no order writer at all, because §11's
  *"never an edit door into historical Sales Orders"* is a ruling a render test cannot hold: such a
  mutation would render as an innocuous button.

- **🔨 SALES ORDER INTAKE — the accepted source is SETTLED; the capability keeps its own card.**

  **Owner ruling, 2026-08-13:** do not offer an implementation menu. Read the authoritative MASTER,
  the current Sales/POS intake path, the existing `Scan Order` intent and the 2990 implementation,
  then give the evidence-based recommendation — and *"AutoCount CSV is already temporary and must
  not be promoted into the target architecture merely because it is easiest to build."* This is that
  answer.

  **FACT — what `Scan Order` was built to solve.** 2990 implements it, and the implementation
  settles the question the capability matrix left open.
  `2990s/apps/backend/src/components/ScanOrderModal.tsx:1-19` calls it *"v1 of the handwritten-slip
  OCR flow"*: the operator drops or snaps photo(s) of a **showroom sale-order slip** (jpeg/png/webp,
  PDF accepted), extraction reads the handwriting against the live SKU/fabric catalog, the operator
  reviews and corrects, and `Open in New SO` opens the normal create page prefilled.
  `2990s/apps/api/src/routes/scan-so.ts:1-6` names the input exactly: *"phone photos of Zanotti /
  AKEMI-style carbon-copy forms"*. **The accepted source is a photograph or PDF of the handwritten
  showroom sale-order slip — not an AutoCount export.**

  **FACT — the write boundary is defined, and Carres has already proved it.**
  `ScanOrderModal.tsx:17-18`: *"The modal NEVER creates the SO itself — everything lands in the
  normal New SO form where pricing, variants and validation run as usual."* That is byte-for-byte
  the boundary the Copy slice shipped and production-verified on 2026-08-13. **Intake needs no new
  write door, no second create path and no new contract.**

  **FACT — Sales Order Settings is a hard dependency, not a nicety.** The extractor does not
  free-type its answers: `ScanOrderModal.tsx:74-78` — an `OptionMatch` carries *"a
  so_dropdown_options row VALUE, already validated server-side against the ACTIVE list"*, and the
  prefilled payment block is *"SO-Maintenance-matched"*. This is why Settings had to come first,
  and it now has.

  **FACT — the size, measured.** `scan-so.ts` is 1,475 lines and `ScanOrderModal.tsx` 671; the
  learning store is two tables (`so_scan_samples`, `so_scan_rules`) holding operator-confirmed
  samples, per-salesperson distilled handwriting rules and a global alias layer. Carres has none of
  it, and `apps/api/src/types.ts:3-19` carries no AI binding.

  **INFERENCE — the credential is not the blocker it looks like.** Carres already ships a capability
  whose credential arrives later: `types.ts:13-16` marks `STRIPE_SECRET_KEY` optional and the routes
  answer `503 stripe_not_configured` until `wrangler secret put` runs. 2990 uses the identical shape
  for `ANTHROPIC_API_KEY` (`2990s/apps/api/src/env.ts:36-40`, `503 anthropic_key_missing`). Intake
  can be built and merged the same way and go live the moment the key is set.

  **RECOMMENDATION — NOT LAW, and it carries its falsifier.** Build Intake as `Scan Order`: a
  photo/PDF of the handwritten showroom slip → extraction → operator review → prefill the
  authoritative create form. **Give it its own card; do not fold it into a closeout** — §11 already
  requires *"its own scoped product/build card before implementation"*, and ~2,100 lines of
  reference implementation plus two tables and a vision integration is exactly the size that ruling
  exists for. **Relocating the AutoCount CSV importer into the Sales Orders `…` is explicitly NOT
  recommended:** different act, different source, it retires at go-live, and putting it behind the
  word `Scan` would teach operators that `Scan` means *import a spreadsheet* — a word
  `COPY-STANDARD.md` would then have to un-teach.

  **What would overturn this:** evidence that Carres showrooms do not write orders on paper before
  they reach the portal — a measured intake path in which every Sales Order is typed directly into
  the POS at the point of sale. If that is how Carres actually runs, `Scan Order` solves a problem
  Carres does not have and the capability should be retired rather than built.

  **THE REMAINING GAP, stated plainly.** Nothing about the source is unresolved. Two things are, and
  both are owner-side: ① **does the Carres showroom write a handwritten slip before the order
  reaches the portal?** The repository holds no evidence either way, and the whole capability rests
  on it. ② **`ANTHROPIC_API_KEY` as a Cloudflare Worker secret** — only the owner can set it, and no
  secret may be written in code (CLAUDE.md red line 3).

- **`Sales Order Settings` is required — APPROVED / LOCKED naming and placement.** `SO
  Maintenance` is retired. The Settings section title is `Sales Order Settings`, parallel to
  `Purchasing Settings` and distinct from the overall `System Settings` Workspace. It owns Sales
  Order-controlled option pools, Order Entry fields and payment-method choices; current-user
  Register Columns and Saved Views stay on the Register. It is never an edit door into historical
  Sales Orders. It is planned after Card 10 and is reached only through the global Page Header
  Settings gear: the permission-filtered launcher offers `Sales Order Settings` for the current
  module and `All System Settings`. It is not a Sales Orders tab, portal-navigation item, Work
  Toolbar button or `…` item.
- **Register `Edit` opens the full Sales Order Workspace — APPROVED / LOCKED.** It never edits
  inside the grid and never opens a small generic modal. The row context menu's `Edit` navigates
  to that Sales Order's owned full-page Workspace — the same destination `View` reaches, since the
  object page has one state (SALES ORDER OBJECT PAGE V2, 2026-08-15). The Workspace header keeps the
  durable History · Order Journey/Relationship Map · Print PDF controls alongside the governed
  edit/cancel actions. A change that remains above the existing contractual floors may use the
  governed revision Save door; a change blocked by production commitment, receiving, invoice,
  delivered or cancelled floors never silently overwrites the order and must follow the owned
  amendment/request lane when that lane is available. **PO existence alone is not the Carres
  edit gate** and 2990's wording does not replace Card 1's authority. Register → Workspace is the
  adopted behaviour; Carres revision causes, gates and evidence remain authoritative.
- **Selected-order PDF export is approved.** Selecting one or more rows reveals a contextual
  selection action bar above the table containing the truthful selected count, `Clear` and
  `Export PDF (N)`. It uses the existing governed Sales Order PDF renderer/output per order;
  the implementation card must define multi-order download packaging and failure reporting.
  It is a view/document action and therefore remains within the Register boundary.
- **The contextual bar follows the 2990 interaction pattern, not its appearance.** Carres
  frozen tokens/components govern colour, typography, radius and spacing. It occupies or
  replaces governed toolbar space where possible; it must not create a permanent empty band.
- **`View Flow` capability is approved; its complete route layout is still UNRESOLVED.** It is one
  map, not separate duplicate Document and Journey maps. From a Sales Order it lets every
  authorised reader understand where the customer's order has reached, what obligation is next
  and which real document / Unit ID proves every completed leg. `Order Journey` is not a second
  capability or second map.

  **BUSINESS-RULE GATE — owner stop point, 2026-08-11.** The map must not be frozen or implemented
  until the per-line goods-source and fulfilment-route decision table is complete. At minimum it
  must cover Ready Stock · purchase into a Carres receiving location · supplier / AL direct to
  customer · route not yet assigned · mixed routes across one SO · route change · return. This is
  the next unresolved View Flow decision surface. UI composition does not author these routes.

  Purchasing's existing two-path law is authoritative: a purchased line either enters a Carres
  receiving location, where the governed Receiving record proves physical arrival, or it never
  touches a Carres floor, where Operation explicitly confirms fulfilment. Direct-to-customer and
  customer self-collection belong to that second path. **Warehouse is never the default route.**
  A direct line must not manufacture a Warehouse node, bin, GRN or received quantity. An
  unassigned route is shown truthfully as unassigned; it is never guessed.

  The Sales Order is the anchor. The map renders only evidence that exists for the selected line's
  actual route: real SO · PO · Unit ID · Receiving/GRN evidence when applicable · actual Carres
  location when recorded · DO · Invoice · receipt/payment evidence · Loan · Case numbers, their
  owning module, governing dates and truthful lifecycle evidence. Bin/location data may appear
  only when its owning system actually records it. Demonstration names, warehouse locations, bins,
  people, dates and statuses are never promoted into product truth.

  Unit identity is shown once per real Unit and then repeated only where needed to prove that the
  same physical item moved through later evidence; a repeated Unit ID is not a new Unit. The exact
  Unit-creation event remains governed by Card 2 and the owning engine, not inferred by the map.
  A Loan is an independent conditional obligation: while outstanding it blocks No Action Required;
  after return it remains as completed evidence with the actual return date, receiver and recorded
  condition. Loan is not nested inside Delivery merely because return may follow delivery.

  The eventual map is a directed graph, not a false single timeline: goods source is a branch;
  Money and Delivery may proceed in parallel; Loan and Issue are conditional. `No Action Required`
  is derived only when every applicable obligation is clear.

  **Generated is never presented as Sent or received by the customer.** Completed/current-frontier/
  blocked/future/not-required presentation is derived from the owning modules' existing completion
  facts; it never mints a Sales Order `status` or `Current` field. Every document number opens its
  owner; the map summarises and links but never executes another module's work.

  The primary discoverable entry is the contextual selection bar immediately above the table:
  selecting exactly one row replaces the normal toolbar in that same height with
  `1 selected · Clear · View Flow · Export Excel · Export PDF`. Right-click → `View Flow` is a
  desktop shortcut to the same map, not the only door. The order Workspace Documents area is the
  third durable door. Multiple-row selection hides `View Flow` because one map has one Sales Order
  anchor. It is not a Page Header action, tab or default table column. Until Carres owns a canonical
  customer entity, the map may use the selected order's normalised customer phone only for a
  clearly separate `Other orders for this customer` lane and never merge people on name alone.
  AutoCount's Document Flow and 2990's Relationship Map are behavioural references only; Carres
  ownership, evidence and visual tokens remain authoritative.

  **`Delivery` is the APPROVED / LOCKED customer-facing map label (Loo, 2026-08-11; wording
  re-ruled by the Delivery Blueprint 2026-08-14).** The map never exposes the engine term
  `Delivery Attempt` or asks a person to create a `Delivery Visit`; Delivery owns that formal
  audit object and employee pages use `Delivery History`. Each actual run is shown inside the
  `Delivery` node by its DO number and date, followed by `Delivered` · `Partially Delivered` ·
  `Failed Delivery`. A Failed Delivery also shows its reason and the next scheduled delivery when
  one exists; every earlier run remains visible. A booking that has not actually proceeded is an
  arrangement (`Scheduled`, `Rescheduled` or `Delivery Cancelled`), not a Delivery Result.
  Generating a DO or booking a date never proves delivery. The append-only internal
  `delivery_attempts` / exception model remains authoritative and is not renamed by this UI law.

  **Guarantee is an APPROVED optional Sales Orders Register column (Loo, 2026-08-11).** It is
  available through `Columns`, participates in the existing saved column layout and keeps the
  locked default eleven-column order unchanged. It summarises the guarantees actually purchased
  on that Sales Order; it never invents cover from the currently available offer catalogue.
  No purchase renders `—`; sold but not delivered renders `{years}y · Starts on delivery`;
  delivered cover renders its derived lifecycle word plus `starts_on–expires_on`; an expired
  entitlement therefore changes automatically to `Expired` on read and keeps both dates visible.
  Multiple entitlements render a truthful count in the compact parent row, with their individual
  covered lines, Guarantee IDs and dates available through the owned detail/Order Journey surface.
  The column filter supports With guarantee · Without guarantee · Starts on delivery · Active ·
  Expired · Claimed. Selecting the cell opens the order's owned Guarantee detail; Guarantee remains
  line/unit-level truth even though the Register cell is an order-level summary.

**SALES ORDERS WORK TOOLBAR — APPROVED / LOCKED (Loo, 2026-08-11).** This is the Sales Orders
specialisation of UI MASTER's 45px Register Work Toolbar law:

```
NORMAL      View: All orders ▾ · Search SO/customer/phone · Export ▾ · Columns ·
            + New Sales Order · …
ONE         1 selected · Clear                         View Flow · Export Excel (1) · Export PDF (1)
MANY        N selected · Clear                                      Export Excel (N) · Export PDF (N)
```

The View dropdown owns All orders · Failed delivery · My orders · personal/team Saved Views ·
Save current view. This preserves the scope capabilities without permanent scope pills. Every
column keeps its direct header filter, so the duplicate generic Filters button is retired. The
normal Export dropdown contains current-view Excel · PDF · Print outputs; explicit selected
Excel/PDF actions are immediate pill buttons. `…` contains low-frequency page/selection actions
only and is not a dumping ground for daily work. Normal-state `…` owns `Scan Order`; selected-state
`…` may expose only actions valid for that exact selection. `New Sales Order` remains the only
permanently visible primary action. View/Search/Export/Columns structure, same-height selection
replacement and action-vs-control shape language are reusable Register Template law. Settings is
absent because the global Page Header gear owns the ERP's single Settings entry.

At the measured narrow target, the Toolbar must show every normal-state control without clipping,
shrinking frozen typography or moving the toolbar itself into horizontal scroll. The wide DataGrid
continues to own its own horizontal overflow independently.

**SALES ORDERS ROW CONTEXT MENU — APPROVED / LOCKED (Loo, 2026-08-11).** The desktop
right-click menu follows the approved 2990 Sales Orders action set and order exactly:

```
Edit
View
Print
────────
Cancel SO
```

**⛔ THE FOURTH ROW IS GONE — OWNER RULING 2026-09-26 (Jess).** `Request Delivery Order` left this
menu: it is Delivery's door and never a Sales Order control (§0.1 REGISTER CLOSE-OUT). The
paragraph below records how the row was worded while it existed.

**The fourth row is re-worded by the system-issuance rulings** (Jess 2026-08-16 / 2026-08-19,
overwriting the Loo 2026-08-11 `Issue Delivery Order` line): the SYSTEM issues the DO when the
governed gate is met, so no surface may carry an `Issue` control. The one governed manual door
is **`Request Delivery Order`** — the outstation trip's door, same single issuing path and same
gates — and that is the only act this menu row may hand off to.

**`Copy to new Sales Order` IS RETIRED — owner ruling (Jess, 2026-08-28, relayed by YH),
overwriting the Loo 2026-08-11 line above.** Jess called the act dangerous, and the code says why:
`copySalesOrderDraft` dropped each line's `attrs` — the fabric and colour a sofa is configured
with — even though migration `0374` opened that slot on the create door specifically so
configuration would cross, and two code comments claimed it did. The consequence was not a
visible failure but a quiet wrong one: a copied configured order reached Purchasing as a PO that
could not autofill. Both doors are removed (register row menu, and the object page's
`More actions`), and the `?copyFrom=` route branch with them — a door nobody can see is still a
door if the URL still works. **If Carres wants copy back it is a BUILD with its own card**, and
that card must answer what a copied promo line means, whether configuration crosses, and whether
a cancelled order may be copied — the three questions `§11` required and no document ever
answered.

**`Preview` IS RETIRED — owner ruling (YH, 2026-08-28), overwriting the Loo 2026-08-11 line
above.** The locked menu had meant `Preview` and `Print` as two acts: a governed document
preview, and the governed document output. Only the second was ever built. Both rows shipped
calling `openSalesOrderPdf(r.id, r.so)` with the same arguments, so the menu asked the reader to
choose between two names for one behaviour — the shape ERP-ARCHITECTURE ownership law C
(*a door, never a duplicate*) exists to stop. The duplicate label is removed and the act is named
once. **No capability was lost, because none was ever built behind the first name.** A real
preview act, if Carres wants one, is a BUILD with its own card — not a restoration of this row.

This is a Sales Orders module exception, not a Register Template requirement for every module.
The menu copies the reference action inventory and ordering; Carres frozen tokens, typography,
spacing, hover/current treatment, permissions and confirmation components still govern its visual
and interaction treatment. Each item routes to the Carres-owned capability rather than executing
foreign business rules inside the grid: `Edit` opens the full Sales Order Workspace in edit intent;
`View` opens the owned read view; `Print` uses the
governed Sales Order document output; `Request Delivery Order` hands off to the Delivery-owned
governed request door (the system still issues through the one path); and `Cancel SO`
uses the owned cancellation gate and destructive confirmation. The implementation cards must
define the unresolved permission, eligibility, copy-boundary and cancellation rules before those
new capabilities can write business data. Right-click is a desktop shortcut: it does not remove
the normal discoverable doors already governed for Edit, output or View Flow.

| What | Why it is not built |
|---|---|
| **`Request Delivery Order` in the Sales Orders row context menu** | §11's locked menu lists the row (re-worded from `Issue Delivery Order` by the system-issuance rulings), and the Cancel slice deliberately did not add it. It is **Delivery's** governed request door, not a Sales Orders capability — the menu item is a handoff, and the handoff belongs to whichever card next touches that Delivery-owned door. Adding it from the Sales Orders side would have minted a second entrance to another module's act. |
| **`Scan Order` in the normal-state `…` overflow** | The `…` overflow and `Scan Order` arrive together with the Intake card. Building the overflow first, with one item that answers `503`, would put an unfinished promise on an operator's screen — the exact defect the Settings gear's `Coming soon.` placeholder was. |
| **The follow-up action after a FAILED delivery** | The delivery-day action (`Deliver on {weekday, date}`) completes on delivered OR a Delivery Exception with its reason, and **nothing yet turns that exception into the next action.** Approved shape: one Exception plus a Reason, then the next action. Belongs to whichever card next touches the delivery day. |
| **Persistent Facts as a real strip** | RESERVED, not law. It needs the four facts to have ONE home first; on today's drawer they sit in four blocks under a frozen *"ZERO order data here"* ruling. **The first page migrated through `DetailShell` is where they get that home.** |
| **Gap** | RESERVED, not built. The upgrade trigger is written into the model. |
| **The drawer through `DetailShell`** | Approved as the destination; blocked because L4's persistent-facts tuple does not exist on the drawer yet. **Not a gap — a ruling.** |
| **The delivery-appointment task moving to Logistics** | Approved the day the partner portal covers appointments. Today only NETS has a login and that portal has no appointment screen. |
| **`order_payments` gaining a real reader** | The Record-payment button writes a ledger nothing reads. The fix is one audited RPC that writes `orders.paid` too — **never by summing the ledger**: `orders.paid` stays the money truth. |

# §12 · Implementation debt found by the 2026-08-06 audit

**Not architecture. Each one is a build slice, and none of them changes a business rule.**

| # | Defect | Evidence |
|---|---|---|
| ~~**D1**~~ | ✅ **FIXED 2026-08-06** — the list reads both PO sources through one shared helper. See §5.1 |
| ~~**D2**~~ | ✅ **FIXED 2026-08-06** — the door, the hook, the route and its suite are deleted; a guard asserts the route now 404s. See §9.5 |
| ~~**D3**~~ | ✅ **FIXED 2026-08-28 — and it was never "two spellings of one derivation".** It was **two questions**, each spelt once, in two files, with nothing naming the difference. `stageOf` answers *where is this order in the pipeline* — and `place` is a real slot there, because `controlTabOf` ends `return "proceed"; // confirmed OR autocount-placed`, so an imported row has to REACH `placed` for that fall-through to route it. The drawer's copy answered *what do we tell the operator*, applying Jess's 2026-07-02 ruling that an AutoCount import arrived already proceeded and is never "waiting for the dealer to push". **Merging them is the obvious move and it is wrong:** tried first, it moved imported rows out of `proceed` and six control tests caught it. The two questions now carry two names — `stageOf` and `displayStageOf` — one spelling each, in `components/StageChip.tsx` beside the type both surfaces already import. **That module is the home because the cycle was the cause:** the control imports the drawer, so the drawer could never import the rule back, which is why it was written twice. Eight tests hold both rules, including one pinning the single case they differ on so it cannot be tidied away. | fixed |
| ~~**D4**~~ | ✅ **FIXED 2026-08-27 — one money rule, asked once. And the audit was pointing at the wrong half.** What it described — *"the drawer separately fetches `order_payments` for Collected"* — had already been corrected on 2026-07-27 by C5, ten days before this row was written; the drawer's own comment carries the production receipt (SO-1209 read *RM 7,248 outstanding · HOLD DELIVERY* while `orders.paid` said paid in full). **What actually survived was worse:** the goods half came through the shared `orderMoney` while the storage half was re-derived locally as `invoiceTotal - collectedAll`, so the screen carried TWO `outstanding` figures — the money sticker showing the shared rule's goods-only number, the payment dial showing the local goods+storage one — and they disagreed on every order with a fee owing, with one of them captioned `holding delivery`. **No invention was needed:** `orderMoney` already took `storageOwing` and `storageReleased` and already returned `outstanding` / `holding` / `holds`; nobody passed them. **Two deliberate behaviour changes, both recorded at the call site:** a manager-released fee is now still OWED and merely stops HOLDING (C9's rule, which the local boolean folded away), and overpaid goods no longer silently offset a storage fee only a manager may waive (`ERP-ARCHITECTURE.md` §6.1). Four source-scan tests hold it, including one asserting the rule is called exactly once. | fixed |
| **D5** 🟡 | **Carrier rules are edited from one order's drawer.** Relocated by the Delivery Blueprint 2026-09-13 to central Delivery Settings (approved target, not built). | §9.5 |
| **D6** 🟡 | **`Issues module coming — needs the ops_issues table`** is a live tooltip on the Actions menu. A promise about the product on an operator's screen. | panel titles |
| **D7** 🟡 | **The `deliver_today` checklist is empty by ruling**, so an operator expanding the day's own action sees nothing. Correct by the rule (*nobody records "goods loaded"*), and worth knowing before somebody calls it a bug. | `order-action-checklist.ts` |
| ~~**D8**~~ | ✅ **FIXED 2026-08-27 — Orders stopped holding Purchasing's number.** `orderActionSignalsOf` read `hasMsbf ? 7 : hasSofa ? 5 : 7`, and its own comment said why: *"the supplier master holds production time as free text, so nothing can compute a real one yet"*. **Migration `0303` removed that blocker on 2026-07-28** — `purchasing_settings.order_by_buffer_days` is one governed, manager-editable value, which Purchasing's own reads already call `safetyDays` (`purchase-demands.ts:407`, `:611`) and `purchasing/MASTER.md:650` ruled visible as **`Safety days`** on 2026-08-26. Two arithmetics for one derived fact is Law D, so the ladder now takes the number as a parameter and `OperationOrdersControl` hands it Purchasing's. **The per-category fork went with it, and that is the second half:** it asked `lineCategory()` — the keyword parser `carry-forwards.md` records as display-only — to decide a business threshold, making it a third caller filtering on a guess. **`null` is not a default:** a window nobody has answered leaves the ready-date call amber rather than escalating it on an invented deadline. Two tests that pinned the old constants are rewritten to the governed contract; `lines` is now unread by the signals builder and marked so. | fixed |
| ~~**D9**~~ | ✅ **FIXED 2026-08-08** — `lineClass` answers `unknown` where it used to answer `acc`, and `acc` is now earned by an accessory word instead of by elimination. **20 orders that could never fail a stock check → 0**, with **zero** lines re-classified into anything else. Two follow-ups named and left open on purpose: delete the `lineCategory` display fold, and name the sixteen SKUs alongside migration 0148. See the D9 block above |
| ~~**D10**~~ | ✅ **RETIRED 2026-08-28, on the owner's explicit instruction** (red line 5 — the files were not deleted until asked for by name). **Half of it was already done:** `OperationOrders.tsx`, the 450-line kanban, no longer exists. What survived was a dead ISLAND the audit never named — `OrderColumn.tsx` had zero importers and `OrderCard.tsx` was imported only by `OrderColumn`, both orphaned when the kanban went. `OrderCustomerCard` was not a file at all: an exported component inside `OrderDetailDrawer.tsx` whose only importer was its own test. Its comment promised *"the Edit affordance only shows for status 'place'"* and the component carried no such check — unreachable, and fail-safe at the server (`update_order` 422s on a non-Place order), so no data was ever at risk. **Deleting it revealed more dead code, which is the point:** `CompactField` was its private helper and went with it, and two imports went stale. `GuaranteeCoverStrip` was NOT deleted — only the drawer's import of it; `PosOrderDetail.tsx` renders it. Precedent: the Cancel SO closeout deleted `CancelOrderDialog` for this exact shape. | fixed |
| ~~**D11**~~ | ✅ **FIXED 2026-08-28 — two controls, two handles.** `receive-po-<id>` named BOTH the primary `Check in` button and the always-available `Direct receive →` escape hatch, so a test could only tell two different affordances apart by their WORDS. The hatch is now `direct-receive-<id>`; the primary keeps `receive-po-<id>`. **It stayed open for a boundary reason, not a technical one** — `OhanaSofaTab.test.tsx` recorded it as *REPORTED, NOT FIXED* because *"renaming one reaches the component, and the S2 card rules components DO NOT TOUCH"*; that note is corrected in the same change. The suite that previously had to accept *either* control now asserts the hatch is present **and the primary is not**, which is the fact the shared handle could never express. Procurement suites 43 pass. | fixed |

### Sales Order accepted shared UI template — owner-approved 2026-10-01

The current operating composition below uses UI MASTER's confirmed shared template and the one kit.
Creation stays in the Sales Portal; Operation does not regain a New Sales Order or Copy order door.
The acceptance matrix records current implementation and proof, not a new Blueprint or new business law.

- Order list (owner 9 Oct 2026, v12 kit 11 Oct; UI MASTER §0 and §6.0): Sales Order Outright,
  `Open · Delivered · All`, one view button (`Sales Order` · `Overview` · `Payment` · `Stock` ·
  `Warehouse` · `Delivery`), and the Summary and Tasks panels, each collapsible. The list is the one
  listing engine (`register/DataGrid`, 15 Oct 2026): per-column sort, header value filters kept in
  the address, `Columns` and `Group by` (Delivery, Stock or Payment Status) in its ⋮ menu, ticks, the
  row menu `View · Print · Cancel SO`, and every PO, Delivery Order and Receipt number opens its own
  record. The footer gives the order count and the goods quantities; money totals live in the
  Summary. Row click opens the full Sales Order (Ctrl/⌘-click: a new tab). Monthly demand lives on
  Purchase Orders and opens this list narrowed on the customer's original requested delivery. The
  earlier register (Order summary rail, Table/Cards, row quick card) was retired on 15 Oct 2026.
- The SO quick card (`CompactModuleCard` in the kit Drawer, `SalesOrderCompactView`) keeps its
  approved content but has no entry point since the list opens the full Sales Order: one customer
  header carries name, SO, phone, independent sales/address expansion, source requested date plus
  Malaysia-day countdown, saved-version document, full-order door and Close. Info starts with
  sales/address open and Total payable/Paid to date/Balance due. Delivery starts with header details
  closed and Stock/Logistics/Customer/DO. Items, Communication and Timeline start closed. Items owns
  only goods/services, Unit price, Qty, two-decimal Amount and source Stock Status. Services read
  Service for stock. Building type, Floor, named Lift and stair carry stay recorded facts; missing
  stair carry is Not recorded, never a fabricated0.
- Delivery reads the existing Monitor projection for the final customer leg, excluding services
  from goods readiness. Known-order viewing retains completed source facts without adding them to Monitor work. Only operation/principal may edit unsettled, non-cancelled and non-completed scopes and the
  existing server gates remain authoritative. Customer date/time is separate from crew ETA.
  Customer information source starts at Pick one and requires an actual choice; the writer keeps
  contact/proxy evidence separate from the logged-in recorder. Logistics coverage preselection is
  an unsaved Assign logistics draft; its summary names only the saved partner. Crew, ETA, condo,
  reason and WhatsApp evidence remain in the existing Delivery forms. Cancel writes nothing;
  refused saves preserve input; successful saves fold the editor. DO conditions are read-only and
  cannot issue or release a document.
- Communication prepares drafts. Info reads active current Payment reminder/follow-up versions,
  Default first, only for an outstanding balance; the existing Invoice wording is its fallback.
  Delivery reads active current date-request templates from Delivery Settings, Default first, or
  existing Delivery details wording, addressed only to saved Logistics. No saved partner means no
  Logistics message door. Source references take precedence; without one a known SO supplies its
  actual number to protected {ref}. Kit browser Save as/Manage is separate from backend Settings;
  no new template store or send is introduced. Prepared messages are outside assignment editors.
- Timeline uses stored instants and the same canonical actor resolver as History/Revisions, from
  order-scoped actor records. A real person, shared/missing identity and explicitly recorded
  automation remain distinct; a missing name is Staff identity not recorded, never guessed System.
  Identity stays on the avatar; timestamps do not repeat a MYT suffix. Loading/error is explicit.
- Full order uses `/operation/orders/so/:id`, read-first with deliberate Edit, the existing responsive
  50/50 form/PDF and independent pane scrolling. Saved/current and historical documents retain
  their existing truth. Items has Item, Qty, Unit (RM), Disc (RM), Amount (RM); name/code/config share
  Item, totals preserve currency and category quantities. Structured or counted legacy service-size
  summaries print each quantity once. Null stair carry is blank in Edit and remains null in an
  unchanged save payload; explicit0 remains0. View switches, historical return and number-to-id
  resolution retain the Register return state. Cancel/Back preserves the original list context.
  Source receipts remain unconfirmed until Stock proves an exact-line posted, non-void receipt.

**Current release evidence — production-verified filtered monthly drill-down, ledger repair and bounded existing-path acceptance, 2026-10-04.**
PR1888 exact head `dd581fb3139b9539216f1f1c9ddc25b107e3d4a5` passed full CI37207794735 and
merged as `36d96ac427f059901f6fdf2d623bd6277adeb611`. Deploy37208534384 succeeded;
independent verification matched both Pages projects, both canonical domains and API health.
The real filtered-month walk and reload/Card/clear-condition proof below close this read-path repair.
The same release retains the independently delivered SO PDF change; its source owner remains unchanged.
Supporting ledger proof: PR1883 exact head `016dd27f22c9eb1f891a6b01a4bcb66c69a2dc60` passed full CI37204713835 and
merged as `7f662b505c0e1c64853a295a587218626046cd7e`. Deploy37205596250 succeeded;
independent verification matched both Pages projects, both canonical domains and API health.
On a freshly loaded target, Logistics · Operation opened SO1368 History/Revisions and returned to
Cards/search1368. At390px SO1362 History expanded its existing Loan offered note whole, closed with
Escape and retained the same order; no nested buttons or page horizontal overflow. Both inspected
orders' Revisions show their original/current record without a long note: the Revisions cut-note
variant is covered by the136 ledger/revision/form checks, not by a manufactured production record.
The matrix retains earlier source-specific evidence: PR1881'sf7857f6 completed/open Delivery and
166 scoped checks (CI37201089568, Deploy37202073286), and PR1878's086f23d fact/template/context/monthly
proof (CI37198797912, Deploy37199668418). These checks do not prove a live business save.

| Existing operating surface | Measured evidence and current acceptance | Boundary / responsible owner |
|---|---|---|
| Listing/search/selection → Table/Cards → quick view | Real Principal SO-1368; saved money and lineage, goods-only Items, separate details; selection/search return covered by real walks and Register checks. On086f23d Cards reads Not delivered, matching Table; search1368, Cards and selection survive all four views and Edit/Cancel/Back. | Orders + shared Register; loaded scope remains explicit |
| Customer/Logistics editors and DO | Pick one with disabled Save; unsaved NETS coverage suggestion, Cancel returns Not assigned; actual0/1 goods, Date not confirmed, No DO yet and non-interactive conditions. The same Customer/Logistics Cancel path was rechecked onf7857f6 as Logistics · Operation. Failure/retry is tested. | Delivery owns writes and release gates; no live Save performed |
| Formal FullPage → Edit → Cancel → Back | Real saved PDF and equal752px panes at1800px were verified on the adopted template. On086f23d unknown stair carry reads Not recorded and Edit stays blank; Services prints King ×2 once; all four views retain return context. Onf7857f6 the saved PDF, equal752px panes, blank Edit/null read, counted Services and Cancel/Back were rechecked. | Orders owns commercial edits; no live full-page Save performed |
| Revisions / History / Order Route | Real SO-1368 original/current revision and Jess · Principal history; goods/Delivery/Payment owner doors. Real SO-1362 has two legs, two issued DOs, delivered-to-customer and paid-in-full; missing final photo remains visible. | Orders read-only fan-in; receiving/void/amendment and older revision live variants are not all certified by this walk |
| Communication / Timeline | Current backend libraries read; on086f23d Standard reminder renders REF: SO-1368 and recorded events identify Jess. Recorded timestamps and role/read-error checks are covered by tests. | Payment/Delivery own templates and messages; no send, settings change or attachment upload |
| Monthly demand | Oct2026 shows11 total/not-delivered goods; on086f23d the month door automatically clears old1368 search; after clearing retained selection,7 orders reconcile Mattress4/Bedframe3/Sofa2/Accessory2. | Orders owns report; filtered category/source coverage and exceptional receipts remain broader ScopeF acceptance, not certified by this single month |
| Existing Workspace Working Panel | Real Team Work search1368 names the order and the SO button renders its saved document. It uses the existing Work composition and file drawer. | Workspace-owned surface; this release does not claim shared-card adoption or a new formal-object door there |
| Permissions, refusals and read failures | 086f23d browser proof began as Sara · Principal; the browser session changed externally to Logistics · Operation, after which a fresh full path retained search/view/selection. This is not controlled role impersonation. API dealer rejection and adapter finance/read-failure cases pass; existing form refusal/retry preserves evidence. | Orders/Delivery/shared guards; no additional controlled role acceptance is claimed |

**Completed-order projection — BUILT / PRODUCTION VERIFIED:** known-order reads retain completed
Delivery facts through the same builder; Monitor keeps its open-work entry rule, cancelled orders
stay excluded and completed writers stay closed. Onf7857f6 SO-1362 compact Delivery shows Stock1/1,
AL,17 Sept ·2 PM to5 PM and DO-130926-3223; Customer and Logistics have no editor door. DO conditions
remain non-interactive. Order Route separately retains NETS/DO-130926-0842 on the transit leg and
AL/DO-130926-3223 on the customer leg, plus the truthful missing final photo. Before/after Monitor
both show96 Work to do,0 Delivery schedule and no1362 search match. SO-1368 retains0/1 goods,
Not assigned, Date not confirmed, No DO yet, Pick one/disabled Save and unsaved NETS suggestion;
Cancel keeps the saved facts. Completed Delivery was checked at1146/480/440/420/390px without page
horizontal overflow. The target includes PR #1879's separately approved shared header and Balance
due correction; its governing tokens/composition remain the shared authority.

**Safe refusal/recovery acceptance — completed locally on the current source:**37 web checks
(`SalesOrderReadFailure`, route query, Delivery fleet forms, historical documents, number door)
and39 API checks (by-number, route goods, changes, revision documents, Timeline) passed. These cover
403 without retry,404,500/retry, owner-read degradation without fabricated facts, scoped reads,
no-change/refused/mixed amendments, historical signature/receipt cutoffs, existing-document reissue
refusal, source/proxy separation and Cancel retaining input. The exact full CI/deploy also passed.
They use isolated/mocked reads/writers; a passing route test is not a database rollback proof.

**Filtered monthly drill-down — BUILT / bounded PRODUCTION VERIFIED2026-10-04:** the month door retains selected Sales Location, customer State/City and Product category as explicit, clearable Register conditions, while clearing stale search. Direct view switching still clears the other view's conditions. Monthly classification and Register narrowing reuse one shared category function; opened order objects retain their complete goods/commercial truth. On the freshly loaded36d96ac release, Logistics · Operation selected Carres Kota Damansara + Mattress; October showed1 physical piece. Clicking October opened only SO-1368, with all three conditions visible and search blank. Reloading the exact URL retained that one loaded row; switching Table → Cards retained one order. At390px removing only Product category expanded to SO-1368 and SO-1358, retaining October and Carres Kota Damansara in the visible conditions and URL. Saved screenshots record the1146px loaded Table,390px filtered Card and390px cleared-category result. State/City combinations are covered by functional checks, not claimed as a live sample. Register/monthly UI checks121 and shared monthly arithmetic checks16 passed. Separate baseline report/query/API checks45 passed, including unknown-source/legacy allocation and export-model coverage; these are fixture checks, not production data-ledger certification. Purchasing's reused report has its own month door and retains owner responsibility for equivalent scope reconciliation.

**Whole-module remaining acceptance and capability register — concrete ownership, not a complete-module claim:**

| Class | Specific remaining item / current truth | Existing owner and next action |
|---|---|---|
| Approved capability, current implementation gap | New SO and SUB allocation formats in§0.1 are not implemented; existing identities and `(n)` revision presentation are preserved. | Orders/Sales Portal with Rental: deliver the approved allocator/reference compatibility as its own vertical slice; prove collision handling, saved-number preservation and new formal documents in an isolated environment before production rollout. This card/read-path proof does not implement numbering. |
| Current authority resolved; a separate future policy is absent | Existing unnumbered amendment documents read Not recorded, confirmed absence No amendment. An SO revision or UUID cannot become a public Amendment No. | Orders keeps the existing identity/absence rules and verifies an existing numbered/unnumbered amendment read when one is available. A new public numbering policy needs an explicit owner ruling only if that new capability is commissioned; no numbering choice is needed to preserve the existing workflow. |
| Delivered UI correction; exceptional sample bounded | History/Revisions now reuse the admitted full-value door. | Orders:136 ledger/revision/form checks passed;7f662b5 History long-note expansion/Escape, both Revisions entries and Cards/search return are verified. A live Revisions long-note sample was absent in the inspected orders; no fabricated record was written. |
| Cross-module source gap | Delivery MASTER's current measured block includes earlier-leg arrival enforcement, independent split-trip arrangement and one scheduled-date writer. Order Route reads the owner records; this release does not add a release writer. | Delivery BUILD owns those guards/records: prove leg2 refusal before leg1 arrival, trip-specific carrier/date and the one scheduling source in isolated fixtures, then verify its production slice. Orders retests the same route after that source changes. |
| Cross-module source reconciliation | Orders§0A3/F records PO quantity/source-lineage, shared-line receipt allocation and pre0471 Unit-to-line ambiguity. Current Batch revisions must be checked before calling any older limitation an extant gap. | Purchasing/Stock own source identity: reconcile current PO revision/receipt/Unit bindings against their MASTERs, prove no duplicate coverage per SO line, then recheck Orders Route/monthly counts. Orders does not repair supplier or Unit ledgers from a read view. |
| Safe isolated verification still owed | Actual SQL rollback/serialization with commercial, stock and money consequences is not proved by mock route tests; all-role source RLS and exceptional historical/void/split variants are not certified by the two real reader sessions. | Orders/API with the affected source owners: use throwaway Postgres plus controlled ERP fixtures to assert refused/concurrent changes leave every stored ledger unchanged and reader roles cannot cross scope. Local Postgres verification of the f7857f6 main baseline passed15 amendment-lane,5 internal duty-holder and10 unproceed commitment checks (30 total). The initial unproceed fixture setup failure was resolved with local-only order/PO/line records satisfying current Purchasing Settings, then all10 checks passed, including refusal rollback, missing/different-dealer permission rejection, negative control and two-connection source-lock serialization. These PostgreSQL checks do not certify all-role RLS or every historical/void/split variant. Fresh replay retains7 historical migration failures (0149,0317,0339,0398a,0453,0561,0588), so it is not upgrade proof. Review-only PR1834 already records55 candidate-branch SQL checks, including concurrency and rollback; that evidence is reusable research, not current-main or production certification. Complete the missing fixtures and current-main coverage separately; this release changes no SQL or RLS. No production fault injection or role grant is authorised by this acceptance. |
| Safe report/read verification and observed repair |45 baseline report/query/API checks passed for filters, unknown/legacy source handling and export-model parity. The36d96ac live category/location/month walk, loaded reload, Table/Cards and single-condition clearing verify the repaired month door within the measured scope. An issued historical file beyond the inspected current version remains unverified. | Orders has delivered and verified the repaired exact-scope month door, preserving source ownership and complete order objects. Purchasing checks its equivalent report door. Existing historical-file retrieval remains read-only, with truthful absence where no file exists. The unfiltered October7-order/11-goods proof closes only its measured case. |
| Real business action required for additional production evidence | Live full-page correction/amendment approval/cancellation and Delivery save, outbound messages, attachment upload, PDF download/printing completion. | Orders/Delivery/Payment/Documents retain their existing writers. Engineering first completes isolated success/refusal/rollback verification; production proof follows a separately authorised real operation, without creating or changing a customer order just for this UI acceptance. Saved PDF rendering is already verified. |
| Intentional scope and presentation boundary | Monthly multi-selection is withdrawn by the current single-choice owner ruling; Work's existing panel/document drawer is not this Register Drawer. New forecast, Copy/New office SO and other-module header adoption are not part of this release. | Orders/UI/Workspace preserve their governed controls and owner boundaries; do not turn these intentional choices into implementation gaps or import customer headers into supplier/source-free objects. |

The current Register/quick-view/formal-object repair and its safe acceptance are delivered within
these bounds. This is a reusable UI and read-path baseline, not certification of the whole module,
all approved evolution, every role or every live business action.

### Solid SO status pills — owner confirmed 2026-10-02

APPROVED / implementation authorised. Listing and quick view use the shared StatusPill recipe:
white text, solid canonical semantic fill, no decorative icons. Fully delivered / Paid in full are
green; Partially delivered / Partially paid are blue; Not delivered / Unpaid / Amount unconfirmed
are grey. Stock Status words and tones follow "Stock Status" below (owner ruling 2026-10-05; the
receipt-based stock words are retired). Red requires an actual late/blocking condition, never
unpaid alone.
Existing source calculations, full labels, filter/search/sort/export and permissions are preserved.
Related-document discovery and unrelated Route/Monthly previews are excluded from this release.

### Stock Status — owner ruling 2026-10-05 · APPROVED / NOT BUILT (local preview first)

One Stock Status per goods line and per order, about **goods only** — never Delivery release and
never a service line. It reads Stock's reservation facts (Stock MASTER §4) and Purchasing's PO
lineage; it calculates no second stock truth.

| Word | Meaning | Pill tone (UI MASTER §3) |
|---|---|---|
| `To purchase` | required goods are still to be bought for this order | grey (waiting) |
| `Awaiting goods` | the goods are bought; legend `Waiting for goods from the supplier.` | grey (waiting) |
| `Partially ready` | some, not all, of the required quantity is usable and reserved to this SO | blue (partial) |
| `Ready` | all required quantity is usable AND reserved to this SO | green (complete) |

- **Damaged or wrong goods** show as a separate indicator beside the status, never as a fifth state;
  they are never counted as ready.
- **A failed read** shows the error with `Try again`, never a status (the former `Receipt
  unconfirmed` wording is retired).
- **Manual line action `Reserve stock`** — sentence `{n} in stock. Reserve for this order.` — reserves
  ordinary warehouse stock through Stock's reservation door. Goods bought for the line need no action:
  they are reserved on receipt (Ready Stock law above).
- **`Reserve stock` follows the line's uncovered quantity — owner ruling (Jess) 2026-10-05 · APPROVED
  / NOT BUILT.** Uncovered = ordered quantity less non-cancelled PO lineage less Units already bound to
  the line (Stock MASTER §4). Need 3, nothing covered: reserve up to 3. A PO covers 2: reserve the
  remaining 1. PO lineage and reservations cover all of it: the action does not show. Never simplify
  this to "a line with a PO hides the action". The door rechecks the uncovered quantity on the locked
  row before every reservation. Reserving never releases or replaces a PO automatically; to use stock
  instead of a PO, staff change or cancel the PO through Purchasing's existing route first.
- **One coverage fact (Law D):** the SO list's Stock Status, the `Reserve stock` quantity and SO Batch
  demand read the same coverage (`so_line_remaining_requirement`), so goods received and reserved for
  a line are never shown as to buy or bought again. A difference between them is an engineering
  defect fixed in the shared arithmetic, never with a page-only patch; only a needed business-rule
  change is reported to the owner.
- **PROPOSAL / NOT LAW (shown in the local preview):** which word an order or line shows when its
  quantities mix states, e.g. part bought, part not.

### Related-document discovery in Listing — owner approved 2026-10-02

APPROVED TARGET / NOT BUILT. Column settings expose Amendment No, PO No, DO No, Invoice No
and Receipt No. Existing PO/DO fields remain; add missing document fields without duplicating
status filters. Amendment status is explicitly rejected for this request. Search matches linked
document numbers and returns their owning SO, even when those columns are hidden. Each recorded
number opens its exact authorised document. Multiple related documents retain complete search
coverage and expose the full list; no fabricated IDs or inferred lineage.

If no amendment exists, print `No amendment` without a link. Distinguish a document with no
recorded number, loading and a failed read from genuine absence. Amendment numbering must use
existing authoritative document identity; an internal UUID or SO revision is not automatically
an Amendment No. Receipt and invoice links preserve Payments ownership and permissions.

Implementation and production release authorised through the dedicated BUILD controller.
Built and merged in PR #1850 (`2fbc2b62ffcc23c23e869f236c976ee1a3102638`); API lineage,
hidden-column search and exact doors have focused coverage and the complete CI passed.
Release revision proof: [Deploy production run 36984977880](https://github.com/wenwei4046/Carres-Portal-v2/actions/runs/36984977880).
This delivery does not resume unrelated Route/Customer/Monthly preview work.

### Optional Listing grouping — owner confirmed 2026-10-02

Default None; existing ⋯ tools offers None / Delivery Status / Stock Status / Payment Status.
Use one grouping at a time, section title + filtered SO count + collapse, shared column headers
and one toolbar/search/selection/export engine. Row status pills remain. Reuse UI MASTER
§6.2 grouping (optional `Group by`). Built and merged in PR #1850; the former 72-order local pilot
is historical acceptance evidence, not the authenticated production dataset.
Document discovery stays governed by the earlier related-document section; Amendment No, not
Amendment status. Existing unnumbered amendments are Not recorded, confirmed none No amendment,
and failed source Unavailable. Independent Amendment No allocation remains an authority gap.


Owner correction2026-10-02: toolbar omits the duplicate SO count; footer keeps filtered SO count and quantity. Listing uses COPY-STANDARD’s `Listing` tab word.

**SO file preview — owner approved 2026-10-04:** The source-owned preview uses the shared `PdfPreviewHeader`: `Sales order PDF · {actual SO number}` at left, existing saved-document `Download` and `Close PDF` × at right. Zoom stays on the next row, then the actual PDF. Identity and Close remain available during loading/error; Download is disabled until its saved Blob exists. No separate Close row. Close PDF returns to Info and focuses the SO number; the dark Header `Close order` × closes the whole Register Drawer and returns to its opener. Neither control saves business facts or changes current/historical issued documents.

**2026-10-04 owner-approved shared Header colour:** CompactModuleCard uses the dark identity Header defined in UI MASTER §4.3; sales/address disclosures stay in their existing order and open independently. Countdown is white label text, without a pale fill. SO Info money uses `Balance due`, matching COPY-STANDARD’s SO totals rule and the saved PDF; amounts and calculation are unchanged.

### Items detail density — owner-confirmed 2026-10-04

The full Sales Order Items table keeps each line’s quantity and amount plus Total payable.
Remove the repeated Quantity/category and Services prose underneath that table; those facts
are already visible in the rows. Payment transaction details and financial totals remain.

**Confirmed card correction delivery — production verified 2026-10-05:** UI MASTER §4.3 owns shared Header, control skin/density, disclosures and current release proof (PR1893/1896/1897, production2ce91e2d). Orders owns the full-page Items and Payment rules above; MODULE-CARD-TEMPLATE is the only shared card contract. Real SO-1368 retains quantities1/1/2, totalRM2,759, paidRM1,380 and balanceRM1,379 after duplicate prose removal. Both Slip doors contain attachment icon + Slip. This is scoped presentation delivery, not whole Sales Order business/module completion or universal other-module adoption.

**Owner-confirmed SO template — 2026-10-05:** shared dark Header → address → sales facts → module tabs → module summary. Address stays visible by default in Info: full wrapping address left, access facts right (200px column, 12px gap), grouped as `Condo · Floor 1` and `No lift · Stair carry: 4 items`; omit stair carry when empty, not recorded or zero; at card widths ≤440px access facts move below. Never truncate the address or reserve a fixed height. Sales facts follow in this exact order: **SO Doc Date / Planned production start / Sales Location / Salesperson**, label above value, four columns above440px and two at≤440px. SO Doc Date reads `placed_at`; Planned production start reads `proceed_date`, not the actual hand-off `proceeded_at`. Missing Planned production start is `Not recorded`. Sales Location uses outlet name with dealer fallback; Dealer is not a duplicate display field. Info summary is **Total payable / Paid to date / Balance due**, matching the PDF. Remove the SO Info details panel, Email, Dealer, repeated Stock/Payment/Delivery status rows and Related documents. Item-level PO/stock and module-owned documents remain in their owning surfaces. Items, Communication and Timeline start closed. All chats must reuse `CompactModuleCard`; no copied preview HTML.
