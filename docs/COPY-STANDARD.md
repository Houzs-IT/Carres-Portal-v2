# Carres Portal — Copy Standard

**30Oct shared UI intake:** current visual measurements and Shell/Send-card composition live only in `ui/MASTER.md`. The Send task uses Download → WhatsApp or Email → Record the result; this changes presentation, not the owning action meaning. Preserve exact document/version, recipient, actual actor/time and per-document persisted outcome. Opening a channel or downloading a file never means sent or done. Existing module approval/issue/send wording remains governed here and in its MASTER.

**Supplied template display grammar:** stock age, where already applicable, is `{n} days` (e.g. `112 days`), not rounded months. Governed relative deadlines may show `Late {n}d` / `{n}d left`; the underlying deadline, working/calendar-day basis and status meaning remain module-owned. Quantity keeps its own column; an item's second line is specification, not a second quantity location.

## Sales Order listing labels · owner3Nov2026

The full Sales Order view, column chooser, accessible/export labels and date filters use **Proceed Date** for the existing processing column (orders.proceed_date), and **Customer Original ETA** for the existing preserved revision1 customer-request date. Headers are PROCEED / DATE and CUSTOMER / ORIGINAL ETA. This is the owner's display-name correction only: no source, arithmetic or date meaning changes. The separate actual release timestamp and Logistics ETA remain distinct facts; other module/form wording is unchanged.

## Current template copy correction — owner24Oct2026

The latest Sales Order Template Spec in UI MASTER governs label case and missing values across all modules: field labels Title Case, table headers CAPS, sentences/notes sentence case. Missing values show nothing; `Not recorded` is retired as an empty-value placeholder, including quick cards and generated document fields. Keep labels, truthful read/error/permission/setup states and required-field validation. `Not received`, `No PO yet` and other actual business states remain facts, never invented to fill an empty value. Historical quoted observations containing the retired wording are evidence only. The optional Journey-step dash marks not-applicable, not a missing value. UI MASTER owns the exact current type/colour/geometry; this file owns copy.

Order Route Overview uses one Journey line and Purchasing/Supplier, Warehouse, Logistics and Payment cards. `Now` is the current visual focus word; no generic GOODS band duplicates those cards. Source-qualified per-line goods facts survive inside their owners and Map/Documents. Existing parallel work is not serialised by the one Now marker. UI MASTER records the supplied nine display slots and the missing Ops§4 source; do not invent its business rules.


## Purchasing21Oct design vocabulary intake

Presentation source: export28; [UI MASTER](ui/MASTER.md#purchasing-design-handoff--21-oct-2026--it-entry) and [Purchasing reconciliation](purchasing/MASTER.md#latest-purchasing-design-intake--21-oct-2026). This intake does not override existing governed action meanings, identifiers or approval permissions. Latest source vocabulary to map to existing components:

| Context | Design wording / status |
|---|---|
| Receiving tabs | Not received · Received · Differences; default Not received (already directly approved) |
| Column presets | Overview · Purchasing · Warehouse; column visibility only |
| Claims list | To do · Waiting · Closed · All; first date Claim Reported; retain backend state meaning |
| Return/Repair/Showroom task views | To do · Waiting · Done · All; use source-specific Closed/Done semantics rather than one blanket substitution |
| Missing Unit information | Unit ID not chosen · Unit ID not linked · Choose Unit ID; distinguish absent selection from absent lineage; do not hide behind generic “not recorded” |
| Claim follow-up | Claim not sent · Reply {date} · Reply late · Evidence missing; use real source timestamp/status |
| Performance summary | Supplier replied on time · Picked up on time · Back on time · Arrived on time · Collected on time · Replied on time; only with defined denominator and persisted evidence |
| Create form | Clear the form; more menu last; dirty guard required |
| Draft paper label | WHAT WE ASK; document contents remain under PDF/module authority |
| Stand-in actions | Record pickup / Record inspection / Record move are prototype labels, not evidence of built actions |
| List pager | Rows {size} · {page}/{pages}; filtered count/totals remain; no record-card footer.20and1/1are sample values only |
| Context-dependent source terms | “passed” and RO reply reasons remain source-specific; never globally replace a backend enum through a copy change |

Source task-title examples: Share claim · {n} pc; Ask to confirm the claim result; Issue repair order; Confirm tomorrow's pickup; Pickup missed; Ask when the goods will arrive. They describe owning actions, not a second task engine. Source RO reply reasons: Material unavailable / Production delay / Transport delay / Partial quantity ready / Supplier holiday / Other. These are received design options; module/backend taxonomy is not changed by this publication.

---

> The single source of truth for how UI text is written across every page of
> `apps/web`. **Read this BEFORE writing any button label, section title, row
> line, empty state, error, or tooltip.** Locked with Jess (COO) 2026-07-22.
>
> If any older chat, memory, or doc contradicts this file, this file wins.
> The UI-KIT points at this file as the authority for microcopy.
> Purchasing work must read [Purchasing UI dictionary](#purchasing-ui-dictionary) and the exact
> per-page column lists in Purchasing MASTER §9.1–§9.4; older labels in other modules do not override it.

### Fabrics panel Export / Import — Houzs Fabric Converter (Weisiang's ruling 2026-10-22; BUILT ON BRANCH #2126)

Follows Houzs `frontend/src/pages/scm-v2/FabricTracking.tsx:66-129`. Buttons `Export CSV` · `Import` (principal only) ·
toggle `{n} retired hidden` / `Showing {n} retired` · success `{n} new, {n} updated. Check the list, then press Save.` ·
errors `No fabrics to export.` · `Could not read that file. Use a CSV or Excel file.` · `Nothing imported. {reasons}` ·
stock columns (CSV headers, Houzs `fabric-csv.ts:42-53`) `price_sen` · `soh_sen` · `po_outstanding_sen` · `last_month_usage_sen` · `one_week_usage_sen` · `two_weeks_usage_sen` · `one_month_usage_sen` · `shortage_sen` · `reorder_point_sen` · `lead_time_days` · reasons `Line {n}: {column} "{value}" is not a number.` · reasons `Line {n}: fabric code is blank.` · `Line {n}: {column} "{value}" is not Price 1, 2 or 3.` · `Line {n}: active "{value}" is not yes or no.`

---

## Narrow contextual-panel copy — owner17Oct2026 · APPROVED TARGET / NOT BUILT

Use existing `Summary` and `Tasks` names for their narrow overlay doors and panel headings;
retain accessible names when the door is icon-only. Existing `Close`/hide controls and Escape
return to the same page without discarding work. No new “compact mode”, “narrow mode” or overflow
business vocabulary. The menu64/overlay/one-line-toolbar geometry and triggers live only in
UI MASTER's17Oct narrow-panel contract; module facts, task wording and permissions are unchanged.


## System-wide document number display — owner24Oct2026

**APPROVED TARGET; APPLICATION ADOPTION NOT VERIFIED.** For the new date-bearing format, join the governed prefix directly to the date and use one hyphen before the serial: `DO261024-0001`, `PO260928-0004`, `GRN261008-0001`; PR/RO/DR/CO/TR follow the same separator shape. The supplied CR example is format evidence, not a new universal prefix. Preserve each family's approved identity, business partition, allocation/privacy and revision rules. A supplied serial example does not change random versus sequential allocation. Historical sheet references such as `PO/2607-035`, supplier-owned references, Unit IDs, issued documents and saved record identities remain unchanged. Do not renumber or silently normalise old documents; preserve original links and search resolution. Date-bearing new shapes use the governed original document date; examples do not permit guessing a missing date. UI MASTER owns presentation, while each module's numbering law owns allocation. Resolve any new allocator/date-granularity policy explicitly before build; no production data change is authorised here.

## Maintenance switch copy

The same words and look in every system of the group; the switch is in the IT Hub. They are in `words.ts`
(`apps/web/src/systemUpgrade/`, copied in the engine). Times are Malaysia time as `10:00 pm`, with the day when it is not today.

- **Days ahead:** `Maintenance on {day}, {time} to {time}.` · `The system cannot be used then. Please finish your work before it starts.` · button `OK`
- **Cancelled:** `Maintenance on {day} is cancelled.` · `You can work as usual.`
- **15 minutes before:** `Save your work now.` · `Maintenance starts at {time}.` · `{n} min`
- **Cover:** `Under maintenance` · `Back around` {time} · `It is taking a little longer than expected.` · `This page opens by itself when it is ready. No need to refresh.` · `What you typed is still here. Please keep this page open.` · `Your last press was not accepted. When the system opens, check the list before you press again.`
- **After:** `The system is open again. Please save your work.`
- **Tester:** `Tester` · `Tester code` · `Enter` · `Testing during maintenance. Changes are real.` · `Leave testing` · `This code does not work for this maintenance.` · `No answer. Please try again.`
- **Delivery Planning, only when something waits:** `Came in during maintenance · {n}` · `The system could not save these. Try again, or enter them yourself and press Done.` · `Show` / `Hide` · `Try again` · `Done`

## Why this exists

Every screen the operations team uses must let a no-experience operator do
their job without asking anyone. **Text is the training.** Icons alone do not
teach. This document is the standard for how to write that text so a new hire
can walk up, read the screen, and act.

Two hard beliefs behind the rules:

1. **Words are the interface** for a productivity tool. "Minimal text" is a
   mobile / marketing dogma — it does not apply here.
2. **Same word, same meaning, everywhere.** Synonyms across pages are the
   #1 reason a new hire gets confused ("Is 'Chase' the same as 'Follow up'?").

---

## The 10 rules

| # | Rule | ✘ Bad | ✔ Good |
|---|------|-------|--------|
| 1 | Button = verb + object | `OK` · `Submit` · `Send` (alone) | `Issue PO to Ohana` |
| 2 | One action → one word | mix send / raise / place | `Issue PO` everywhere |
| 3 | Numbers up front | `There are 2 POs to issue` | `2 to issue · 1 past the order-by date` |
| 4 | Skip the obvious | `Below is the list of suppliers` | (just show the list) |
| 5 | Empty states teach | `No results` | `No purchase orders to issue.` |
| 6 | Errors give the fix | `Invalid input` | `Master row missing G column. Ask Sales to fill it before Monday.` |
| 7 | Tooltip = WHY | button `Issue PO` · tip `Click to issue` | button `Issue PO` · tip `Creates the PO number and the document Ohana receives` |
| 8 | Same word app-wide | Orders `Confirm ready date` · Purchase `Follow up` | Both say `Confirm ready date` |
| 9 | Zero jargon — **unless the team already says it** | requisition · expedite · MRP · `GRN` as a VERB | order · call · plan · check in · `GRN` as the DOCUMENT (see the document/act split) |
| 10 | Cut a sentence if possible | `Please note that this order...` | `This order is 1 day late. Issue PO now.` |

## Primary School Standard English — owner ruling 2026-08-14

Every Portal instruction must be understandable the first time a new employee sees it. This is
professional Plain English: clear, short and consistent. Formal documents keep correct business
English; complexity is never used to make an instruction sound official.

- Aim for no more than 12 words per sentence.
- One sentence states one fact or one action.
- Prefer common governed verbs: `Call`, `Ask`, `Check`, `Choose`, `Save`, `Upload`, `Record` and the
  business-specific verbs in this standard.
- Ban vague substitutes such as `Process`, `Handle`, `Proceed accordingly` and `Resolve` without
  naming the concrete result.
- Print full dates such as `18 Aug 2026`; actionable work also carries its governed weekday/date.
- Errors name what is wrong and exactly how to fix it.
- **A screen line is at most 6 words (owner ruling 2026-09-25).** The first line names the fact
  or the act; the second line gives the one reason. On a delivery hold, money says `Paid` or
  `RM {amount} unpaid` — never `still to collect`, `outstanding` or `Money in full`.
- **WHO + ACTION + OBJECT (owner ruling 2026-09-25).** A status or action line says who does what
  to what: `Get delivery date from NETS` · `Ask NETS for the result` · `Record payment`; a fact
  line says who and what: `Collected by NETS` · `Customer refused delivery`; a gap line says what
  is missing: `Driver and vehicle not recorded` · `Building type not recorded`. `Open`, `Show`,
  `Process`, `Handle` never label an act — a door is the document number or the sentence itself.
  (The Work two-line pair `Call {company}` over `Get the scheduled delivery date` is already two
  lines and stays.)
- A button says what pressing it does: verb plus object.
- Keep necessary business nouns (`Purchase Order`, `Supplier`, `Deliver To`, `Unit ID`, `Invoice`,
  `Credit Note`, `Claim`, `Consignment`) and provide a simple first-use explanation through Help.
- The official record is Simple English. Original customer, staff and partner words remain
  preserved; optional Chinese/Bahasa Malaysia help explains but never creates a second truth.

`Send` is banned from Portal action labels, buttons and Current Action copy. It hides the actor,
channel, object, recipient and required result. Name the real act instead: `Email PO-2041 to Hooka`,
`Ask Lim for mattress photos`, `Upload delivery note`, or `Record TCF's reply`. `Open WhatsApp`
names navigation only; opening the channel never proves that the business action is complete.

## Two-Line Action Copy Standard — owner ruling 2026-08-14

An actionable alert, Work row or detail-page current action uses:

```text
[Current fact/problem]
[Action + object] · [recipient + required result]
[Governed working weekday/date]
[Verb + object button]
```

- Line 1 states what is true; the object identity stays in the governed row/card header or object
  field and is not repeated when that context is already visible. Use normal register text size
  and medium/semibold weight.
- Line 2 identifies `ACTION + OBJECT · TO WHOM · WHAT IS NEEDED`; one size smaller and regular
  weight. Never show a bare verb.
- Owner is structured identity resolved by the action's Owner Rule. Show it as governed avatar,
  metadata or Team Work group, never as repeated sentence text. My Work may omit the current
  user's identity because scope already answers who.
- The channel is named when transmission matters: `Email`, `WhatsApp`, `Call` or another governed
  channel. `Send` remains banned.
- Each line is one sentence. It should fit one desktop line but may wrap to two narrow-screen
  lines; never ellipsize the party, amount, document or date needed to act.
- Red is reserved for late, blocking, safety, custody or money risk. Missing routine data is
  not made red merely to attract attention.
- The row exposes one primary action. Parallel actions remain visible through the governed `+N`
  expansion; no copy hides them.

Example:

```text
Mattress measurement video is missing
Ask Lim for the required video · Record their reply.
Fri 14 Aug
[Ask customer]
```

Further governed examples:

```text
PO-2041 Version 1 has not reached Hooka
Email PO-2041 Version 1 to Hooka · Ask for delivery confirmation.

Delivery note DO-883 is missing
Upload Hooka DO-883 · Link it to PO-2041.

Hooka has not replied
Call Hooka about PO-2041 · Record item availability.

PO-2041 Deliver To has changed
Email PO-2041 Version 2 to Hooka · Ask them to use AL Sungai Buloh.

Unit CU-000128 is damaged
Hold CU-000128 · Add photos for Purchasing.

PO-2041 price changed to RM1,250
Check PO-2041 · Accept or reject RM1,250.

Customer delivery is at risk
Tell the responsible salesperson · Record the new date, 25 Aug 2026.
```

An action whose Owner Rule cannot resolve a person does not hide two actions in one line. Repairing
the roster/duty/cover fact is the current action; the business follow-up becomes the next action:

```text
PO Duty has no holder
Add today's PO Duty holder · The system must route PO-2041.
[Open duty roster]
```

The two-line ACTION form is not forced onto completed records, small field validation or empty
states. **History and Revision records use their own governed three-rank grammar in
`ui/MASTER.md`: what happened first, who/when second, and only the important result third.** A
simple record may omit the third line when no result/detail exists, but actor, time and fact may
never be flattened into one dot-separated database sentence.

## Work detail — five answers, not five compulsory boxes

Opening an action must answer these five questions in this order:

1. `What to do` — the single primary act.
2. `Why` — the trigger/fact that made it necessary.
3. `Files / details` — only when an artefact or information is required.
4. `What to ask` — only when an external answer is required.
5. `What happens next` — the next system consequence or reminder.

Omit a section that does not apply; an empty heading teaches nothing. A complex execution still
uses the governed maximum-four-step `What to do` block below.

## Sign-in signposts

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| A role on the wrong portal domain | eyebrow `WRONG DOOR` · title `This account belongs to {Carres POS or Carres ERP}` · `Please sign in on {portal} instead.` · `Go to {address}` · `Sign out` | a silent redirect |
| A supplier, warehouse or delivery partner login (their Carres portals were removed, owner 12 Nov 2026: Houzs's engine has its own pages for outside parties) | eyebrow `PORTAL MOVED` · title `This portal moved` · `Carres no longer runs this portal here. Your Carres contact will send you the new link.` · `Sign out` | an empty app · a link to an address Carres has not given them |

## Workspace destination words

These words govern Workspace and Issue Tracker under the left-bar `WORKSPACE` section. The one global
`Dashboard` remains an independent top-level destination and is never called `Workspace Dashboard`.

**Staff & Duties went to Houzs Team (owner, 12 Nov 2026). Words follow Houzs (owner: "跟着houzs的").**
The Carres Staff & Duties page is gone; every door that pointed there opens Houzs's Team page
**Departments** (`/operation/sc/team-departments`, where each department and its lead are kept) and
reads Houzs's own words for it: **`Team › Departments`** (Houzs Sidebar group `Team`, row `Departments`).
`Staff & Duties`, `Settings → Staff & Duties`, `Workspace → Staff & Duties` and `Manager assigns in
Settings` may no longer appear on a screen. The Duty names below stay business words; only the place
they are set moved. Replaced by Houzs engine page 12 Nov 2026.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Workspace destinations | `Workspace` · `Leave` (owner 9 Oct 2026; the one leave entry, see "Workspace → Leave" below) · `Issue Tracker` (owner ruling 2026-09-29; existing work route) | Work as the menu destination · Workspace Dashboard · Tasks · Duty roster · Service Notes · MC Report |
| Work scopes | `My Task` · `Team Work` (Workspace MASTER §5.10) | My Work on this page · My Tasks · Team Tasks · Work queue |
| Work header search (Jess reverted the `Search` rename, 2026-09-26) | `Jump to…` beside its keyboard hint | Search · Find · Go to |
| Work timing | `Broken commitment` · `Late` (owner time-word ruling 12 Oct 2026; was `Missed`) · governed working weekdays · Saturday when an authoritative action remains there · `Today` (accessible name only) · `Holiday operation` · `No date` | Due as the primary structure · Upcoming · Later · Overdue · Missed · Backlog |
| Work no match | `No work matches these filters` · `Clear filters` | No work · No results |
| Work applied filters | `Clear all` | Reset · Clear everything |
| Work navigation | `Back to all tasks` (the Workspace page's way back from an opened task to the table) · `All tasks` (the Tasks panel's) · `Open {object}` | Close · Go back · View details |
| Work embedded result | icon plus `Nice Future confirmed Fri, 18 Sep` · `Delivery proof accepted` (the exact source result; icon/colour never stands alone) | Done · Completed · Success · icon alone |
| Work closure by another actor | icon plus `Done by {person}` only when the source supplies durable actor evidence | inferring the actor from assignment or cover |
| Work order cancelled | icon plus `Order cancelled` | No longer needed without the known reason |
| Work closure without an authorised receipt | icon plus `No longer needed` | This work is no longer open. · invented person/result |
| Work mutation not confirmed | warning icon plus `Not confirmed · Try again` | Not saved when the response is uncertain · Something went wrong · optimistic completion |
| Work stale action | warning icon plus `Action changed · Review again` | Conflict · stale record · silently submitting an old source version |
| Work blocked job (owner ruling 2026-09-17) | `Blocked by {dependency}` on the row, inside its own working-day group · filter option `Blocked` | `Blocked` as a group · `Waiting` alone · hiding a blocked late job |
| Work filters door (owner ruling 2026-09-17) | `Filters` — the toolbar door only | `Filters` as a left-panel or rail heading |
| Work communication controls (owner ruling 2026-09-17) | the owning module's own `Open WhatsApp group` · `Open WhatsApp` · `Copy message` in the task's `Communication` card, labelled by the door the click opens | `Send` · `Sent` · `Message sent` · treating an opened WhatsApp or a copied message as sent evidence |
| Work action sentences (owner ruling 2026-09-17; supplier correction 2026-09-24) | fact `Delivery date passed` (owner time-word ruling 12 Oct 2026; was `Overdue delivery`) · `Call {logistics}` over `Arrange a new delivery date` · `Ask {logistics}` over `Record the delivery result` · `Confirm tomorrow's supplier delivery` only one Office working day before the effective arrival · button `Record supplier answer` only on an admitted date-specific or exception action | a bare `Date passed` · `Overdue delivery` · `Reschedule` · generic `Follow up supplier` · an immediate `Supplier has not confirmed the PO date` action after sending |
| Purchasing arrival and delay words (owner ruling 2026-09-24) | `PO Delivery Date` for the immutable planned/default date · `Waiting for goods from supplier` after confirmed send · `Supplier DO` for the supplier's dispatch document · `Confirm tomorrow's supplier delivery` · `Confirmed for {date}` only with evidence · `Delayed · New expected date {date}` | `Supplier confirmed` for the calculated default date · `Delivery Order` when Supplier DO is meant · treating a WhatsApp screenshot or Supplier DO as Goods Received |
| Purchasing supplier answer words (owner ruling 2026-09-25; Purchasing MASTER §5.7) | button `Record supplier answer` · top option `Supplier DO received` · per item `What changed?` with `No change` · `Confirmed` · `New date` (auto `Earlier` / `Delayed`) · `Split delivery` · `+ Add another date` · `Total {n} of {m}` · batch `{n} pcs · {date}` · `Evidence` · `Add a WhatsApp screenshot` · `Affects {SO No} · customer date {date}` · reasons `Production delay` · `Material unavailable` · `Capacity / scheduling delay` · `Quality issue / remake` · `Transport delay` · `Supplier closed / holiday` · `Partial quantity ready` · `Other` · day-before action `Click WhatsApp, ask {Supplier} for the Supplier DO for {PO No}` | `Part now, rest later` · `Waiting Customer Confirmation` · `Material Shortage` · `Factory Closed` · editing `PO {n}-Day Delivery Date` |
| Purchasing Change Deliver To words (owner confirmed 2026-09-25; Purchasing MASTER §5.4) | per-line door `Change Deliver To` · `Current Deliver To` · `Qty on this PO` · `Still to deliver` · `Qty to move` · `New Deliver To` · `Units moving` · `Reason` · `Review changes` · `Total unchanged` · `Version ({n}) must be sent to {Supplier} again` · `Save version ({n})` · refusals `Only {n} still to deliver` · `All received · use a transfer instead` · `Add the address of {destination} in Settings` · permission `Only PO Duty can change a PO` | a second PO for the moved goods · a new PO number · `Move` · `Transfer` for a not-yet-received quantity · marking version ({n}) sent on save |
| Purchasing PO object page words (owner approval 2026-09-25; Purchasing MASTER §9.3) | `CURRENT ACTION` block: the Work fact/action lines · `Nothing to do until {date}` · `Ask {Supplier} when the goods will arrive` · `Ask {Supplier} for the balance delivery date` · `Edit ▾` items `Revise quantity or Deliver To` · `Change Deliver To` · `Cancel goods not received` (Purchasing §5.8.1, owner 2026-10-01) · narrow `Open PDF` | a `Status` fact in the grid · `PO Version` as a fact · a second primary button · a viewing-mode split |
| Purchasing outstanding cancellation (owner 2026-10-01; approved target, Purchasing MASTER §5.8.1) | `Cancel goods not received` · `Waiting for supplier to agree` · `Supplier charges for this cancellation?` · `Yes` / `No` / `Not confirmed` · `Cancelled Qty` · supplier reply `Supplier agrees` / `Supplier cannot supply` / `Supplier disagrees` (the §5.8.1 supplier statements) · `Goods have shipped?` with `Yes` / `No` / `Not confirmed` (retains shipping uncertainty; no assumed No) · existing `Save`, `Approve`, `Refuse`, `Reason`, `Evidence`, `History`, `Refresh`, `Back`; source changes use `This work changed. Refresh and try again.` | a default no-fee answer · manually choosing `Customer cancelled` to change source demand · monetary fields for Operation |
| Purchasing cancellation Finance connection (owner 19 Oct 2026; ready interface, Finance not connected) | `Finance connection pending` | `Notified` · `Acknowledged` · `Settled` without the owning result |
| Supplier inability to supply (owner 2026-10-01; approved target, Purchasing MASTER §5.8.2) | `Cannot supply` · `Model out of stock` · `Fabric out of stock` · `Discontinued` · `Other` · `Waiting for customer decision` · `Waiting for requester decision` · `Waiting for showroom decision` · `Waiting for Purchasing decision` · `Source unknown` (missing history, not confirmed unallocated quantity) | a supply-recovery estimate labelled as confirmed delivery · one customer decision applied to every source on a PO line |
| Supplier price fact (owner 2026-10-01; approved target, Purchasing MASTER §5.6) | `Price changed` in `Record supplier answer`; evidence, no amount entry or cost display for Operation | `Commercial Hold` state or button · a price issue blocking ordinary issue, sending, receiving or delivering |
| Purchasing Supplier Claim reply words (owner approval 2026-09-25; Purchasing MASTER §9.5) | buttons `Record what we asked` · `Record supplier reply` · form `Supplier's answer` · `Applies to` · `Whole claim` · `These Units` · `Supplier's date` · `Evidence` · `Note` · states `Reply expected {date}` · `Reply expected {date} · passed` · `Escalated to {name}` · `Claim sent · {channel} · {recipient}` · Work `Ask {Supplier} to reply to the supplier claim` · Settings `Reply waiting days` · `Extra days before escalation` (the 2026-09-06 approved names) | `Only PO Duty can record the supplier's reply` (recording is open to any Operation person) · `Refund` as a supplier answer · `Supplier did not answer` as an accepted remedy · `Close as unanswered` |
| Purchasing Supplier Claim record words (BUILT on branch 2026-09-29, 0607; completes the row above) | Items fallback line two `Recorded SKU` · `Applies to` opens on `Whole claim` · phone evidence behind the `Phone call` link under `Evidence`: `Who spoke` · `When they spoke` · `Time` · send dialog `Channel` · `Recipient` · `Note` with `Claim sent to supplier` · validation `Choose the supplier's answer.` · `Choose what the answer applies to.` · `Tick the Units this answer applies to.` · `Add the evidence: a file, or who spoke and when.` · `Write the note: why the supplier refused, or what was agreed.` · answer line `{answer} · {scope} · by {date} · recorded {date} · {recorder}` with `Evidence {n}` · a reply recorded before the ask `{answer line} · Received before the ask` · sending line `Claim sent · {channel} · {recipient} · {time} · {actor}` · Work `The supplier claim is not issued` / `Share the claim with {Supplier} and record the actual message sent` · `{Supplier} has not replied` / `Ask {Supplier} to reply to the supplier claim` · escalation `{Supplier} has not replied` / `Decide how Carres will resolve the item problem` (Purchasing Approver) · Result `Authorised Outcome` · `Item Outcome` · `RO No` · `PR No` · `PDF {n}` | a SKU printed as if it were a product name · a whole-claim answer printed against each Unit · `Plan Repair` from a supplier's `Repair` offer alone · `Sent` for an opened WhatsApp |
| Purchasing Purchase Return creation words (owner approval 2026-09-25; Purchasing MASTER §9.6; BUILT ON BRANCH 2026-09-29) | record `Record what Carres does next` — OWNER RULING 2026-09-29: ONLY `Return to supplier` · `Repair` · `Replacement` (the Authorised Outcome; the four customer movements belong to the Service Case) · select label `What Carres does` · state `What Carres does · Not recorded` / `What Carres does · {decision}` · history `Earlier record · {legacy word}` · doors `Issue Purchase Return` · `Plan Repair` · `Plan Supplier replacement` · refusals `Only PO Duty records what Carres does next` · `{PR No} is already issued` · `{RO No} is already issued` · `{Arrival source No} is already issued` · `Issue Purchase Return` · form `Units to return` · `Pickup Location` · `Return To` · `Confirmed Pickup` · `Tick the Units to return.` · `No tracked Units on this claim.` · `Editing the Pickup Location moves nothing.` · send `Return document sent to supplier` · states `Sending not confirmed` → `Return document sent · {channel} · {date}` · `Pickup date not confirmed` / `Confirmed Pickup Date {date}` · `Not picked up` · `Partly picked up` · `Fully picked up` · `Supplier Received Date` · pickup confirmation `Confirmed Pickup` + `Who confirmed` · record sections `Current action` · `Purchase return` · `Sending` · `Pickup` · `Units` · `History` · `Open PDF` · Work `Issue the purchase return to {Supplier}` (fact `Not issued`) · `Send the return document to {Supplier}` (fact `Sending not confirmed`) · `Confirm tomorrow's pickup · {Supplier}` · `Pickup date passed · Follow up supplier` · refusals `Add the address of {Supplier}` (both addresses blank; owner ruling 2026-09-29, 0614) · `Return To` second line `From Return address` / `From Address` (owner approved 2026-09-30) · `No return was issued.` after a Unit refused by name: `{Unit ID}: Counted stock` · `Not on this claim` · `Already on {PR No}` / `Already on {RO No}` · `Not received` · `This Unit is on the road` · `Not in stock` · `Hold released` · `Changed since the form opened` · others `Only PO Duty records what Carres does next` · `{PR No} is already issued` · `The Confirmed Pickup date has passed` · `Say who confirmed it and how` · paper `PURCHASE RETURN` · `PR Details` · `Return To` · draft `DRAFT` · `Assigned when issued` · `DRAFT · Not issued · Do not send to supplier.` | `Collect defective item` / `Replace first` / `Collect first` / `Exchange on collection` as a claim decision (Service Case words, owner ruling 2026-09-29) · `+ New` return · `Handover` / `Handover proof` on this register · `Returned to supplier` before supplier receipt evidence · a return for counted goods · `Return document not sent` (retired 2026-09-29: a missing send record is not proof nobody sent it) |
| Purchasing Supplier Claim per-Unit expansion + Purchase Return supplier receipt (BUILT ON BRANCH 2026-09-29, 0614; Purchasing MASTER §9.5 Row expansion, §9.6) | expansion headings `PO No` · `Items` · `Qty` · `Problem & Evidence` · `Supplier Response` · line two `{Unit ID}` · `Counted stock` · `Whole claim` (a file or answer that names no Unit of the claim) · controls `Photo 1` · `Photos {n}` · `Video {n}` · viewer context `{Claim No} · {Unit ID or Whole claim} · Problem evidence · {date}` / `{Unit ID} · Pickup proof` / `{Unit ID} · Supplier receipt proof` · `Evidence could not be loaded` + `Try again` · PR record `Record supplier receipt` · form `Supplier Received Date` · `Units` · `Evidence` · `Who confirmed` · `When they confirmed` · `Time` · `Note` · validation `Choose the Supplier Received Date.` · `Tick the Units the supplier received.` · `Add the evidence: a file, or who confirmed and when.` · `A confirmation needs who confirmed and when.` · refusals `The Supplier Received Date is in the future` · `{Unit ID}: Not picked up` · `{Unit ID}: Picked up on {d Mon yyyy}` · `{Unit ID}: Already received {d Mon yyyy}` · `{Unit ID}: Not on this return` · `An evidence file is not a supplier-receipt upload` · History `Supplier receipt recorded` | `Add the return address of {Supplier}` (retired 2026-09-29) · a claim-level photo printed against each Unit · `Photos 0` / `Photos 1` · a supplier receipt date filled from the pickup · `Returned to supplier` as a receipt word |
| Purchasing PO window words (owner rulings 2026-09-25; Purchasing MASTER §5.6.1) | Work card, **owner choice 2026-09-25**: before issue `Buy {n} items for {m} Sales Orders` / `Issue the POs by {time}`; after issue `{k} POs issued · {x} not sent yet` / the earliest unsent PO's send line; reference `{time} PO window` · send lines `Click WhatsApp, send {PO No} to {Supplier}` · `Click Email, send {PO No} to {Supplier}` · `Send {PO No} to {Supplier}` (no channel recorded) · permission `Only Operation staff can issue POs` · Settings (BUILT 2026-09-28) card `PO windows` with subtitle `When POs are bought each day. Lines added before a window are bought in it.`, rows `PO Days` (`The days a PO window opens.`) · `First PO window` (`Lines added before this time are bought in this window.`) · `Second PO window` (`Lines added after the first window are bought here.`) with the switch `Use a second PO window`; refusals `The first PO window needs a time.` · `The second PO window needs a time.` · `The second PO window must be later than the first.`; history `was 11:30 AM and 4:00 PM` · `was 11:30 AM, second window off`; under it (owner 2026-09-29) `Last PO time for one supplier` with `Only for a supplier that needs POs earlier. The rest use the PO windows.`, each supplier reading its time (`10:00 AM`) or `Uses the PO windows`, doors `Set a time` (no time yet; never an empty `--:-- --` box) and `Use the PO windows` (clears it), refusal `Must be earlier than the last PO window.`; a viewer who cannot change Settings reads `Only a manager signed in with their own account can change these.` |
| Purchasing Settings · Supplier Claims (0606; Purchasing §9.5, owner-approved / LOCKED 2026-09-06) | block `Supplier Claims`; rows `Reply waiting days` (help `From the day we ask the supplier to the day a reply is expected.`) and `Extra days before escalation` (help `After the reply date has passed, before the Purchasing Approver is asked to decide.`), value `{n} Office working days`, approved start 2 and 2. | Reply SLA · Grace days · Chase days |
| Purchasing Settings · Repair return target (0602 · 0603; Purchasing §9.7) | row `Repair return target`, value `{n} working days`, help `Counted from when the Supplier receives the Repair Order.` Each Repair Order keeps the value that applied when Supplier receipt was recorded. | Repair SLA · Turnaround · Due days | `{time} PO window · {n} suppliers · {n} Sales Orders` · `Issue POs to {suppliers}` · `{n} of {m} POs · Sending not confirmed` as card lines · `Not marked as sent` · `then press PO sent to supplier` on the card · one card per Sales Order · `Supplier date missing` · treating an opened WhatsApp as sent |
| Work embedded validation | `Choose a review result.` · `Write the reason.` | generic Required · invalid input |
| Delivery proof choices | `Accept proof` · `Request more proof` · `Reject proof` | colour-only consequences · claiming a driver was contacted |
| Delivery proof supporting result | `More proof is required` | The driver is asked for more proof |
| Delivery proof receipts | `Delivery proof accepted` · `More proof requested` · `Delivery proof rejected` | Done · Completed · an unconfirmed optimistic receipt |
| Delivery proof viewer | `Photo {n} of {total}` · `Previous photo` · `Next photo` · `Close` · `← → change photo · Esc closes` | image controls without text names |
| Delivery proof viewed aid | `Viewed` | storing view state · treating view state as completion evidence |
| Delivery proof load failure | `Photo could not be loaded · Try again` · `Photo {n} of {total} could not be loaded` | allowing `Accept proof` while any file in the latest proof package is unreadable |
| Work read-only action | `Only {acting person} can record this.` · `You can see this work here. Recording it is not part of your access.` | disabled mutation controls · implying Team Work visibility grants permission |
| Work source remainder | `Other work is current.` | implying one failed source made the whole list current or empty |
| Work loading announcement | `Loading tasks` (the Workspace page and the Tasks panel) | No work · zero counts while loading · `Loading work` |
| Work source health | `Could not refresh {source}` · `Last updated {time}` | `0` · No open work |
| Work calendar not configured | `Working hours not configured · {Site or owner}` · `Open {owning settings}` | assuming Sunday or Saturday is closed · showing `0` |
| Work calendar read failure | `Working days could not be loaded. Dates may be missing.` · `Try again` | using a default calendar silently · showing an invented count of days late |
| Work day has no eligible actor | `Nobody works {weekday, date} for {Duty}.` · `Set cover in Team › Departments` (Houzs's words; replaced by Houzs engine page 12 Nov 2026) | Nobody holds {Duty}. · Saturday Duty · moving a physical Saturday action to Friday |
| Customer lookup (capability approved 2026-09-26; its rail door removed 2026-10-05; placement open, UI MASTER §5) | `Customers` (the lookup's title, never a rail door) · `Customers you can see` · `Name, phone or order number` · `Back to results` · `Matched by phone` · `Possible match` · `Orders` · `History` | Customer 360 · CRM · Contacts · merging a name-only match into one customer |
| Rail doors (owner ruling 2026-10-05, UI MASTER §5) | `Calendar` · `Tasks` · `Activity` — icon only; each word is the door's tooltip and accessible name. `Tasks` replaces `My Work`; customer information is reached through the `Sales Order` tab inside Tasks | a `Customers` door · visible words under the rail icons · `My Work` on the rail |
| Rail Calendar day rows (owner-confirmed 2026-09-25, UI MASTER §5) | `{n} scheduled deliveries` · `{n} {company} contact deadline(s)` · `{n} arriving` · `{n} pickups` · `Pickup By {company}` · `{n} return pickup(s)` · `{n} promised payment(s)` · `{n} free storage ends` · `{n} service visit(s)`; zero prints nothing; a failed source says it could not be loaded | `supplier arrival` · `pickups by logistics` · `{n} jobs` · `0` for a failed source |
| Right Rail healthy clear — **retires with the rail My Work slot (`Tasks` replaces it, UI MASTER §5, owner 2026-10-05)** | `No work due now` · `Open My Work` | All done! · `0` while loading/failed |
| Right Rail refresh failure — **retires with the rail My Work slot** | `My Work could not be refreshed` | No work due now · No open work |
| Duty destination (replaced by Houzs engine page 12 Nov 2026) | `Team › Departments` — Houzs's Team page `Departments` (`/operation/sc/team-departments`); every old Staff & Duties address and `?tab=staff-duties` opens it | `Staff & Duties` · `Settings → Staff & Duties` · Workspace main-menu Duty row · Duty roster |
| Staff departure presentation (owner-approved 2026-09-29; NOT BUILT; HR §3) | `Last working day`; one review-and-confirm departure flow; default lists contain current staff only, former-profile lookup is personnel-manager-only | `Delete account` for departure · a second removal step · historical names removed · scheduled or partial effects described as complete |
| Duty personnel-management entry (owner-approved 2026-09-29; NOT BUILT) | `Manage staff` — authorised personnel managers open existing People management with return context | a second employee editor · exposing former profiles to ordinary staff |
| Duty page purpose (owner ruling 2026-09-29; APPROVED TARGET / NOT BUILT) | `Who is assigned to each duty.` | cover/owner explanations |
| Duty catalogue (owner ruling 2026-09-29; NOT BUILT) | Duty label + `Assigned to {name}`, or `Not assigned`; future dates belong in detail | competing normal/acting/cover names · future person shown as current |
| Duty next assignment (owner ruling 2026-09-29; NOT BUILT) | `Next` — person and dates; omit when none exists; never change current `Assigned to` early | Upcoming owner |
| Duty record disclosure (final owner approval 2026-09-29; NOT BUILT) | `History` — collapsed by default, all authorised records remain reachable; distinguish record time from effective dates | future terms described as already completed |
| Assignment and completion (owner ruling 2026-09-29; APPROVED TARGET / NOT BUILT) | `Assigned to {name}` · `Completed by {name}` · `Completed` + governed date/time · `Updated by {name}` · `Not assigned` | `Normal owner` · `Acting owner` · `Acting today` · `Buddy cover` · `Covering {name}` · `Temporary owner` · `Who can act` |
| Duty assignment form (owner ruling 2026-09-29; NOT BUILT) | Read-only `Duty` and current assignment; fields `Assigned to` · `From` · `Until` · `Reason`; `Cancel` / `Assign`; bounded PO/GRN adjustments require both dates and reason | Holder · Acting person · a future assignment shown as current |
| Duty actions (owner ruling 2026-09-29; NOT BUILT) | Visible `⋯` with accessible name `More actions`; authorised assignment actions use `Assign` and the governed date/reason form | Assign holder · Add cover · permanent manual buttons · right-click-only entry · Take it · Release |
| Duty filters (owner ruling 2026-09-29; NOT BUILT) | `All duties` · `Not assigned`; future assignments remain in `Next`/history | Covered today · Cover scheduled · cover-specific filters |
| Two assignment checks (owner-approved 2026-09-29; owner defaults 9 Oct 2026) | Settings: `Morning check time` · `Afternoon check time`; owner defaults `10:00 AM` · `2:01 PM` (the stored live times are not changed by a release); editor-editable, company time; bounds follow Settings → Office and each person's afternoon check follows their own lunch (0677, see "Settings → Personal → Lunch time") | one combined daily check · treating a morning activity stamp as afternoon evidence |
| Assignment check setting feedback | `Check times could not be loaded.` · `Check times could not be refreshed. Try again.` · `Check times were not saved. Try again.` · `These times changed. Cancel and try again.` · `Save` · `Cancel` · `Try again` | claiming defaults were loaded after a failed read · silently overwriting another manager’s change |
| Assignment check without another person (implementation clarification of the approved non-blocking work rule, 2026-09-30) | `No one else could be assigned at this check.` · `Any authorised staff may help.` | calling a successful no-candidate check an update failure · telling staff to retry a fixed past checkpoint · implying execution is blocked |
| Automatic assignment reason (owner-approved 2026-09-29; NOT BUILT) | `Assignment reason: {name} was not online by {time}`; use the configured checkpoint time and only verified missing current-period activity | MC / absence diagnosis · claiming inactivity when the source failed |
| Work audit origin (owner-approved 2026-09-29; NOT BUILT) | `Workspace` · `Delivery Monitor`; retained alongside actual updater/completer and date/time | a separate completion for each screen · guessing an old event's origin |
| Duty no match | `No duties match this search` · `Clear search` | No duties |
| Duty unassigned | `Not assigned` · `Nobody holds {Duty}.` | Unowned · Available · — |
| Assignment movement (owner ruling 2026-09-29; NOT BUILT) | `Assigned to {name}` · `Assigned by system` · `Assigned to {name} by system`; timestamped previous/new assignment in `History` | Covered by · Covered for · a second current person |
| Duty write success (owner ruling 2026-09-29; NOT BUILT) | `{Duty} assigned to {name} from {date}` · `{Duty} assigned to {name}, {from} to {until}` | Saved · Updated successfully · person covers another person |
| Duty validation (owner ruling 2026-09-29; NOT BUILT) | `Choose a person.` · `Choose when this assignment starts.` · `Choose valid assignment dates.` · `Until must be on or after From.` | Required · Invalid date · Error · cover terminology |
| Duty conflict (owner ruling 2026-09-29; NOT BUILT) | `{Duty} already has an assignment for these dates. Choose different dates.` | Conflict · Overlap found |
| Duty refusal (owner ruling 2026-09-29; NOT BUILT) | `{name} cannot be assigned to {Duty}. Choose an eligible active staff member.` · `Choose another person for {Duty}.` · `{Duty} has no assignment for all these dates. Assign it first.` · `{Duty} could not be updated. Try again.` (existing write-door codes retained; Workspace §4.4.1) | the database's own sentence · normal/acting/cover wording · Invalid · Error |
| Issue Register purpose | `Every issue stays for facts, money and learning.` | Issue dashboard · Problem inbox |
| Issue search | `Search issues…` | Search Service Notes… |
| Issue true empty | `No issues recorded` | All clear · `0 issues` while loading/failed |
| Issue no match | `No issues match these filters` · `Clear filters` | No issues · No results |
| Issue read failure | `Issue Tracker could not be opened` · `Try again` | No issues · Something went wrong |
| Issue creation | `Record issue` | Create ticket · Add problem · New SN |
| Issue current action | `Current Action` · `No current action` · `Waiting for triage rule` | Set next action · Follow up · Handle |
| Issue action result | `Record result` | Save result · Mark done · Complete task |
| Issue intake validation | `Choose what has a problem.` · `Choose what you saw.` · `Choose who found the issue.` · `Choose when the issue was found.` · `Find and choose the linked record.` · `Add the required proof.` | Required · Invalid · Complete all fields |
| Issue result validation | `Choose what happened.` · `Add the evidence needed for this result.` | Save failed · Conflict · Try later |
| Issue stale action (owner ruling 2026-09-17, replaces `This action has changed. Read the current action before recording a result.`) | warning icon plus `Action changed · Review again` | Conflict · stale record · the long sentence |
| Issue save definitely failed (owner ruling 2026-09-17) — the server answered with an error | `Issue not recorded · Try again` · `Result not recorded · Try again` | Save failed · Something went wrong · closing the dialog silently |
| Issue save not confirmed (owner ruling 2026-09-17) — network error, timeout, no answer | warning icon plus `Not confirmed · Try again` | `Issue not recorded` or `Result not recorded` when the answer is uncertain |
| Issue save refused (owner ruling 2026-09-17) | `Only {acting person} can record this.` · only when no acting person can be named: `You do not have access to record this result.` | `Only {Duty} can record this result.` (a Duty is not the person who acts) · Forbidden · Access denied |
| Issue detail sections | `What is true` · `Linked records` · `Accountability` · `Money` · `Evidence & timeline` · `Review & learning` · `Related Issues & history` | Details · Activity · Notes as catch-all sections |
| Issue report door | `Monthly report` | Report dashboard · Export issues |

An empty or failure sentence uses the exact object it describes. `Nothing to do today` cannot describe an
empty Issue Register; `No issues recorded` cannot describe a filtered no-match; neither may appear
until the complete authorised source is healthy.

### Workspace → Leave, Saturday on-call and the monthly rota — owner 9 Oct 2026 · BUILT ON BRANCH (0670/0671)

Authority: `Carres Settings List.md` WS-05, WS-11, WS-12 and the 9 Oct "Leave types", "Leave approval
policy" and "Saturday on-call boundary" rulings; Workspace MASTER §4.4. One leave entry; no type needs
approval; Saturday on-call is contact coverage, never a Duty. Built on `build/settings-completion`, not
deployed; owner walk owed.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Leave page and menu row | `Leave` (page and Workspace menu row) · block `Record leave`, subtitle `MC, Emergency leave or Planned leave. It counts at once; no approval.` (owner flow 9 Oct 2026) · block `Leave I recorded for colleagues` (shown when I recorded any; read only — only the person cancels their own leave) · block `My leave` · groups `Upcoming` · `Past` | MC Report · Leave application · Apply leave · Absence |
| Leave types | `MC` · `Emergency leave` · `Planned leave` (`On leave` is a status, never a fourth type) | Medical leave · Sick leave · Annual leave · Unpaid leave |
| Leave form | `Leave for` (every active staff member; first choice `Me`, then active colleagues; 0680, owner ruling 9 Oct 2026) · `Type` · `From` · `Until` · `MC proof (optional)` (photos or PDF, up to 3 files, through the shared evidence picker; owner rule 9 Oct 2026: MC needs no upload) · `Reason` (Emergency leave) · `Note` (Planned leave and MC, optional) · button `Submit` (owner flow 9 Oct 2026: Record leave → Submit) · beside it `No approval needed.` | Submit leave · Apply · Request · Send for approval |
| Leave form guidance and refusals | `Choose a type.` · `Choose the dates.` · `Until must be on or after From.` · `Write the reason.` · `Choose valid leave dates.` · `You already have leave on these dates.` · `{name} already has leave on these dates.` · `Upload the MC proof again.` · `The text is too long. Make it shorter.` · `Only active staff can record leave.` · `Leave was not recorded. Try again.` | Invalid · Error · Required · Something went wrong · the database's own sentence |
| Leave recorded and its list | `Leave recorded.` · `Leave recorded for {name}.` · `Recorded by {name}` (when someone recorded it for me) · a recorder's row `{name} · {type}` · row: type, then `{date}` or `{from} to {until}`, then the reason or note · `{dates} · Cancelled` · `{dates} · Cancelled from {date}` · `View proof` (`View proof {n}` when several) · empty `No leave recorded.` · failure `Leave could not be opened.` · `Try again` · loading `Opening Leave…` · before the leave storage is installed `Leave is not switched on yet.` | Approved · Pending · Rejected (no approval exists) · Deleted |
| Cancelling leave | before it starts `Cancel leave` → `Cancel this leave?` · `Cancel leave` · `Keep leave`; while it runs `Cancel remaining days` → `Cancel the days after today?` · `Cancel remaining days` · `Keep leave`; refusals `This leave is already cancelled.` · `This leave has no days left to cancel.` · `Leave was not cancelled. Try again.` | Delete leave · Withdraw · Undo |
| Saturday on-call refusals | `Ends must be after Starts.` · `Choose a person.` · `Choose another person for Cover.` · `{name} cannot be on call. Choose an eligible active staff member.` · `These times changed. Cancel and try again.` · `Saturday on-call is set by Jess or a person she names.` · `Saturday on-call was not saved. Try again.` · failure `Saturday on-call could not be opened.` | the database's own sentence · Error |
| Monthly PO / GRN rota in Duty history | `Assigned by system` on a monthly-rotation row (never the account that bootstrapped an older row); note `Monthly rotation`; future month under `Next` | Roster · Auto-assigned · Rota bot |

## Backdated payment words (0707, Houzs port row 11) · BUILT, AWAITS JESS'S REVIEW

A payment whose paid date is more than 14 days ago waits for the Payment Approver (payment
MASTER §12). It does not count until approved.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The Work action | **`Approve RM {amount} paid on {weekday}, {day} {month}`** | Approve backdate · Backdate request |
| The Work problem / the row's fact | **`Paid date is more than 14 days ago`** (row line ends with `.`) | Backdated · Late entry |
| The recorder's result | **`Sent to the Payment Approver. This payment counts once it is approved.`** | Payment recorded · Pending approval |
| The waiting section / done heading | **`Waiting for the Payment Approver`** · row `RM {amount} · Paid date: {date}` | In review |
| The approver's controls | existing **`Approve`** · **`Refuse`** · **`Decision reason`** · **`Back`**; results `Approved` · `Refused` | Reject · Deny |
| A likely duplicate at approval | existing duplicate refusal, then **`I opened the earlier payment and this is a different one.`** | — |

## Action copy / work clarity law — owner ruling 2026-08-11

When a surface represents something a human must handle, follow up, confirm, call, chase or do,
the operator must understand all six parts at first read:

```
WHO              responsible named person or team/station
ACTION           concrete verb
OBJECT           exact document, order, goods, evidence, amount or other business object
RECIPIENT        party/person/team receiving the act or being contacted
REQUIRED RESULT  answer, evidence, confirmation or decision that completes it
WHEN             actual working weekday + date from the action's authoritative calendar
```

Use the actual person or team when responsibility is known, the governed action verb, and the
specific object, recipient and required result the operator can recognise. `WHEN` follows
`ACTION-FLOW-STANDARD.md` Law 2A: use
the applicable Carres working calendar and exclude its public holidays/non-working days. Recorded
business dates are never silently moved; only a computed work due date may move when its governing
rule explicitly permits it. A governed action surface that requires a due day prints the resulting
weekday + date; `Today`, `Tomorrow` or `T−2` alone is not enough.

**Banned as substitutes for clear work:** `Follow up` · `Waiting` · `Need action` · vague
`Chase`. These may describe neither a measurable act nor its object/recipient/result/date. A waiting condition is a
fact, not an action, until a human must do something.

This law does **not** turn every truth into work. Registers and module surfaces continue to show
owned facts in factual language. Apply all six action parts only when the item is genuinely
actionable. My Work, Team Work and every other action-bearing UI use this same formulation; they do
not invent a shorter status-only dialect.

### System-led action + Primary School Standard English — owner ruling 2026-08-14

Purchasing, Sales Order, Service Case, Issue Tracker and every future module use one standard: the
system holds process knowledge; a new employee confirms facts, performs the named action and records
the result. No screen depends on written-English skill, old WhatsApp history or an experienced
employee explaining what comes next.

Official fields/documents remain English. Operator instructions use Primary School Standard English:
one fact or action per sentence, about 12 words maximum, complete dates, and an error always says how
to fix it. Chinese/Bahasa Malaysia may appear only under optional `What does this mean?` help and do
not enter the official record.

**A simple verb alone is not simple English; it is missing work.** Every action-bearing surface must
expose:

```
STRUCTURED OWNER + STRUCTURED OBJECT + ACTION AND OBJECT + RECIPIENT + REQUIRED RESULT + WHEN
```

Use the portal-wide two-line shape when the row carries a fact plus action:

```
LINE 1  FACT / PROBLEM
LINE 2  ACTION AND OBJECT + RECIPIENT + REQUIRED RESULT
```

The governed row/card structure supplies object identity and resolved owner without repeating either
inside the semantic lines. The row/action context must also expose actual working weekday/date.
`Call` · `Ask` · `Check` ·
`Choose` · `Upload` · `Add` · `Send` · `Save` · `Follow up` · `Review` · `Handle` · `Resolve`
alone are banned. If one line cannot fit, use labelled `Owner · Object · Contact · Do · Need`; keep
Owner and Object as structured fields and omit nothing.

Normal intake is guided factual questions and governed answers. The system generates the official
English summary. A blank `What happened?`, `Action taken`, `Root cause`, `Prevention` or `Follow-up
remark` textarea may be supplementary only; it can never be the main path or determine status,
accountability or completion.

**External reply evidence — owner ruling 2026-08-14.** For supplier and Logistics communication,
`Message prepared`, `Message copied`, `WhatsApp opened` and `Sent` never complete a confirmation
action. They prove only our outbound act. `Confirm` completes only when the outside party's answer
is recorded with evidence of that answer—normally the reply screenshot/email, reporter, recorder,
channel and reported/recorded times. Operations may record it on the party's behalf. The UI asks for
the concrete answer, never a trust-based `Sent` checkbox.

---

## Row action-line template

Every actionable list row ends with a plain-English sentence telling the reader the next action.
The owner and due weekday/date may be adjacent governed fields when repeating them inside the
sentence would harm scanning, but the row as a whole must expose all six parts. Use the shortest
sentence that remains complete; about 12 words is the target, never a reason to omit recipient or
required result. Shape:

    [Owner] + [Verb and object] + [recipient] + [required result] + [working weekday/date]

Examples (all pass):

    ✔ Yu Jun · Send PO-86 to Ohana · Ask them to confirm delivery · Wed 12 Aug.
    ✔ Shasha · Check in PO-2041 goods for Purchasing · Record full or partial · Thu 13 Aug.
    ✔ Shasha · Call AL about SO-1318 · Record the delivery date · Fri 14 Aug.

Anti-patterns (all fail):

    ✘ Follow up.                               (no owner · object · recipient · result · date)
    ✘ Waiting.                                 (a fact presented as work)
    ✘ Need action.                             (no action at all)
    ✘ Process order.                           (no name · no timing · abstract verb)
    ✘ You should follow up with the factory... (passive · no name · too long)
    ✘ Handle this.                             (all three failures)
    ✘ Awaiting action.                         (passive · does not say WHO acts)

---

## "What to do" step block template

For a detail pane / drawer where a full task is executed. Rules:

- **Max 4 steps.**
- **Each step ≤ 8 words.**
- **Each step starts with one verb.**
- Include the specific name / number / URL in the step.

Example (good):

    What to do:
    1. WhatsApp Ohana (012-3456).
    2. Send the SKU list above.
    3. Ask for ETA.
    4. Click Issue PO.

Anti-pattern (too wordy):

    What to do:
    1. Open your WhatsApp application and locate the contact "Ohana"
       who is the manager of the sofa factory we work with regularly.
    2. Please make sure you copy the SKU list from the table above,
       being careful not to miss any of the items shown...

If a step needs a paragraph of explanation, it belongs in a separate help
article, not in the "What to do" block.

---

## Empty-state pattern

Every empty state answers three things: (a) **why** it is empty · (b) **when**
it will change · (c) **what** the reader should do meanwhile.

Examples:

    ✔ "No purchase orders to issue. Check back after 2 PM when Master syncs."
    ✔ "0 calls to make · everything on track. Nothing to do here."
    ✔ "No goods arriving today. Ohana's next delivery is Thu 24 Jul."

Anti-patterns:

    ✘ "No data."
    ✘ "Empty."
    ✘ "Nothing to display."

---

## Error pattern

Errors tell the reader: (a) **what** broke · (b) **how** to fix it · (c) **who**
to ask if they can't.

Examples:

    ✔ "Master row missing G column. Ask Sales to fill it before Monday."
    ✔ "Ohana's phone number is not in Suppliers. Ask a manager to add it."
    ✔ "PO already issued — you cannot issue it again. If wrong, click Cancel."

Anti-patterns:

    ✘ "Invalid input."
    ✘ "Error 500."
    ✘ "Something went wrong."

---

## Tooltip pattern

The visible label says **WHAT**. The tooltip says **WHY**. They must not repeat.

    Label "Issue PO"    · tooltip "Creates the PO number and the document Ohana receives."
    Label "Late 2d"     · tooltip "Order-by was 20 Jul; today is 22 Jul."
    Label "No deadline" · tooltip "This order's Master row has no G column."

If the tooltip would just re-state the label, delete the tooltip.

---

## Action naming law (Jess ruling 2026-07-27 — supersedes the T2 version)

Every visible ACTION label (queue name, ladder pill, drawer button, checklist
row, follow-up preset) is written as:

    [Verb] + [clear object]
    — and the NAMED PARTY whenever an outside party is involved.

- **Name the party when there is one.** `Assign logistics`, `Issue delivery order` and
  `Upload delivery photo` involve nobody outside, so they carry no party and are correct as
  they stand. Use the actual person/company when the system knows it
  (`Call Ohana — confirm PO-88 ready date`; a Delivery sentence is two lines, `Call NETS`
  over `Confirm the delivery date`); the role word (`customer`, `supplier`) only when no name exists.
- **The object is measurable.** "Contacted the supplier" completes nothing —
  the label names the business outcome (a ready date, a delivery slot, an
  amount collected, a photo uploaded).
- **No abbreviations, ever.** ERP shorthand a new hire must google is banned.
  **"POD" is banned** (→ delivery photo). **"Chase" is banned** (Jess
  2026-07-27) — it names a mood, not an outcome; every former Chase label
  becomes a Call with a named party and a measurable object. **"DO", "PO" and
  "GRN" survive because the team already speaks them daily** — and all three
  survive as the NAME OF A DOCUMENT, never as a verb.

### The document / act split (Loo ruled 2026-07-28)

**A word may name the piece of paper, the act, or neither — never both.** `GRN` is the
document the warehouse produces; **`Check in` is what a human does.** Same event, two words,
and that is correct rather than a synonym problem.

**The test, and it is mechanical:** replace the word with *"the piece of paper"*. If the
sentence still means what it meant — `View GRN`, `3 GRNs on this PO`, `GRN-0012` — the word is
right. If it does not — `+ GRN`, `Save GRN`, `GRN — goods arrived` — a human is DOING
something, and the word is `Check in`.

**Why this and not a clean ban.** The abbreviation rule above bans shorthand a new hire must
google, and exempts `DO` and `PO` on one ground: the team already says them. **`GRN` clears
exactly that bar** — it is what their AutoCount calls the document and what the warehouse says
out loud. Banning it would have put a word on screen the warehouse does not use, to satisfy a
rule whose own exemption already covered it.

**This applies to every module,** and the same split settles the next argument of this shape:
name the act with a verb from the table, name the artefact with the artefact's real name.
- **Every label lives in ONE place** — the audit table below ("The dictionary"). There is
  no second list of approved labels anywhere.

## Where the engine law lives

**This file defines WORDING only.** Action behaviour → `docs/ACTION-FLOW-STANDARD.md` ·
a module's workflow → `docs/<MODULE>-WORKING-FLOW.md` · execution queues →
`../CLAUDE.md`. A rule lives in one document and is never copied here.

## The delivery queue words (re-ruled by Jess 2026-07-27 — this is the only version)

The delivery lifecycle is FOUR queues; the queue's label IS the row's top
checklist item. The list is closed; a new chat does not add a fifth:

| Step | The label |
|---|---|
| 1 | `Assign logistics` |
| 2 | `Confirm delivery date` (row lines, the two-line Delivery Work grammar of the 2026-09-13 owner ruling: `Call {logistics}` over `Confirm the delivery date`) |
| 3 | `Deliver on {weekday, date}` (re-worded from `Deliver today` — the Delivery dictionary bans Today/Tomorrow; the actual weekday + date is printed) |
| 4 | `Upload delivery photo` |

**Only the words live here.** What each queue holds and when it goes late are TRIGGERS and
DUE conditions — they live in `orders/MASTER.md` §3, and nowhere else (Law 0A).
This table used to carry them; C2 found the copy and it was deleted rather than kept in
step.

Every deadline is counted in **working days** (see the one definition above) — the same
engine procurement uses. Lateness is written as the count
tail, numbers up front: `5 · 2 late`.

**`Issue Delivery Order` names the SYSTEM's act, not a button** (Jess 2026-08-16, overwriting
the 2026-07-27 press-the-button half): the SYSTEM issues the document the moment its governed
gate is met — nobody authors one by hand and **no surface carries an Issue, Release or Approve
control**. The one governed manual door is `Request Delivery Order` (2026-08-19, the outstation
trip's door — same single issuing path, same gates).

**Delivery execution words — owner-approved 2026-08-14, final Blueprint wording.** Employee UI
never uses `Release`; use `Issue Delivery Order`, `Ready to issue delivery order` or `Cannot issue
delivery order yet`. Employee UI never uses `Attempt` or asks a person to create a `Delivery Visit`.
The employee action is `Record Delivery Result`, the page/section is `Delivery History`, and one
entry reads `Delivery on {weekday, date}`. `Delivery Visit` remains the formal system, permission
and audit object; internal schema/code may retain `delivery_attempt`. Results are `Delivered`,
`Partially Delivered` and `Failed Delivery`; never `Not Delivered`. `Rescheduled` and `Delivery
Cancelled` are arrangement states, not actual Delivery Results. Use `Delivery Proof` or the
concrete proof name (`Delivery Photo`, `Signed Delivery Order`, `Logistics confirmation`) when the
employee can be told what is required. Delivery schedule groups and due labels use the actual
weekday + date, never `Today` or `Tomorrow`. Never show generic `Contact Customer` or `Follow Up`;
name the purpose, such as `Confirm New Delivery Date` or `Confirm Delivery Address`.

**Delivery status words — owner ruling 2026-08-24, Monitor words re-ruled by the owner
2026-09-13.** The DOCUMENT and the OPERATION have **two separate vocabularies**, and neither may
borrow the other's words.

```
Delivery Order document — the DOCUMENT's own life
  Created · Out for delivery · Arrived · Delivered · Partially Delivered · Failed Delivery · Cancelled
  (`Delivery exception` retired 2026-09-25: the result itself says what happened; `Exception` is banned)
  (`Arrived` only on an intermediate Journey leg's document — the goods reached the
   named partner warehouse; `Delivered` is the customer leg's word — Card 20, 2026-09-13)

Monitor `Delivery Status` — the OPERATION's progress, naming the actor and the fact
  before the arrangement is agreed — the ACTOR rungs, unchanged:
    Assign logistics · Get delivery date from {partner} · Get delivery date from customer ·
    Waiting for customer reply
  once a date is scheduled (time optional, owner ruling 2026-09-24) — the JOURNEY rungs:
    customer leg   Scheduled · Waiting for {partner} pickup · Collected by {partner} ·
                   On the way to customer · Delivered to customer · Failed Delivery
    transfer leg   Transfer scheduled · Collected for transfer · In transit to {stop} ·
                   Arrived at {stop} · Transfer failed
  across both      Late · Order details incomplete
```

**Re-ruled 2026-09-14, replacing the 2026-09-13 spellings one-for-one** (one fact, one word — the
column, the `DELIVERY STATUS` dropdown, the schedule card and every report read the SAME
arithmetic): `Confirmed for {weekday, date}` → **`Confirmed`** (the day and window are column 8's
job, and on a card the date column already names the day) · `Goods collected by {partner}` →
**`Collected by {partner}`** · `{partner} is delivering to the customer` → **`On the way to
customer`** · `Delivered` → **`Delivered to customer`** · `Arrived` → **`Arrived at {stop}`**.
`Waiting for {partner} pickup` is KEPT: it is a recorded fact (the document exists, the partner
has not collected) that the new ladder does not otherwise express.

**`Delivered` is reserved for goods that reached the CUSTOMER (Card 20, 2026-09-13).** An
intermediate Journey leg's success is **`Arrived`** on line one and the partner warehouse the goods
reached on line two (`JB transit warehouse`) — on Monitor, the Delivery Orders register, the DO
object header, Delivery history and every report — through the same two arithmetics. A warehouse
arrival owes no delivery photo, signed paper or proof review; the customer leg's document carries
them. `Logistics Performance` counts customer-leg results only.

`{partner}` is the actual company name from the data, never a hard-coded carrier. The one
arithmetic and the facts behind each word are `delivery/MASTER.md` §8.4.

**THE DELIVERY SCHEDULE CARD — TWO FACTS, TWO LINES (owner ruling 2026-09-14).** The Monitor tab
is **`Delivery schedule`**; `Confirmed deliveries` is retired and survives only in dated historical
walk records. The schedule carries both kinds of logistics work under a type label that is never
mixed and never summed:

```
DELIVERY   the final customer leg          TRANSFER   an intermediate warehouse leg

tab count and split, following the SELECTED RANGE and every active filter:
  Delivery schedule {n}
  {c} customer deliveries · {t} transfers          e.g. `0 customer deliveries · 2 transfers`

LINE 1 · JOURNEY PROGRESS                  LINE 2 · READINESS OR BLOCKER
  customer leg        transfer leg           Ready · Goods not ready · Hold delivery ·
  Scheduled           Transfer scheduled     Driver and vehicle not recorded
  Collected by {p}    Collected for transfer
  On the way to       In transit to {stop}
    customer
  Delivered to        Arrived at {stop}
    customer
  Failed Delivery     Transfer failed
```

Progress and readiness never merge into one status. The two ladders share no word. A transfer is
never counted as a customer delivery and never produces a `Delivered to customer` result. A
transfer card prints its own `{from} → {to}` route, never the customer's town.

**`Arrived at customer` is not a Carres word** — no arrival-at-customer fact is recorded, and it
may never be inferred from a time, an ETA or a location.

**Schedule view words:** `Day` · **`3 days`** (768–1279px) · **`Work week`** (≥1280px, Mon–Sat) ·
`Month`. **A three-day layout is never labelled `Week`.**
The schedule boundary is **`Confirmed dates only`**: a date can be confirmed while its time
still needs agreeing. It applies equally to customer deliveries and transfers.

**Expanded-row words:** **`Driver and vehicle not recorded`** (owner ruling 2026-09-25, BUILT 2026-10-05 on the schedule card's readiness line and the Logistics Details panel; `Logistics details incomplete` and `DO not released` retired) ·
**`Leg {n} of {m}`** · `Access not recorded` (orange, actionable — never a grey absence).

⛔ **Retired on Monitor, never to return:** `Waiting for customer date` · `Delivery confirmed` ·
`Waiting for warehouse` · `Ready for handover` · `Out for delivery` · `Created` · any bare
`Waiting` that does not name who must act. `Ready for handover` and `Received by logistics`
survive only as the recorded handover EVENT words on the DO object page. The operational words
may not appear in the Delivery Orders register, which describes documents.

Banned as status words on either surface, because each names a mood rather than a fact:
`Pending` · `In progress` · `Booked` · `Awaiting` · `Unscheduled` · `Not booked`.
**`Scheduled` is the customer-leg word since the owner ruling of 2026-09-24**, which overwrites
the 2026-09-14 `Confirmed` ruling: the customer's request is `Requested delivery`, the arranged
day is `Scheduled delivery`, the result is `Delivered`. **`Transfer scheduled` is its transfer-leg
pair since 2026-09-25** (owner ruling, Delivery segment 1; `Transfer confirmed` retired). The same
ruling: `Assign logistics` replaces `Operation must assign logistics` on line one; `Ask {partner}
for the result` replaces `{partner} must record the result` under `Late`; `Order details
incomplete` prints the missing fact on line two; `Scheduled for {date}` · `Goods collected by
{partner}` · `{partner} is delivering to the customer` · `Confirm delivery time` are retired, and
ONE label function prints every surface (Delivery §8.4). `Confirmed Delivery` / `Confirmed Time`
are retired as field words. `Delivery failed` is not a second spelling of **`Failed Delivery`**.
**BUILT 2026-10-05, DEPLOYED PR #1935 `f1bb6005` (Delivery scope 1 · one status ladder; production record in Delivery §16; owner walk owed):** the
register column, the `DELIVERY STATUS` dropdown, the schedule card, the phone card, the Order
Route DELIVER node and Reports → Delivery print these words from `deliveryWorkStatusLabelOf`
alone. The dropdown's option words carry the role word where a row carries a real name:
`Get delivery date from logistics` · `Waiting for logistics pickup` · `Collected by logistics` ·
`In transit to warehouse` · `Arrived at warehouse` (an unnamed transfer stop reads `warehouse`
on the row too, never the customer's town). Delivery Dates edit fields print `Scheduled date` ·
`Scheduled time (optional)`. The reason library still carries the catch-all reason label
`Delivery failed` (`delivery_failed`); it needs a governed replacement word before it can retire.

**Delivery workspace rail and action words — owner ruling 2026-08-24, editor words re-ruled
2026-09-13.** The rail's queue for a scheduled day that has gone by is **`Delivery date passed`** (owner time-word ruling 12 Oct 2026; was `Overdue delivery`), never a bare `Date passed`; the contact strip's chip is **`Contact deadline passed`** (was `Overdue contact`). The two
governed partner acts are **`Assign logistics`** (first partner on a scope) and **`Change
logistics`** (replacing one, which requires a governed reason and writes history) — never
`Reassign`, `Set partner` or `Update logistics`. **`Edit Delivery` and `Save Delivery` are
RETIRED**: the Delivery-owned writes live inside the Monitor row's expanded panels, and the date
act is **`Update date and time`** with its save **`Save scheduled delivery`** (owner rulings
2026-09-13 / 2026-09-24). A wrong Sales fact is corrected through the row's `SO No` door; the brief's first panel carries **`View Sales Order`**, which unfolds the read-only Sales Order document in place (owner ruling 2026-09-25 — `Open Sales Order to change` is retired from the brief). The Monitor
selection bar does not invent a unit word: `1 selected` / `3 selected`. The Delivery Orders
Register keeps its document count. The disclosure's hover and the phone card's button read **`See delivery details`** (owner ruling 2026-09-25; `Show delivery brief` retired). A loan
line inside the expansion reads `Loan {Unit ID} · collect back on delivery day`.

**Monitor rail and calendar words — owner correction 2026-09-07.** `Calendar` is a view, never a
`WORK TO DO` row. The page toolbar uses exactly **`Day · Week · Month`**. The rail's four group
headings are **`WORK TO DO` · `STATE` · `LOGISTICS` · `DELIVERY STATUS`** (`REGION` and
`LOGISTICS` are retired as Monitor headings; the groups carry no `All …` row — picking again
unpicks and `Clear filters` clears). `scope` and `leg` are not employee-facing words anywhere on
Monitor or its assignment door: the footer counts `{n} deliveries`, a Journey row prints its route. The rail's proof job is
**`Upload delivery proof`**, never `Delivered — Proof Required`; its rows name the concrete missing
evidence as `Upload delivery photo` and/or `Upload signed DO` (2026-09-25). The `DELIVERY STATUS` group is a
kit dropdown over the Monitor status words above; it never holds a work queue.

**Monitor's `Actions` and `Edit Delivery` columns are RETIRED — owner ruling 2026-09-12,
overwriting the 2026-09-09 `Actions` column ruling.** The Monitor register carries twelve
columns and no action column; the row's acts live inside its expanded panels
(`delivery/MASTER.md` §8.3 to §8.6). The customer's date keeps its governed word **`Requested
Delivery Date`** beside Delivery's own **`Scheduled delivery`** / optional **`Scheduled time`**
(owner ruling 2026-09-24); **`DO date`** names the day the document issued and is never either of
them. Its absences are `To be confirmed` (the customer has asked, the day is not settled) and `No
delivery date` (none asked for) for the request, and `Not scheduled` for the answer (the Monitor
cell and register word; `No confirmed date` remains the rail queue's word). An empty optional
`Scheduled time` prints nothing on a Monitor cell and `Not recorded` in a register cell — never
`No time agreed`.

### The Monitor register, status and Payment words — owner rulings 2026-09-12 / 2026-09-13

The exact twelve Monitor columns, the 72px two-line row, the four expanded panels and the
in-panel writes are `delivery/MASTER.md` §8.3 to §8.6. These are their words:

| Where | The words |
|---|---|
| Column headings, in order | `Delivery Status` · `SO No` · `Customer` · `Delivery Location` · `Requested Delivery Date` · `Scheduled delivery` · `Logistics` · `Items & Stock` · `Payment` · `DO No` (after the checkbox and expand columns) |
| `Scheduled delivery` | `Scheduled` · `Not scheduled` on line one; the day, then the time when one was recorded (`Thu, 22 Oct · 2 PM to 5 PM`) or the day alone — and NOTHING on line two while unscheduled (the contact deadline is stated once, in `Delivery Status`) |
| `Items & Stock` | `Ready` · `Not ready` on line one; `2 of 2` · `1 of 2 · 1 short` · `Arriving after the requested date` on line two |
| Monitor Payment when valuation is unknown | `No price yet` — the existing Sales wording; never infer `Paid` from absent prices |
| `Payment`, paid | **`Paid`** |
| `Payment`, unpaid | **`Hold delivery`** over **`RM {amount} unpaid`**, or over **`Finance hold · {reason}`** (owner ruling 2026-09-25; see Hold delivery below) |
| `Payment`, authoritative COD | **`Collect RM {amount}`** over **`Cash on delivery`** |
| A required Sales fact missing on a Monitor row | **`Order details incomplete`** as the status word; the panel names the fact, for example `Building type not recorded`; the row's `SO No` opens the order to change |
| The expanded panels, in order | `Customer, Address & Access` · `Delivery Dates` · `Logistics Details` · `Items, Services & Stock` |
| Delivery Dates edit state | `Update date and time` · `Scheduled date` · `Scheduled time (optional)` · `Information received from` · `WhatsApp proof` · `Save scheduled delivery` · disabled form `Save scheduled delivery: upload the WhatsApp reply` |
| `Information received from` choices | `{partner}` · `Customer` · `Operation on behalf of {partner}` |
| Items panel grid | `Item` · `Qty` · `Source` · `Status` · `Location` |
| Items panel Source | the Unit ID on line one; the clickable PO No, or `Counted stock`, on line two; never an invented PO number |
| Items panel Status | `Ready` · `Arriving {date}` · `Arriving after the requested date` · `No purchase order raised yet` · `Not received yet` |
| Items panel Location | the place: `Carres Klang` · `With NETS Delivery` · `PJ Showroom`; never `Ready at Carres Klang Warehouse` |
| Logistics Details pickup fact | `Handed over {date} {time} · {n} of {m} Units` · `Received by {partner} {time}` · `Pickup not recorded` |
| An order nobody is assigned to | `Nobody assigned to this order` over `Team › Departments`, opening Houzs's Team page `Departments` (Staff & Duties went to Houzs Team and the door says Houzs's words, owner 12 Nov 2026; `Manager assigns in Settings` is retired) (owner ruling 2026-09-26: the system deals every order to a person, so this is a system error and only a manager can add a person or assign the order; `Nobody holds Delivery Duty.` / `Set the holder …` and `Nobody is assigned to this order.` / `Assign it in Sales Orders → Team` are retired for an order — the Team door does not exist on the current register). Short word on a fixed row: `Not assigned` |

**Do NOT use on Monitor:** `Paid in full` (that is the Sales Orders register's money word) ·
`Payment pending` · `Needs attention` · `Attention` · `Alert` · `Checklist` · `Due` · `Next
Action` · `Priority` · `Ready at {place}` · `Edit Delivery` · `Save Delivery` · `Do not deliver` ·
`still to collect` · `Finance is holding this delivery` · `Payment blocked` · `Open Sales Order to
change` (retired 2026-09-25).

**Colour and icons (owner ruling 2026-09-13).** Semantic status uses clear words and text colour:
green for `Paid`, `Ready`, `Scheduled`, `Delivered`; orange for a specific fact that needs an act
and is not yet late; red for `Late`, `Failed Delivery`, `Hold delivery` and a passed contact
deadline. Colour never replaces the word. No emoji, tick, checkmark, warning mark or decorative
progress icon appears inside a status fact. Governed functional icons remain: Search, Export,
Columns, the expand chevron, Download, Hide and Show filters, the calendar arrows and the rest of
the existing Carres utility set.

**Delivery Work sentences are two structured lines (owner ruling 2026-09-13).** Line one is the
act with its recipient; line two is the required result. Owner, source object and the actual
working date are structured metadata beside the sentence, never joined into it, and no `—`
appears in either line. The row's status word carries the fact. The complete table is
`delivery/MASTER.md` §10; the load-bearing pairs are `Call NETS` over `Get the scheduled
delivery date`, `Call the customer` over `Get the scheduled delivery date`, `Ask NETS` over `Record the delivery result`, `Upload the delivery photo` over
`Attach the photo from NETS`, `Check the delivery proof` over `Accept it, ask for more, or reject
it`, and `Collect the loan item` over `Bring back {Unit ID} on the delivery day`.

**THE MONITOR `Delivery Status` CELL — owner ruling 2026-09-14.** The same law, applied to the
register column that used to name a party: line one is the ACT with its object and party — **`Get delivery date from {partner}`**, or **`Get delivery date from customer`** in the Carres-contacts case (owner ruling 2026-09-25, overwriting the 2026-09-14 `Call customer`: it said neither what to get nor from whom; a day
without a time is a complete arrangement since 2026-09-24, so no time-only rung exists) — and line two
is the CONTACT DEADLINE, drawn as a kit glyph and a day (`call` while there is time, `late` in red
once there is not). **`{partner} must contact the customer` and `Operation must call the customer`
are retired on Monitor**: the party is the `Logistics` column's own fact and may not re-enter the
action sentence. **`Call by {date}` is retired from every visible line** — it printed the verb the
status word above it had just said, and it printed the same day twice on one row. The words move
to the tooltip, the accessible name, Search and the Excel export: `Contact deadline {date}`, and
`Contact deadline {date} · passed, the deadline does not move` once it has passed. No `—`
appears in either, and no glyph replaces the action text. `Call by {date}` survives ONLY on the
order detail's `Before you call` panel, whose entry below is unchanged. The complete cell law is
`delivery/MASTER.md` §8.3.

### Hold delivery — owner ruling 2026-09-25 · BUILT per surface below

One fact, one first line on every surface, a second line written for the party reading it
(`delivery/MASTER.md` §3). The reason is Payment's record; nobody else writes it.

**Status by surface (2026-10-06):** Operation · Monitor `Payment` column **BUILT** (PR #1947;
the `Open Payments` door is NOT BUILT, it waits for the UI Master combined review) · Order Route
gate and Work Logistics card already print `Hold delivery` (earlier builds) · DO object Exceptions `Hold delivery · Finance hold
· {reason}` **BUILT** (PR #1947) · Logistics · NETS portal and external link **BUILT** (PR #1947) ·
Payment · Payment Monitor row and collection workspace **NOT BUILT** (Payment lane) · Warehouse ·
Schedule row and Outbound **NOT BUILT** (Warehouse lane). Production record:
`delivery/MASTER.md` §16; owner walk owed.

| Party · surface | Line 1 | Line 2 | Doors |
|---|---|---|---|
| Operation · Monitor `Payment` column · Order Route gate · Work Logistics card | `Hold delivery` | `RM {amount} unpaid` · `Finance hold · {reason}` | `Open Payments` |
| Payment · Payment Monitor row · collection workspace · `Ask customer to pay` | `Payment due {day}` / `Payment due today` (the Monitor's `Payment timing` fact — owner reconciliation 2026-09-25: the collection desk asks *when must the money be in*, so its first line is the deadline, never `Hold delivery`; `by {date}` is retired) | `RM {amount} unpaid` · `Finance hold · {reason}` | `Record payment` · `Remove hold` (Finance only) |
| Warehouse · Warehouse Schedule row · Outbound | `Hold delivery` | `Payment incomplete` · `Do not pack` | none; never an amount, never the Finance reason |
| Logistics · NETS portal · external link | `Hold delivery` | nothing | none; never money, never why |
| Money settled | `Paid` | | |

`Do not deliver` · `still to collect` · `Finance is holding this delivery` · `Payment blocked` ·
`Money in full` · `Clear the hold` are retired. `Do not pack` is one word for every stage of
preparation; `Stop packing` is not a second spelling. The same day the owner ruled `View Sales
Order` (the brief's first-panel control: the read-only Sales Order document unfolded in place) and
the `ETA` field in the Logistics Details edit state.

### Delivery Settings and the NETS page — owner ruling 2026-09-26

| Where | The words |
|---|---|
| Settings rail row and page | `Logistics` (never `Logistics Partners`; `Partner` is banned) · sections `Company details` · `Coverage` · `Schedule` · `Transit points` · `Drivers and Vehicles` · `Services & charges` · `Portal access` · one `Save changes` per page · `Not configured` |
| Delivery Rules | `Logistics contacts the customer` (fixed) · `Carres contacts the customer only for: a known delay · another date requested · customer refused · wrong phone number` · `Contact lead days` (reads the shared `chase` setting) · `Evidence required by result` |
| Logistics assignment timing (owner-approved 2026-09-29 · confirmed 9 Oct 2026 · BUILT ON BRANCH `build/settings-completion`, 0673 not applied) | `Assign logistics` remains the action. Its date comes from Delivery MASTER §2.1's configured assignment deadline, not the action's opening day or a hardcoded three-day label. Preserve the governed date format and separate assignment metadata. The Settings row and the Route fact that name the deadline are in § "Stored deadline settings words" below. |
| NETS arrange page | `Delivery dates` · facts `Reference` · `Customer` · `Area` · `Goods` · `Requested delivery` · fields `Scheduled date` · `Scheduled time (optional)` · `ETA (optional)` · `Result` · `Note` · `Reply screenshot` · acts `Save delivery date` · `Cannot deliver` (`Confirmed date`, `Time window`, `Save Delivery Arrangement` retired) · `Hold delivery` alone while the gate holds. **BUILT 2026-10-06 (PR #1947):** `Scheduled date` · `Scheduled time (optional)` · `ETA (optional)` · `Save delivery date` · `Hold delivery`; NOT BUILT: the facts `Reference` · `Area` · `Requested delivery` (the page still says `Customer asked`), `Result`, `Reply screenshot`, and `Cannot deliver` casing (the page says `Cannot Deliver`) |

### Reports → Delivery words — 【DELIVERY】 CARD 17 (Delivery MASTER §12, 2026-09-13)

The central Delivery report lives at `Reports → Delivery` (`/operation?tab=delivery-report`,
reachable by direct URL like the Receiving report). It draws the Delivery destination header, the
eyebrow `Reports · Delivery`, the `Month` filter, `Export Excel`, and the §12 catalogue as ten
sections, each opening with one sentence that names its **source fact, its date basis and its
coverage** — the exclusion is always stated, never silent:

| The ten listings | The words inside them |
|---|---|
| `Delivery Commitment Performance` | `Kept the requested date` · `After the requested date` · `No requested date` · `{n} deliveries · Kept the requested date {rate}` |
| `First Delivery Success` | `Delivered on the first visit` · `Partly delivered on the first visit` · `Failed on the first visit` |
| `Failed Delivery Analysis` | the reason library's own words with the category in brackets, e.g. `Customer unreachable (Customer)` |
| `Logistics Performance` | `{n} trips · {n} delivered · {n} partly delivered · {n} failed · Cannot Deliver {n}` · `Delivered {rate}` · `No logistics named`; customer-leg results only — `Journey legs before the last are warehouse trips and are excluded.` (Card 20) |
| `Warehouse Performance` | `Ready {date} · Handed over {date} · Received by logistics {date}` · `Handed over by the delivery day` · `Handed over after the delivery day` |
| `Delivery Proof Control` | `No proof yet` · `Not reviewed yet` · `Proof Accepted` · `More Proof Required` · `Proof Rejected` · `Delivery photo missing` · `Signed Delivery Order missing` |
| `Schedule and Capacity` | `{n} deliveries confirmed across {n} days · busiest {day} with {n}` · `{n} deliveries · {n} booked` |
| `Customer Contact Performance` | `{n} contacts · {n} confirmed · {n} recorded on behalf of a partner` · `Recorded on behalf of {partner}` · `Contact deadline passed today` |
| `Return-to-Warehouse Control` | `Returned to Warehouse` · `Still with Logistics` · `Waiting at Inbound · {n} of {m} received` · `Received at Inbound · {site}` · `No Inbound arrival recorded` · `Inbound not available` |
| `Exception Ageing` | `Late` · `Failed Delivery` · `Proof missing` · `{kind} since {date}` · `Today` · `1 to 2 days` · `3 to 7 days` · `Over 7 days` |

**A rate with too few records is not printed (§12):** every rate reads `{hits} of {total} · {pct}%`
from five records, and `Rate withheld · fewer than 5 records` below that. **An unreadable read is
`Not available`, never 0** — the Cannot Deliver count and the Inbound join each say so. Empty
listings say `No delivery reached a customer this month.` · `No first delivery visit was recorded
this month.` · `No delivery failed this month.` · `No partner recorded a result this month.` · `No
handover was recorded this month.` · `No delivery proof is on record for this month.` · `No
delivery was confirmed for this month.` · `No customer contact was recorded this month.` · `No
goods came back this month.` · `No open exception today.` The page failure is `This report could
not be opened` over `Try again`. Every row is a door: the Delivery Order object, the Monitor row
with its brief unfolded, the Monitor day, or the Inbound arrival.

## The delivery group words (T8, locked with Jess 2026-07-27)

What may travel apart, and what may never. There are exactly TWO groups, and a
group is one atom — the words below name groups, never individual items:

| Group | The word | What it holds | May it go alone? |
|---|---|---|---|
| bed | **Bed set** | Mattress + bed frame | Yes — but never one without the other |
| sofa | **Sofa** | Sofa lines | Yes, on a second trip, ONLY if the customer agreed |

Accessories (pillow, mattress protector) belong to no group and are never
named in a trip: they never block a delivery, they are back-ordered.

Fixed phrasings — reuse these, do not invent variants:

- Split offer (only when part is ready and part is not):
  `Sofa not ready yet. Ask the customer:` + `Wait for everything` /
  `Deliver Bed set now`
- Confirmed partial trip: `Bed set only` (pill) ·
  `Bed set only. Sofa follows on a second trip` (activity line)
- What is still owed: row `Second trip` → `Sofa still to deliver` +
  `Book second trip`, or `stock not in yet` when it cannot be booked.

**Never** write "partial delivery", "split shipment" or "back-order" on screen — say what goes
and what follows, in furniture words.

**`consignment` IS UNBANNED ON THE PURCHASING AXIS, AND STILL BANNED HERE** (Jess, 2026-08-18).
The ban was written to stop a DELIVERY being described as split; that meaning stays banned, and
so does the word anywhere near a trip. But Carres genuinely holds supplier-owned furniture, the
supplier calls it consignment, the agreement says consignment, and inventing a Carres-only word
would leave staff translating in both directions. **`Consignment Order` · `Consignment Return`** are the ruled supplier-document names. A consignment arrival uses the
same **`Goods Receipt`** as a purchase arrival while preserving supplier ownership. On a UNIT the fact is spelt
**`Supplier Consignment`**, against **`Carres Owned`**. ~~The word never describes a delivery.~~
**OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the word also names the customer-side goods-out documents below ("Customer consignment words"). It still never describes a split trip.**

## The dictionary — every visible word, audited (Jess 2026-07-27)

**First, the distinction that stops the arguing.** Screen text is one of TWO kinds, and
mixing them is what produced words like "need booking":

| Kind | Must read as | Lives in |
|---|---|---|
| **ACTION** — what a human does next | verb + **named party** + **measurable object** | NEXT column · queue names · buttons · drawer checklist |
| **FACT** — what is true right now | a name, a date, a number | delivery column · badges · timeline |

**The trap is the third kind: a FACT that is secretly a to-do.** `need booking` ·
`Unscheduled` · `Pending` · `At Risk` · `Attention` — they describe a GAP, so the reader
still has to work out what to do. **Rule: a fact may state an absence (`No logistics`), but
it may never contain a to-do word (`need`, `pending`, `required`, `TBD`, `at risk`).**
If the sentence is about a gap, write the ACTION that closes it.

### THE DICTIONARY — five strings per action (locked 2026-07-27)

**An action appears on screen in FIVE places, and all five are locked here.** Four
were being invented per chat, which is why the same action read three different
ways on three screens.

| # | The string | Where it shows |
|---|---|---|
| 1 | **Queue tile** | the facet row, the filter chip, the count — **no party**, because a queue holds many |
| 2 | **Row line** | one record's Actions cell — **names the party**, because a row is one order |
| 3 | **Button** | the button that does it, inside the drawer or the form |
| 4 | **Done message** | the confirmation after it is recorded |
| 5 | **Empty state** | what the queue says when it holds nothing (why · when it changes · what to do meanwhile) |

**Five filled = designed. One missing = not designed — do not open a card for it.**

**A `—` is a filled cell, not a missing one.** It means *this action has no such string, and
here is why* — `Delay planning` has no done message because the row leaves by itself and the
action that follows it says what happened. An EMPTY cell is the undesigned case. The
difference matters because C8 stopped and asked on exactly this square, which is the behaviour
the rule wants.

**The two answers and the tooltip are part of the design too.** Where an action asks a
question, the answers are locked strings like any other:

| Action | The question | The answers | The queue tooltip |
|---|---|---|---|
| `Delay planning` | can the promised date still be met? | `We can still make the promised date` · `We cannot make the promised date` | `Supplier date lands after the promised date. Decide before anyone calls (Delay planning)` |
| `Confirm tomorrow's delivery` | is it coming on the day we expect it? | `It arrives on {date}` · `It arrives later than {date}` | — (none: the tile's own label is already the whole instruction, and this file's tooltip rule says delete a tooltip that would restate the label) |

Both answers name **the promised date** rather than "yes" and "no", because the reader must
not have to remember what was asked.

**`Confirm tomorrow's delivery`'s two answers name the DATE for a second reason, and Loo said
it in one line when he ruled them (2026-07-29):** *"These answers remain true regardless of
when the user opens the action."* The action opens the working day before the goods are due and
stays open until somebody answers it — so a relative word is only true on the first day.
`Shipping tomorrow`, answered two days late, is a sentence about a day that has already passed.
`{date}` is the PO's expected arrival, and it is right whenever it is read.

**AND THE VERB NAMES ARRIVAL (owner ruling 2026-09-10, replacing the retired `It ships on
{date}` · `It ships later than {date}`).** `{date}` was always the expected arrival — the line
above already said so — while the sentence said `ships`, and a shipping verb on an arrival date
is the one reading that makes a reader add the transit leg a second time and move the arrival
twice. The answers now read **`It arrives on {date}`** · **`It arrives later than {date}`**.
A supplier answer that genuinely names a factory-ready or dispatch day is a DIFFERENT fact with
its own door (`Confirm ready date` → `expected_ready_date`) and becomes an arrival only through
the governed transit calculation. The stored `shipping` answer value is unchanged: it is a
ledger value, never a word on a screen.

**The answer words are not sufficient completion evidence** (Owner-approved Purchasing → Receiving
model, 2026-08-29; immediate-confirmation correction 2026-09-24). `Confirm tomorrow's supplier delivery`,
`Supplier delivery date passed` and `Balance date missing` close only when the structured answer/date
is stored together with the supplier's WhatsApp or equivalent response evidence, recipient/channel,
actual actor and time.
Opening WhatsApp or transcribing an unsupported answer is not completion.

**`Confirm balance delivery date` gets no row here and that is a filled answer, not a missing
one**: it asks no question. It records ONE date, so its Button (`Record balance date`) is the
whole interaction and there is nothing for a second string to say.
The code mirror is `packages/shared/order-action-words.ts`; that module and this
table are one-to-one, so a queue and a row can never spell one action two ways.

**ORDERS + DELIVERY** (shipped C1, PR #461):

| Queue tile | Row line | Button | Done message | Empty state |
|---|---|---|---|---|
| `Issue PO` · `Confirm ready date` | **→ defined once in the PURCHASING table below.** The Orders ladder DISPLAYS these two; it does not respell them. *(This row replaces the old `Send PO` entry — `Send PO` is retired, and so are `Prepare PO` and the Draft PO it produced.)* | | | |
| `Assign logistics` | `Assign logistics` | `Assign logistics` | `{logistics} assigned` | `Every order has a logistics company.` |
| `Confirm delivery date` | `Call {logistics}` over `Get the scheduled delivery date` (two lines; result words owner ruling 2026-09-24) | `Save scheduled delivery` | `Delivery scheduled {date}` · `Delivery scheduled {date} · {time}` | `0 calls to make · everything on track.` |
| *(retired 2026-08-16 — the SYSTEM issues the DO; no tile, no button)* | — | — | `Delivery order issued` (history line only) | `Nothing waiting for a delivery order.` |
| `Deliver on {weekday, date}` | `Deliver on {weekday, date}` | `Record Delivery Result` | `Delivered` | `No deliveries on {weekday, date}.` |
| `Upload delivery photo` | `Upload the delivery photo` over `Attach the photo from {logistics}` (two lines, owner ruling 2026-09-13) | `Upload delivery photo` | `Delivery photo saved` | `Every delivery has its photo.` |
| `Delay planning` | `Delay planning` | `Record the delay decision` | — (none: the row leaves by itself, and `Arrange new delivery date` says what happened) | `No supplier date lands after a promised date.` |
| `Arrange new delivery date` | `Call {logistics}` over `Arrange a new delivery date` | `Record new date` | `New date recorded` | `No delayed order needs a new date.` |
| `Collect RM {amount}` | `Collect RM {amount} from {customer}` | `Record payment` | `Payment recorded` | `Nothing outstanding.` |
| — *(no queue: the §4 chain lives on the Delivery page's detail, one next act at a time)* | — *(same)* | `Mark ready for handover` | `Ready for handover recorded` | — *(the block renders only once a DO exists — no DO, no handover, no empty queue)* |
| — *(same)* | — *(same)* | `Record handover` | `Handed over to {logistics}` | — *(same)* |
| — *(same)* | — *(same)* | `Confirm logistics receipt` | `Received by logistics. Out for delivery` | — *(same)* |

**The handover chain's FACT words** (delivery MASTER §4, slice 1 shipped 2026-08-19): on screen a
recorded fact reads `Ready for handover` · `Handed over` · `Received by logistics`, sentence case,
with its recorder, duty word (`Warehouse` / `Logistics`), company and date. The receipt form's
instruction sentence is `Logistics' own count — correct any quantity that differs; both counts
stay on record.` — a discrepancy keeps both facts and overwrites neither.

**PURCHASING** (docs/purchasing/MASTER.md):

**RO object page words — owner approved 2026-09-28 (Purchasing MASTER §9.7 "RO object page").**
`Send {RO No} to {Supplier}` · `The 14 working days start when {Supplier} receives it.` ·
`Ask {Supplier} to confirm they received {RO No}` · `Target starts when they confirm.` ·
`Record Supplier receipt` · `Hand {n} Units to {Supplier}` · `Warehouse records who collected them.` ·
`Waiting for {Supplier} to return {n} Units` · `Inspect {n} returned Units` ·
`Available again only after inspection.` · `Owner consent` · `Record owner consent` ·
route stops `Issue` · `Supplier received RO` · `Picked up` · `Returned` · `Inspected`.

**Create Repair Order words — owner approved 2026-09-28.** `Save repair order` · `Not available yet`
(a location option Stock does not govern yet) · `Already on {RO No}` · problem choices reuse
`Damaged` · `Missing component` · `Something else` with `What did you see?` and
`What happened, in one sentence`.

**Repair Orders slice A build words — added 2026-09-28 with migration 0602 (Purchasing MASTER §9.7
"Build state").** Block titles `Route` · `Current action` · `Repair order` · `Goods` · `Supplier reply` ·
`Owner consent` · `History` (create page adds `Locations`). Header state `Not issued` · `Issued` ·
`Cancelled`. Door buttons on the stops that open another owner: `Outbound` (the pickup, Stock) ·
`Receiving` (the return inspection). Form labels `Channel` (`WhatsApp` · `Email` · `Print` · `Phone`) ·
`Recipient` · `Note` · `Received at` · `Time` · `Reply reference` · `Reason` (the eight governed PO delay
reasons, reused) · `Consent given` · `Consent refused` · `Cancel repair order` · `Add Units` · `Find Unit`
· `Remove` · `Optional`. Refusal words on the Add Units row and from the create door: `Reserved for
{SO No}` · `On {DO No}` · `Delivered` · `On {Claim No}` · `Not received` · `This Unit is on the road` ·
`Waiting inspection` · `This Unit is in repair` · `Already on {RO No}` · `Counted stock` · `Not in stock`.
Route stop facts reuse `{n} of {m} done` and `Sending not confirmed`. Empty and failure words:
`Nothing to do for this Repair Order.` · `Repair Order not found` · `Units could not be loaded` ·
`Search Repair Orders`. History titles: `Created` · `Repair order issued to {supplier}` · `Supplier
received RO` · `Supplier reply` · `Owner consent` · `Picked up` · `Returned` · `Cancelled`.
`Repair Quotation` prints `Recorded` (opens the file) or offers the upload (photo or PDF); `Price` prints `RM {amount}` or `Not recorded`.

**Repair Orders slice B words — added 2026-09-29 (Purchasing MASTER §9.7 "Build state").**
Object header `Open PDF` (the A4 paper over the page, with `Print` · `Download`); Issue opens the
50/50 with the paper on the right and `Record what you sent`. The paper (DOCUMENT-KIT §3 rules
11–12): hero `REPAIR ORDER`; blocks `Supplier` · `Supplier Pickup Location` · `Supplier Return
Location` · `RO Details` (`RO No` · `RO Doc Date` · `Supplier Claim No` only for a Claim-origin RO) ·
`Reason` (each Unit's recorded one sentence, verbatim); goods heads `Category` · `PO No / Unit ID` ·
`Items` · `Qty` · `Problem` · `Repair Requirement`, closing `TOTAL`; photo pages `DAMAGE PHOTOS ·
{Unit ID}`; absence `No damage photos recorded.` · `No damage photos recorded for {Unit IDs}.`
Work (Workspace §6, PO Duty), row line · fact: `Issue repair order to {supplier}` · `Sending not
confirmed` — `Ask {Supplier} to confirm they received {RO No}` · `Awaiting Supplier receipt of RO` —
`Ask {Supplier} when {Unit ID} will return` · `The repair return date has passed` — `Ask {owner} to
agree to repair {Unit ID}` · `Owner consent not recorded` (`{owner}` is the Unit's recorded owner,
else `the owner`). Several Units read `{first Unit ID} + {n} more`. Every RO sentence that counts Units reads `1 Unit` / `{n} Units`
(`Hand 1 Unit to {Supplier}` · `Waiting for {Supplier} to return 1 Unit` · `Inspect 1 returned Unit`).
The paper's footer prints `{RO No} · Issued by {name}`, or the RO No alone when the issuer is unknown. Required results: `The current
repair order version is marked as sent` · `Supplier receipt of the repair order is recorded` · `The
Units are received back` · `The owner's consent is recorded`.

### Repair Orders creation and locations — owner ruling 2026-09-18

`Create Repair Order` selects existing inventory Units, including Display at Warehouse, Showroom
or Dealer locations; it is not permission for an unlinked free-text goods order. Supplier Claim
is an optional source, not a mandatory prerequisite. Business authority: Purchasing MASTER §9.7.
Exact words: `RO Doc Date` · `RO No` · `Supplier` · `Supplier Claim No` ·
`Supplier Pickup Location` · `Supplier Return Location` · `Expected Return Date` ·
`Repair Requirement` · `Repair Quotation` · `Cost Responsibility` · `Approval`.
Supplier is the repair-order recipient, not necessarily the original PO supplier. Location words
name intended pickup and return sites; neither asserts a physical movement or supplier transport.
`Repair Location`, `Repair by`, and `Repairer` are not this register's headings. Use `Problem` and
`Evidence` as separate columns. Rejected prototype rail copy is not admitted here; missing records
must never be labelled as proof that sending or movement did not happen. Existing Issue recording
and shared evidence-viewer words continue to apply. Scope is approved target, not a built feature.

**RO price and approval — owner-confirmed 2026-09-19; APPROVED TARGET / NOT BUILT.**
`Price` is an optional field in Repair Order creation/detail, not a register column. Missing price
is unknown, never RM0. `Repair Quotation` records the supplier's proposal; neither it nor a recorded
price means approved expense or payment. Purchasing does not process payment and missing price,
quotation, payment or financial approval must not block placement/Issue. If approval is needed,
Jess alone approves; no substitute approver or Buddy is implied. Do not add a compulsory
`Awaiting payment` or financial-approval gate to the RO. Purchasing MASTER §9.7 owns this scope;
other purchase-document approval rules are unchanged. Exact remaining UI layout is not approved
by this price ruling.

**RO owner consent — owner ruling B, 2026-09-19; APPROVED TARGET / NOT BUILT.**
For non-Carres-owned Units, absent owner consent is an outstanding follow-up, not an Issue
blocker. The detail and existing Work projection must communicate that consent is still to be
obtained; never label it obtained or approved because the RO was issued. Do not show a mandatory
owner-consent-before-Issue refusal. Exact English action copy remains part of UI review; this
rule approves the meaning and non-blocking behaviour, not a new status column or task engine.

**Repair dates — owner correction 2026-09-20; APPROVED TARGET / NOT BUILT.**
`RO Doc Date` is automatic and cannot be backdated. `Carres return target` uses the configured
14 working days from evidenced Supplier receipt of the RO document; before that show
`Awaiting Supplier receipt of RO`. This is not the pickup date or the send date.
`Supplier Expected Return Date` / `Supplier date not reported` describe the Supplier’s separate
reply. `Record Supplier reply` asks for its date, reason and reply reference; it does not extend
Carres’s target. Never ask staff to guess a date. Goods selection guidance: `Click Add Units`,
`Choose where the goods are now`, `Tick the Unit ID on each item to send for repair`.

**Repair Orders register — owner-confirmed UI, 2026-09-20; APPROVED TARGET / NOT BUILT.**
Column headings, exactly in this order: `RO Doc Date` · `RO No` · `Supplier` ·
`Supplier Claim No` · `Category` · `PO No` with `Unit ID` below · `Items` · `Qty` ·
`Repair Requirement` · `Cost Responsibility` · `Supplier Pickup Location` ·
`Actual Pickup Date` · `Supplier Return Location` · `Expected Return Date` · `Returned Qty` ·
`Goods Received Date` · `GRN No`. Optional columns, default off: `Collected By` · `SKU`.
Expansion headings: `Category` · `PO No / Unit ID` · `Items` · `Qty` · `Problem` · `Evidence` ·
`Supplier Pickup Location` · `Collected By` · `Actual Pickup Date` · `Supplier Return Location` ·
`Goods Received Date`. `Problem` and `Evidence` stay two columns; this page does not use Supplier
Claims' merged `Problem & Evidence` cell.
`Cost Responsibility` prints `Carres pays` · `Supplier pays` · `Not decided` — a responsibility
word, never an amount. `Price` and `Repair Quotation` stay in create/detail and never become
columns, which keeps the 2026-09-19 price ruling intact.
Rail headings: `Supplier` → `Repair order` → `Pickup` → `Return` → `Evidence`. Rail rows:
`Sending not confirmed` · `Not picked up` · `Partly picked up` · `Fully picked up` ·
`Not returned` · `Partly returned` · `Fully returned` · `Pickup proof missing` ·
`Return proof missing`. Supplier rows show the supplier name and its matching RO count, using the
Supplier Claims list pattern, not a dropdown. Counts count RO documents, never Units.
**There is no quotation or approval rail group:** price is optional and its absence is not Work
(owner ruling 2026-09-19), so no facet may present it as a deficiency. A draft rail carrying
`Quotation not recorded` / `Approval not recorded` was withdrawn on 2026-09-20 for that reason.
`Sending not confirmed` is the PO family's word, reused unchanged — this register never prints
`Repair order not sent`, `PDF not sent`, `Not sent` or any wording that turns a missing record into
proof that nobody sent the document. Evidence labels: `Problem evidence` · `Pickup proof` ·
`Return proof`, offered as compact `Photos {n}` / `Video {n}` actions.
An unissued RO reads `Not issued` in the `RO No` cell. Unknown facts read `Not recorded`; a failed
read reads `Evidence could not be loaded` with `Try again` — never `0`, and never a `Photos 0`
that actually means "we did not look". Footer counts documents: `{n} Repair Orders`.
Exact column order and rail composition are owned once by Purchasing MASTER §9.7.
Approval of these words is not a built feature; the page is still `Coming soon`.

### Purchase Returns register — owner-confirmed UI, 2026-09-18 · BUILT 2026-09-19

Exact labels: `PR Doc Date` · `PR No` · `Category` · `PO No` with `Unit ID` below · `Items` ·
`Qty` · `Pickup Location` · `Return To` · `Confirmed Pickup Date` · `Collected By` ·
`Collected Qty` · `Actual Pickup Date` · `Supplier Received Date`.
Visible purchase-return prefix: `PR-`, not `PRTN-`. PR Doc Date is the document date only.
Rail headings: `Supplier` → `Return document` → `Pickup` → `Evidence`. Supplier rows show
the supplier name and matching PR count, using the Supplier Claims list pattern, not a dropdown.
Rail rows, written down here 2026-09-20 because Purchasing MASTER §9.6 held them alone and a word
that is not in this file may not appear on screen: `Sending not confirmed` ·
`Pickup date not confirmed` · `Not picked up` · `Partly picked up` · `Fully picked up` ·
`Pickup proof missing`. `Sending not confirmed` replaced `Return document not sent` in Purchase
Returns' own round (creation door build, 2026-09-29): the PO ruling retired `PDF not sent` /
`Not sent` because a missing send record is not proof nobody sent it, and Repair Orders already
reuse the PO family's word. The rail reads the `document_sends` ledger (kind `purchase_return`).
Evidence labels: `Problem evidence` · `Pickup proof` · `Supplier receipt proof`; compact
`Photos {n}` / `Video {n}` actions. Rail labels and exact column order are owned once by
Purchasing MASTER §9.6. `Handover`, `Handover proof`, `Units / Qty`, `Return Doc Date` and
`Return No` are superseded as labels on this register, not globally retired custody vocabulary.
Finance is excluded from this UI. Display approval does not rename stored records or APIs.

### PO Amendments and Cancellation Requests — Weisiang (Mr Lim, WhatsApp) 2026-10-22

Weisiang's decision; Jess was not part of it (Purchasing MASTER, migration 0717). Sidebar and
page words: `PO Amendments` · `Cancellation Requests`. The PO revise form and `Cancel goods not
received` form submit with `Send for approval`. Status words: `Waiting for approval` (amendment) ·
`Waiting for PO Duty` · `Waiting for Purchasing Approver` (cancellation levels) · `Approved` ·
`Rejected`. Columns: `Status` · `PO No` · `Supplier` · `Change` · `Reason` · `Requested by` ·
`Requested` · `First approval` (cancellations) · `Decided by` · `Decided` · `Decision reason`.
Row dialog: `Approve` · `Reject` · `Back`; `Decision reason` with hint `Needed to reject.`
Change text: `{SKU}: Qty {was} to {now}` (`, Deliver To changes`) · `{SKU}: cancel {qty}` ·
`Whole PO`. Refusals: `You cannot decide your own request.` · `Only PO Duty or its cover gives the
first approval.` · `The second approval must be another person.` · `This purchase order already
has a request waiting for approval.` · `Say why this request is rejected.`
YH (chat, 2026-10-26): the requester's own open request reads `Waiting for another approver`
(row status, dialog, PO flag). Cancellation columns add `Supplier reply` · `Fee` · `Shipped` ·
`Evidence` (`{n} file` / `{n} files`); values reuse the cancel form's words. Row column `Actions`
(`Approve` · `Reject`, opening the row dialog). Dialog link `Open {PO No}`. A PO with a waiting
request shows the request's status word on the PO list Status cell and the PO page, linked to it.
Refusal: `Only the Purchasing Approver or another Principal gives this approval.`
Withdraw (Houzs): dialog button `Withdraw`; status `Withdrawn`; refusal `Only the person who asked, or an approver, can withdraw this request.`

### New Purchase Return and multi-PO receiving — Weisiang (Mr Lim, WhatsApp) 2026-10-22

Weisiang's decision; Jess was not part of it. New screen words:
`New Purchase Return` (register button and page title) · `Choose the supplier` ·
`No Units of this supplier in stock.` · Unit refusals `Not bought from this supplier` ·
`Reserved for an order` · `On a claim hold` · `Consignment stock` · `Not in stock`.
Cancel a claimless return (YH 2026-10-26, migration 0713): register `Cancelled` under the PR No · `{PR No} is cancelled` (send, pickup confirmation and pickup refuse it) · `Cancel return` → `Cancel this return?` ·
`Reason` · `Cancel return` · `Keep return`; record block `Cancelled` (`{date} · {who} · {reason}`),
History `Cancelled`; refusals `{PR No} was issued from a claim. Change it on the claim` ·
`The supplier has collected goods on {PR No}. It cannot be cancelled` ·
`Finance has settled a credit note on {PR No}. It cannot be cancelled` · `Say why this return is cancelled`.
Receiving Find PO: `Receive selected ({n})` (tick several POs of one supplier; POs of other
suppliers cannot be ticked).

### Showroom navigation — owner ruling 2026-10-02

Module/page title: **`Showroom`**, with destinations **`Carres`** and **`Dealer`**.
Carres means Carres-operated showrooms; Dealer means dealer-operated showrooms.
These destinations describe the operator, not the ownership of every piece of goods.
`Showroom Display` is superseded only as this module/page title, not as a purchase-purpose
or Stock filter label. The existing PJ reader is Carres. Dealer stays `Coming soon` until its
scoped capability is delivered; it must not open the Carres Stock list.

### Showroom document names and purposes — owner ruling 2026-10-02

**APPROVED TARGET / NOT BUILT.** Use full names `Display Request`, `Consignment Order`,
`Consignment Return`; plural destinations use those names in plural. Supplier-owned goods are
display-only. Consignment Sale Notices and Consignment Sales are not target destinations (§7.7 of
Purchasing MASTER). Purchased Carres-owned goods follow ordinary customer sales.
Do not use bare DR/CO/CRTN as explanatory action names. Keep existing number families and
historical issued titles/versions. Consignment Order instructs the supplier to provide consignment
goods; Consignment Return instructs/records goods handed back to the supplier. Neither title means
physical execution is complete or a payable exists. Purchasing §§9.9–9.10 own these purposes.
Claimless Consignment Return (0706 §2, Weisiang 2026-10-22, Houzs way): register button `New Consignment Return`;
form action `Issue Consignment Return`; empty picker `No consigned Units from {supplier}.`; Unit refusals
`Carres-owned stock` · `Not this supplier's goods` · `On a Supplier Claim` · `Reserved` · `Not in stock`. Form note `Issuing takes these Units out of stock.` (Houzs purchase-consignment-returns.ts:564).

Do not replace both titles with Consignment Note~~ or create a third manual document of that name~~. **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): `Consignment Note` is the customer-side delivery document ("Customer consignment words" below); it never replaces the two supplier titles.**
Staff enter one Display Request and use its source-prefilled execution documents. Showroom receipt
and supplier collection acknowledgement remain evidence on Receiving/handover, not another create
step. Purchased Carres-owned goods use the ordinary Sales Invoice; no supplier sale notice is required.

Supplier PDF titles: `CONSIGNMENT ORDER` and `CONSIGNMENT RETURN`. Goods headings: `COMING IN`
and `GOING BACK`. Placement uses COMING IN; standalone return uses GOING BACK; a same-supplier
swap's combined Consignment Order uses both and links the return without duplicate notification.
~~These instruction PDFs contain no prices or totals.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the Consignment Order PDF carries prices: each line `Unit Price RM {price} · Amount RM {amount}` (or `Unit Price not recorded`), group `TOTAL · RM {amount}`, and `ORDER TOTAL · RM {amount}`.** New screen words: `New Consignment Order` (PO register button and dialog title), `Consignment goods` (Receiving rail filter and active condition). Each leg retains separate actual evidence.
Shared issue action: `Issue consignment order`; contextual `Issue consignment order to {supplier}`;
result `Consignment order issued to {supplier}`. Existing source/permission controls remain.
Exact register column copy and composition remain subject to design closure; no new component is
admitted by this naming ruling. Chinese explanations may accompany names in owner discussions.

### Customer consignment words — Weisiang's decision, 2026-10-22

**OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): office staff send Carres-owned goods to customers and dealers on consignment and take unsold goods back, the Houzs way.** BUILT on branch `feat/customer-consignment-houzs-way` (migration 0719, NOT APPLIED). The supplier-side `Consignment Order` / `Consignment Return` above keep their names; the customer side always says `Customer` or `Note`, so the two never share a title.

| Purpose | Exact words |
|---|---|
| `Consignment` module rows (after `Sales Orders`, the Houzs placement: Houzs-ERP `Sidebar.tsx:535-546`) | `Customer Consignment Orders` · `Consignment Notes` · `Customer Consignment Returns` |
| Numbers | `CCO-YYYYMMDD-RRRR` (Order No) · `CSN-YYYYMMDD-RRRR` (Consignment Note No) · `CCR-YYYYMMDD-RRRR` (Return No). Not `CN`: refunds print credit notes as `CN-`. |
| Create buttons / dialog titles | `New Customer Consignment Order` · `New Consignment Note` · `New Customer Consignment Return` |
| Send an order's Units | `Issue Consignment Note for {order no}` · button `Issue Consignment Note` · `The picked Units go to the customer. They stay Carres-owned.` |
| Order dialog line | `The Units leave stock when their Consignment Note is issued.` |
| Sold at the customer | `Record sold Units on {note no}` · button `Record sold` · `Sold Units are sold at their Customer Consignment Order price. Record the customer's payment on that order.` |
| Order money (Houzs way, YH 2026-10-26 per Weisiang's ruling) | field `Price (RM) · {unit}` · columns `Total` · `Paid` · `Balance` · section `Payments` · fields `Amount (RM)` · `Payment Method` · `Payment Date` · `Reference` · button `Add Payment` |
| Blank Consignment Note money (Houzs consignment-notes.ts:445,465, 1074-1160) | field `Price (RM) · {unit}` on a blank note · columns `Total` · `Balance` (`On order` when the note comes from an order) · `Sold Units are sold at their price on this note. Record the customer's payment below.` |
| Return dialog line | `Unsold Units come back into stock. No refund: nothing was paid for them.` |
| Columns | `Order No` · `Consignment Note No` · `Return No` · `Date` · `Delivery Date` · `Customer` · `Phone` · `Dealer` · `Units` · `At customer` · `Delivery Location` · `Note` |
| List and detail words, Houzs way (Weisiang, WhatsApp 2026-11-01: same as Houzs; Houzs ConsignmentOrders.tsx, ConsignmentNotes.tsx, ConsignmentReturns.tsx) | Columns `Doc. No.` · `Note No.` · `Return No.` · `Expected` · `Local Total` · `Address 1` · `Returned Value`; cards `Total Orders` · `Revenue` · `Outstanding` · `Paid` · `Total Notes` · `Total Returns`; tabs `All` · `Outstanding` · `At customer`; sections `Customer` · `Line Items ({n})` · `Return Info` · `Returned Items ({n})`; button `Create Consignment Return` |
| Inventory per-product totals, Houzs way (Houzs Inventory.tsx Balances) | `Units` · `Balances` · `Product Code` · `Description` · `Stock` · `Consignment` · `Incoming` · `Reserved` · `Available` · `Cannot sell` · `Age` · `Own Stock Qty` · `Consignment Qty` · `Product Codes` · `All warehouses` · `ETA` · `no ETA` | Value and Unit Cost on this page |
| Warehouse and consignment tools, Houzs way (Weisiang, WhatsApp 2026-10-22) | `Print PDF` · `Export Excel` · `Upload counted sheet` · `Table` · `Cards` · `History` · `Relationship Map` · `Reservations` · `Reserved for` · `Incoming` · `Per-Warehouse Balance` · `Floor plan` · `List` · `Print labels` · `Seed racks` · `Series` · `Racks` · `Levels per rack` · `Stock In/Out` · `Stock In` · `Stock Out` |
| Warehouse list and detail words, Houzs way (Weisiang, WhatsApp 2026-11-01; Houzs StockAdjustments.tsx, StockTransfersListV2.tsx, StockTakesListV2.tsx) | Stock moves say `Warehouse`, not Site. Columns `Transfer No.` · `From` · `To` · `Lines` · `Notes` · `Created By` · `Take No.` · `Variance` · `Items` · `Net Qty` · `Performed By`; status `Confirmed` for a posted transfer or take; `Hidden` for Lines and Variance on an open blind count; cards `Adjustments · 30d` · `Net qty delta` · `Total Transfers` · `Line count` · `Posted` · `Total Takes` · `Open` · `Lines counted` · `Net variance` · `Own Stock Qty` · `Current Qty` · `Last Movement`; `Variance Summary` · `Fill all to system` · `Total slots` · `Occupied` · `Occupancy` |
| Empty / refusal | `No customer consignment orders yet.` · `No consignment notes yet.` · `No customer consignment returns yet.` · `Every Unit on this order has gone out.` · `No Units are at the customer on this note.` · `No Units are at a customer.` · `{Unit ID} belongs to its supplier` · `{Unit ID} is not out on a Consignment Note` · `Choose the customer or dealer` |
| Dealer picker | `No dealer` |

### Showroom movement controls — proposed copy for owner review, 2026-09-29

**PROPOSAL / NOT LAW; not approved for application use.** Purchasing MASTER §§9.8, 9.13 own the
approved expanded movement cards and explicit per-card answers. These are the remaining literal
copy candidates for the consolidated review, not a change to those business rules:

| Purpose | Proposed text | Boundary |
|---|---|---|
| Add another independently answered route | `Add movement` | Adds planning scope only; no stock movement or document issuance |
| Identify a route card | `Movement {n}` | Display position only; never replaces permanent document or Unit identity |
| Explicitly reuse preceding goods | `Same goods as movement {n}` | Initially unchecked; show actual source and copied goods; manual difference clears the claim |
| Explicitly reuse transport party | `Same transport as movement {n}` | Initially unchecked; copies transport party only, not goods, dates or location contacts |
| Resolve missing goods | `Choose goods for this movement` | New goods use Catalog; held goods use Stock identity; no assumed match with another card |
| Resolve missing pickup | `Choose pickup location` | A location choice does not prove actual custody |
| Resolve missing destination | `Choose delivery location` | A planned destination is not an actual arrival |

Use established field/error/loading/save words elsewhere. Reuse for another field/group must name
that scope and actual source in the same explicit way; never use a bare `Same as above` label.
These controls create no new Checkbox/Button component. Approval of the capability alone does not
certify the final wording, rendered dimensions or accessibility behaviour.

### Purchasing navigation words — owner ruling 2026-08-22

These are the exact visible words for the Purchasing sidebar tree. They name doors only; they
do not create a second business status, work queue or source of truth.

| Level | Exact visible words |
|---|---|
| Group headings | `BUY` · `RECEIVE` · `PROBLEMS` · `SHOWROOM` |
| BUY pages | `SO Batch Purchase` · `Forecast Purchase` (owner 13 Oct 2026, under SO Batch Purchase) · `Manual Purchase Request` (owner rename 2026-09-23; was `Manual Purchase`) · `Purchase Orders`. **BUILT 2026-09-23** — the rail row, the page title, the create button, the register's empty/search/footer words, the object's back destination, its loading and failure sentences, the browser title and the shared review's way out all read `Manual Purchase Request`. The screen noun is the REQUEST; the purchase itself is the PO that answers it, and `MPR` was always Manual Purchase **Request**. |
| RECEIVE pages | `Receiving` |
| PROBLEMS pages | `Supplier Claims` · `Purchase Returns` · `Repair Orders` |
| SHOWROOM pages | `Display Requests` · `Consignment Orders` · `Purchase Consignment Receive` · `Consignment Returns` |

Purchasing has no Home, module-specific Work, Purchase Demands, New Supplier/New SKU request,
Consignment Overview, ~~Consignment Receipts,~~ Report or Settings sidebar destination. **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): a `Purchase Consignment Receive` page in the Showroom drawer, as Houzs has (Houzs frontend/src/components/Sidebar.tsx:552). It is the same Receiving GRN register locked to Consignment Orders; still one receipt engine.** New screen word: `Purchase Consignment Receive` (sidebar row and page header). The capability
lives in its authority home: Registers, central Work/Reports/Settings, in-context Catalog governance
or the one Receiving engine. `purchase_demand` remains an authoritative record, not a page.

### Houzs-way purchasing pages — Weisiang's decision 2026-10-22

Weisiang's decision (Mr Lim, Houzs owner side, WhatsApp 2026-10-22, relayed by YH 2026-10-23):
"I think just clear Carress rules and Implement Houzs inside". Jess was not part of this decision.
Exact visible words:

| Where | Exact visible words |
|---|---|
| Suppliers pages (Operations sidebar) | `Purchase Invoices`, under `Supplier items` |
| Purchase Invoices columns | `Bill No` · `Bill Date` · `Supplier` · `Supplier Invoice` · `PO` · `Due Date` · `Status` · `Total` · `Paid` · `Unpaid`; status words are Finance's `Draft` · `Confirmed` · `Cancelled` |
| Purchase Invoices search, empty, failed, door | `Search bill, supplier or PO…` · ~~`No purchase invoice yet. Finance enters each supplier bill.`~~ `No purchase invoice yet. Enter one with New Bill or Bill from GRN.` (Chew 2026-10-23) · `Purchase invoices could not be read. Refresh to try again.` · `Open in Finance` (principal only) |
| Purchase Invoices doors (Chew, Finance, WhatsApp 2026-10-23, via YH) | `Bill from GRN` · `+ New Bill` (Finance's own word for the same door) |
| New Purchase Invoice form (0721) | identity `New Purchase Invoice`, back `Purchase Invoices` · cards `Who sent this bill` · `Goods received` · fields `Supplier` (`Choose who sent this bill`) · `Supplier invoice No` · `Bill date` (`The date printed on the supplier's bill.`) · `Due date` (`Bill date + {n} days, from the PO's terms`) · `Note` · button `Add GRN` · columns `GRN` · `Item` · `Qty` (`of {open}`) · `Unit price` · `Amount` · `Remove` · empty `No line yet. Add the GRN this invoice is for. Its lines come across with the PO's price.` · `Total {RM}` · `Saved as a draft bill. Finance confirms it and pays it.` · Save names the first gap (Finance's `Save: …` words, plus `Save: add a GRN`) · saved `Draft bill saved. Finance confirms it.` · the GRN window is Finance's `Convert GRN to bill` window, unchanged |
| Purchasing bill refusals (0721) | `Only Finance changes a saved bill.` · `Only Finance chooses the payables account.` · `Line {n}: Only Finance chooses an account.` · `Line {n}: Purchasing bills goods received. Add the line from its GRN, or ask Finance to enter this bill.` |
| Supplier drawer payment terms | `Terms (days)` · `Save` · `0 to 365` · `Saved` · `Not saved. Try again.` |
| Catalog SKU Master bulk delete | `Delete {n}` · `Working…` · confirm `Delete {n} SKUs? A SKU on orders, purchase orders, stock or bills is kept.` · `Deleted {n} SKUs` · `Deleted {n}. Not deleted: {codes}. {reason}` |
| SKU delete refusal (0721) | `{SKU} is on orders, purchase orders, stock or bills, so it was not deleted. Turn it off instead.` |

**ADD SUPPLIER — APPROVED / LOCKED, owner ruling 2026-09-04; in-context Catalog door.** Exact
visible words, top to bottom:

| Purpose | Exact visible words |
|---|---|
| Form and identity | `Add Supplier` · `Supplier Name` |
| Goods movement | `Delivery Method` · `Supplier delivers` · `We collect` |
| Existing Catalog classification | `Product Categories` · `Mattress` · `Bedframe` · `Sofa` |
| One value for every selected category | `Production Days` · `working days` |
| Factory calendar | `Supplier work week` |

`Product Categories` is multi-select and never a free-text create-category field. Its available
values are `Mattress` · `Bedframe` · `Sofa`. Selecting a category reveals its own required
`Production Days`; never show or save one generic supplier lead time. A PO date never appears in
this form because it belongs to the Purchase Order.

**PO send wording — APPROVED (Jess, 2026-09-16) · BUILT 2026-09-17 in `PoIssueEvidence`.** Implement in the Purchase
Orders round (after Sales Orders small patch and Manual Purchase Round 2, Jess 2026-09-17), through the shared
`PoIssueEvidence` component on all three PO-sending surfaces; no separate build task.

| Where | Exact wording |
|---|---|
| Current-version sending confirmation button | `PO sent to supplier` |
| Current-version sent mark absent: group | `Confirm PO sent to supplier` |
| Current-version sent mark absent: cell | `Sending not confirmed` |
| Shared completion sentence | `Current PO version marked as sent` |

Retired for this PO fact: `Not marked as sent`, `Mark as sent`, `Record the PDF sent`, `PDF not sent`, `Not sent`,
`Not sent to supplier`, and `Current PO version reached supplier with evidence`.
Classify groups in priority order: Cancelled → Completed → Waiting for goods from supplier (current version marked,
goods pending) → Confirm PO sent to supplier. A completed PO missing a mark remains Completed.
Preserve older version sending evidence without claiming the current version is marked.
Never claim supplier receipt, reading or acceptance from a sent mark. Staff send externally
before marking; the Portal cannot observe WhatsApp sending without an API.

**PURCHASE ORDERS REGISTER — APPROVED / LOCKED (Jess, 2026-09-18) · BUILT 2026-09-18 ·
production walk OWED.** Approval is not production proof; Purchasing MASTER §9.3 carries the three
statuses apart.

Columns, exactly: `PO No · PO Doc Date · SO No / MPR No · Supplier · Items ·
Supplier Deliver To · PO Delivery Date · Supplier Confirmed Delivery Date · Goods Received Date · GRN No · PO Version`.

| Fact | Exact copy |
|---|---|
| PO document issue date (not sent-mark date) | `PO Doc Date` |
| GRN creation date; physical arrival is separately Goods Received Date | `GRN Doc Date` |
| DO issue date | `DO Doc Date` |
| **Every document's own date — owner ruling (Jess, 2026-09-23)** | **`{DOC} Doc Date`** on every Carres document and every screen that names that date: `SO Doc Date` · `PO Doc Date` · `GRN Doc Date` · `DO Doc Date` · `RO Doc Date` · `PR Doc Date` — and every document added later. `PO Date` · `GRN Date` · `DO Date` are RETIRED. |
| Separate delivery facts | `PO Delivery Date` · `Supplier Confirmed Delivery Date` · `Goods Received Date` |
| `Supplier Confirmed Delivery Date` with no answer | `Not confirmed` (the dictionary's word for THIS column — its head already says whose date it is) |
| The supplier moved the date, second line | `Supplier changed from {date}` |
| `Not confirmed by supplier` · `Confirmed by supplier` | RETIRED on this listing with the merged `Expected Delivery Date` cell they explained |
| A receipt record that carries no arrival clock | `Time not recorded`, under the date |
| Unknown original date | `Not recorded` |
| Current version | `{PO No}({n})` |
| Current version sending evidence, supporting line | `PO sent to supplier · {channel} · {date}` / `Sending not confirmed` |
| Multiple SO / GRN references | `{n} SOs` · `{n} GRNs` |
| Multiple physical receipts | `{n} receipt dates` |
| Manual source in `SO No / MPR No` | the request's stored `MPRYYMMDD-NNNN`; `Manual Purchase Request` ONLY where no number is stored (owner ruling 2026-09-18, overwriting the 2026-09-04 MPR retirement). Never a UUID, never a minted number |
| Exact-unit PO line with no Unit IDs | `Unit IDs missing on this line. Do not send this PO` |
| Quantity-managed PO line's Unit ID cell | `—` |
| The Unit ID read has not answered / failed | `Reading Unit IDs…` · `Unit IDs could not be read` — "we have not looked" is not "they are missing" |
| The list behind `{n} receipt dates` / `{n} GRNs` | title `Receipts on {PO No}`; columns `Goods Received Date` · `GRN No` · `Received Qty` |
| Goods summary | one item name / `{first item} + {n} more` |
| Shared send-area prompt after opening channel | `Send the PDF, then press PO sent to supplier.` |
| Footer | `{n} purchase orders` · `{n} of {m} purchase orders` · `1 purchase order` |

Groups: `Confirm PO sent to supplier` · `Waiting for goods from supplier` · `Completed` · `Cancelled`; membership and sorting are
owned by Purchasing MASTER §9.3. No quantity totals in the PO listing footer.
Expansion: `Category · Supplier · Supplier Deliver To · PO No / Unit ID · Qty · Items` (read-only;
approved 2026-09-18). Exact IDs exist from official PO issue; quantity goods display `—`.

| Rail group | Visible rows |
|---|---|
| `Supplier reply` | `Confirm tomorrow's supplier delivery` · `Supplier Confirmed Delivery Date changed` · `Supplier delivery date passed` |
| `Receiving` | `Partly received` |
| `Supplier` | Supplier facts |
| `Supplier Deliver To` | Destination facts |

**The complete label is written once and used everywhere** — rail row, active-condition chip and
export (owner correction 2026-09-18). `Date not confirmed` · `Date changed` · `Date passed` are
RETIRED: the page carries three different dates, and a row shortened to the only word that tells
them apart leans on a group heading that scrolls away and does not exist on a chip at all.
Supplier-reply conditions require the current version marked as sent and goods pending.
Retire on this listing: `PO Issued`, separate `Sent to Supplier`, `Source`, combined `Expected Delivery Date`,
`PDF not sent`, `All purchase orders`, `DOCUMENT` and `Send the new version to supplier` rail text.
Original dates, quantities, sources and version/send evidence remain authoritative in detail;
these copy retirements do not delete business facts or ban their words on other governed surfaces.

| Queue tile | Row line | Button | Done message | Empty state |
|---|---|---|---|---|
| `Issue PO` | `Issue PO to {supplier}` | `Issue PO` | `PO issued to {supplier}` | `No purchase orders to issue.` |
| `Confirm tomorrow's supplier delivery` | `Ask {supplier} for the Supplier DO or confirmation for {date}` | `Record supplier answer` | `Supplier answer recorded` | `No supplier delivery needs confirmation today.` |
| `Supplier delivery date passed` | `Ask {supplier} when the goods will arrive` | `Record supplier answer` | `Supplier answer recorded` | `No supplier delivery date has passed.` |
| `Goods to receive` | `Check in {document} from {supplier}` | `Start receiving` | `GRN posted · {n} received · {m} pending delivery` | `No supplier delivery is ready to receive.` |
| `Balance date missing` | `Ask {supplier} for the balance delivery date` | `Record balance date` | `Balance date recorded` | `Every part receipt has a balance date.` |
| `Confirm what happens next` | `Call {supplier} to confirm what happens next` | `Record what happens next` | `Supplier answer recorded` | `No claim is waiting for a supplier answer.` |
| `Issue consignment order` | `Issue consignment order to {supplier}` | `Issue consignment order` | `Consignment order issued to {supplier}` | `No consignment orders to issue.` |
| `Issue purchase return` | `Issue purchase return to {supplier}` | `Issue purchase return` | `Purchase return issued to {supplier}` | `Nothing is going back.` |
| `Issue repair order` | `Issue repair order to {supplier}` | `Issue repair order` | `Repair order issued to {supplier}` | `Nothing is out for repair.` |
| `Confirm collection date` | `Call {supplier} — confirm collection date` | `Record collection date` | `Collection date recorded` | `Nobody is waiting to be collected.` |
| `Upload delivery note` | `Upload delivery note` | `Upload delivery note` | `Delivery note saved` | `Every receipt has its note.` |
| `Check quantity difference` | `Check quantity difference` | `Record the correct count` | `Count recorded` | `Every count matches.` |
| `Close claim` | `Close claim` | `Close claim` | `Claim closed` | `No claim is finished and waiting.` |
| `Approve the purchase` | `Approve {n} {model} for {purpose}` | `Approve` · `Refuse` | `Approved — {n} {model}` | `Nothing waiting for you.` |
| `Decide what happens to the item` | `Decide what happens to {unit}` | `Save what happened` | `Recorded` | `No item is waiting.` |
| `Late supplier goods` | `Ask {supplier} if the goods can arrive by {weekday, date}` | `Record supplier answer` | `Supplier answer recorded` | `No supplier delivery is late.` |
| `Check the SKU` | `Check the SKU with {supplier}` | `Publish the SKU` | `SKU published` | `Every request has its product.` |
| `Check the supplier` | `Check the supplier for {model}` | `Save the supplier` | `Supplier saved` | `Every model has a supplier.` |
| `Upload handover proof` | `Upload handover proof` | `Upload handover proof` | `Handover proof saved` | `Every handover has its proof.` |

**PURCHASE DEMAND FACTS — used inside SO Batch Purchase and connected objects.**
`purchase_demand` explains buying demand and coverage; it never issues a purchase order and has no
sidebar page. Existing implementation constants do not override these approved placement words.

| Where | The word |
|---|---|
| Page | No page — use `SO Batch Purchase` or the source object |
| Search | `Search Sales Order, customer, SKU or supplier…` |
| Rail headings | `ORDER TIMING` · `PRODUCT` · `SUPPLIER` · `REGION` · `SETUP TO FIX` |
| Empty state | `No proceeded Sales Orders.` |
| Register columns (owner ruling 2026-09-18 — exactly, in this order; overwrites R3 2026-09-16) | `Proceed Date` · `SO No` · `PO Safety Days` · `Customer’s original requested delivery` · `Customer Delivery Location` · `Customer` · `Items` · `Supplier` · `Supplier Deliver To` · `PO No` · `PO Delivery Date` |
| Table group headings (ruling R1 2026-09-16) | `To buy` (heading, count beside it) · `No purchase needed` (disclosure button, count beside it) |
| Order By absence (ruling R2, split by S1 — BUILT 2026-09-17) | Three facts, three words, blank when nothing is left to buy: `Not planned` — ONLY missing setup blocks the date · `Already on a PO` — another open PO covers the remaining demand · `Coverage not checked` — whether an open PO covers it could not be verified. Never one word for all three. |
| Footer (ruling R6) | `27 Sales Orders` · `5 of 27 Sales Orders` · `1 Sales Order` — one total, nothing else |
| Search clear control (ruling R4) | `Clear search` |
| `Proceed Date` on SO Batch Purchase | The actual date Sales handed the complete order to Operations (`orders.proceeded_at`). Never the planned production-start field (`orders.proceed_date`) |
| Parent Status column | Retired. Do not restore `Partial` / `Ordered` as status pills or footer tallies. `To buy` / `No purchase needed` are the separately approved table group headings, not stored statuses. |
| A parent cell over several values | one value prints itself; several print `2 suppliers` · `Multiple` — the exact mapping lives in the expansion |
| `PO No` on SO Batch Purchase (owner ruling 2026-10-05) | every linked PO number on one line, separated by `, ` (`PO-260903-4316-V1, PO-260903-4585-V1`), each its own link; no `{n} POs` count; none: `Not ordered yet` |
| Open local filter-rail control | `Hide filters` |
| Hidden local filter-rail control | `Show filters` |
| Compact selected Issue count (same four facts, only when measured toolbar space is short) | `{n} SO · {i} item(s) · {u} unit(s) · {p} PO`; full Sales Order and Issue wording stays on the count's hover title; all four quantities stay on screen. SO and PO are the existing document abbreviations. |
| Selected Issue action | `1 selected · 1 unit · Issue 1 PO  [Clear]  [YJ]  [Issue PO]          [Export Excel (1)]` |
| PO Duty owner chip title | `{name} · PO Duty` |
| Dated cover chip title | `{cover name} · PO Duty cover for {normal holder}` |
| No monthly holder in selected action | `Nobody holds PO duty this month.` |

The SO Batch Purchase owner is never a permanent sentence in the toolbar or rail and never repeats
on rows. Do not write Yu Jun's name in the action sentence. The compact chip carries the owner;
`Issue PO` remains the one governed verb. This selected action replaces the Register's top Work
Toolbar above the column headings; it is never a second bar at the bottom of the table. Summary,
`Clear`, owner chip and `Issue PO` stay left; `Export Excel` stays at the far right.

**SO Batch corrections — owner approved 2026-09-16.** `Not planned` means the
Order By cannot yet be stated because setup blocks the demand (S1: never for covered or unverified
coverage — those read `Already on a PO` / `Coverage not checked`). `No Sales Orders match these filters`
with `Clear filters` is distinct from `No proceeded Sales Orders.`. The singular is
`1 Sales Order`; narrowed scope remains `{n} of {total} Sales Orders`.
`Only Operation staff can issue this PO` explains an unavailable Issue button.

**SO Batch grouped Register — owner approved 2026-09-16.** `To buy` and
`No purchase needed` are table group headings, never rail rows or stored statuses. The second
includes PO coverage and Ready Stock coverage; `Ordered` must not describe an order with no PO.
This dated group-heading ruling permits these words here only; the retired rail stays retired.

**Purchasing and Receiving date facts — owner ruling 2026-08-29.** These words are never
interchangeable:

| Word | Exact fact |
|---|---|
| `PO Issued` | current-version marked-sent time in legacy lineage surfaces; not a Purchase Orders register column |
| `PO Delivery Date` | the original official supplier-facing date on the PO |
| `Supplier Confirmed Delivery Date` | the supplier's answer to the PO date: `Not confirmed` before evidenced supplier reply; `Same as PO` after the supplier confirms the PO date; otherwise the different date supplied by the supplier |
| `Goods Received Date` | the physical arrival date and time; never keyed/submitted/posted time. Owner correction 2026-09-06 — the retired spelling `Goods Received At` may not appear. |

**Unit ID words — owner ruling 2026-09-07 (Purchasing CARD 10, Unit ID Born With Official PO).**
`Unit ID` is the only visible word for a physical identity; `Item ID` is retired everywhere,
including the official PO PDF heading (`UNIT ID`). A Unit ID exists only for goods Catalog
traces one by one; quantity goods have none, and the screen must say so with a dash, never
with an absence word that implies one is owed.

| Fact | Word | Do NOT use |
|---|---|---|
| The goods-line column of an opened PO, and the PO PDF heading | **`Unit ID`** (screen) · **`UNIT ID`** (paper) | Item ID · Unit IDs · Serial · Code |
| A quantity-scoped goods line — it has no Unit ID by law (owner ruling 2026-09-27: no dash, the cell says why) | **`Counted by quantity`** | `—` · Not allocated · No Unit ID · Not created yet · Pending |
| An exact-unit line with no Unit IDs after official issue — an integrity failure, never an ordinary empty state | **`Unit IDs missing on this line. Do not send this PO`** | No Unit ID · a blank cell · Not allocated |
| Catalog's per-SKU answer to *how does Stock count this?* | **`Stock identity`** with the values **`Unit ID`** · **`Quantity`**, and **`Not set`** while Catalog has not said | Tracking mode · Serialised · Bulk · Traceable flag |
| Official PO issue refused because Catalog has not said | Door refusal (two lines, 0627): **`{sku} has no Stock identity.`** / **`Set the Stock identity of {sku} to Unit ID or Quantity in Catalog.`** · SO Batch row, before Issue: **`Stock identity not set`** + `Fix in Catalog`, item line **`Set the stock identity (Unit ID or Quantity) for {item} in Catalog before issuing a PO`** | Unknown mode · Configuration missing · Contact admin |
| Receiving refuses a quantity-only count on a traced line | **`line {sku} is traced by Unit ID — record one result for each expected Unit`** | Units required · Invalid submission |
| Receiving refuses Unit IDs named against a counted line | **`line {sku} is counted by quantity — it has no Unit IDs to scan`** | Bulk item · Not serialised |
| The supplier's package-label instruction | **`CARRES UNIT ID: U1-000-001`** | QR · barcode · label template · Item ID |

**Supplier reply truth — correction card 2026-09-06.** The reply form's date field is labelled
`Supplier Confirmed Delivery Date` (never a bare `Date`), and the form states the comparison beside it:
`Same as PO` · `Earlier than the PO date` · `Later than the PO date`. Only a LATER date asks
`Why has it moved?`, and nothing is pre-chosen — the select opens on `Choose a reason`. A reply
recorded before the evidence law reads `Supplier reply recorded without evidence · {date}`; it never
claims the governed `Supplier Confirmed Delivery Date` and never reads as `Not confirmed`, because a recorded
answer is not a proven absence. The object's `Reply history` lists every reply by version —
`{PO No}({n}) · {date} ·` one of `Confirms the PO date` · `Earlier than the PO date` ·
`Delayed — {reason}` · `Date reported` — with its `Reply evidence` link where evidence exists.
A demand an open purchase order already fully covers refuses issue with
`An open purchase order ({PO No}) already covers this line.` /
`Nothing to buy here. Check the covering purchase order instead.`

In SO Batch review, `Issue PO` automatically reads the covering PO and resumes its
PDF/send evidence step without issuing another document or showing the coverage refusal.
Keep the label `Issue PO`; no second recovery click is needed. If that read fails,
use `Could not open {PO No}.` / `Try again.`; the same button retries opening that PO.

**Sent documents — correction card 2026-09-06.** Revisions lists each version the supplier
actually received as `Sent document · {PO No}({n})` · `Recorded at the confirmed send`, with
`Download PDF`. A version sent before document keeping began answers
`No kept document for this PO version` — a named absence, never a reconstruction.

**Help version words — correction card 2026-09-06.** The Help menu shows `Version {code}` and
`Built {time}`, with `Check for update` answering one of `You are on the latest version` ·
`A newer version is ready` (with the `Reload to update` button — the reload is always the
operator's own click, so unfinished input is never thrown away) ·
`The version check did not reach the server`.

No recorded business date is silently moved to fit a calendar. Purchasing/Operation work uses the
Office calendar (Mon–Fri); Receiving/GRN/Warehouse uses the Warehouse calendar (Mon–Sat); Sunday
and Selangor public holidays are excluded.

**SO Batch Purchase tabs and Today card — owner's 12 Oct 2026 package.** Tabs `To buy` · `Ordered` · `All`. An ordered row reads `Ordered` under `Order PO deadline` and `Ordered` (green) with its PO numbers under `Status`; its lines read `Item` · `Qty` · `Sales order` · `PO No`. Empty lists: `Nothing to buy. Every Sales Order already has its PO.` · `No Sales Order has a PO yet.` Today card: `Today` · `{n} pcs` · `To order now` · `Past the order-by date` · `{time} today` with `{n} pcs to order`, `{n} pcs passed` or `All ordered` · `Too late for customer date` · `Partly ordered`. `Too late for customer date` is the count of the rail's `Production late`; the rail keeps its own word.

**Purchase Orders Overview — owner's 12 Oct 2026 package.** Display switch `Overview` (first) · `Table` · `Cards`. Tabs `Open` · `Received` · `All`: `Open` is the groups `Confirm PO sent to supplier` and `Waiting for goods from supplier`, `Received` is `Completed`, `All` adds `Cancelled`. Columns `PO No` · `Items` · `SO No / MPR No` · `PO Doc Date` · `PO Delivery Date` · `Status`. `Items` reads `{n} pc` / `{n} pcs` (`{n} set` / `{n} sets` for sofa alone) over the category words. `Status` prints the governed document state and, under it, `Supplier delivery date passed` or `Partly received`. Not Portal words: `PO no.`, `Sales orders` as a heading, `Supplier deadline`.

**SO Batch supplier bundle — owner-approved 2026-10-04.** After issue, keep separate numbered POs grouped by Supplier. Selected PO/version set controls both message and independent PDF attachments. Words: `This round` · `Today` · `Supplier` · `Select all` · `Download PDFs` · `Copy message` · `Open WhatsApp` · `Send Email` · `Send again`. Send again is an explicit choice before repeating a known successful dispatch; an unknown outcome never permits it. Download PDFs produces a ZIP of separate PDFs, never a merged PDF. **The three steps (owner's 12 Oct 2026 package, in the Portal's words):** step 1 button `Download PDFs` with the line `{k} of {n} downloaded` then `Downloaded`; step 2 title `Send by WhatsApp or Email`, the `Communication channel` switch `WhatsApp` · `Email`, and after a channel is opened `Send the PDF, then press PO sent to supplier.`; step 3 button `PO sent to supplier ({n})`, which asks `Record as sent by WhatsApp?` or `Record as sent by Email?` and saves with `Record {n} PO` / `Record {n} POs`; when every ticked PO is recorded the step reads `PO sent to supplier`. A missing saved contact reads `No WhatsApp on file for {supplier}` or `No email on file for {supplier}`. The package's `Place`, `Send PO` (as a stage), `Mark {n} POs sent`, `Download all`, `Not sent yet` and `Press after you send` are not Portal words. Real Email execution is exposed only after verified configuration and dispatch capability; preparation alone never records sending. Monthly Report remains deferred.

**SO Batch Register presentation — owner-approved 2026-10-04.** Reuse `Table`, `Cards`, `Page tools`, `Group by: None`, `Group by: Supplier` and the accessible `SO Batch Purchase view`. Standalone card summary uses `PO Pending`, `PO Partial`, `PO Done`. The CompactModuleCard header and its Open/Close words remain shared.

**SO Batch `Use stock` — owner's round 3 brief, 13 Oct 2026 · BUILT 13 Oct 2026.** `Use stock · {n}` on the selection bar, only while a ticked item line has a free Unit; never on the toolbar. Its hover says `Reserves the suggested free New Unit for each ticked item that has stock. The rest stay to buy.` After the press: `{n} Units reserved from stock` · `1 Unit reserved from stock`. A refusal, or an answer that could not be confirmed: `Not confirmed · Try again`. Purchasing Settings uses `Ready Stock` and `Priority`, with `Customer Requested Delivery Date` / `Proceed Date`; `Not available` means the source setting could not be read. The whole-round stock mode of 2026-10-04 and its words `Match Ready Stock`, `Stock Location` and `Proceed` are deleted.

**The SO Batch Purchase rail — owner-approved 2026-10-04.** Local navigation is Listing / deferred
Report; factual groups are Order time and PO Safety Days. The existing Purchasing-owned Setup to
fix exception appears only when affected SOs exist. Product, Supplier and Region filtering stays
in the shared listing columns rather than duplicated rail controls. `TO ORDER` / `All not ordered`
remain retired. Quantities, eligibility and source coverage retain their canonical calculations.

| Heading | Rail rows |
|---|---|
| SO Batch local view navigation (owner-approved 2026-10-04) | `Listing` · `Report`. Report replaces Monthly demand on SO Batch only; contents remain undecided and deferred. Other modules retain Monthly demand. |
| SO Batch daily cutoff heading (owner-approved 2026-10-04) | `Order time`; rows print configured clock times, currently `10:15 AM` / `4:00 PM`. |
| SO Batch planning heading (owner-approved 2026-10-04) | `PO Safety Days`: `Order early` · `{N} days left` · `1–{N−1} days left` · `0 days left` · `Production late`. N is configured Safety days. No inner Safety days paragraph. Naming preserves keys, calendars and calculations. |
| `PRODUCT` | `All products` · `Mattress` · `Bedframe` · `Sofa` |
| `SUPPLIER` | `All suppliers` · actual supplier names, alphabetical — never hardcoded, never a placeholder, and no `No supplier` row |

`PURPOSE`, `PRODUCT` and `SUPPLIER` on Manual Purchase Request remain **compact fact dropdowns**
(owner ruling 2026-09-11). The `All …` word is the
control's first option and its clear; every governed value stays present as an option; the
count rides in the option text (`Ohana · 4`). `ORDER TIMING` and
`SETUP TO FIX` keep their visible rows.
| `REGION` | `All regions` · `Klang Valley` first · actual outstation Delivery State names, alphabetical · `Others` last and only when Delivery State is not recorded |
| `SETUP TO FIX` | `Production days not set` |

`My Work` / `Team Work` are the only daily-work surfaces. The SO Batch rail must not copy
`Issue PO`, customer-information, Catalog or supplier-setup actions into a local work panel.
Counts are UNIQUE Sales Orders, never documents, notifications, leaf lines, SKU quantities or
PO counts, and each section's counts update against the other selected sections. The fixed
fact rows print their live count, zero included; a supplier or region row exists only while it
matches — except the selected row, which stays visible with `0`. Region reads the server's
recorded Delivery State: Kuala Lumpur, Selangor and Putrajaya group as `Klang Valley`; every
outstation state keeps its own name; an absent state is `Others`. The default no-filter Register
retains every proceeded record in `To buy` (expanded) and `No purchase needed` (initially collapsed). The outstanding arithmetic reads customer quantity less Ready Stock
already taken and less exact, non-cancelled PO lineage. A generic Open PO SKU pool is not proof
that this SO was ordered; without exact `po_line_sources` the units stay outstanding. The issue
leaf is not the coverage authority. One filter per section; sections combine; a second click on
the selected timing row clears it; `All products`, `All suppliers` and `All regions` clear
their sections.
The rail carries NO checkboxes — filters are `NavRow` rows; the only checkboxes on the page
are the Register's `Issue PO` selection. Every `ORDER TIMING` row stays orderable — the words
say timing risk, never `Cannot buy`, and Order By is a planned date, never an unlock date.
`Production days not set` lines are not selectable until the Supplier × Category production
days exist. Fully covered / `Buy = 0` DEMAND is never selectable, but the Sales Order's own
row is permanent and never leaves the Register. A governed rail label is never truncated —
it wraps onto a second line in the same body font, never a tooltip.

**The row facts.** Line 1 is the FACT; line 2 is the FIX, in the imperative. A line the owning
boundary (Sales / Catalog) unexpectedly let through without its customer date, SKU or supplier is
NAMED on its own row — it is never silently defaulted or turned into a rail category. Its concrete
fix action belongs only to the owner-resolved central Work projection:

| Fact (line 1) | Fix (line 2) |
|---|---|
| `Requested delivery date is missing` | `Ask the customer which date they want` |
| `SKU not found` | `Add this item to the SKU catalog` |
| `Supplier not assigned` | `Check the supplier for {model}` |
| `Production days not set` | `Add production days for {supplier} · {category}` |

`Check the supplier for {model}` is the Work Engine's own dictionary row above, reused verbatim
rather than respelt.

**The Safety-days words.** The visible term is `Safety days`; `buffer` never reaches a screen.
The Purchasing Settings row reads `Safety days` · `14 working days` with the explanation line
`Extra time allowed for delays.`

**The absence words.** A cell never prints a bare dash where a sentence is owed:
`No delivery date yet` · `No supplier yet` · `Not counted yet` (the blocker also blocks the
coverage arithmetic, so nothing is known) · `Nothing covers it yet` (the arithmetic ran and
found nothing). The last two are DIFFERENT answers and may not be merged.

**Banned on Purchasing surfaces:** `Today` · `Tomorrow` · `Overdue` · `Needs attention` ·
`Follow up` · `Pending` · `Waiting` · `Priority` · `Buffer` · a generic `Next action` column. A
word that tells the operator a row is important without telling them what is wrong with it is not
a word this Register may use. **Retired from the SO Batch Purchase rail, never to return:**
`TO ORDER` · `All not ordered` ·
`Ready to buy` · `Covered` · `No customer date` · `No SKU` · `No supplier` · `No production days` ·
`BUYING RECORDS` · `All lines` · `No buying needed` · `Cannot buy`.

**SO Batch goods and stock picker — Jess, 2026-09-18 · the shared stock picker is BUILT; the SO Batch goods expansion is APPROVED / NOT BUILT.**
Goods expansion and item-local Ready Stock follow Purchasing §9.1, appearance UI MASTER §6.8–6.9.
These stock-picker words do not rename every Warehouse screen.

| Where | The words |
|---|---|
| Actionable goods heads (the SO Batch quick card and Manual Purchase) | `Status` · `Category` · `Qty` · `Item` · `Ready Stock` · `Supplier` · `Supplier Deliver To`; selection checkbox leads. Retire SKU, Ordered Qty, To buy and Order By from this table only. The opened row of SO Batch `By sales order` has its own heads ("SO Batch Purchase · By sales order") |
| SO Batch item PO Status (quick card goods lines) | `Pending` · `Partial` · `Done`, from actual remaining quantity and non-cancelled PO commitment. Sending and receiving are separate facts. Manual Purchase retains its own Need PO / No PO needed Status. A Sales Order ROW reads the `By sales order` status words, which are read from the same arithmetic |
| Ready Stock cell | `{n} available` / `{n} reserved` on separate lines; reserved means this SO item line. `0` only for a successful empty read with no saved choice. |
| Stock picker heads (BUILT — `components/StockPickerTable.tsx`, both purchasing surfaces) | `Goods Received Date` · `Stock Location` · `Supplier` · `PO No / Ref No` with `Unit ID` on line two · `Condition`; checkbox leads. Date only, physical receipt; current stock location. No Date In or Where on this picker. A two-line heading is ONE accessible name (`title`/`aria-label`), because two block spans concatenate in the DOM with no space. Consignment goods print the supplier's name with `Supplier owned` beneath it; a counted row prints `{n} counted` beside its grade, since `Qty` is not one of the six columns. |
| Stock picker actions | `Choose Ready Unit` · `Change selection` · `Save changes` · `Cancel`. No per-Unit Undo; save writes, checkbox alone does not. |
| Stock picker feedback | `{n} selected` · `Not saved` · `Stock selection saved.` · `Choose up to {n} Units for {SO No}.` · `{n} of {N} reserved for {SO No}.` · `Save or cancel your stock selection before issuing a PO.` · `Choose no more than {n} Units.` |
| `Purchase order details` — RETIRED on SO Batch (owner ruling 2026-10-06) | No second table under the row or in the Quick View, and no heading for one. The row listing carries `PO No` (every number, comma-separated, each a link), `Supplier`, `Supplier Deliver To`, `PO Delivery Date` and `PO Status`; each PO page holds its document's own lines, Units and state. |
| A Unit cell with no Unit | **FIVE answers, never one.** `Loading…` in flight · `Could not be loaded` on failure · **`Not checked`** when the read answered for the ORDER but carried no entry for this item line (Carres did not look here — never `Not read`, which reads as an unopened message rather than an unasked question) · **`Counted stock`** when the goods are counted rather than individually tracked (0453 — the technical `QTY-` key never reaches a `Unit ID` heading; never `Not unit-tracked`, which names a database column to an operator who has never seen one) · `Not allocated` ONLY when the read answered for this line and nothing is tied to it. **Printing any of the first four as the last tells an operator goods do not exist because a request was slow.** |
| `To buy` — a figure ONLY where the page offers the buy | `To buy` means *what is left to buy*, so on a row the register does not offer it prints the governed absence `Nothing to buy` (owner ruling 2026-09-27: never `—`) and the row says which state it is in. **Covered** (the engine's `fullyOnPo`): `Nothing to buy` · **`Already on a PO`** · **`Nothing to buy here`**, titled `An open purchase order already covers this line. Nothing to buy here. Check the covering purchase order instead. Issue PO refuses it.` — the door's own words (`purchasingRefusal("already_on_po")`) at cell width, so the operator meets ONE sentence, not two. **Not checked** (no flag in the payload): `—` · **`Coverage not checked`**, titled `Whether an open Purchase Order already covers this line could not be checked, so it is not offered for buying. Reopen the page to check again.` — unknown is not yes, and a page may not describe an eligibility nobody verified. **The engine's covering quantity is never printed under this head**: it is a covering quantity, not a purchasing one, and the customer's `Qty` and the historical `Ordered Qty` carry the facts two columns away. Notes are WRITTEN as short lines, never left to wrap — the long sentence takes the item row to 91px. **Never `Open PO …`** — a retired column head. |
| A document fact that is not on file | `Not recorded` — the same word Purchase Orders uses, never back-filled from a planning date. |

**MANUAL PURCHASE — the internal buy's own words.**

| Where | The word |
|---|---|
| The page's create button | `+ Manual Purchase Request` |
| The create workspace title — owner15–17Oct | `Manual Purchase Request`; Forecast entry uses `Forecast Purchase`. No New prefix. |
| Create / returned-request edit sections — owner15–17Oct | `Request Details` → `Delivery` (Goods recipient) where applicable → `Items` including stock and supplier allocation → final recipient allocation where needed → `Review POs`. Right pane uses shared PO papers, not a second request paper. Before goods: `Add an item to see its PO`. |
| Create header fields — owner15–17Oct | `Purpose`, automatic `Requested By` and `Request date`, requester-selected `Proceed Date`; SC `Service Case`; GP `Reason for purchase`. Supplier arrangements belong to items/PO groups, not a duplicate top-level destination/date. |
| Create draft indicator | `Draft` — preview only, not a submitted MPR, approval or issued PO. |
| Submit · abandon | `Send for approval` · `Cancel` |
| MPR approval meaning (owner selected A, 2026-09-22) | Request approval decides whether to buy and remains required before PO issue. It is not price/payment approval. Financial approval adds no placement gate; any required financial approval is Jess-only. No new on-screen labels are introduced by this clarification. |
| The disabled Send NAMES its gap | Name the missing Proceed Date, Case, reason, company/person, recipient, address, Floor, Lift, setup or quantity allocation; no retired staff/subsidiary purpose prompts. |
| The already-have block | `What we already have` over three framed facts `Free Stock` · `Already On PO` · `Still Needed` (the Sales Order kit's `Fact`, owner 2026-09-27; the arithmetic is PRINTED, never left to the reader). When `Still Needed` is 0 the hint under it reads `This request may not be needed at all.` |
| The register columns — owner ruling 2026-09-18, BUILT | `Status` · `Proceed Date` · `MPR No` · `Approval Status` · `Purpose` · `Requested By` · `PO Safety Days` · `Customer Requested Delivery Date` · `Customer Delivery Location` · `Customer` · `Items` · `Supplier` · `Supplier Deliver To` · `PO No` · `PO Delivery Date`. `MPR No` opens the request; `PO No` lists every resulting PO, `No PO yet` before any. Customer columns stay blank for purposes with no customer; never invented. |
| Manual date planning — owner15–17Oct | `Request date` is actual submission; `Proceed Date` is requester-selected. SC/GP use `Customer Original Delivery Date`; RS uses `Delivery Date`. Earliest date follows Settings normal/RS30 calendar days, SC14 after Proceed Date; Supplier Delivery Date separately derives from production working days/calendar. `Order By` is the calculated latest issue/approval deadline, never a synonym for submission. Purchasing §5.2 owns the contract. |
| Missing lead facts | `Production days are not set` → `Add production days for {supplier} · {category} in Settings` (`Transit days` retired 2026-09-29); disabled Send: `Send: lead days are not set`. |
| The Approval Status facts | `Need approval` · `Approved` · `Refused` · `Withdrawn` · `Sent back for changes` — the FACT alone on the Register row (owner ruling 2026-09-11): no stacked approver name and no Approve/Refuse button. The quiet `{name} approves` line belongs to the object's `Approval` section. A `Need PO` row's own selectability explanation may still appear, computed from the same facts the tick reads: `Approved at 0. Nothing to order.` · `Remaining quantity not checked` (title: `The quantity still to buy could not be read, so it is not offered for buying. Reopen the page to check again.`). A `Sent back for changes` row carries the real requester's initials avatar, title `{name} · Edit and send again`, or `Staff identity not recorded`. `No approval needed` is RETIRED (R1). |
| The deterministic summaries — BUILT (CARD 13, 2026-09-22) | `No PO yet` (a fact, not a button) · the one PO number · `{n} POs` (opens the object's exact linked PO list) — `{first item} + {n} more` — `{n} suppliers` — `Multiple` (several destinations) |
| Ready Stock (BUILT, Jess 2026-09-18, migration 0546) | Use the SO Batch stock-picker headers and selection words; saved allocations bind to an approved exact MPR line for a concrete need. Additional replenishment and unapproved requests are read-only. Never pretend an MPR is an SO. `Goods Received Date` is date-only here; `Stock Location` is current location. The cell answers FOUR ways and never merges them: `Loading…` · `Could not be loaded` (the read failed) · `Not checked` (the read answered for the request and carried no entry for this line) · `{n} available`, the only place `0` may print. The read-only reasons: `Stock can be chosen after this purchase is approved.` · `This purchase buys extra stock. What is on the shelf does not reduce it.` · `This purchase did not record whether stock can answer it, so stock cannot be chosen.` · `Nothing is left to buy on this line.` · `This line is not going ahead.` · `This purchase has no MPR No, so stock cannot be saved against it.` **THE DISCLOSURE OPENS WHEREVER THERE IS STOCK TO SHOW *OR* A REASON TO GIVE.** A blocked line usually holds no Units at all, so a door drawn only for Units left the read-only reason unreachable and the cell read as a bare `{n} available`. A door that would open nothing is still not drawn. |
| The selection bar — replaces the top toolbar, no action bar below the table | `{n} selected · {u} unit(s) · Issue {p} PO(s)` beside the resolved PO Duty person and `Issue PO` — PO Duty renders NOWHERE without a selection; `Select at most 20 requests for one issue.` |
| The states | `Waiting for approval` · `Sent back for changes` · `Withdrawn` · `Waiting for the SKU` · `Ready to order` · `Ordered` · `Arrived` · `Not going ahead` — `Waiting` always names what it waits ON; `Arrived` is a FACT the system observes, never a button |
| The purpose choices — owner15–17Oct, current design | Manual create: `Service Case` · `General Purchase` only. Showroom is source-generated; `Ready Stock` comes from Forecast. Do not offer Internal Staff Purchase, Subsidiary Purchase, Project or Other Purchase as purposes. |
| Retired purpose words — history only, never offered, never relabelled | `Display` · `Warranty` · `Office` · `Spare Parts` — a pre-ruling row keeps printing the word it was actually asked as; the doors refuse these values for a new request |
| The document identity — owner15–17Oct | `SCYYMMDD-NNNN` · `GPYYMMDD-NNNN` · `RSYYMMDD-NNNN`, automatic permanent request identity. Forecast suggestions and manual stock both use RS, never new FP. Source showroom references remain source-governed. PO is separately numbered; internal request identities never populate supplier PDF SO NO. |
| Manual PO grouping | `Issue {p} PO(s)` counts Supplier × Category × Deliver To × Purpose × Delivery Date. Different Delivery Dates create different POs; each PO keeps that approved `PO Delivery Date`. |
| The register's empty state | `No Manual Purchase Request yet.` |
| The Object Detail sections — current design | Same information order as create; preserve approval evidence, stock choices, PO/receipt/recipient links and History. Approval action card only while a decision is required; recorded decisions remain accessible. |
| The object header — Card 08 (2026-09-04) | back destination `Manual Purchase Request` · the business heading `{Need for} · {For}` with the quieter `{Proceed Date} · {supplier summary}` context · one state pill · the filtered position `{n} of {m}` with previous/next — browser title `Manual Purchase Request — Carres`; no number, no UUID, no duplicate Back, page title, breadcrumb or PDF action |
| The Request facts — current design | Purpose and source/reason, requester, actual request date, chosen Proceed Date, recipient date; supplier dates and Order By remain separate item/PO facts. Retain actual actors/times and explicit Not recorded for missing historical facts. |
| A missing Catalog supplier on a line | `No supplier yet` + `Ask Catalog to set the supplier of {sku}.` — a named fact on the affected line, fixed at the Catalog boundary, filterable as `Supplier not set` under `SETUP TO FIX` |
| The already-have table heads | `SKU` · `Free Stock` · `Already On PO` · `Still Needed` — decision facts, not buttons. D3 (Round 2) sentence above them: `For each SKU across Carres: free stock and open purchase orders. This request's own purchase orders are listed below. Stock shown here does not reduce what this request asks for.` |
| The Approval facts | `Need approval` + `{name} approves` · `Approved` / `Refused` / `Withdrawn` / `Sent back for changes` + the real actor and date/time, and (approved) quantity per line, (refused / sent back) the reason. Requester, sent back: `Edit and send again`. Requester, before a decision: `Withdraw request`, asked once more with `Cancel` · `Withdraw request`. |
| The approver's decision line | `SKU` · `Requested Qty` · `Still Needed` · `Approved Qty` (prefilled from Still Needed, whole 0..Requested) · `Transaction Cost` · `Line Total` — read-only approval evidence, never an Operation price control |
| The decision controls | `Approve` (primary) · `Send back` · `Refuse` · `Decision reason` (required for Send back and Refuse). Requester: `Withdraw request` before decision; `Edit and send again` after return. |
| The Purchase Orders lineage heads | `PO No` · `Ordered Qty` · `Still To Order` · `PO Issued` · `PO Delivery Date` · `Supplier Confirmed Delivery Date`; supplier answer reads `Not confirmed` · `Same as PO` · the changed date; confirmed absence of lineage reads `No PO yet`. **D5 — ONE MEANING PER WORD (Round 2, 2026-09-17):** `PO Issued` here is the CURRENT PO version's marked-sent date and time — the current-version sending evidence retained on the Purchase Orders page — and a version nobody marked reads `Sending not confirmed`. It is never `purchase_orders.placed_at` (the creation time). |
| The History titles (stored facts only) | `Purchase requested` · `Purchase approved` · `Purchase refused` · `Marked not going ahead` · `Purchase order issued` · `Sent back for changes` · `Sent again for approval` · `Withdrawn` — three-rank grammar, grouped `Today · Yesterday · Earlier`; an event with no stored individual reads `Staff identity not recorded`. Rank 3 of a resubmission: `Round {n}` and each change — `{sku} · Qty {old} → {new}` · `{sku} added · Qty {n}` · `{sku} removed` · `Deliver To: {old} → {new}` · `Delivery Date: {old} → {new}` · `What is this for? {new}` · `For changed`. A line removed while editing is stored with the reason `Removed before sending again`. |
| The object's loading / failure states | `Opening the Manual Purchase Request` · `This Manual Purchase Request could not be opened` + `Try again` |
| The round refusals — Round 2, two lines, fact then act | `This request was withdrawn.` + `Raise a new request if the goods are still needed.` — `This request was sent back for changes.` + `Wait for the requester to edit it and send it again.` — `Only the person who asked for this purchase may do this.` + `Ask {requester} to do it.` — `This request was not sent back for changes.` + `Reload the Manual Purchase Request to see where it is now.` — `This request already has a purchase order.` + `Reload the Manual Purchase Request. It can no longer be withdrawn.` — `The request has no items.` + `Add at least one item, then send it again.` — `The Delivery Date is missing.` + `Pick a Delivery Date, then send it again.` |
| The decision refusals — two lines, fact then act | `Only the approver may decide this purchase.` + `Ask {approver} to approve or refuse it.` — `Nobody holds Purchasing Approver.` + `Set the holder in Team › Departments.` (0533; Houzs's words since 12 Nov 2026; also the object's approver line when unheld) — `You cannot decide a purchase you raised.` + `Withdraw it if the goods are no longer needed.` (0533, `own_request`) — `This purchase was already decided.` + `Reload the Manual Purchase Request to see the decision.` — `The decision reason is missing.` + `Type why this purchase is not going ahead.` — `The approved quantity is not valid.` + `Enter a whole number from 0 to {requested quantity}.` — `The decision was not recorded.` + `Reload the Manual Purchase Request and try again. Tell IT if it happens again.` |
| Retired from this surface, never to return | the object's own `Issue PO` / `Issue as one PO?` consolidation offer and every other issuance, PO Duty, price-edit or Receive control — PO issuance lives ONLY in the Register's selected action (`Issue PO` beside PO Duty); physical arrival lives only in `Receiving` |
| Current create/edit form fields — owner15–17Oct | `Purpose` · `Requested By` · `Request date` · `Proceed Date` (requester chooses) · `Reason for purchase` for GP · `Service Case` for SC · `Goods recipient` · `Items` · `Qty` · `Configure` · `Supplier Deliver To` · `Supplier Delivery Date` · `Order By`. No generic Purchase requirement, Note, duplicate Remark, Bill to or new-request attachment upload. |
| GP Reason for purchase — owner17Oct | `Company use` · `Staff purchase` · `Purchase for others` · `Other`. Purchase for others: `Company / Person name` required, `Project name / reference` optional. Other: typed reason required. All remain GP. |
| Recipient and split words — owner15–17Oct | `Goods recipient` · `+ Add recipient` · `Company / organisation` · `Recipient name` · `Phone` · `Delivery` · `Self pickup` · `Pickup location` · `Collected by` · `Address line 1` · `Address line 2` · `City` · `State` · `Postcode` · `Building type` · `Floor` · `Lift` · `Has lift` · `No lift`. Ground floor hint `Ground floor = G`; delivery Address line2/Floor/Lift required. `Split delivery` · `Qty to send elsewhere` · `Allocated {n} / To buy {n}` preserve location/quantity/date and final recipient allocation. |
| Request Settings — scoped17Oct target; guarded implementation, not live | `Purchase requests` · `Normal / Ready Stock` · `Service Case` · `Calendar days after Proceed Date` · `Manual WhatsApp screenshot` · `Active` / `Inactive` · `Save`. Failed save: `Not confirmed · Try again`; an unread value: `Not available`. Old screenshot values in change history read Active/Inactive. |
| Request review actions — owner17Oct | `Send for approval` → `Review POs` → `Back to edit` / `Confirm and send`; approval then `Issue PO` and governed supplier sending. No new Draft/Recall authority. |


| Manual Purchase purchase-need Status (BUILT) | `Need PO` · `No PO needed`. Known need can read Need PO while Approval Status reads Need approval; buying and saving stock remain disabled until approved. Unknown coverage uses the existing explicit missing-coverage wording. |
| Manual Purchase groups (BUILT) | `Need approval` · `Need PO` · `No PO needed`. Hide an empty historical group, retain/count nonempty history. To buy / No purchase needed are retired on this page only. Hiding an empty group is the ENGINE's rule, not the page's — a group declared conditionally is absent on the first render and its `initiallyCollapsed` never reaches the engine, so the history arrives expanded. |
| Manual Purchase goods heads (BUILT) | `Status` · `Category` · `Qty` · `Item` · `Ready Stock` · `Supplier` · `Supplier Deliver To` · `PO No` · `PO Delivery Date`; checkbox leads. |
| The create form's recorded-intent question (BUILT 2026-09-20, migration 0549; owner correction 2026-09-28) | `Use stock we already have?` with exactly two answers: `Yes, use our free stock first` (`concrete_need`) · `No, buy new stock` (`additional_stock`). The disabled Send names the gap: `Send: say whether to use our stock`. The field starts empty, **except** that a `Ready Stock` purpose answers `No, buy new stock` by itself (Jess, 2026-09-28: "yes" to the auto No); the requester may change it, a filled-in answer is taken back if the purpose changes away from Ready Stock, and an answer the person chose is never touched. Every other purpose still has no default, and the SKU or the shelf count never decides it. An edit of a request that recorded none must answer before it is sent again. The read-only reason for such a request reads `This purchase did not record whether to use our stock, so stock cannot be chosen.` Retired 2026-09-28 (Jess: "what mean can answer this?"): `Can stock answer this?` and its two answers. |
| Manual Purchase stock actions/feedback (BUILT) | `Choose Ready Unit` · `Change selection` · `Save changes` · `Cancel` · `{n} available` · `{n} reserved` · `{n} selected` · `Not saved` · `Stock selection saved.` · `Save or cancel your stock selection before issuing a PO.` A disabled first save names its gap: `Choose Ready Unit: tick a Unit first`. Every refusal states its outcome ONCE — `Nothing was saved.` — because the door is atomic. These are allocation actions, never automatic additional replenishment. |
| Part-issued RS with changed source · local branch only | `Review the existing purchase order.` Existing Work uses the owning PO's existing `Revise quantity or Deliver To` door for an unchanged approved source that already has PO coverage; this grants no fresh MPR issue/reapproval authority. |
| Contextual MPR Stock proposal · implementation copy, local branch only | `No stock was approved for this line.` means the exact allocation is a deliberate purchase allocation, not an approved Stock proposal. It does not change overall MPR approval or permit netting shelf stock from GP/RS buys. |

**Manual Purchase — APPROVED (Jess, 2026-09-16), BUILT in Round 2 (migration 0522).** Every
request requires approval, regardless of purpose or amount; the exemption state and per-purpose
approval configuration are retired.

| Where | Words |
|---|---|
| One-table groups | `Need approval` · `To buy` · `No purchase needed` (closed by default) |
| Waiting group | Pending approval or `Sent back for changes`; `Nothing waiting for approval` when empty |
| Requester withdrawal | `Withdraw request` · `Withdrawn` |
| Return and resubmit | `Send back` · `Sent back for changes` · `Edit and send again` (the form title on the returned request) · `Send again for approval` (its submit) |
| No matches | `No Manual Purchase Requests match these filters` |
| Footer | `{n} Manual Purchase Requests` · `1 Manual Purchase Request` · `{n} of {m} Manual Purchase Requests` |

Search/filters cover all groups and open a group holding a match. Sent-back requests remain in
`Need approval`; approved positive remainder belongs to `To buy`, including `Not planned`;
ordered/refused/withdrawn or confirmed zero remainder belongs to `No purchase needed` after
those approval checks. Footer totals include collapsed rows. History keeps every return round
and the actor/time for withdrawal and line cancellation.

**The Manual Purchase rail.** Five sections, in this exact order:

| Heading | Rail rows |
|---|---|
| `ORDER TIMING` | `Can order early` · `Order date reached` · `Order date passed` |
| `PURPOSE` | `All purposes` · the six governed purposes |
| `PRODUCT` | `All products` · `Mattress` · `Bedframe` · `Sofa` |
| `SUPPLIER` | `All suppliers` · actual supplier names, alphabetical |
| `SETUP TO FIX` | `Supplier not set` · `Production days not set`; section appears only when affected requests exist |

`WORK TO DO` and `TO ORDER / All not ordered` are retired from this page only. Central Work
still uses its governed action words. Counts are unique requests, cross-computed against the
other selected sections; sections combine with AND. Fact sections are dropdowns; no rail
checkboxes. Product and Supplier retain their Catalog source; fixing setup remains in its
owning Catalog/Settings surface. Timing never grants or removes issue authority.

**The approval owner (Card 03 §3, corrected 2026-09-11).** The OBJECT prints the REAL action owner beside `Waiting for approval` as `{name} approves` —
the resolved `Purchasing Approver` duty holder(s), falling back to `ops_manager` only while
that duty has no active holder (0474); several print `{name} or {name} approves`; a robot or
shared-password login never prints while a named person holds the duty; nothing resolved
prints nothing. The REGISTER row carries the approval fact alone.

**PO REVISIONS — the sent document's version** (CARD-2026-08-19-po-revisions, executing
purchasing/MASTER.md §4's revision rule, Jess 2026-08-18 — *a sent PO is not overwritten, it is
REVISED*; registered on execution so no screen respells them):

| Where | The word |
|---|---|
| The panel title | `PO-2041 · Version 2` — **Version 1 prints nothing**: an unrevised PO is just the PO |
| The door | `Revise` — beside `Print PDF`, an act on the document; only an open PO offers it |
| The form's fields | `Qty` · `Destination` · `Why` |
| The floor, stated inline where it binds | `{n} received` — grey while honoured, red when the draft breaks it |
| Save | `Save Version {n}` — the button names the act's product |
| The disabled Save NAMES its gap (the Receiving button law; first gap wins, the floor first) | `Save: below received` · `Save: nothing changed` · `Save: say why` |
| The unshared version (DERIVED, work to do, never a stage) | `{po} Version {n} has not reached {supplier}` |
| A silent qty / Deliver To edit on a shared PO, refused (the SQL door's own sentence, printed inline) | `A shared PO changes through Revise.` |
| The history row | `Revised to Version {n} — {old → new changes} — {why}` |

`Revision` stays off every screen for the SNAPSHOT store (0317's ruling holds — `Snapshot N` is
the hand-over word); `Version` is the DOCUMENT changing, which is exactly what that ruling
reserved the word for.

**SIXTY-FIVE ACTIONS BECAME TWENTY, AND THAT WAS THE POINT** (Jess, 2026-08-18). A blueprint
draft named 65 distinct pieces of work across the Purchasing surfaces; 49 of them opened with a verb
this portal does not have, and most were ONE act wearing four names — `Share PO PDF` ·
`Share Claim with Supplier` · `Share Return with Supplier` · `Share Repair Order` are one act,
and the act is **`Issue`**, because a document that has not reached its supplier is not issued
yet. The merge is the reason the seven verbs are worth defending: **the count fell by 80% and
nothing was lost.**

**A SHARE IS NOT ITS OWN ACTION — `Issue` ALREADY CARRIES IT** (Jess, 2026-08-18). The row line
has always read `Issue PO to {supplier}`: getting the document to the factory was never a second
act, and a document the factory has not seen is not issued. **`Issue` stays open until an operator
confirms which version went to whom on which channel**, and the button inside the form changes to
`Record what you sent` — a form button, which needs no verb from the table. The same holds for a
consignment order, a purchase return and a repair order. *(A separate `Check what was sent` was
drafted and dropped: `Send` is banned, and stretching `Check` over it would have taught staff that
`Check` means two different jobs.)*

**`Return` HAS NO PURCHASING ENTRY, AND ITS ABSENCE IS RULED** (Jess, 2026-08-18). Bouncing an
incomplete request back to whoever raised it was proposed and refused: a salesperson lives on
the showroom floor, not in a queue, and work handed to them stops moving. **Operations calls
them, gets the answer on the phone, and records it.** The general form — *the portal never waits
on somebody who does not work in it* — binds every module.

**Shared PO sending — owner17Oct2026 · APPROVED TARGET / NOT BUILT.**

| Context | Words |
|---|---|
| Per-PO actual sending result | `Sent` · `Failed` · `Unknown`; retain the exact PO version, channel, recipient, person and time. Unknown must be reconciled before resend. |
| Manual WhatsApp proof copy · implementation draft, pending owner preview approval | `WhatsApp screenshot` · `WhatsApp screenshot is missing` · `Upload WhatsApp screenshot`; uploaded evidence remains tied to the exact PO/version and reopens from saved sending history. |
| Manual WhatsApp proof setting · PUR-16 | `Active` · `Inactive`; default Active. Scope is manual WhatsApp sending confirmation only; opening/downloading does not record a send. |
| Request recipient date settings | Normal/RS30 calendar days and SC14 calendar days after selected Proceed Date, from Settings. Supplier production dates remain separate. |

**SO-scoped Batch Purchase entrance** (2026-08-10):

| Context | Words |
|---|---|
| Toolbar scope | `Sales Order · SO-{number}` · aria: `Clear Sales Order scope` |
| Unknown SO | `Sales Order not found.` |
| Production-days block | `Set a number before this demand can be issued.` |
| Delivery-date block | `No delivery date. This demand cannot be issued.` |
| Catalog resolution block | `Purchasing cannot resolve this demand from the catalog.` |
| Open-PO cover | `Demand is already covered by an open Purchase Order.` |
| Issued history | `Purchase Order already issued.` |
| No remainder | `Nothing remains to buy for this Sales Order.` |

These are explanations, never actions. They cannot acquire a form or resolve a Purchasing
rule from the Sales Order entrance.

**Governed Issue review** (2026-08-11):

| Context | Words |
|---|---|
| Review title | `Review Purchase Orders` |
| Review batch action (approved 2026-09-24) | `Issue {n} PO` / `Issue {n} POs` — the whole atomic batch, including while viewing its first document. |
| SO Batch selection | `{n} Sales Order(s) · {n} item(s) · {n} unit(s) · Issue {n} PO(s)` — counts name their objects; an empty selection has no summary. |
| Actual PDF preview | `Zoom out` · `Zoom in` · `Fit width` · `Rendering preview…` · `Could not load the preview.` · `Try again`. |
| Missing review facts | `Address not recorded. Check Purchasing Settings.` (supplier and Deliver To alike; the supplier's is recorded in `Supplier addresses`, 0611) · `Not recorded. Check Suppliers.` · `Not available. Go back and reload.` · `Not available. Check production days in Purchasing Settings.` |
| Provisional issue date | `PO Doc Date` · `Provisional. The date is recorded when issued.` |
| ⭐ ONE SURFACE, TWO LANES (owner instruction 2026-09-23) | The same review checks an SO Batch document and a Manual Purchase document. Its `Source` column prints whichever source the line HAS: `SO-{n}` for a Sales Order line, the request's `MPR No` for a Manual Purchase line — one column, one meaning, never a second word for either. The requester's `Purchase requirement` prints under the item where one was recorded. `Back to buying` keeps its word on SO Batch; from Manual Purchase Request the way out reads `Manual Purchase Request`, the list it came from. |
| Factory-pickup collection fact | `{partner} collects from {supplier} and delivers to {destination}.` |
| Missing Catalog cost — RETIRED as a refusal on BOTH lanes (owner instruction 2026-09-23; Manual Purchase in CARD 13-B, SO Batch in CARD 15) | A SKU with no recorded price is ISSUED, carrying no commercial claim; price and financial approval add no placement gate (migration 0573). Never tell an operator to "set the cost" before goods can be ordered. `{sku} has no transaction cost.` survives for the two cases that are NOT an absence: a price the operator DECLARED that Catalog no longer has, and a recorded price that is not positive (never filled in as RM0). |
| Missing supplier collection rule | `{supplier} collection is not configured.` · `Set its collector and destination in Purchasing Settings.` |
| Deliver To differs from the governed collection rule | `{supplier} must be collected to {destination}.` · `Set Deliver To to {destination}, then issue again.` — the act names the purchase, not Settings: Settings holds the collection agreement and changes rarely, the purchase is today's work |

Issue review contains no cost editor, `Free of Charge` choice or procurement-partner picker.
Catalog owns normal cost; Purchasing Settings owns supplier collection. The review only states the
resolved collection fact once per governed Issue document.

**THIS TABLE IS THE CANONICAL HOME FOR EVERY PURCHASING ACTION, INCLUDING THE ONES THE ORDERS
LADDER DISPLAYS.** Orders and Purchasing show the same structured action; they never store two
sentences or two completion facts. `Issue PO` is the governed act. The issue surface may prepare a
numbered PDF, but the action stays open until a person marks that exact version as sent
and its recipient/channel/actor/time evidence exists. This is not proof of supplier receipt.

`Send PO`, `Prepare PO` and `Draft PO` remain banned action names. In normal sentences, use the full
object and recipient: `Issue the purchase order to Hooka`. Inside the formal issue surface, the
completion control says `PO sent to supplier`; it records the person's confirmation for the exact
version, not a second business action or proof that the supplier received/read/accepted it.

**RETIRED, and it is not in the table above because it is no longer an action**
(C3, PR #479): the old bare `Confirm` fired when everything was already arranged
and the day had simply not come — the one drawer row no button could close. It is
now a FACT: `Delivering 27 Jul · 9-11 AM` in the drawer, the bare word
`Delivering` in the row, because the Delivery cell beside it already prints the
day.

**FACTS (the delivery column, badges):**

| Ships today | Verdict | Must become |
|---|---|---|
| `confirmed 27 Jul · 9–11 AM` | ✅ keep | — |
| `not confirmed · logistics said 27 Jul` | ✅ keep | — |
| `need booking` | **to-do word in a fact** | the status word `{partner} must contact the customer`, and the Work lines `Call {logistics}` over `Confirm the delivery date` |
| `Unscheduled` | banned (T1) | the same |
| `No logistics` | ✅ keep | (states an absence, no to-do word; the Actions column carries `Assign logistics`) |

**FILTER / STATE words** live in FILTERS only (C-vocab, Jess 2026-07-19) and are nouns,
not actions: `All · Placed · Proceed · Scheduled · Delivered · Owing`. **`Pending` is
banned even as a filter** — pending on what? Rename it to the state it actually selects
when C1 reaches it.

**Adopted from the PORTAL_CORE vocabulary proposal:** the ban on `Chase`, on `At Risk` /
`Attention` / `Pending`, and the rule that a label names measurable work.
**Deliberately NOT adopted:** its ban on the WORD "customer" as a party (when no name is
stored, the role word is the honest answer), and its "Confirm Supplier Stock ETA" phrasing
(our shape puts the party first: `Call Ohana to confirm ready date`).

### Deliver To — the Purchasing destination words (owner correction, 2026-08-14)

`Deliver To` is the short UI label. It names Purchasing's instruction for where the supplier
must send the goods; it never means a Unit's current physical Warehouse location.

| What | The word |
|---|---|
| The UI field/column label in Batch Purchase, Purchase Order and read-only SO goods expansion | **`Deliver To`** |
| The current options | **`Carres Klang`** · **`AL Sungai Buloh`** · **`HOUZS`** · **`Ohana`** |
| Nice Future, which does not deliver | **`NETS collects from Nice Future and delivers to Carres Klang.`** |
| The optional free-text field beside it | **`Delivery instructions`** |
| A destination nobody has given an address for — **Settings only** | **`Address not set`** |

Settings owns the expandable list; these are its exact management words:
`Deliver To` · `Add Deliver To` · `Name` · `Address` · `Available for new POs` · `Default` ·
`Not available for new POs`. A future destination is added here and then appears in every governed
Purchasing picker. No SO Batch Purchase page keeps its own destination list.

**`Change Deliver To` — the words (Jess, 2026-09-22 · BUILT 2026-09-29, 0610).** Moving part of
a sent PO to another Deliver To keeps the SAME PO number and mints its next revision (purchasing
MASTER §5.4). There is never a second PO, so there is no `Moved from` / `Split from` word.

| What | The word |
|---|---|
| The edit and its screen title | **`Change Deliver To`** |
| Screen fields, in order | **`Item`** · **`Current Deliver To`** · **`Qty on this PO`** · **`Qty you can move`** · **`Qty to move`** · **`New Deliver To`** · **`Units moving`** (exact-unit goods) · **`Reason`** |
| The check before saving | **`Review changes`** |
| The review's closing row | **`Total unchanged`** |
| The save button and its note | **`Save version ({n})`** · **`Version ({n}) must be sent to {Supplier} again`** |
| Refusals (two lines each, `purchasing-refusals.ts`) | `{PO} is not open.` · `{Deliver To} is closed.` · `These goods already go to {Deliver To}.` · `All {Item} on {PO} is received.` / `Use a transfer instead.` · `Qty to move is more than the qty you can move.` / `Enter a whole number from 1 to {n}.` · `A Unit ID is chosen twice.` · `A chosen Unit ID is no longer on this line.` · `The Unit IDs chosen do not match Qty to move.` · `{Item} already has a line going to {Deliver To}.` / `Move one less, or use Revise quantity or Deliver To on that line.` |
| PDF section-2 heading on every Deliver To's first page | plain **`DELIVER TO`** + that location's full name and address — never `(1 of 2)`; the page count is the footer's `Page n of m` |
| PDF closing quantity: one location's table · the whole PO (last page, only when a PO has several Deliver To) | **`TOTAL`** · **`PO TOTAL`** — nothing printed beside `PO TOTAL` (`PO TOTAL · 2 Deliver To` refused as confusing, 2026-09-22) |

Banned here: `Current location` / `Location` (`Location` is a banned synonym of Deliver To) ·
`New PO` · `Moved from` · `Split from`.

The Settings introduction is **`The settings the ordering engine reads. Change one here and SO Batch
Purchase uses it the same day.`** It covers both destination master data and timing rules; do not narrow
it back to numbers only.

**The PO and the external document print the SAVED destination name**, never a re-derived one
and never one of the banned nouns. That is why the name is stored rather than mapped from a
code in the UI: a document a supplier holds must still read the same after somebody renames a
destination on screen.

**`HOUZS` is the option word and it is deliberately shorter than the place.** The warehouse the
business says out loud is "HOUZS Balakong"; Loo ruled the option `HOUZS`. Do not "complete" it
— a chat that helpfully expands it has invented a fourth string.

**`Address not set` is a SETTINGS word and appears nowhere else** (Loo, 2026-07-29). It is a
FACT stating an absence, which the fact/action rule allows, and it carries no to-do word. It
may not leak onto a PO, onto the external document, or into an error a store reads: **a PO may
stay a draft while its external destination has no address, and it may not be issued, exported
or sent until the address is complete** — that refusal is enforced in the database, not by this
string. `Carres Klang` never shows it: its address is derived from the own warehouse record.

### Facet group headings (locked 2026-07-28, after P2-Claims found they had no home)

The facet rail's ORDER is `ui/MASTER.md` §8.4; the WORDS are here. A module picks the
headings it needs from this list and adds none.

| Heading | What sits under it |
|---|---|
| `Queues` | the module's open actions — each row's name IS its action, from the dictionary above |
| `Supplier` · `Logistics` · `Customer` | the outside party |
| `Problem` | what went wrong (claim type, delay reason, issue type) |
| `Stock` · `Region` · `Category` · `Store` | facts about the record |
| `Due` | when it turns late |
| `Calls` | who to ring, planned on a rolling calendar — `Late` · day rows · `Later` (Loo, 2026-08-06, the Purchase Orders CALLS calendar; the same noun the Orders drawer's who-to-ring panel already carries below) |

**The rail calendar's own three words** (Loo, 2026-08-06 — the Purchasing MASTER §2.4 rulings,
recorded here so the dictionary holds them too):

- **A day row prints WEEKDAY + DATE — `Thu 6 Aug` — one format on every row.** Never a bare
  weekday (`Monday` is ambiguous — which Monday?), never `Today` / `Tomorrow`. The full date
  stays on hover. *(This row used to carve out an exception — "the Delivery calendar's three
  VIEWS keep their own ruled names, a view is not a day row." **The owner deleted that
  exception on 2026-08-15**; see the generalised ruling below.)*
- **`Late`** (owner time-word ruling 12 Oct 2026; was `Overdue`) — red, above the day rows, rendered only above zero.
- **`Later`** — everything beyond a rolling window. Never `Next Week`, which starts lying on
  Thursday. Never `Upcoming` · `Future` · `Beyond`.

**A heading is a NOUN and never an action** — `Queues` holds actions, it is not one.
A group with one row still gets its heading: a lone unlabelled row reads as a stray.

**Only a fact may be a filter** (the UI type dictionary above), so every heading except
`Queues` names a fact. That is also why there is no `Status` heading — status is the pill on
the row, and a facet filtering by it would compete with the queue rows for the same job.

**Need one that is not here?** It is a word, so it is a decision — ask, do not invent. This
table exists because three headings shipped on a real screen with nothing to check them
against.

### The verb dictionary — portal-wide (locked 2026-07-27)

**NINE verbs, nine meanings. Every module uses these; no module invents a tenth.**

*(It was five until 2026-07-28. `Return` was added by Loo's ruling because R6 needed a word
for "this record goes back to whoever produced it" and reached for `Send back`. **`Prepare`
was added 2026-07-29 and RETIRED 2026-07-30** with the Purchasing clean restart: raising a
purchase order is one act again, so the verb has no object left. **`Check` was added by Loo
on 2026-08-05** — see the row below and the note under the table. **The bar for an eighth is
the bar `Return` cleared: no existing verb fits, and the alternative is a module inventing
its own.** **`Approve` and `Decide` were added by Jess on 2026-08-18 against that same bar,
and the reasoning is recorded because it is the test the next one must pass.** Approving a
purchase is not `Check` — nothing is missing that could be found out; somebody must PERMIT it.
Choosing what a customer gets is not `Assign` either: **`Assign logistics` reads clearly
because a party is being attached to a record, and staff already read the word that way — a
decision between four outcomes attached to nobody is a different act, and one word carrying
both is how a screen stops being readable.**)*

**They govern WORKLIST ACTIONS, not form buttons.** A button inside a form that stores what
you just typed is `Save`, and one that abandons it is `Cancel` — those are not actions, they
never appear in a queue, and they need no verb from this table.

#### The line-list controls (Loo, 2026-08-05, card P19)

**A form whose body is a LIST OF LINES needs two more controls, and they are form buttons by
the rule directly above — they take no verb from the table and they never appear in a queue.**
They are ruled here anyway, because this document's own law is that a word on a screen has an
entry, and both were live on Carres screens for months with none.

| Concept | Canonical word | Do NOT use |
|---|---|---|
| Add one more line to a form (SO object draft exception: see Sales Order amendment words) | **`Add line`** (rendered `+ Add line`) | Add line item · Add item · Add row · New line · Insert · `+` alone |
| Take a line back out, before it is submitted | **`Remove`** | Delete · Remove line · Clear · Discard · `×` alone |
| Put a removed line back, before it is submitted — the SO amendment draft (owner approval 2026-09-22) | **`Restore`** · after approval the line reads **`Cancelled · ({n})`** | Undo · Removed (as a state) · `Cancel item` (collides with the edit `Cancel` and `Cancel SO`) |

**Loo chose from three candidates with their costs attached**, and the two he did not choose
are recorded because each was already on a real screen and a later chat will find them:
the Sales Portal's New Sales Order — the form the P19 comparison was made against — spells the
same pair `Add line item` / `Remove line`, and `Add item` was the third. He ruled `Add line` /
`Remove`, so **the Sales Portal is now the screen that disagrees with the dictionary**, and
changing it is that lane's card, not a tidy-up anyone may do in passing.

**`Remove` is deliberately NOT `Delete`.** Nothing has been stored yet: the row is typing, and
`Delete` names the destruction of a record. Once a line HAS been created the control is gone
altogether — a created line reads `Created`, because a form that offers to remove a record it
cannot un-make is lying about what the press does.

**Neither word may be reused for a worklist action.** `Remove` here is a form control on an
unsaved row; taking a line off a purchase order that exists is a different act and gets its own
entry, exactly as `Cancel`-the-action and `Cancel`-the-form-button are two entries in the
Purchasing mirror.

**The CHANNEL is not the action.** `Call {supplier} to confirm what happens next` is the same
action whether it is done by phone, by WhatsApp or in person: outward communication whose
outcome is recorded. A button that opens WhatsApp or copies the message is HOW,
not WHAT — never a second action.
**`Send` IS RETIRED AS AN ACTION VERB (2026-07-29, P6) AND STAYS BANNED FROM REUSE.** It was
pinned to raising a purchase order to a factory; the frozen lifecycle replaced that single
act with **`Issue PO`**, so **no action in the portal is named `Send`
any more.** The pin does not lift with it: `Send` may still never be reused for "this message
leaves our company" (rule 8), for returning a record (`Return`), or for anything else. A word
with no owner is not a free word — it is a word one module is about to claim.

#### The WhatsApp button — the label says which door it opens (Loo, 2026-07-28)

**The word follows the BEHAVIOUR, not the other way round.** There are two doors and they are
not the same thing, so they do not share a label:

| What the button actually opens | The label |
|---|---|
| a `wa.me/{phone}` chat with ONE named party | **`Open WhatsApp`** |
| the supplier's saved WhatsApp GROUP link | **`Open WhatsApp group`** |
| nothing — it puts the message on the clipboard | **`Copy message`** |

**Why this needed ruling rather than reuse.** The table above used to give only
`Open WhatsApp group`, and R8 stopped on it (2026-07-28) rather than applying it: the To Order
button opens a **direct chat** when the factory has a contact number and only falls back to the
group, so `group` would have been a word that is false about half the time. A label that names
a door the click does not open is worse than a vague one — the operator learns to stop reading
it.

**This rules ONE button label and changes no other WhatsApp wording** (Loo's scope). The
message TEMPLATES, the group-link field, `whatsapp_group_url` and every existing sentence
about WhatsApp stay exactly as they are.

**A button whose behaviour is conditional takes the label of the door it will actually open**,
resolved at render time from what is on file — never a third blended word covering both.

| Verb | Means | Completion is |
|---|---|---|
| **Assign** | an INTERNAL decision — we choose who | the object is chosen. **Never** "the other side accepted" — acceptance is a later, separate action |
| **Call** | OUTWARD communication — we ask someone for information | the information is obtained **and recorded in the system**. A call with nothing recorded is not complete |
| **Issue** | the SYSTEM produces a formal document | the document exists |
| **Upload** | evidence is attached | the file exists |
| **Close** | a case or claim is finished and its record is sealed | the record can no longer change |
| **Return** | a record goes BACK to the party that produced it, for them to act on | the record is with them **and its state says so on their screen** |
| **Check** | a fact the business needs is MISSING, and somebody must establish it — by any means | the fact is **recorded in the system**. Finding out and not writing it down completes nothing |
| **Approve** | a person with the authority permits **a purchase nobody's customer ordered** | the answer is recorded, yes or no — and a `Refuse` carries a reason that goes back to whoever asked. **The label always names WHAT is approved; a bare `Approve` is not a label** |
| **Decide** | Carres CHOOSES between several outcomes that all exist — nothing is being found out, and nobody outside is being asked | the choice is recorded |

### `Check` vs `Call`, and `Check` vs `Check in` (Loo, 2026-08-05)

**Added on his ruling, after he read the alternative and chose this word anyway.** The
conflict was reported to him and is recorded here rather than re-argued.

| | It names | Example |
|---|---|---|
| **`Call`** | going OUTWARD to a NAMED party for something only they can tell us | `Call {supplier} — confirm tomorrow's delivery` |
| **`Check`** | a fact that is simply ABSENT. The source is not part of the action, and may be an email already sitting in the inbox, a portal, or a phone call | `Check Expected Arrival` |
| **`Check in`** | goods have physically arrived and are being counted. A two-word phrase with its own dictionary row, and an act on GOODS rather than on a fact | `Check in from {supplier}` |

**The distinction that keeps them apart is the OBJECT.** `Check` takes a missing FACT;
`Check in` takes arriving GOODS. A reader who meets both on the Purchasing module reads two
different objects, which is the same test the `GRN` / `Check in` document-act split already
passed on 2026-07-28.

**Why `Call` was not stretched to cover it:** on 16 of 21 live purchase orders nobody has said
anything at all, so there is no promise to confirm and no named party who is known to hold the
answer. `Confirm` presumes something was said; `Call` presumes we know whom to ask.

Examples: `Assign logistics` · `Assign PIC` · `Assign warehouse picker` ·
`Call {supplier} to confirm ready date` · the Delivery pairs `Call {logistics}` over `Get the scheduled
delivery date` · `Call {logistics}` over `Arrange a new delivery date` ·
`Issue invoice` · `Issue credit note` ·
`Upload delivery photo` · `Upload payment proof` · `Return count to Carres` ·
`Return count to {warehouse}`.

### The warehouse count words (Loo, 2026-07-28)

**One verb, two directions, and the party is always named.** `Send back` is retired: `Send`
is pinned to raising a purchase order to a factory and is never reused (rule 8).

| Who does it | Queue tile | Row line | Button | Done message | Empty state |
|---|---|---|---|---|---|
| the warehouse files its count | `Return count` | `Return count to Carres` | `Return count to Carres` | `Count returned to Carres` | `Nothing counted and waiting.` |
| Carres sends it back to be redone | `Return count` | `Return count to {warehouse}` | `Return count to {warehouse}` | `Count returned to {warehouse}` | `No count is waiting for a check.` |

The queue word is the same for both because a queue holds many and names no party — which is
the dictionary's own rule, and here it is load-bearing rather than incidental: the two rows
are the same act seen from the two ends.

**This replaces R6's `Save count` on the warehouse form, and that is deliberate.** The form
law says a button that merely stores what you typed is `Save` — but this one does not merely
store: it hands the count to Carres and the state becomes `Waiting Carres check`. A button
that changes whose problem something is has never been a `Save`.

**These four strings cover the WAREHOUSE RECEIPT and nothing else** (Loo, 2026-07-28). See the
rule directly below — a different business line does not inherit them by looking similar.

### One business, one dictionary (Loo, 2026-07-28)

**A shared SHAPE is not a shared WORD.** Ready Stock's plan review also has a button that
sends a record back to whoever produced it (`OperationStockPlan.tsx`). It is the same shape as
the warehouse count and it does NOT get `Return count to …`, and it does not get renamed as a
side effect of the receiving line's sweep: **a plan is not a count, and Ready Stock must
define its own flow and its own dictionary rows first.**

**This does not weaken rule 8, it says where rule 8 applies.** Rule 8 is *one business fact,
one word, everywhere it appears* — `Confirm ready date` reads the same on Orders and on
Purchasing because it is the same fact. It was never *"two actions that look alike must share
a label"*, and reading it that way is how a word gets stretched over a second business until
it means neither.

**The test, in one question:** would a new hire doing BOTH jobs be surprised that the two
screens use one word? If the objects differ — a count of goods vs a proposal about stock —
they would, and the word is wrong however similar the click feels.

**So the sequence is fixed:** the module writes its flow → the flow names its actions → those
actions get their five strings here → only then does a screen change. A rename that arrives
before the flow is a chat guessing on behalf of a business line that has not spoken.

**Consequence of the Issue rule:** the SYSTEM writes the document AND triggers the act (Jess
2026-08-16, overwriting the 2026-07-27 press-the-button half): the moment the governed gate is
met — customer date confirmed, goods ready, money in full — the document exists, ready to hand
to logistics, with no button pressed anywhere. The one governed manual door is `Request
Delivery Order` (the outstation trip's door, same path, same gates). Nobody ever authors a delivery
order by hand.

### Sales Order read-only evidence states

| Meaning | Use exactly | Boundary |
|---|---|---|
| Successfully read an empty payment transaction list | `No payment transactions to show` | Does not claim that `Paid` is zero or that an older order never recorded money. |
| Paid summary without transaction history | `The order records a paid amount. Individual payment transactions are not available.` | Preserve saved customer payment evidence without manufacturing a receipt. |
| Payment evidence with zero paid | `Payment evidence is saved, but the recorded paid amount is zero. Check this order in Payments.` | Flag the inconsistent records; never infer an amount from a reference or attached file. |
| Historical fulfilment evidence absent | `Not recorded in this revision` | Current Unit/destination facts must not be attached by row position to an older agreement. |
| Saved payment capture on the order | `Payment details recorded at sale` | Method, recorded instalment months, reference and slip only; labelled read-only fields using the Delivery field treatment, not a synthesized transaction. |
| Goods evidence read failed | `The goods could not be opened.` | Never show an allocation shortage or missing destination as the result of a failed read. |

### The On hand Category filter words (card 2026-08-19)

The `Category` heading itself is already governed above (*facts about the record*). These are
the pill words underneath it on On hand's left rail. **The category is the CATALOG's answer**
(ERP-ARCHITECTURE §3.1 · D9) — no screen derives one from a SKU string, so every word here is
either a catalog value or the honest admission that there is none.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| No category filter applied | **`Any`** | `All` — this rail already spends `All` on the Status bucket list, where it names a bucket. Two `All` pills stacked in one rail ask *"all of what?"* |
| The catalog's own six values | **`Mattress` · `Bedframe` · `Sofa` · `Accessory` · `Service` · `Guarantee`**, in that order | count order · alphabetical order · any raw SKU word |
| The SKU has no catalog row | **`Not in catalog`** | `No catalog match` · `Unknown` · `Uncategorised` · `Other` · `Other goods` — and above all never folded into `Accessory` |

**Why `Not in catalog` and not `No catalog match`.** *Match* names the lookup the system just
performed; this rail states a fact about the GOODS. It is the same shape as the two facts this
dictionary already rules — **`Supplier not assigned`** and **`Address not given yet`** — and the
same reason `Invalid SKU` and `Supplier error` are banned there: a screen reports what is true of
the record, never what the query did.

**It is display, never a worklist.** 87 of 136 live records (975 units) sit in this bucket, and
they are free-text import SKUs. Every live row today is TEST data (Constitution §6), so the
number is honest reporting — it raises no alert, and it is never a cleanup or backfill queue.

**`Other goods` is NOT the fallback here.** That word is ruled for the Sales Order footer's
category tally, where a line is known goods that simply has no tally word of its own. *We do not
know what this is* is a different fact, and borrowing the word would hide 975 unknown units
under a confident one.

### The Receiving Workspace's own words (Owner-corrected 2026-08-29)

**OWNER CORRECTION 2026-08-29.** The table below keeps the governed workspace/action words but its
former `Received · Outstanding` summary is superseded. Receiving now keeps these quantity facts
separate: `Order Qty` · `Received Qty` · `Damaged Qty` · `Wrong Item Qty` ·
`Pending Delivery Qty`. Damaged, wrong and extra goods never reduce `Pending Delivery Qty` and
never create available stock. `Accepted` / `Rejected` are not default Register quantity columns.

`Check in` above is the ACT and stays the queue word. These are the words the
Office Receiving Workspace puts on screen while performing it — they name
sections, fields and the state of the Save button, so they are not actions and
do not take the five-string shape.

| Word | Where | Why this word |
|---|---|---|
| `Receiving Summary` | workspace section | **Never `Progress`** (Jess): the section answers *what has this PO taken in*, a count, not a stage. |
| `Order Qty` · `Received Qty` · `Damaged Qty` · `Wrong Item Qty` · `Pending Delivery Qty` · effective `Cancelled Qty` | receiving quantities | Show Cancelled Qty when an effective outstanding cancellation exists (§5.8.1); preserve original Order Qty and Received Qty. Each fact prints its own number. The operator never subtracts to learn what is still due; damaged, wrong and extra goods never reduce Pending Delivery Qty or create available Stock. |
| `Start Receiving` | primary action | A PRIMARY ACTION, never a section — the operator's whole job here is one press. |
| `Receiving Details` | the strip Receiving Mode adds | What this delivery was, as opposed to what was on it. |
| `Goods Received Date` | field | The Business Date Dictionary's own word — the physical arrival date and time, which is not when the goods were keyed in. Owner correction 2026-09-06: the retired spelling `Goods Received At` may not appear on any Receiving surface, filter, table, export, GRN or report. |
| `Supplier DO No` | field | **Theirs, not ours.** It has no default and no suggestion; a number we invent is a reference the supplier never issued. |
| `Signed DO photo` | field | The evidence, named by what it is a photo OF. |
| `Received Qty` | per-line GOOD count | **Correction 2026-09-23 — one definition, because three disagreed.** `Received Qty` is the CORRECT, ACCEPTED goods this receiving session takes in: it is what the shipped code counts (`warehouse-receipt.ts`: *"Good units this receipt claims"*), what `Pending Delivery Qty = Order Qty − Received Qty − effective Cancelled Qty` subtracts, and what Stock makes available. **Damaged and wrong goods are NOT in it** — the earlier wording "per-line physical count … what physically arrived" contradicted its own neighbours (`Correct and accepted quantity posted through Receiving`) and the Warehouse pair below, and is retired. The physical arrival total keeps its own word: **`Physical arrived Qty` = `Received Qty` + `Damaged Qty` + `Wrong Item Qty`**. A per-Unit **`Received with issue`** outcome is a physical arrival that counts in `Damaged Qty`, never in `Received Qty`; `Extra Qty` is outside all of it. Never use one receipt’s accepted count as the cumulative PO count. |
| `What kind of wrong?` | per-line picker | Plain words. The claim needs the kind before it can be filed. |
| `Save Receiving` | the Save button, when nothing is missing | |
| `Prefilled results are not confirmed. Check the goods before saving.` | active receiving form | Proposed input is not proof of physical verification; owner-approved operator-flow review, 2026-09-16. |
| `Receiving results confirmed. Not saved yet.` | confirmed receiving draft | Explicit review is distinct from saved receipt/GRN. |
| `Proposed results · not saved` | live Receiving Summary | These quantities describe the draft, not a completed receipt. |
| `I checked the goods and confirm these receiving results.` | receiving confirmation | Confirmation belongs to the exact draft, including evidence; changing the draft requires confirmation again. |
| `Save — confirm receiving results` | save blocker | Names the missing verification once other required facts are present. |
| `Save: {what is missing}` | the Save button otherwise | The button NAMES the gap: `Save: add a DO number` · `Save: upload signed DO` · `Save: count at least one unit`. A grey button that will not say why is a puzzle. |
| `Pending Delivery Qty after save: {n}` | beside Save | Quiet, never a popup: a short receipt is normal, the number stays on the source PO, and routine confirms train people to click OK. |
| `No receiving activity yet.` | Activity empty state | **Never `Nothing received yet`** (Jess, 2026-08-03) — that reads as *the goods have not come*, which is a different fact and usually a false one. What is empty is the RECORD. |
| `Open in Claims` | Exceptions section | A DOOR, never a form. The claim already exists; the receive that recorded the problem opened it. |

**OWNER INSTRUCTION 2026-09-04 — the Receiving & GRN completion words.** These joined the
dictionary with the approved Receiving build; each is registered here so no chat re-invents it:

| Word | Where | Why this word |
|---|---|---|
| `Goods arrived at` | Receiving Details field · Register column · shared list location filter | Where the goods PHYSICALLY arrived — a warehouse, showroom or any other real site, never assumed to be a warehouse. It never overwrites `Supplier Deliver To` (where the PO instructed the supplier to deliver; `Deliver To` on other surfaces) — the instruction and the physical truth are two facts, both preserved. **Owner correction 2026-09-06:** the retired labels `Actual Site`, `Delivery Location` and `Goods Received At` may not appear on Receiving surfaces; `Delivery Location` stays reserved for the CUSTOMER's delivery address. |
| `Extra Qty` | Receiving Summary · Register column | Goods that were not on the source PO/CO, recorded SEPARATELY. Extra goods never enter Inventory and never alter ordered/pending-delivery arithmetic. |
| `Extra goods` | session section | The section that records `Extra Qty` lines. First check whether the goods belong to another PO or CO. |
| `Arrival evidence` | Receiving Details field | Photo AND video of the physical arrival — beside, never instead of, the `Signed DO photo`. |
| `Received` · `Received with issue` · `Not received` | per-Unit outcome | The three physical results for a governed expected Unit (ERP-ARCHITECTURE §3.4, owner ruling 2026-09-01). `Received with issue` is a SUBSET of received — never counted twice. `Expected Units = Received Units + Not received Units`. (`Not received yet` stays the Route phrase for a PO-level absence; this row is the per-Unit outcome word.) |
| `Amend Receiving` | the posted GRN's correction door | A posted GRN has no ordinary Edit. The original is preserved; the correction carries its reason, before/after, and an append-only `amended` event. |
| `Void Receiving` | the GRN object's `More ▾` menu | Only for a GRN that should never have existed — not a normal primary action (owner correction 2026-09-06). Distinct from an order's `Cancel`: the record and its evidence survive; the consequences reverse, or the door refuses with the exact downstream blocker. |
| `Cancelled` | GRN document status — shown only under the GRN No of a cancelled GRN, the object pill and the GRN paper | **Owner ruling 2026-09-17 (APPROVED / NOT BUILT):** a normal GRN shows no status label; `Valid` and the Status column are retired. `Posted` and `Voided` remain internal database statuses and never reach a normal user's screen. A cancelled GRN keeps its number and prints `CANCELLED` on the document. |
| `Someone changed this GRN. Check it again.` · `{Unit ID} cannot change.` + `Reserved for {SO No}` · `On {DO No}` · `On {Claim No}` · `Delivered` · `Time not recorded` | Amend Receiving (owner ruling 2026-09-17; BUILT ON BRANCH, 0601) | Named-Unit amend refusals, one per locked Unit, and the unknown-time state of an older GRN. |
| `GOODS RECEIVED NOTE` | the formal GRN document's title | The A4 document (SO-PDF-STANDARD chrome, money-free). A GRN number without this formal document is not sufficient. |
| `No GRN yet` | `Reports → Receiving & Inbound` cell for an unposted session | The formal GRN exists only from the posted session (purchasing/MASTER.md §7.3) — an honest absence, never `—`. The GRN REGISTER never needs it: a Register row exists only once the GRN does (owner correction 2026-09-06). |
| `Find PO or CO` | the Start Receiving entrance | Receiving starts from the exact source. The search is CONTROLLED: an unknown delivery may record evidence but never invents a supplier, an order, a Session, a GRN or Inventory. |
| `Only Operation staff may save a receiving.` | the refused act | The page states the same rule the SQL door holds (0601, owner ruling 2026-09-25): every active Operation staff member and the principal may post. `Only GRN duty may save a receiving.` and `Not your duty today` are RETIRED. Amend and Void keep the GRN Duty authority; their doors are simply not offered to anyone else. |
| `Operation staff` | the posting label beside `Saved by` | A saver who is neither GRN Duty, its cover nor an Operations Superuser (0601). |
| `Team › Departments` | Houzs's Team page `Departments` (replaced the Carres `Staff & Duties` page, owner 12 Nov 2026) | Where a manager keeps who holds what. A module names the duty it needs; it never keeps a second assignment list. `Staff & Duties` is retired from every screen. |
| `Sales Approver` | Staff & Duties duty name; scoped SO approval responsibility | **OWNER-APPROVED 2026-10-01 / TARGET NOT BUILT.** Required before price decreases, customer refunds and whole-SO cancellation after Proceed take effect. Ordinary amendments do not require this approval. Holder and cover must be active Principal people assigned through Settings → Staff & Duties. Orders MASTER § Staff amendments and Sales Approver owns the gates; the currently resolved eligible Sales Approver may decide their own SO exception with reason, customer evidence and actual-actor records (owner-approved 2026-10-01 / TARGET NOT BUILT); other Duties and refund execution controls are unchanged. Correct system delivery-charge recalculation is not a discretionary product discount; any customer refund still requires this Duty. Replaces the withdrawn all-amendments mandate; catalogue code is not changed by this PLAN. |
| `GRN Duty` | duty label | The receiving duty's name everywhere — pages, history, work rows. |
| `Nobody holds GRN Duty.` | Staff & Duties resolution · unassigned states | The honest unassigned answer (owner correction 2026-09-04): no rota recommendation is ever shown as if it were an assignment. Posting is never refused for it (owner ruling 2026-09-25). |
| Assignment presentation (owner ruling 2026-09-29; NOT BUILT) | `Assigned to {name}`; history records changes, completer remains separate | `{acting} covering for {holder}` · normal/acting/cover badges |
| `Receiving & Inbound` | Reports destination (PurchasingTabs `receiving-report`) | The central receiving report: every non-draft session with its GRN, plus `Still owed by suppliers`. |
| `Still owed by suppliers` | the report's pending section | Open PO quantities not yet received — supplier debt in goods, not a queue. |
| `No supplier yet` | report cell for a missing supplier | An honest absence, never `—` and never a raw id. |
| `SO No / MPR No / CO No / RO No` · `PO No` | GRN Register columns (owner ruling 2026-09-18; overwrites the single `PO/CO No` column) | The first shows the receipt's actual linked document numbers — the SO No, the MPR No, the CO No or the RO No (repair returns come back through Receiving) — blank when none. `PO No` is its own column, blank for a CO or RO receipt with no PO. The one Receiving engine serves all of them. |
| `Supplier Confirmed Delivery Date` | GRN Register column | The SAME governed word as the Purchase Orders register (the evidenced supplier answer — see the Purchasing date dictionary). `Not confirmed` while no evidenced reply exists. |
| `Items` | GRN Register column (owner ruling 2026-09-18; was `Product`) | The GRN paper's own line words (`product_skus.variant`, else the SKU) — the register speaks the document, never a second product spelling. |
| `Showing {from}–{to} of {total}` | GRN Register footer | Server-side pagination speaks for the WHOLE filtered result set (owner correction 2026-09-06, second ruling) — never `{n} loaded` over an unknown remainder. |
| `Previous` · `Next` | GRN Register footer page moves | One server page back / forward; disabled at the ends rather than hidden. |
| `{date} — {n} expected supplier arrival(s)` | the rail Calendar day's aria sentence | The marker COUNT said in words — colour is never the only signal (owner correction 2026-09-06, second ruling). |

### Case remedy approval — narrow build authorised 18 Oct 2026

Service MASTER §7.4 owns the existing decision rule. This vocabulary adds no approval layer,
stock movement, customer promise or Finance action. Reuse the existing Case evidence and kit controls.

| Place | Use exactly |
|---|---|
| Case section and qualified owner | `Case approval` · `Service Case Approver` · `Not assigned` |
| Preparing the existing formal decision | `Prepare remedy proposal` · `Manual Purchase Request` · `Policy` · `Policy version` · `Policy result` · `Remedy` · `Movement` · `Charge` · `Amount (RM)` · `Payer` · `Reason` · `Case evidence` |
| Existing results and actions | `Eligible` · `Not eligible` · `Free` · `Charged` · `Need approval` · `Approved` · `Refused` · `Send for approval` · `Decision reason` · `Approve` · `Refuse` · `Cancel` |
| Unsaved Case facts | `Save the Case changes before reviewing its remedy.` |
| Missing linked request | `Create the linked Manual Purchase Request before preparing its remedy proposal.` |
| Read failure | `Case approvals could not be loaded.` · `Try again` |
| Purchasing Task for a submitted Case remedy | `Review Case remedy` · `Case remedy requires a decision` · `Exact Case remedy approved or refused` — opens the exact existing Case, owned by Service Case Approver; existing next-Office-working-day ready-approval deadline |
| Changed decision scope | `The Case or requested goods changed. Prepare a new proposal.` |
| Missing evidence | `Add the evidence to the existing Case before submitting.` · `Case evidence {n} could not be loaded.` |
| Charged proposal's recorded payer response | `Accepted by` · `Accepted on` · `Acceptance evidence` — actual payer response supported by an existing Case file, separate from the staff recorder and Case approver |

Remedy and movement options retain Service MASTER §7.4's existing terms; the customer-side
movement definitions below remain distinct from Purchasing's supplier-side decisions. Historical
decisions show the actual deciding person and recorded date/time. Routine follow-up does not create
another approval. A change to stock/buy allocation alone stays with Purchasing review.

### Supplier Claim decision words — owner boundary confirmed 2026-09-14

`docs/purchasing/MASTER.md` §7.3 and §9.5 own the stock-claim flow. A Supplier Claim starts
from Stock/PO/receiving evidence, not a customer complaint or Service Case. The official
Purchasing destination remains `Supplier Claims`; this boundary does not rename it.

Keep these facts separate:

```text
Stock / Receiving Problem → Supplier Response → Authorised Stock-Claim Decision → Execution
```

| Word | Where | Meaning |
|---|---|---|
| `The Item` | Claim summary | Affected item, Unit where applicable, supplier and source PO/receipt |
| `Supplier Response` | Claim communication | What the supplier actually answered; not Carres approval or completion |
| `Authorised Outcome` | Claim decision | The permitted stock-claim result, with approver and reason |
| `Item Outcome` | Claim execution summary | Actual goods result read from the owning Stock/receipt/return/repair record |
| `Work` | Claim action context | Outstanding fact, resolved action owner and actual date |
| `Recorded {date}` | Saved evidence/decision | When that fact was recorded; not proof that the goods moved |
| `Close claim` | Claim action | Available only when the required stock-claim outcomes and evidence are complete |

`Customer Resolution` and `What are we doing for the customer?` do not introduce a Purchasing
picker. Customer remedies belong to Service Case. If a related customer case is
shown, its outcome is read-only with a link to Service; no customer case is required to operate a
stock claim.

`Repair` in a supplier reply is an offer. An authorised repair decision is permission to execute.
A repair completes only when the original Unit has been repaired, received back and inspected.
Neither the offer nor the decision means completion. A replacement physical Unit has its own ID.

`Put back in stock`, `Returned to supplier` and `Written off`, where used as historical result
labels, describe physical facts; they are
not shortcuts to perform those acts from the Claim. Stock's governed availability, handover and
disposal rules determine the actual result.

Physical return and financial recovery are separate. `Collected` describes evidenced handover;
required `Credit Note`/`Debit Note` evidence comes from Finance. A generic `Refund` choice must
not conflate customer refund, supplier credit and supplier cash settlement. Payment owns customer
refunds; Finance owns supplier financial processing.

A Claim's internal decision state uses the approved Purchasing wording `Carres decision missing`. It must not imply
a mandatory customer Case owner. `Return` as a document-routing verb remains distinct from
`Return to supplier` as a goods decision.

**Execution ownership — APPROVED / NOT BUILT, Jess 2026-09-18.** These existing words keep their
meanings; their edit surface follows the customer/supplier boundary. No new synonym is introduced.

| Existing option | Owning decision | Definition |
|---|---|---|
| `Return to Supplier` | Purchasing supplier-side execution | The item goes back to the supplier. Nothing goes to the customer. |
| `Collect Defective Item` | Service Case customer arrangement | Carres collects the item from the customer. Nothing goes out. |
| `Replace First` | Service Case customer arrangement | The new item goes out BEFORE the old one is collected. |
| `Collect First` | Service Case customer arrangement | The old item comes back BEFORE the new one goes out. |
| `Exchange on Collection` | Service Case customer arrangement | Both change hands in one visit. |
| `Repair` | Purchasing supplier-side decision (owner ruling 2026-09-29) | The supplier repairs the same Unit through a Repair Order. |
| `Replacement` | Purchasing supplier-side decision (owner ruling 2026-09-29) | The supplier sends a new Unit in place of the claimed one. |

**Owner ruling 2026-09-29:** the Supplier Claim's `Record what Carres does next` offers only
`Return to supplier` · `Repair` · `Replacement` (on screen in sentence case), and that one decision is
the claim's Authorised Outcome.

`Carres Execution` on Supplier Claim is a read-only supplier execution summary with owning document
links, not a customer movement picker or a default listing column. Historical values remain
readable with their recorded provenance. Customer arrangement lives in the linked Case; no Case
is fabricated merely to hold an old value. Stock/Delivery/Finance consequences follow Purchasing
§9.5 and Service §1.1; choosing a word is not proof of physical movement, approval or payment.
Supplier replacement and customer replacement are separate legs, not matched dropdown pairs.

**Supplier Claims default heads — OWNER-CONFIRMED 2026-09-18, this exact order.** It replaces the
earlier `Reported · Supplier Claim No · Supplier · PO No · GRN No · Product · Variant · Qty ·
Problem · Supplier Response · Claim status` head list completely; that list is deleted, not kept
beside this one.

`☐` · `▸` · `Claim status` · `Supplier Claim No` · `Claim Reported` · `Supplier` ·
`PO No` (Unit ID on line two) · `GRN No` · `Items` · `Qty` · `Problem` · `Supplier Response`.

`Claim Reported` (renamed from `Reported`, owner ruling 2026-09-18) means stored report date/time,
displayed in Malaysia time, not discovery/issue/closure.
`Items` replaces the separate `Product` and `Variant` heads: model on line one, configuration on
line two, `{first item} + {n} more` when a claim covers more than one model. When Catalog cannot
name the goods, line one prints the recorded SKU and says so.
`PO No` carries the Unit ID on line two in the same cell — one document plus the exact goods it
names, never two different documents in one cell. Line two reads the Unit ID · `{n} Units` ·
`Counted stock` (quantity-managed goods, no Unit ID) · `Unit not recorded` · `Units could not be
loaded`. Never invent a Unit ID.
Rail heads: `Supplier` · `Problem` · `Claim status` · `Supplier Response`.
`Late delivery` remains readable for historical records only; passing time never creates a new Claim.
Missing source/evidence is retained in detail and Work, not presented as proof from a PO ID alone.

**Supplier Claims words — APPROVED (Jess, 2026-09-18) · NOT BUILT.** The page that uses them is
APPROVED / NOT BUILT (Purchasing MASTER §9.5, owner review 2026-09-18).

| Where | Exact wording | Meaning |
|---|---|---|
| Claim object, action that opens the 50/50 pack | `Prepare supplier claim` | Prepare the claim content and its document. Preparing, copying or opening WhatsApp is not sending |
| Claim pack, confirmation after staff actually sent it | `Claim sent to supplier` | Staff confirm a real send. It records the pack version, channel, recipient, actor and time. It never claims the supplier received, read or accepted it |
| Supplier Claims register, read failure (the grid keeps its toolbar) | `Supplier Claims could not be loaded` + `Try again` | The read failed; never shown as zero claims |
| Supplier Claims register, nothing recorded yet | `No Supplier Claims yet.` | True empty; never shown for a read failure |
| Supplier Claims register, filters leave no rows | `No Supplier Claims match these filters` | Filtered empty; `Clear filters` restores the set |
| Supplier Claims footer | `{N} Supplier Claims` · `1 Supplier Claim` · `{n} of {N} Supplier Claims` | Claim count only; no quantity total |
| Claim status, the three display words | `In progress` · `Closed` · `Cancelled` | Owner ruling 2026-09-18, replacing `Open`, which staff found confusing. `In progress` means NOT YET CLOSED — awaiting a Carres action and awaiting the supplier's reply are both inside it. It NEVER asserts that the supplier has started work. Display only: the stored values stay `open · closed · cancelled` |
| Claim status tooltip on `In progress` | `Not closed yet. It does not mean the supplier has started.` | Rule 7 — the tooltip says WHY, so the one admitted exception to the `In Progress` ban teaches instead of misleading |
| Evidence control under a Unit's problem text | `Photos {n}` · `Video {n}` (singular `Photo 1` · `Video 1`) | Icon plus text only. Clicking expands that Unit's evidence beneath it; clicking again collapses it. Never a button, pill, border or filled background. `Photos 0` means the record genuinely has none; an unread list says so instead |
| A claim row's second-line Unit identity, more than one Unit | `{n} Units` | A disclosure link into THAT row's expansion, never a Unit ID and never a second panel. The actual IDs appear on the expanded rows |
| Quantity-managed goods with no Unit ID | `Counted stock` | The same word §9.1 already uses. There is no Unit ID and there never will be; the genuine quantity still stands in `Qty` |
| Evidence list that could not be read | `Evidence could not be loaded` + `Try again` | The read failed. Never shown as `Photos 0`, which claims the record holds nothing |
| Shared saved-evidence viewer controls (Purchasing §9.5 approved contract) | `Photo {n}` · `Video {n}` · `Zoom out` · `Zoom in` · `Reset` · `Previous` · `Next` · `Close` · `Loading…` · `Try again` | Read-only; context prints the recorded source/event and proven Unit IDs. Video uses native playback controls, never local zoom |
| One saved evidence file that could not be read | `Photo {n} could not be loaded` + `Try again` | A file the record HAS but the viewer could not read. A file the record never had is absent, not failed — the two never render alike |
| History identity of a fact the system itself wrote | `Recorded automatically` | Only for a record CONFIRMED as system-written (for example by the retired late-delivery sweep). Never inferred merely because no staff name is stored; an unknown individual stays `Staff identity not recorded` |

### A goods cell with nothing in it says why — OWNER RULING (Jess, 2026-09-27) · BUILT 2026-09-27

Jess: "dash meaning not showing as blank, I want just write clear why blank." No `—` and no empty
cell on a Purchasing goods table. One constant (`GOODS_ABSENCE_WORDS`, `packages/shared`) holds the
words; the shared `GoodsMiniTable` and every Purchasing page read it.

| Where | Exact wording | What it means |
|---|---|---|
| `Unit ID` · a line Catalog counts by quantity (accessories only — furniture always carries Unit IDs from the official PO) | `Counted by quantity` | No Unit ID by law |
| `Unit ID` · before the PO exists | `Created when PO is issued` | Units are born with the official PO |
| `Order By` · the line is already ordered | `Already ordered` | No order-by date applies |
| `Ordered Qty` · Ready Stock answered the line | `From ready stock` | Nothing was ordered |
| `Supplier Deliver To` · nothing is bought for the line | `No purchase needed` | The line is covered or is not goods |
| `Supplier` · Catalog names none | `Supplier not set` | The rail's own word |
| `PO Delivery Date` · no PO yet | `No PO yet` | The date exists once the PO does |
| A choice the operator has not made yet · SO Batch `Supplier Deliver To`, the draft MPR preview | `Not chosen` | The form still asks for it |
| The select cell · a service line | `Service` | Not goods; nothing to buy |
| `Status` · none recorded | `Not recorded` | Nobody recorded the fact |
| `From Stock` · none taken | `0` | A number, not a word |
| `To buy` · nothing left | `Nothing to buy` | The line is covered |
| Receiving quantities before the count | `Not counted` | The count has not been entered |

<a id="record-supplier-answer-words"></a>
### Record supplier answer words — APPROVED (Jess, 2026-09-25) · BUILT 2026-09-26

The PO object page's per-item supplier answer (Purchasing MASTER §5.7, Blueprint segment 1).
Retired with it: the section heading `Supplier has not confirmed the PO date` and the rail row of
the same name (Purchase Orders rail uses `Confirm tomorrow's supplier delivery`).

| Where | Exact wording |
|---|---|
| Section · button | `SUPPLIER REPLY` · `Record supplier answer` |
| Supplier DO at the top of the form | `Supplier DO received` · `Supplier DO No` · `DO file` |
| Per-line answer, four radios | `No change` · `Confirmed` · `New date` · `Split delivery` |
| Split batches | `{n} pcs · {date}` · `+ Add another date` · `Total {n} of {m}` |
| Table heads | `Item` · `Qty` · `To deliver` · `Answer` · `Date` · `Reason` · `Supplier Confirmed Delivery Date` · `Last answer` |
| Bulk answer bar | `{n} selected · Apply to selected` |
| Delay reasons (the eight, shown only when the date is later than PO Delivery Date) | `Production delay` · `Material unavailable` · `Capacity / scheduling delay` · `Quality issue / remake` · `Transport delay` · `Supplier closed / holiday` · `Partial quantity ready` · `Other` (`Note` required) |
| Dates and people | `Answered by supplier on` · `Recorded by {name}` |
| Result lines | `Delayed` · `Earlier` · `Reported` (no original date) · `Supplier changed from {date}` · `All received` · `Received · {GRN No}` |
| Last answer | `Last answer · {date} · recorded by {name} · Evidence {n}` · `None recorded yet` |
| Save blockers (the button names the gap) | `Save — answer a line or record the Supplier DO` · `Save — record the Supplier DO number` · `Save — upload the Supplier DO` · `Save — record the supplier delivery date` · `Save — choose why the supplier moved the date` · `Save — write why the supplier moved the date` · `Save — the batches must total {m}` · `Save — add a WhatsApp screenshot` · `Save — name who answered` · `Save — record when the supplier answered` |
| People and time | `Recipient` · `Answered by` · `Answered by supplier on` · `Channel` |
| Bulk answer bar | `{n} selected · Apply to selected` · `Choose answer` · `Apply` |
| Split sub-row | `└ batch {n}` · `{n} pcs` |
| Read-state absences | `Not confirmed` · `None recorded yet` · `All received` · `Supplier DO · Not recorded` |
| Receiving Work card, physical report (Purchasing §9.4, owner correction 2026-10-04) | fact `Goods arrived · GRN not posted` · action `Check in {PO No} from {Supplier}`. A passed date without a physical report belongs to Purchasing: `Supplier delivery date passed` · `Ask {Supplier} when the goods will arrive`. Never instruct Receiving to check in missing goods. |
| Day-before Work card (Purchasing §5.7) | fact `Confirm tomorrow's supplier delivery` · action `Click WhatsApp, ask {Supplier} for the Supplier DO for {PO No}` · `Click Email, …` · no channel recorded: `Ask {Supplier} for the Supplier DO for {PO No}` · button `Record supplier answer` |
| Read failure | `Supplier answers could not be loaded` + `Try again` |

<a id="purchasing-ui-dictionary"></a>
**Shared module list-view label — owner ruling 2026-10-02, APPROVED TARGET / NOT BUILT:**
Use `Listing` consistently for module list-view navigation. The page title identifies the module;
do not repeat SO/PO in the tab. This is the shared navigation label.
Other views retain their purpose-specific names, such as `Monthly demand`.

### MRP page (YH, 30 Oct 2026; Purchasing MASTER §5.1)

`MRP` is the team's own word for this page. Heads: `SKU` · `Item` · `Category` · `Supplier` · `Needed` · `In Stock` · `On PO` · `Shortage` · `Free Stock`; under a row `Sales Order` · `Customer` · `Delivery Date`. Rail: `Show` (`All` · `Shortages`), `Category`, `Delivery Date`. Button `Export`. Empty: `Nothing is needed for these filters.` Note under the table: `Shortage is Needed less In Stock less On PO. In Stock is held for these orders. Free Stock is held for no order and lowers Shortage only once it is taken on SO Batch Purchase. Each sofa module counts as its own item.`

### Forecast Purchase · Outright — design handoff 13 Oct 2026 · approval ruling 14 Oct 2026 (A) · BUILT · DEPLOYED 14 Oct 2026 (Purchasing MASTER §9.14)

The page suggests and never tells the person to buy. It says `Suggested` and `Forecast`; it never
says `Buy` or `To buy`. Quantities are pieces: `1 pc` · `{n} pcs`. **Nothing on the page is called a
PO before one exists**: what the page raises is a `Manual Purchase Request`, and the page never says
`Create PO`, `Place PO`, `Review PO` or `Issue PO` (owner ruling 14 Oct 2026: the page asks, the
Purchasing Approver approves, PO Duty issues).

| Where | Exact visible words |
|---|---|
| Menu, page title | `Forecast Purchase` |
| Tabs | `Suggested` · `Ordered` · `All` (opens on `All`). `Ordered` is what is on a PO; a request in progress stays under `Suggested` |
| View button and menu | `By model · Outright`; menu heads `Group by` (`By model`) and `For` (`Outright`) |
| Column headers | `Model` · the month alone (`Aug` · `Sep` · `Oct`) · `Free` over `stock` · the Monday as `12 Oct` over `Mon` |
| Model row, grey line | `{supplier} · {n} sizes` · `1 size`; no supplier: `Supplier not set · {n} sizes` |
| Opened row header | `Size`, then the three months |
| A tick that cannot be taken | `Enough stock · nothing to buy` · `Supplier not set` · a size already asked for says its request's own state: `Waiting for approval` · `Ready to order` · `Sent back for changes` |
| Under a size | A request in progress `{MPR No} · {pcs} · {state}` (opens the request; hover `Open {MPR No}`) · stock on a PO `On PO · {pcs}` |
| Selection bar | `{n} items selected · {pcs}` (`1 item`); button `Review 1 request` · `Review {n} requests` |
| Summary | Title `Summary`. Card `Weekly forecast` with the Monday as `Mon, 12 Oct`; headline `{n} pcs` over `Suggested`; rows `Mon, 19 Oct` → `{n} pcs`; then, when any, the request states `Waiting for approval` · `Ready to order` · `Sent back for changes` → `{n} pcs`. Group `By supplier`, one row per supplier → `{n} pcs` |
| Footer | `{n} models · in pcs · suggestion only, you decide` · `1 model`; filtered: `{shown} of {n} models · in pcs · suggestion only, you decide` |
| Review | Title `Review 1 Manual Purchase Request` · `Review {n} Manual Purchase Requests`; line `{pcs} · Outright · back to stock level`; heads `Item` · `Qty` · `Supplier`; one row per request `{supplier} · {Category}` → `Delivery Date {date}`; row `Supplier Deliver To` → the default destination; note `Outright stock: asks for each size back to its stock level. One Manual Purchase Request per supplier and category; each becomes one PO after approval. Sales orders take this stock first; SO Batch only buys what stock cannot cover.`; who acts next `{name} approves. {PO Duty name} then issues the PO and sends it to the supplier.` (nobody holding the duty: `Nobody holds Purchasing Approver.`); buttons `Back` · `Send for approval` (sending: `Sending`) |
| Review, cannot be sent | `Production days are not set` over `Add production days for {supplier} · {category} in Settings`, button hover `Send: lead days are not set` (the Manual Purchase Request's words) · `No default Deliver To is set. Set one in Purchasing → Settings.` |
| After sending | Toast `1 request sent for approval` · `{n} requests sent for approval`. A refusal keeps the review open and prints the door's two lines. An answer that never came back: `The request was not sent. Press Send for approval again.` |
| On the request | Purchase requirement `Forecast Purchase · week of {YYYY-MM-DD}` (the Monday; written by the server) |

**Refusals — the two lines each door answers with (`purchasing-refusals.ts`).**

| Code | Line 1 · Line 2 |
|---|---|
| `forecast_changed` (sending) | `The forecast for {item} changed while this was open.` · `Nothing was sent. Check the list, then review again.` |
| `forecast_not_stock_item` | `{item} is not on the Forecast Purchase list.` · `Raise it in Manual Purchase Request, or send this request back.` |
| `forecast_no_deliver_to` | `No default Deliver To is set.` · `Set one in Purchasing Settings, then send again.` |
| `forecast_coverage_changed` (issuing) | `The forecast now suggests {n} of {item}, not {approved}.` · `Nothing was issued. Send the request back for changes, or withdraw it.` |
| `forecast_request_changed` (issuing) | `{item} was added after Forecast Purchase asked for this request.` · `Nothing was issued. Send the request back for a new approval.` |

Dates follow the one date rule: `Mon, 12 Oct` in text; a column header splits it into `12 Oct` over `Mon`.

**Where these words come from.** `Send for approval`, `Manual Purchase Request`, `MPR No`, the three
request states, `Supplier Deliver To`, `Delivery Date` and the production-days lines are the Manual
Purchase Request's own. The tab names, column headers, `Suggested`, the footer and the review's
`{pcs} · Outright · back to stock level` are the design handoff's. The handoff's `Create {n} PO`,
`Place {n} PO` and `Skip this week` are NOT on the page: the 14 Oct ruling makes them untrue.

**PROPOSAL — awaiting the owner.** The handoff gives no words for these, so these are proposed:
the bar button `Review {n} request` · the changed review note · `Nothing is on a PO.` (`Ordered` with
nothing) · `No Outright mattress or Jager bedframe was sold in the last 3 months, so there is nothing
to suggest.` · `Nothing is suggested this week. Free stock covers the last 14 days of sales.` ·
`No model matches. Clear the search to see every model.` · `The forecast could not be read. Try
again.` · `On PO · {pcs}` · the five refusals above.

### Purchasing UI dictionary — APPROVED (Jess, 2026-09-18) · BUILT on SO Batch Purchase 2026-09-18

**SO Batch Purchase · By supplier — owner 12 Oct 2026 · BUILT 12 Oct 2026 (Purchasing MASTER §9.1).** View names
`By supplier` (first) · `By sales order` (was `Table`) · `By category` · `By order deadline`, chosen from one view
button whose menu reads `GROUP BY` and `SHOW COLUMNS FOR` (`Purchasing`; the other modules `Coming soon`). `Cards` and
`Match Ready Stock` were removed from this page by the owner on 13 Oct 2026. Grouping words (owner 13 Oct 2026):
columns `Category` · `Suppliers`; item line head `Supplier`; rows `Deadline passed` · `Next week +` · `From {date}`;
status `Late to order`. Never `Overdue` or `Missed`. Item line heads, sentence case (owner 13 Oct 2026):
`Item` · `To buy` · `Sales order` · `Order deadline` · `Supplier delivers to`; an ordered line reads `Item` · `Qty` ·
`Sales order` · `PO No`. These heads are this view's own; `SO No`, `Order By` and `Supplier Deliver To` stay the
Purchasing dictionary's words on the other pages. An item line is the model code as the data spells it, then the size
(`CODY-SK` over `Super King`). A supplier with rows in two categories names the category: `{Supplier} · Bedframe`,
`{Supplier} · Sofa`. The footer is the rows' count only: `{n} groups`. Columns `Supplier` · `Items` · `Sales orders` · `Order PO deadline` ·
`Supplier ready by` · `Status`. Second lines: `Supplier delivers · {n}d` · `We collect · {n}d` · `{n} models` ·
`1 model` · `SO-{no} +{n}` · `{weekday} · {n} days left` · `{weekday} · Today` · `{weekday} · {n} days late` ·
`{weekday} · if sent today`. Quantities `{n} pcs` · `1 pc`, a sofa `{n} sets` · `1 set`. Status `Cut-off passed` with
`{qty} to buy`, or `To buy` with the quantity. No supplier: `Supplier not set` · `Set the supplier in Catalog`.
Footer `{n} groups · {n} suppliers`. `Order PO deadline` is the Order By date and `Supplier ready by` is a projection
for demand with no PO yet; neither renames `PO Safety Days` or `PO Delivery Date`, which keep their meaning wherever
they are printed (the rail, the quick card, the PO).

**SO Batch Purchase · By sales order — owner's round 3 brief, 13 Oct 2026 · BUILT 13 Oct 2026 (Purchasing MASTER §9.1).**
Columns, sentence case: `SO no.` · `Items` · `Proceed date` · `Customer’s original requested delivery` · `Status`.
Second lines: the customer · `{n} to buy · {n} ordered · {n} stock` (item lines, each part only when above zero) ·
the weekday. Status pill: `To buy` · `Cut-off passed` · `Late to order` · `Partly ordered` · `Ordered` ·
`From ready stock` (with `No PO needed` under it). Under a to-buy pill: `{n} days left` · `Today` · `{n} days late`,
or the governed reason when nothing can be ticked (`Production days not set`, `Already on a PO`, ...). Then every PO
number, comma-separated, each a link. Item line heads: `Item` · `Qty` · `Stock you can use` · `Supplier` ·
`Supplier delivers to`; `Stock you can use` holds the Ready Stock cell (`{n} available` · `{n} reserved`). A line of a
matched set that carries no tick: `Part of the set above`. No items: `No items on this order`. Footer: `{n} sales
orders` · `1 sales order` · `{shown} of {n} sales orders`. `PO Status`, `Pending`, `Partial` and `Done` are not row
words on this view; `Customer Delivery Location`, `PO Safety Days` and `PO Delivery Date` are not columns on it.

**PO panel tabs — owner ruling 2026-10-02, APPROVED TARGET / NOT BUILT:** `PO info` ·
`Communication`. Clicking the PO number opens this shared quick panel. `Open full page` opens
the 50/50 PO information/edit and PDF surface; communication is shared with Workspace through
the same PO-owned action form. Purchasing MASTER §9.3 owns the composition and business guards.

This is the single naming reference for SO Batch Purchase, Manual Purchase, Purchase Orders and
Receiving, including the same facts in details and exports. Every future task reads this section
and Purchasing MASTER §9.1–§9.4 before changing these surfaces. Exact column orders live there;
never substitute a generic identity/customer/items ordering rule. Other modules keep their own
approved column composition; when presenting these same purchasing facts, use these exact labels.
No new document or duplicated dictionary is required. Code may lag; approval is not build proof.

| Exact label | Meaning / boundary |
|---|---|
| `PO Safety Days` | Working-day margin remaining if the outstanding demand were ordered today, after supplier production (no transit leg, owner ruling 2026-09-29), relative to the applicable required date. Not the Order By date, not always 14, not days since creation. Use the one server calendar/planning engine. Parent shows the tightest outstanding line; none remaining is blank. Unknown setup/coverage is never 0. SO keeps its governed 14-working-day planning reserve. Manual Purchase also shows margin against its actual required arrival date; this does NOT approve adding a fixed 14-day reserve or relabelling its internal date as a customer promise. Validate the projection against the existing engine before build. **A DAYS COLUMN NEVER PRINTS A NEGATIVE NUMBER (BUILT 2026-09-18).** The signed count exists so the worst row sorts first; the cell prints the lane's own governed sentence for what the negative MEANS, and the two lanes mean different things — SO Batch `Not enough production days` (supplier production cannot make the customer's date), Manual Purchase `Order date passed` (the day to order by has gone). Never print one lane's sentence on the other, and never `-18`. Search, filter and export read the same word the cell prints. **MEASURED IN CHROMIUM 2026-09-18 — a Register cell clips with an ellipsis, and an ellipsis DESTROYS a fact rather than shortening it.** At 13px the sentences need `Not planned` 96px · `Already on a PO` 121px · `Order date passed` 137px · `Coverage not checked` 162px · `Not enough production days` 201px, against the cell's own padding. Manual Purchase's column is therefore 144 (min 120), which fits its widest word. SO Batch's column stays 120 and carries every sentence in `title` so nothing is lost at any width; whether that column should itself be wider is that listing's ruling to make. |
| `Customer Requested Delivery Date` | Actual customer's requested delivery date. No customer link means no invented date; never substitute Manual Purchase's internal required-arrival date. |
| `Customer Delivery Location` | Actual customer's delivery address. Never substitute a warehouse or supplier destination. |
| `Customer` | Actual linked customer, never Requested By. |
| `Requested By` | Person who raised the Manual Purchase, not the buyer or customer. |
| `Supplier Deliver To` | Destination instructed to the supplier; distinct from customer delivery address and actual arrival site. Replaces Deliver To for this fact on the four reviewed pages. |
| `PO Delivery Date` | Original planned delivery date recorded on the PO using governed lead settings. A date, not a supplier's number of lead days. Preserved when the supplier replies or Settings later change. **Owner ruling (Jess, 2026-09-22):** `PO Delivery Date` is the column/register name (rows differ, so the head carries no number). On the PO PDF and any single-PO fact it reads **`PO {n}-Day Delivery Date`** — e.g. `PO 14-Day Delivery Date : Fri, 9 Oct 2026`; Settings at 10 days reads `PO 10-Day Delivery Date`. `n` is exactly the applicable working-day value recorded from Settings for this PO: 14 means 14, 10 means 10. Do not add transit days. The approved target calculates the PO Delivery Date from PO Date using those n working days, skipping applicable weekends and public holidays. Preserve the recorded setting and date when Settings later change. This correction is APPROVED / NOT BUILT; existing production-plus-transit code is not authority for this label or target. An unknown original prints `PO Delivery Date` with `Not recorded`. Retired: `PO Default Delivery Date` (2026-09-22) · `Deliver by` · `Supplier Default Delivery Date`. |
| `Supplier Confirmed Delivery Date` | Evidenced supplier-confirmed date. Missing confirmation reads `Not confirmed`; do not fill with the PO default. Replaces Supplier Delivery Date. |
| `Goods Received Date` | Actual goods-arrival date AND time, displayed in Asia/Kuala_Lumpur; never GRN creation, expected arrival or save time. Replaces Goods received on. Date-only records retain the date plus `Time not recorded`. 0601 (built on branch) stores the clock in `goods_received_time`, captured at the Office receipt and the Warehouse count; never guess it from a filing timestamp. |
| `{n} receipt dates` | Multiple physical receipts on a PO; each GRN/date/time/quantity remains accessible. Never show one latest date as if all goods arrived then. |
| `Goods arrived at` | Actual receiving location, including warehouse, showroom or other actual site. |
| `Items` | Recorded goods summary; expansion preserves all items and their exact references. |
| `SO No / MPR No` | PO combined-reference header (owner ruling 2026-09-18: no `CO No` — consignment marking is not a CO link; the header changes only by a deliberate Blueprint update); actual linked references only, not invented mandatory relationships. |
| `SO No / MPR No / CO No / RO No` | GRN combined-reference header. PO No remains separate. Preserve multiple references and per-line attribution; do not select one arbitrary source. |
| `MPR No` | Manual Purchase Request number `MPRYYMMDD-NNNN` (owner ruling 2026-09-18) — **APPROVED TARGET; the allocator still mints `MPR-YYYYMMDD-RRRR`.** Migration 0574 moved `PO` alone onto the short form; other stored prefixes await their allocation scope; the system-wide two-digit-year display rule above applies to every module now as approved target. Stored numbers remain permanent: each Manual Purchase request has one; CO, RO and other documents keep their own numbers. `MPR` = Manual Purchase Request. Never `MP` (Mattress Protector SKU code) and never `Manual Purchase No.` |
| `Received by {company or staff name}` | GRN receiver (owner ruling 2026-09-28): the partner company at a partner-run warehouse (e.g. `Received by NETS`), the saving Carres staff member at a Carres site. No person name is asked at a partner warehouse; the signed Supplier DO photo is the proof. Never the posting actor relabelled. |
| `Damaged Qty` · `Wrong Item Qty` · `Extra Qty` | Separate existing receipt-result quantities; this naming does not change receipt arithmetic. |
| SO Batch `PO Status` | `Pending` · `Partial` · `Done`. Actual remaining quantity and exact non-cancelled PO lineage decide purchase completion. Free stock suggestions never complete a purchase; sending and receiving remain separate. Plain text, one line. |
| `{PO No} has {n} {Item} available.` · `Use this PO` · `{n} {Item} on {PO No} is reserved for this order.` | SO Batch Purchase second Status line for goods on an open PO that no order holds (owner ruling 2026-09-28). `reserved` is the same word Ready Stock uses — never `allocated`, never `Already on a PO`, never `On a PO` alone, because those do not say how the PO relates to the customer. A refused `Use this PO` prints `That PO has no goods left that no order holds.` or `That PO is no longer open.`; its other refusals are the Ready Stock door's own sentences. |
| Status (Manual Purchase register; SO Batch item lines) | Manual Purchase `Status` is ONE word, one line: `Need PO` / `No PO needed`; the reason never sits in the cell. On SO Batch `By sales order` (kit list since 13 Oct 2026) the row has no stripe: its Status pill is followed by the reason in view, and the item line prints the same reason with its door: `SKU not found` + `Fix in Catalog` (also `Supplier not assigned` · `Stock identity not set`) · `Production days not set` + `Open Settings` · the PO sentence above + `Use this PO`. Manual Purchase's waiting request reads `Need approval` in `Approval Status` only. `Need approval first` is retired. Plain text, never a coloured pill. |
| `{n} available` · `{n} reserved` | The Ready Stock cell on an item row: free exact Units for those goods, then Units saved against THIS item line. `0` prints only for a SUCCESSFUL read that found neither; a read that is loading, failed or unverified says so in its own words and NEVER as a zero. |
| `Choose Ready Unit` · `Change selection` · `Save changes` · `Cancel` | The one stock-selection journey. Ticking is a draft and writes nothing; the first save is `Choose Ready Unit`; afterwards the saved set is reopened by `Change selection` and committed or abandoned by the other two. There is no per-Unit Undo or release: a removal is part of the replacement and is validated with it. |
| `Stock Location` | Where a Unit actually stands today. Never the destination a purchase order instructs, and never the Sales Order's delivery address. |
| `PO No / Ref No` | The stock picker's provenance cell: the document the goods came in on, with the `Unit ID` on its second line. Both print in full. Missing provenance reads `Not recorded`; it is never a reason to invent a PO. |

Retired labels for these same facts: `Supplier Delivery Date`, `Goods received on`. `PO Delivery
Date` stays the column/register name; on a single-PO fact (PO page, PDF, answer form) it reads
`PO {n}-Day Delivery Date` (clarified 2026-09-25 — this line previously listed it as retired).
`Order By` remains an internal planning/detail fact, not the SO Batch/Manual Purchase parent column.
`Expected Delivery Date` no longer merges default and confirmed dates in the PO register.

### Every listing, same order and words — OWNER RULING (Jess, 2026-09-18)

All listings use the same column WORDS for the same fact: Sales Orders uses
`Customer Requested Delivery Date` and `Customer Delivery Location` like SO Batch Purchase and
Manual Purchase (orders MASTER); every purchasing listing that shows recorded goods says `Items`.

**Shared words are not a shared sequence.** A listing's exact column ORDER is the owner-approved
order in its own MASTER section, and a general heuristic never rearranges it. Supplier Claims is
the worked example: its owner-confirmed order (2026-09-18) leads with `Claim status`, then
`Supplier Claim No`, then `Claim Reported`, and keeps `PO No` and `GRN No` in the middle beside
the goods they name (Purchasing §9.5). The earlier instruction that Supplier Claims puts
`PO No` · `GRN No` last is withdrawn by that ruling and is deleted here rather than left beside
it.

### A numbering heading carries NO full stop — OWNER RULING (Jess, 2026-09-18)

One spelling for one fact, on every page, in every export and in every detail field:

```text
PO No · GRN No · Supplier Claim No · Return No · SO No · DO No · MPR No · CO No · RO No ·
Supplier DO No · Transfer No · Repair Order No · Case No · Receipt No · Invoice No · Voucher No
```

`No` is the heading's last word and takes no stop. **Never** `PO No.`, `GRN No.`,
`Supplier Claim No.`, `Return No.`, `Doc. No.` or `PO Doc No.` The rule covers the whole numbering
family, not only the four the owner named, because the point of the ruling is that no two pages
spell one fact differently. It governs the heading; it does not touch a document NUMBER
(`SC-20260916-0007`), a stored value, a route, an API field or an ordinary sentence that happens to
end in the word.

**Write the sentence so the word is not at a full stop.** A line that would end
`… beneath its GRN No.` is rewritten (`… beneath its GRN No — …`) rather than given back its stop.

**Code lags this ruling and the lag is named, not hidden.** Re-measured 2026-09-19 in
`apps/web/src`, after the Receiving and Manual Purchase rounds: `Supplier DO No.` (×5),
`Supplier Claim No.`, `GRN No.` and `Issue No.` still carry the stop; `SO No`, `PO No`, `GRN No`,
`DO No`, `Receipt No`, `Invoice No`, `Voucher No`, `Entry No`, `Move No` and `Bill No` are already
correct. The count rose because newer rounds copied the old spelling — which is exactly why the
rule is written down here rather than left to each page to remember. Each wrong label is corrected by the page that owns it, in its own build
round — never by a repository-wide string sweep, which is how the `Recovery` mistake is made.
Historical build cards in `docs/cards/` keep their original text: they are a record of what was
built, not authority over what to build.

### Receiving and supplier-exception words (locked 2026-07-27)

One vocabulary for every module that waits on a supplier. Never invent a synonym.

| Group | The words |
|---|---|
| Receiving quantities | `Order Qty` · `Received Qty` · `Damaged Qty` · `Wrong Item Qty` · `Pending Delivery Qty` |
| Exception lifecycle | `Receiving exception created` · **`Call {supplier} to confirm what happens next`** · `Waiting supplier reply` · `Waiting goods arrival` · `Goods arrival date passed` · `Supplier cannot fulfil` · `Carres decision missing` · `Exception closed` |

**`Contact supplier` is retired** (Loo, 2026-07-28). It was a SIXTH verb for behaviour the
five already cover — reach the outside party, get an answer, record the outcome, which is
exactly `Call`. The action is `Call {supplier} to confirm what happens next` and its five
strings are in the dictionary above. **The R2/R3 screens still say `Contact`; the rename is
scheduled in the ④ R lane** — until it lands, this table is the ruling and the screen is the
lag, not the other way round.

**Waiting words are STATES, never actions** — nobody acts while one is true (engine law).
**Every module fails the same way:** one `Exception` plus a `Reason`, never a family of
different failure words.

### A door that is planned but not open says `Coming soon` (Jess, 2026-08-18)

**`Coming soon` is the ONE way the portal marks a page that is approved but not
built.** It is the sidebar's own case: Purchasing lists all thirteen of its pages
from the day the rail changes, and seven of them do not exist yet.

| Situation | The words |
|---|---|
| A rail entry for a page that is approved but not built | **`Coming soon`**, on its own line under the name (measured 2026-08-19: beside the tag every unbuilt name truncates) |

**Banned for the same fact:** `TBD` · `Not available` · `Not yet` · `In progress` ·
`Soon` on its own · a greyed word with nothing beside it. Those are six sentences
for one fact and a new hire has to learn all six.

**The words are only half of it — the row may not be a control.** A `Coming soon`
row is a `<span>` with no href, out of the tab order and `aria-disabled`. That is
what keeps it inside `03-page-patterns.md:149` (*a control that opens nothing is a
dead control*) while satisfying `:219` (*a control that is deliberately disabled
must say why, on screen*). **There is no dead arrow because there is no arrow.**

**It never carries a count**, not even zero — a number would claim work exists on
a page that does not.

### A number is not a status until someone sets a target (locked 2026-07-27)

A percentage, a count or a rate is a FACT. It gets a colour only when a human has set the
line it is being judged against. Painting 82% amber invents a policy nobody ruled, and the
reader cannot tell an opinion from a measurement.

Two consequences, both already shipped: **a rate with too few records is not printed at
all** — `0 ÷ 0` shown as `0%` reads "this supplier never delivers on time" and shown as
`100%` reads "perfect", and both are lies a screen tells with a straight face (R5); and
**"nobody has set a number yet" is its own visible state**, never a reassuring green
(K1's `Set a number`). A quiet screen must mean *watched and fine*, never *nobody looked*.

### Working days — THREE calendars, and this file does not define them

**Office Mon–Fri · Warehouse Mon–Sat · Delivery Mon–Fri + a reduced Saturday** (Loo
2026-07-28). The definition lives in **`docs/ACTION-FLOW-STANDARD.md` Law 2A** and nowhere
else — this file owns WORDS, not the engine.

*(Until 2026-07-28 the full definition sat here AND in Law 2, both saying "Monday–Saturday,
one definition for every module". Two homes for one rule, and the rule itself was the
warehouse's week wearing everybody's name. Deleted here rather than corrected in two
places — Law 0A.)*

### UI type dictionary (locked 2026-07-27)

Every visible element has exactly one allowed shape. If a string does not fit its row,
it is in the wrong element.

| UI element | Must be |
|---|---|
| Action (ladder · queue · button · checklist row) | verb + named party + measurable object |
| Checklist item | one short measurable task |
| Completion rule | a condition the SYSTEM can measure — never "someone did it" |
| Queue | a list of open Actions (its name IS the action) |
| Dashboard tile | a count of open Actions |
| Badge | fact only |
| Status dot | fact only |
| Filter | fact only |
| Bulk action | verb + PLURAL object (`Send 12 POs` · `Call 8 suppliers — confirm ready date`) |

**Banned words — never visible anywhere** (each names a mood or a gap instead of work):

`Chase` · `POD` / `Proof of Delivery` · `Unscheduled` · `Not booked` · `need booking` ·
`Pending` · `Processing` · `In Progress` (**except** the Supplier Claim `Claim status` word — see
the carve-out below; ~~and nowhere else~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): `Pending` is also the Delivery Return `Refund status` word**) · `At Risk` · `Attention` ·
`Customer Delivery` · `Deliver By` · `Promised Delivery` · `Customer 1st Requested Delivery` **as a name for the customer date** (retired 2026-08-27 — the word is `Requested Delivery Date`) ·
`Movements` · `Recovery` **in the delay sense** (staff say "this order going to
delay" — the word on screen is `Delay planning`)

**`In progress` is admitted for ONE fact — owner ruling 2026-09-18.** It is the Supplier Claim's
`Claim status` word, replacing `Open`, which staff found confusing. There it means exactly
**not yet closed** — awaiting a Carres action and awaiting the supplier's reply are both inside it
— and its governed tooltip says so: `Not closed yet. It does not mean the supplier has started.`
**Everywhere else it stays banned**, for the reason it was banned in the first place: on its own it
names a mood instead of naming what is true and who owes the next move. It does not return to
Outbound's per-Unit reasons (`Not scanned yet` · `Not checked yet` · `Not packed yet` ·
`Waiting to be loaded`), to Delivery, to Payment or to any other status axis, and it never becomes
a second word for `Waiting {the exact thing}`. Falsifier: if operators read the Claim's
`In progress` as *the supplier is working on it*, the word has failed and the status returns to
review with that observation.

**`Inventory` is no longer banned globally — owner ruling 2026-09-01.** It is the approved
Warehouse master Register destination under `Inbound · Inventory · Outbound` (owner-approved
2026-10-22 / NOT BUILT: `Arrival Schedule` is a view inside Inbound; `Pickup Schedule` is a view
inside Outbound, superseding the five peer destinations). It does
not become a synonym for Finance valuation, Purchasing planning or another module's goods pool.

**`Recovery` is banned by MEANING, not by spelling.** Account recovery on the login page is a
different word that happens to be spelt the same, and it stays. C8 grepped the live bundle,
found `Recovery` nine times, and correctly changed none: eight are React internals
(`errorRecoveryDisabledLanes`) and the ninth is `Login.tsx`'s forgot-password dialog. **A
banned word is banned where it names the banned concept** — a chat sweeping this list by
string match will rename the login page and call it compliance.

(Filters may name a real STATE — `Placed`, `Proceed`, `Delivered`, `Owing` — but never
one of the words above.)

**`Waiting` alone is banned; `Waiting <the exact thing>` is allowed as a STATE.**
`Waiting` on its own tells the reader nothing — waiting for what? But
`Waiting supplier reply` and `Waiting goods arrival` name precisely what is being waited
for, and they are states, not actions: **nobody acts while one is true.** Never use such a
phrase as an action label, and never shorten one to the bare word. (Ruled 2026-07-27 after
S4 found this file banning a word its own receiving vocabulary approved.)

**The no-decorative-checkbox law.** A checklist item may exist only if it is either
(a) DERIVED from a signal the system already stores, or (b) an input the system then
stores. **A tick-box that only records "I say I did it" is banned** — it turns the portal
into a manual to-do list and lets an order look complete when nothing happened. Where a
FORM already collects the inputs (the PO form, the confirm-booking form), that form IS the
checklist — never a second list of ticks beside it.

## Vocabulary — the canonical words

Use these words EVERYWHERE. Never a synonym in a different page. When in
doubt, grep the codebase and match what already ships.

**These rows name RECORDS, documents, buttons and statuses. MODULE and PAGE names are
Information Architecture and live in [`ERP-ARCHITECTURE.md`](ERP-ARCHITECTURE.md) §2.1.**

| Concept | Canonical word | Do NOT use |
|---------|---------------|------------|
| Words for time, on every screen, message and printed document (owner ruling 12 Oct 2026) | A date or time that has gone by: **`passed`**, written on the row of that date (`Cut-off · 10:15 AM · passed` · `ETA · 9 Oct · passed`). A party that is slow by a count: **`{n} days late`** (`1 day late`) on its own row (`Supplier · 3 days late`). Where one status word is needed and no count is known (pill, rail row, section title): **`Late`**. The Finance pages are the Finance owner's: their `Overdue (>30d)` stays until he rules (it ages from the invoice date, not a due date). | **Overdue** · **Missed** · a status on the task title line · an invented day count |
| Raise a purchase order to a factory — **it is ONE act, never two** | **`Issue PO`** (the formal PO exists) | **Send PO** · **Prepare PO** · **Draft PO** — all retired · Place · Raise · Push · Submit · Create |
| Pre-due polite follow-up on an open PO | **Remind** | Notify · Ping · Alert · Nudge |
| Post-due firm follow-up on an open PO | **Call {supplier} to confirm ready date** | Chase · Expedite · Follow up · Push · Escalate |
| Log goods arrival — the ACT | **Check in** | Receive (as a verb) · Book in · Goods receipt · **GRN** (that is the document, not the act) |
| The DOCUMENT that the act produces | **GRN** | Goods receipt note · Receiving note · Check-in record |
| An order line's goods are secured for that order | **Ready** | Reserved — on an order line it is read as `Received`, and the two mean opposite things. `Reserved` stays correct on the Stock screens, where it describes a UNIT and sits nowhere near `Received` |
| Customer confirmed ETA — ready for PO | **Proceed** | Confirmed · Approved · Green-lit |
| Customer ordered but no ETA yet | **Placed** | New · Draft · Pending · Open — **and this ban is about a CUSTOMER ORDER only. See the Purchasing exception below: `Draft` and `Issued` are ruled words on the Purchase Order axis** |
| Cancel an order | **Cancel** | Void · Abandon · Kill |
| Purchase order (the document) | **PO** | Purchase order · P/O · Order (ambiguous with customer order) |
| Customer's own order | **Order** (or `SO-1207`) | Sales order · Job · Ticket |
| The To Order stages | **`Issue PO`** — one tile. `Confirm ready date` MOVED TO PURCHASE ORDERS (Loo, 2026-08-05: queue and door in one place; the door is the Purchase Orders expand, shipped 0318) | Chase · Place · Follow up · Book in · **`Send PO`** · **`Prepare PO`** · **`Receive` as a To Order stage** (it left for Receiving on the deadline-anchor boundary) |
| How many of this item stand in the warehouse right now, on the To Order grid | **`Ready Stock`** | Available · On hand · In stock · Free stock — the module already spells this fact `Ready Stock` on its rail and on a typed demand's own line, and a third spelling for one number is how two screens come to disagree. Ruled as a COLUMN header by Loo, 2026-08-06 (*"i need to add to show ready stock like autocount"*), after the number spent its life behind a ⊞ |
| How many of this item an OPEN purchase order already covers, on the To Order grid | **`On PO`** | On Order · Incoming · In Transit · Open PO · PO Outstanding — **`PO` is already this dictionary's word for the document** (two rows below), so the header composes a ruled noun instead of minting a fifth spelling for a purchase order. `Incoming` and `In Transit` are both WRONG as well as new: the goods may not have been made yet. Added by card T3, 2026-08-06, when the fact finally reached a screen — `net-requirements.ts` had computed it since the day it was written and it had ZERO readers, so a partly covered line printed a reduced `Qty` with nothing on screen saying what took the rest |
| Sales' planned production start (`orders.proceed_date`), on every surface: Sales Portal, SO page, compact card, SO PDF, Workspace, To Order (owner ruling 2026-10-06) | **`Planned production start`** | `Proceed date` / `Proceed Date` for this fact (retired 2026-10-06: `Proceed Date` is the actual hand-off) · Production date · Start date — it is a plan, never a fact that production started |
| Photo proving a delivery happened | **delivery photo** | POD · Proof of Delivery · e-POD |
| Mattress + bed frame as one delivery | **Bed set** | Bedroom set · Bundle · Bed package |
| A follow-up delivery on the same order | **Second trip** | Partial delivery · Split shipment · Back-order |
| Getting a faulty item back from the customer | **`Pick up the item from {customer}`** | Collect the item · Retrieve · Recall — `Collect` means MONEY in this portal (Jess 2026-07-27) |
| Working out what to do about a delay, before anyone calls the customer | **`Delay planning`** | Recovery · Recovery plan · Exception handling · Escalation |
| Telling logistics to re-arrange a delayed delivery | **`Call {logistics}` over `Arrange a new delivery date`** (two lines, owner ruling 2026-09-13) | Call customer (stock delay) · Inform customer · Reschedule |
| Call to fix delivery date + slot | **`Call {customer}` over `Book the delivery date`** (two lines) | Schedule delivery · Chase · Call customer (book delivery) [old T2 spelling] |
| The company responsible for customer contact/transport in Delivery | **Logistics** · a named one reads `NETS Logistics` | Logistic · Carrier · Delivery partner |
| The physical-goods domain in explanatory copy | **Stock** | Warehouse as a quantity noun |
| The module's rail heading (CARD-2026-08-19-warehouse-rail) | **Warehouse** | Stock (as a heading) · Supply Chain |
| The Warehouse master Register destination | **Inventory** | On hand · Stock Units |
| The two Warehouse schedule views (owner amendment 2026-10-22, APPROVED TARGET / NOT BUILT) | **`Arrival Schedule`** inside **`Inbound`**; **`Pickup Schedule`** inside **`Outbound`**. Retain these exact directional view names. ~~Three primary entries: Inbound, Inventory, Outbound.~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision):** a fourth entry **`Warehouses`** follows Outbound (the Houzs-way views below). The two schedules remain separate; the single combined `Monitor` stays retired. Existing schedule links keep their source/date/Site context; retired `?tab=warehouse-monitor` / `?tab=warehouse-dashboard` aliases resolve to Arrival Schedule inside Inbound. | Monitor (as a Warehouse page) · Dashboard (as a Warehouse page) · Board · Overview · separate peer Schedule sidebar destinations · a combined arrival/pickup board |
| ARRIVAL event names — printed only when the movement is SPECIAL | **`Transfer arrival` · `Customer/failed-delivery return` · `Return from repair` · `Supplier replacement`** (`Supplier replacement` ADDED 2026-09-14: the claim-replacement inbound, which had no word). **An ordinary supplier arrival prints NO event-type heading at all** — the page is already called Arrival Schedule, and the same heading repeated down a whole column is noise | `Supplier arrival` as a per-card heading (retired 2026-09-14) · Inbound delivery · Receipt · GRN (as an event name) |
| PICKUP event names — printed only when the movement is SPECIAL | **`Transfer pickup` · `Supplier-return pickup` · `Repair pickup`**. **An ordinary customer pickup prints NO event-type heading.** `Supplier-return pickup` and `Repair pickup` have NO owning record today and render zero cards; the words are governed so they are right the day the record exists | `Customer-delivery pickup` as a per-card heading (retired 2026-09-14) · Dispatch · Shipment · Collection (bare) |
| Whether a Schedule date is AGREED — the card's one tinted pill | **`Expected`** (amber) · **`Scheduled`** (blue). `Scheduled` requires recorded evidence of an agreement; ~~**a date alone is never `Scheduled`**~~ **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): an own-lorry date given by the office on Delivery Planning, DP Orders or Auto-schedule is `Scheduled`; a Logistics company's planned date is not**, and an unknown agreement prints NO pill and no tint. The tint means date agreement and NOTHING else — never progress, damage or lateness | `Confirmed` (that is Delivery's customer word) · `TBC` · a tint that also encodes progress |
| A Schedule line's progress | **`{n}/{m}`** with its meaning in the accessible name — `{n} of {m} received` (arrivals) · `{n} of {m} loaded` (pickups). **Where no record states a result, the PLANNED quantity stands ALONE** (`{m}`, read as `{m} expected, receipt not recorded` / `{m} to load, loading not recorded`). A recorded `0/{m}` and an absent result are DIFFERENT answers and never render alike | `0 of 3` for an unmeasured line · `—` · `Pending` · `0%` |
| Damage on a Schedule card | **`{n} received with issue · counted in received, not available stock`** — its own warning line. `Received with issue` is already a SUBSET of received (§Receiving), so the two never sum, and the sentence has to say the goods are not saleable stock | adding damage to the received count · `Damaged {n}` alone (reads as a fourth Unit) |
| The logistics side's own count on a pickup card | **`Driver confirmed {n}`** — its own line, never merged into the loading progress. Loading is the warehouse's act; this is the counterparty's statement, and the two disagreeing is the exception worth seeing | Handed over · Received {n} · one combined confirmation |
| A Schedule card's door into work | **`Open receiving work`** · **`Open loading work`** (tooltip + accessible name). The door OPENS filtered work; it never posts a receipt, a loading result, a driver acceptance or a stock change | Receive · Load · Complete · Done · an action verb on a summary card |
| A Schedule date with genuinely nothing on it | **`Nothing arriving.`** (Arrival Schedule) · **`Nothing for pickup.`** (Pickup Schedule) | No arrivals or pickups on {date} (retired with the split) · No handovers · Empty |
| A Schedule date whose FEED FAILED | **`The schedule could not be read for this date.`** — a broken read may NEVER print an empty-day sentence. `cards: []` with a non-empty `errors` is a failure, not a clear day | `Nothing arriving` while a feed is down · `0 arrangements` · a silent blank column |
| Schedule work the board cannot place | **`{n} with no date yet. Not shown on any column.`** — an undated arrangement is reported, never dropped and never quietly parked on today | hiding undated work · placing it on today |
| A Schedule fact the source never recorded | **`Party not recorded`** · **`Model not recorded`** | an empty cell · `Unknown` · `N/A` |
| Outbound's pickup-status filter group | **`PICKUP STATUS`** | OUTBOUND SCHEDULE (retired with the Monitor split) · Status |
| Warehouse rails' governed-Site filter group | **`SITE`** | Warehouse Location · Branch · Place |
| Warehouses page and its views — Weisiang's decision (Mr Lim, WhatsApp 2026-10-22; Jess was not part of this decision), BUILT ON BRANCH | sidebar and header **`Warehouses`**; views **`Warehouses`** · **`Inventory`** · **`Racks and Bins`** · **`Loading List`**; an item opens **`Stock Card`** with **`Back to Inventory`**; Site picker placeholder **`Choose a Site`** | Warehouse List · Stock Balance · Rack Overview · Overview |
| Warehouses page columns | Sites: **`Site`** · **`Address`** · **`Items`** · **`Units`**. Inventory: **`Item`** · **`Units`** · **`Available`** · **`Reserved`**. Loading List: **`Pickup date`** · **`DO No`** · **`SO No`** · **`Item`** · **`Qty`** · **`Loaded`** · **`To load`** · **`Logistics`**. Stock Card: **`Date`** · **`Unit ID`** (**`Counted stock`** for a row with no Unit ID) · **`Movement`** (**`Recorded`** · **`Status changed`** · **`Moved Site`**, then `{from} to {to}`) · **`In`** · **`Out`** · **`Balance`** | Bal Qty · Unit Cost · FIFO · On hand (as a column) |
| Racks and Bins words | fields **`Rack`** · **`Bin`** · **`Unit ID`**; buttons **`Add bin`** · **`Put in bin`** · **`Take out of bin`**; Bin tile `{bin}` over `{n} Units`; fill legend **`Empty`** · **`Holding goods`** · **`Holding reserved goods`**; refusals pass the database sentence (`that bin already exists on this rack` · `this bin is at another Site than the Unit` · `No Unit with that ID`) | Zone · Location code · Occupied · Reserved (as a Bin colour word) |
| Warehouses page empty and failure | **`No Site is set up.`** · **`No goods at this Site.`** · **`No bins at this Site yet.`** · **`Nothing to load.`** · **`No movements for this item.`** · failure **`Could not be loaded. Try again.`** · saved toast **`Saved`** | Empty · No data |
| The Inbound/Outbound Register column naming the governing record (unified card 2026-09-07) | **`Document`** — the fixed column header; the cell prints the document's own name and number (`PO No PO-…` · `Transfer No TR-…`) and the number opens the document | Source · Source Type — both retired 2026-09-07; a source is a document with a name |
| Warehouse rails' document-kind filter group (unified card 2026-09-07) | **`DOCUMENT TYPE`** — rows keep the arrival kind words (`Supplier delivery` · `Transfer` · …) | `SOURCE` (retired 2026-09-07) · Type · Reason |
| The document-name words the `Document` cell may print | **`PO No` · `DO No` · `Transfer No` · `Repair Order No` · `Claim No` · `Case No`** — each names the record whose number follows it; the numbers are minted records (`TR-…`, `RO-…`, the Claim's or Case's own number), never invented for a screen | Ref · Reference No · a made-up document name |
| Outbound valid empty date | **`No pickups on {date}. Choose another date.`** | No outbound handovers (retired 2026-09-06) · Empty · Nothing |
| The exact goods a pickup takes, as the work heading | **`Goods scheduled for pickup`** — listing exact Unit IDs and products | Units to give · Items · Load list |
| The transport company and the person, ALWAYS separate fields | **`Logistics` · `Assigned Driver` · `Vehicle`**; unassigned reads **`Waiting for {partner} to assign a driver`** | NETS driver (merged identity) · Driver (as the company) · an invented driver name |
| The Outbound §3.5.1 tally (extended 2026-09-07) | **`Required {n} · Loaded {n} · Not loaded {n} · Driver confirmed {n}`** — required, warehouse-loaded and driver-confirmed are THREE separate facts and never one number | Handed over (retired 2026-09-06) · Progress · Completed · Pending · Done |
| The three per-Unit preparation facts, in order | **Scanned · Checked · Packed** | Picked · Staged · Loaded · Ready (as a stored status — `loaded` is the ACT sentence and evidence line below, never a stored status word) |
| A Unit's derived not-yet reason on Outbound | **`Not scanned yet` · `Not checked yet` · `Not packed yet` · `Waiting to be loaded`** | Pending · In progress (still banned HERE — the 2026-09-18 carve-out is the Supplier Claim status word only) · Blocked · Waiting for handover (retired 2026-09-06) |
| The evidence-backed loading act (2026-09-06 replacement Card) | **`Record {n} Units loaded to {person}`** | Record handover (retired) · Mark done · Complete · Ship · Dispatch |
| The loading act for a DO of accessories only, which has no Unit IDs (0737, YH 2026-10-30) | **`Record goods loaded to {person}`** on the Delivery Order; the form reuses `Loaded to ({partner})` · `Vehicle (when known)` · `Proof: photos and videos of the loaded goods`; saved toast **`Handed over`** | Record 0 Units loaded · Mark done · Ship |
| The two evidence records, never merged | **`Warehouse loaded`** (the identified operator's exact-Unit submission) · **`Driver collected`** (the driver's own confirmation) | Handover · Receiver · a single combined confirmation |
| A load/collection mismatch — per exact Unit, never generic | **`{unit} was not confirmed by {person}. It remains with {site}.`** | Needs checking · Mismatch · Discrepancy |
| The shared Inbound/Outbound Register location columns (unified card 2026-09-07) | **`From` · `To`** — always PLACES (or the customer); a carrier, driver or receiver never substitutes for a location; a missing origin reads `Origin not recorded` | Ship-from/Ship-to · Location (ambiguous) · the transporter's name as a place |
| The Register's one physical-progress column (unified card 2026-09-07) | **`Status`** — Inbound speaks `Not received yet · Part received · Received · Records incomplete`, decided by `Pending Delivery Qty`, so ten pieces on the floor with two damaged still read `Part received`; Outbound speaks `Not loaded yet · Part loaded · Loaded`. Progress and exceptions can BOTH hold; they never merge into one word | Overall status · Stage · Done/Pending (as stored words) |
| The Register's exception column (unified card 2026-09-07) | **`Exceptions`** — each line names its exact Unit or record (`{unit} · Damaged` · `{unit} · Received at {site}, not {site}` · `Loading evidence not submitted`); never a bare flag. `Linked problems` stays the Case-linkage heading — a different fact | Issues · Alerts · Problems (bare) |
| Outbound's date column — the warehouse→transporter handover, never the customer's delivery time | **`Scheduled handover`** — the second line prints `Driver pickup {time}` or exactly `Time not provided` | Delivery date (that is the customer's fact) · ETA · Pickup date (retired into this word 2026-09-07) |
| The default Warehouse filters | Inbound **Awaiting receipt**: correct goods are owed or receipt records incomplete. Outbound **Awaiting loading or driver confirmation**: loading, loading evidence or independent driver confirmation is outstanding. **Awaiting driver confirmation** is the driver responsibility filter. | Not finished · Done |
| Inbound's actual-receipt date column (receiving-workspace card 2026-09-15) | **`Goods Received Date`** — one line PER supplier delivery note: its own DO number, linked to its own receipt, beside its own actual date. The retired `Received on · {n} receipts` collapsed several trucks into a latest date and hid the earlier ones | Arrival date (that is the expectation) · Done date · a single latest date standing for several receipts |
| Inbound's Site strip (receiving-workspace card 2026-09-15) | **the governed Site's own name**, opening on `Carres Klang Warehouse`. A partner Site appears because it is a governed Site with receiving access | a partner name written into the page · Location · Branch |
| A purchasing destination with goods coming and NO governed Site linked | the tab **`Destinations without a Site`**; the row's `To` cell reads **`{destination}: no Site linked`**; its receiving column reads **`No Site linked`** and offers no door. **The gap is always stated** — such arrangements may never be silently absent, and goods that never reach a Carres Site must not mint a warehouse receipt | Unknown · Unassigned · Other · hiding the rows · inventing an address for the destination |
| Inbound arrival filters | **Awaiting receipt · Fully received · All arrivals**. Damaged/wrong goods do not settle accepted quantity. | Not finished · overlapping Expected/Part received/With issue filters |
| Inbound's receiving column (receiving-workspace card 2026-09-15; owner ruling 2026-09-25: everyone in Operation may receive) | **`Receive`** on the row for every active Operation person. While the authority is still answering: **`Checking…`**. `Not your duty today` is RETIRED | Start · Go · Open Receiving Session (retired — receiving happens on the page) · a hidden row |
| Damage or wrong goods on COUNTED STOCK, which has no Unit ID to name | **`Damaged Qty {n} · counted stock`** · **`Wrong Item Qty {n} · counted stock`** | a bare quantity with no Unit · `Not unit-tracked` · omitting the damage because no Unit exists |
| The `PO No` cell's second line on Inbound | **`PO Issued {date}`**, or **`PO Issued date not recorded`** | PO date (ambiguous — three PO dates exist) · Created |
| The DO-object door to the Warehouse work page | **Open Outbound** | Go to warehouse · Handover here |
| Schedule work not shown in the working-date columns | **Earlier work still late**; **Scheduled on other dates in this period**; every entry retains its original date and owning source link | changing the scheduled date to fit the calendar; hiding closed-day or older pending work |
| Physical visits evidenced by receipt and departure | **Site visits**; **Received** / **Departed** with the owning document; **Departure not paired with this receipt** when evidence cannot establish the pair | PO issue date as physical receipt; current Site as historical Site; invented dates |
| Inventory footer counting exact and quantity rows together | **{n} records**; separate **{n} you can promise** and **{n} pieces you cannot** | calling quantity rows Units; promising a quantity row because qty happens to equal one |
| The physical-state head, portal-wide (owner rename 2026-09-25) | **`Stock Condition`** — on Inventory and on the SO Batch / Manual Purchase stock picker, which retires its `Condition` head (APPROVED TARGET / NOT BUILT there) | `Condition` (as a head) · Grade · State |
| Inbound register heads (owner ruling 2026-09-25) | **`PO Delivery Date` · `Supplier Delivery Date` · `Goods Received Date` · `PO No` · `Supplier` · `Supplier DO No` · `Item` · `Order Qty` · `Received Qty` · `Pending Delivery Qty` · `Receive`**; several goods print **`{n} items`** with the expansion arrow; an arrangement whose date has passed prints **`Expected {date} · not received`** | Document (as a composite cell) · Receiving progress (as one cell) · Physical arrived Qty printed at 0 |
| Outbound register heads (owner ruling 2026-09-25) | **`Scheduled handover` · `Ship Date` · `DO No` · `SO No` · `Pickup By` · `Delivery Location` · `Item` · `Required` · `Loaded` · `Driver confirmed` · `Loading`**; the Loading cell prints **`Done`** when every required Unit is loaded and driver-confirmed | Document / Units as composite cells · Supplier DO No on Outbound |
| The label door and the label (owner ruling 2026-09-25) | **`Print Unit ID labels`** on the PO and the Inbound row; the label prints `CARRES UNIT ID` small, the ID large and a QR holding only the ID | Print barcodes · Generate tags · Serial labels |
| A Schedule card's goods (owner ruling 2026-09-25) | one to three Unit IDs in full; **`{n} Units`** above three; counted goods **`{item} ×{qty}`**; pickup cards **`Pickup By {company}`** | `+N more` · hiding the IDs behind the count when three or fewer |
| Transfer form fields (owner ruling 2026-09-25) | **`Transfer`** (title) · **`Pickup Location`** · **`Delivery Location`** · **`Pickup By`** · **`Ship Date`** · **`Expected arrival`** · **`Reason`** · **`Units`** · **`Find Unit`** | From / To / Destination (as form labels) · Delivery / repair party · Collection date · `Warehouse · Transfer / Return / Repair` as a title |
| Warehouse Settings additions (owner ruling 2026-09-25) | section **`Sites`** with **`Add Site`**; kinds **`Carres warehouse` · `Carres showroom` · `Logistics transit point`**; Access rows **`Manage Warehouse Settings`** · **`Receive goods`** (default **`Everyone in Operation`**) | Confirm inbound receipt · Confirm collection from Warehouse · Perform stock count (until built) · Partner warehouse |
| Unit Detail sections (owner ruling 2026-09-25) | **`Stock Details`** · **`Documents`** · **`Current work`** · **`History`**; header `⋮` actions **`Report a problem`** · **`Make available for sale`** · **`Count again`**; empty work reads **`Nothing to do for this Unit.`** | Where it is now · Connected records · To do (here) · Last verified · Last counted · Edit · Delete |
| Unit Detail header (owner ruling 2026-09-26) | the Sales Order object header, verbatim: **`← Inventory`** · **`{Unit ID} · {Item}`** · **`⋮`** (`More actions`); an old reference the portal never held reads **`{ref} · not in this portal`** | `← Inventory` as a small in-page link · Unit ID alone · `No SO` for a reference that exists |
| Report a problem on a Unit (owner-approved design 2026-09-26) | **`What did you see?`** with exactly **`Damaged` · `Not found` · `Wrong item` · `Missing component` · `Label / Unit ID problem` · `Something else`** · **`Photo`** · **`What happened, in one sentence`** · the consequence line **`After you submit, {Unit ID} reads Cannot sell · Waiting inspection until {Site} checks it and records the result.`** / **`{Unit ID} stays reserved for {SO No}. Sales sees this problem on the order until it is checked.`** · submit **`Report a problem`** · success **`Problem recorded as {Issue No}. {Unit ID} now reads Cannot sell · Waiting inspection.`** | Hold · Quarantine · Claim · Write-off · Remedy · Root cause · `Attention` · a status the observer picks |
| The Work a Unit problem opens (Stock MASTER §6) | **`Check the damage on {Unit ID} and record the result`** · **`Look for {Unit ID} at {Site} and scan it again`** · **`Check {Unit ID} against its PO and record what arrived`** · **`Check which parts of {Unit ID} are missing and record them`** · **`Check the label on {Unit ID} and reprint it if needed`** · **`Check {Unit ID} and record what you find`**; owner **`GRN Duty`**, recipient the Site, due the next working day | `Damaged` · `Not found` · `Review` · `Handle` as an action |
| Make available for sale dialog (owner ruling 2026-09-25/26) | five checks **`Stock Location is recorded` · `No reported problem is still open` · `Not in repair` · `Not on the road` · `No Sales Order reservation`**, a failing check adds its reason (`{n} reported problem(s) are still open` · `This Unit is in repair` · `This Unit is on the road` · `Reserved for {SO No}` · `No Site is recorded for this Unit`) · **`Confirm`** · the note **`Inventory Status returns to Available. Stock Condition stays {condition}, so Sales sees exactly what it sells.`** | Release · Unblock · Clear hold |
| Count again dialog (owner ruling 2026-09-25/26) | **`{Site} gets the work again: Look for {Unit ID} at {Site} and scan it again, due the next working day. Finding it closes the work; not finding it becomes a difference for GRN Duty to check.`** · **`Count again`** | Recount · Re-scan · ~~Stock take~~ (OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): `Stock Take` is the page and document word, see the Stock Take row below) |
| Stock Adjustment page (Weisiang's decision, WhatsApp 2026-10-22; overturns Stock MASTER §12.4/§12.5, Jess was not part of this decision) | page and sidebar **`Stock Adjustment`** · **`New Stock Adjustment`** · fields **`Site`** · **`Reason`** · **`Write off`** (pick Units) · **`Add`** (lines **`Item`** · **`Qty`** · **`Add line`** · **`Remove`**) · **`Find Unit`** · **`{n} Units picked`** · a Unit line **`{Unit ID} · {Item}`**, adding **`· Reserved for {SO No}`** or **`· In repair`** when it cannot be picked · **`No Units here.`** · columns **`Adjustment No`** · **`Date`** · **`Site`** · **`Reason`** · **`Written off`** · **`Added`** · **`Stock Take`** · empty **`No stock adjustments yet.`** | Add stock · Remove stock · Plus · Minus · Increase · Decrease · a signed quantity |
| Stock Transfer page (Weisiang's decision, WhatsApp 2026-10-22; overturns Stock MASTER §12.7, Jess was not part of this decision) | page and sidebar **`Stock Transfer`** · **`New Stock Transfer`** · fields reuse the Transfer form words **`Pickup Location`** · **`Delivery Location`** · **`Reason`** · **`Units`** · **`Find Unit`** · the line **`The Units move as soon as you save.`** · columns **`Transfer No`** · **`Date`** · **`Pickup Location`** · **`Delivery Location`** · **`Units`** · **`Status`** (**`Posted`** · **`Cancelled`**) · **`Reason`** · **`Cancel transfer`** with **`The Units move back to the Pickup Location.`** · empty **`No stock transfers yet.`** | From / To · Moved · Reverse · Void |
| Stock Take page (Weisiang's decision, WhatsApp 2026-10-22; overturns Stock MASTER §12.5, Jess was not part of this decision) | page and sidebar **`Stock Take`** · **`New Stock Take`** · **`Start`** · fields **`Site`** · **`Blind count`** · **`Note`** · **`Unit IDs counted`** (hint **`One Unit ID per line, or scan them.`**) · **`{n} Units counted`** · **`Goods with no Unit ID`** · **`Save`** · **`Post`** with **`Post writes off every Unit not counted and adds the goods with no Unit ID.`** · columns **`Count No`** · **`Date`** · **`Site`** · **`Blind count`** · **`Status`** (**`Open`** · **`Posted`**) · **`Stock Adjustment`** · **`Note`** · empty **`No stock takes yet.`** | Stocktake · Cycle count · Match all · Fill all to system |
| Unit Detail `Current work` and `History` (owner ruling 2026-09-25/26) | `Current work` prints the Issue's official English, then **`{action} · {owner} · by {date}`** and the Issue number; empty **`Nothing to do for this Unit.`**; an Issue between actions reads **`Waiting for review`**. `History` has two sub-heads **`Site visits`** and **`Changes`** | To do (here) · Activity · Timeline |
| Inventory's can-it-be-sold column (owner ruling 2026-09-25) | **`Inventory Status`** with exactly **`Available` · `Reserved` · `Cannot sell`**; the reason for `Cannot sell` lives in the **`Stock Condition`** column (`New` · `Display` · `Old` · `Damaged` · `Wrong item` · `In repair` · `Waiting inspection`); a `Damaged`/`Old` Unit may be `Available` again for clearance sale (owner 2026-09-25) | `Stock use` · `Not available` · `Blocked` · `Reserved / sold` · a condition word inside the status |
| Inventory's three after-OUT columns (owner ruling 2026-09-25) | **`Ship Date`** (the day the goods left the warehouse with the Logistics company — the pair to `Goods Received Date`; owner chose the international word over SAP's `Goods Issue Date`) · **`Pickup By`** (the company whose driver took the goods — owner's short word; `Logistics` stays the transport-company noun elsewhere) · **`Delivery Location`** (where it is going); all three blank while the Unit stands in a Site | Handed over (as a column head) · Goods Out Date · Pickup Date · Dispatch Date · Picked By · Carrier · Shipped by · With NETS Delivery · In transit · On the way · a company inside `Stock Location` |
| Inventory's place column (owner ruling 2026-09-25) | the existing heading **`Stock Location`** with the existing place words only: **`Carres Klang`** · **`PJ Showroom`** · `AL Sungai Buloh` · `HOUZS Balakong` — the Site the Unit stands in or last stood in. No holder column exists: Carres owns the goods | `Who has it` · `Site` (as a column head) · `Holder` · `Where` · `With NETS Delivery` (Delivery's Items-panel word, not Inventory's) · `In transit` · `On the way to {destination}` · `NETS` as a warehouse |
| Inventory facts and missing values — reconciled24Oct2026 | `No SO` and `Not received` only for their governed factual states; missing facts show nothing. Required identity omissions remain defects | `Not recorded` as a missing-value placeholder; a fabricated identity or receipt |
| Inventory footer's second line when goods are still owed (owner ruling 2026-09-25) | **`{n} still to arrive · see Inbound`** — the same Pending Delivery arithmetic Inbound prints, never a second count; absent when n is 0 | Incoming {n} in the footer · counting not-yet-received goods inside `{n} records` |
| Unit and Stock event history | **History** | In & out · Movements · Movement log · Ledger |
| Cross-Site movement object | **Transfer** | Movement · Relocation; it appears in Inbound/Outbound/Inventory rather than a fifth top page |
| Formal Unit verification and correction view | **Counts & Adjustments** | Stocktake · Audit · separate Count Differences page · separate Adjustment Requested page |
| A logistics company's own working rules | **delivery rules** | Partner profile · SLA · Carrier config |
| Notice logistics need before a delivery day | **working days notice** | Lead time · Cut-off · Booking window |
| A date logistics are closed | **not running on** | Blackout · Unavailable · Out of service |
| Most drops logistics take in a day | **deliveries a day** | Capacity · Max load · Slots |
| How long a factory takes to make an item | **production working days** | Lead time · Manufacturing lead · Turnaround |
| The days a factory is open | **Supplier work week** | working days · Work-week · Factory calendar · Shift pattern |
| The earliest delivery date a store may sell | **Earliest date a store may sell** | Lead time · Minimum lead · Sell-from date · Earliest available |
| The last day we may send the PO and still be safe | **order-by date** | Raise-by · Trigger date · Reorder date |
| The days of the week we send POs | **PO days** | Cycle · Review day · Batch day |
| Days kept back for arranging the delivery | **Safety days** | Buffer · order-by buffer · Safety stock days · Slack · Padding |
| Where the supplier must send the goods | **Deliver To** | Where the goods go · Ship-to · Destination · Drop point · Location |
| Physical identity assigned to one stock unit | **Unit ID** | Serial · Item ID |
| What is still owed after a short delivery | **balance** | Outstanding qty · Back-order · Shortfall |
| Goods moved between our own locations | **stock transfer** | Relocation · Internal shipment · Redeployment |
| An SO edit because the RECORD was wrong — the customer's agreement never changed | **Staff correction** | Amendment · Fix · Data fix · Edit (as a cause word) — the two cause words come from the SO V2 Card 1 spec (owner, 2026-08-11) and are the structured `change_type` on every contractual revision |
| An SO edit because the CUSTOMER asked for something different | **Customer change** | Amendment · Change request (that is the pending ASK, not the applied change) · Revision (that is the record it mints) |
| A fulfilment-side substitution/recovery that does not create a new customer transaction | **Fulfilment replacement** | Customer change · Staff correction · Cancel and reorder |
| The date the customer is asking Carres to deliver on | **`Requested Delivery Date`** | **`Customer Delivery`** · **`Deliver By`** · **`Promised Delivery`** · **`Customer 1st Requested Delivery`** — all four RETIRED 2026-08-27 and banned from reuse · `Delivery Window` (that word belongs to Delivery) · `Promised` · `Current` |
| The delivery day Logistics arranged (owner ruling 2026-09-24) | **`Scheduled delivery`** — REQUIRED once arranged | `Confirmed Delivery` (retired 2026-09-24) · Logistic delivery date · Final delivery date · Deliver by · Booked date |
| The time Logistics arranged, when there is one | **`Scheduled time`** — OPTIONAL; printed only when recorded, never `No time agreed` | `Confirmed Time` (retired 2026-09-24) · Slot · Time window · Delivery window (that is the half-day/full-day fact) |
| The goods actually reached the customer | **`Delivered`** | Completed · Closed · Done |
| Register column of what the customer still owes | **Outstanding** | Balance — re-ruled 2026-08-15; `balance` is the goods word, two rows above |
| A money cell on an order that is fully settled | **`Paid in full`** | Settled · Cleared · Fully paid · Nil outstanding — registered 2026-09-02 (D7): it has been on the SO register and the workspace MONEY card since they were written and was in no dictionary, so the rule it was breaking was this one. Registered rather than reverted, on the `SO Date` precedent (2026-09-01). ⚠️ **The DELIVERY GATE says `Money in full` for the same arithmetic** (outstanding = 0, ruled 2026-09-01, two tables below). Two words, one fact, two surfaces — left as it is deliberately, because unifying them is an owner's call and not a tidy-up. Do not swap one for the other without one. |
| A money cell on an order nobody has priced | **`No price yet`** | RM 0 · Unpriced · — · Free. The DELIVERY GATE says the longer `No price yet. Money does not hold this delivery` because a gate must name the consequence; a register column has no room for one and states only the fact |
| Money Carres pays a SUPPLIER before its bill, later knocked off that bill (or sent back) | **`Advance`** — **APPROVED, owner ruling YH 11 Sep 2026**, for exactly three places: the payment voucher's advance box, the advance knocked off a bill (the bill's Payments), and the column on `Unpaid by Supplier` showing advance not yet used. Migrations 0484–0485 | Deposit · Prepayment · Down payment · Supplier credit · Refund (`Refund` still has no entry — see the Claims ruling). The phrases built on it (`Advance left`, `Apply advance`, `Money back` …) are PROPOSAL until ruled — § Finance ledger words, *Supplier advances* |
| Sales Orders Register column and SO page field naming where the order was sold (owner ruling 2026-09-21: "showroom is sales location") | **`Sales Location`** — the outlet, else the dealer; the same word as the SO PDF | `Showroom` (retired for this fact 2026-09-21) · Outlet · Branch · Store |
| Register destination summary | **Delivery Location** | Address · Location (ambiguous) · Ship-to |
| Direct customer-order document identity | **SO No** | Doc. No. · Current |
| Direct purchase-order document lineage | **PO No** | PO Doc No. · Current |
| Direct delivery-order document lineage | **DO No** | Delivery Order No. · Current |
| The complete currently-applied SO version | **Current** / **Order** (detail tabs only) | Current status · Overall status |
| Complete immutable versions of one SO | **Revisions** | History · Amendments |
| Append-only events on one SO | **History** | Revisions · Activity (for this object view) |
| Fact-derived document/fulfilment/obligation map | **Order Route** | Relationship Map · Journey · Workflow · Checklist · Status |

### The customer-money word is `Outstanding` (owner ruling 2026-08-15)

**`Outstanding` is what the CUSTOMER owes HQ** (`CLAUDE.md` §7). It was already this dictionary's
word for a column of what is still owed; the ruling ends the last two places that said `Balance` —
the Sales Order MONEY summary and the register's MONEY column.

**`balance` stays the GOODS word** for what is still owed after a short delivery (the row in the
canonical vocabulary below). The two facts were wearing one label. A stored key or test id keeps
its name: renaming a label is a copy decision, renaming an identifier is a breaking change.

| Concept | Canonical word | Do NOT use |
|---|---|---|
| What the customer still owes HQ, anywhere on screen | **`Outstanding`** | Balance · Balance owing · Amount due · Owing |

### The delivery money gate, payment approval and COD words (owner ruling 2026-08-19 · door closed 2026-09-01 · shut in the database 2026-09-12)

Money in full before delivery is absolute. The Delivery Payment Approval words below survive only
for the HISTORY an approval granted before 2026-09-01 still carries (0362 · 0486); no screen
offers the raise or decide door and the API answers 410. The gate, the canvas, the object page,
the drawer and the DO document read them from the shared modules (`delivery-payment-approval.ts`
· `delivery-order.ts`), never a local rewording.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The manual DO door (outstation — partner schedules the customer) | **`Request Delivery Order`** | Issue DO · Create DO · Generate DO · Release |
| The approval object / the Money-block label | **`Delivery payment approval`** | Payment exception · Money release · COD request |
| The raise door on the order | **`Request payment approval`**, reason field **`Reason`**, submit **`Send request`** | Ask Jess · Escalate · Apply for release |
| The approver's two verbs | **`Approve`** · **`Refuse`**, reason field **`Decision reason`** | Reject · Deny · OK |
| The approved state, everywhere it renders | **`COD approved — collect before unloading`** | Released · Money waived · Approved to deliver |
| A raised, undecided request | **`Waiting for decision`** (gate line: `… approval waiting for decision`) | Pending approval · In review |
| ⭐ The DO document's instruction, printed when issued under an approval and still owing | **`COLLECT RM {amount} BY ONLINE TRANSFER BEFORE UNLOADING. NO CASH.`** | any softer or reworded version — these are the owner's words |
| The gate refusal, nothing raised | **`RM {amount} is still outstanding. Collect it in full, or request a payment approval.`** | Money not collected · Balance due |
| The gate refusal, request pending | **`RM {amount} is still outstanding. A payment approval is waiting for the approver's decision.`** | — |
| Route gate, money met | **`Paid`** (owner ruling 2026-09-25; `Money in full` retired) · under approval **`COD approved — collect before unloading`** | Money in full · Settled |
| Route gate, unpriced order | **`No price yet — unknown never holds`** | Money does not hold this delivery |
| The drawer's absence sentence | **`No delivery order yet. The system issues it when the goods, money and date are ready`** | the 2026-08-16 version without `money` |

### The customer-money words in Payment and Work — owner ruling 2026-09-25

The one fact "what the customer still owes" had five spellings; on every Payment and Work surface
it now has two words, and each appears once per screen:

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The money, as a fact line | **`RM {amount} unpaid`** (the 2026-09-25 screen-line rule: money says `Paid` or `RM {amount} unpaid`); **`Balance due`** is the label/column header and the Sales Order document word (2026-09-22) — the goods money only, never storage (owner ruling 2026-10-06); with an unpaid storage paper Payment adds **`Storage Invoice unpaid`** and the sum **`Pay before delivery`** (Payment MASTER §2) | Amount needed · Outstanding (on Payment/Work) · to collect · still needed · still to collect · a Balance due that includes storage · Total due · Grand total |
| The date | **`Payment due {day}`** / **`Payment due today`** — the Monitor's own fact, on every Payment and Work surface (owner reconciliation 2026-09-25 of #1635's `by {date}`) | by {date} · to collect by · Due T−2 · Collect by |
| Work middle card for collection | line 1 `PAYMENT · {customer}` · problem **`RM {amount} unpaid`** · action **`Ask customer to pay`** · footer **`SO-{n}`** | an Invoice number as the object · `Customer balance due` |
| Work Route exception line | **`Payment due {day}`** — the deadline, once; `Payment · Hold delivery · Finance hold · {reason}` | the amount repeated here · by {date} |
| Work Customer card, expanded · Monitor row expansion | the ONE `Payment` section: `What to do` with `Ask customer to pay` · `Record the result` · `Record payment` · `Documents` (`Print` · `Send`) · `Communication History`; Monitor door strip `Record payment` · `Ask customer to pay` · `⋯` (`Statement` · `Print` · `Create payment link`) | a money line on the collapsed card · five doors in a row |

`RM {amount} still to collect` stays Delivery's own warning word (Delivery Monitor, Logistics card).

### The Payment page and the History table — owner instruction 2026-09-26

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The page header | `← Monitor` · `SO-{n} · {customer}` · the `Payment timing` status word · `Print` · one blue (`Ask customer to pay` / `Record payment`) · `⋮` (`Record payment` · `Record the result` · `Create payment link` · `Statement`) | a `What to do` block · two blues · buttons inside a block body |
| The left blocks, in order | **`Money`** · **`Storage`** · **`History`** · **`Customer`** | Details · Summary · Info |
| Money rows | **`Goods`** · **`Storage`** · **`Total payable`** · **`Paid to date`** · **`Balance due`**; footer line `Payment due {day} · Collection owner {name}` | Amount needed · Outstanding · Owing |
| Storage block doors | **`Request more free days`** · **`Check stored goods`** | Create Storage Invoice · Check the stored furniture (as a door word) |
| History columns | **`Date · Event · Amount · By · Document`** | What · Who · Action · Notes |
| History events | **`Proceed`** · **`Payment recorded`** · **`Payment message sent`** · **`Customer will pay on a date · promised {day}`** · **`Customer did not answer`** · **`Customer needs help`** · **`Customer disputes the amount`** · **`Customer paid`** · **`Receipt and invoice sent`** · **`Invoice issued`** · **`Storage started`** · **`Free storage approved until {day}`** · **`Stored goods checked`** · **`Collection handed over · {from} → {to}`** · **`Payment voided`** · **`Allocation corrected`** | Deposit received · Order proceeded · Reminder · Note |
| History document words | `{Receipt No}` · `Print` · `Send receipt` · `WhatsApp screenshot` · `{Invoice No}` · `{SO No}` | Send (alone) · Screenshot (alone) · View |
| Customer block | **`Full name`** · **`Phone`** · **`Reference`** · `No reference` · `No phone recorded` | Name · Contact · Ref |
| The paper's tabs | **`Sales Order`** · **`Message`** · **`Receipt`** · **`Invoice`** | Preview · Document · PDF |

### PAYMENTS → Monitor · Payment Records (owner ruling 2026-09-12)

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The module heading and its two destinations | **`Payments`** · **`Monitor`** · **`Payment Records`** | Finance Portal · Invoices · Receipts · Order Payments · Collections desk |
| Monitor columns, in order (owner ruling 2026-09-16) | **`SO No · Customer · Balance due · Items & Stock · Storage · Requested Delivery Date · Scheduled delivery · Payment timing · Collection owner`** — on the Sales Orders Register's row density, one fact per cell on one line (owner direction 2026-09-25 — the row height is the SO-derived template's, UI MASTER §6.0; the 72px two-line row is retired; `Balance due` replaces `Amount needed`; `Collection owner` = avatar + name, never a bare `Owner`) | Amount needed (RETIRED 2026-09-25) · Goods · Customer delivery (both RETIRED 2026-09-16) · Stock readiness · Stock arrival · Next step · Needed · Expected arrival · Stock status · Logistics ETA · Payment Timing (capital T) |
| SO No and Customer cells | line 1 **`SO-{n}`** (opens the Sales Order) over the customer's reference(s) **`TCF0541 · CR1122`**, nothing when none; line 1 the customer name over the phone. A cut value opens whole by click or keyboard | `SO-1217 TCF0541` on one line · a hover-only full value |
| Items & Stock cell (Delivery's words) | **`Ready`** · **`Not ready`** over **`2 of 2`** · **`1 of 2 · 1 short`** · **`Arriving after the requested date`**; **`Delivered`** for a delivered order still owing; Finance reader **`Stock facts are Operation's.`**; a failed stock read **`Stock facts could not be loaded.`** The cell opens Delivery's **`Items, Services & Stock`** panel (`Item` · `Qty` · `Source` · `Status` · `Location`) | Goods ready · Received (for Ready) · Stock readiness · In stock · ETA |
| Storage cell | **`No storage charge`** · **`Free until {day}`** · **`{Group} · Day {n} · RM {x} so far`** · **`Free request waiting for approval · Estimated charge RM {x}`** · **`Free storage approved until {day}`** · **`Storage Invoice issued · RM {x} not paid`** — on the 72px row the same words break onto two lines after the state (`Sofa · Day 15` / `RM 200.00 so far` · `Free storage approved` / `until {day}`); Search and Export keep the one sentence | Storage fee · Accrued · Pending waiver |
| Requested Delivery Date and Scheduled delivery cells | the request in Delivery's words **`{Weekday}, {d} {Mon}`** · **`To be confirmed`** · **`No delivery date`**; the scheduled fact **`Scheduled`** over **`{day}`** or **`{day} · {time}`**, or **`Not scheduled`** alone | Customer delivery · Not confirmed yet (retired 2026-09-16) · Logistics ETA · TBD |
| Payment timing — the ONE fact in the cell (owner direction 2026-09-25: one fact per cell) | **`Payment due today`** · **`Ask customer today`** · **`Customer promised to pay today`** · **`Payment should have been received`** · **`Arrival not confirmed`** · **`Storage Invoice not paid`** · **`No delivery date`** · **`Payment due {day}`** · **`Paid`** | Overdue · Late · Due T−2 |
| The collection action — on the opened order and the Work card, never in the Monitor cell (owner direction 2026-09-25) | **`Ask customer to pay`** · **`Wait`** · **`Send the invoice and collect payment`** | Ask the customer to pay · Chase · Remind · Collect |
| The `Collection owner` column | the acting person's avatar + name from the shared Work item (owner ruling 2026-09-25; the action is not repeated here) — no Work item, no person (a `Wait` row is empty); accessible/readable assignment = **`Assigned to {name}`**; completed work separately names **`Completed by {name}`**; no owner resolved → **`Not assigned`**, named **`Nobody assigned to this order`** over **`Manager assigns in Settings → Staff & Duties`**; the opened order prints the same two lines (owner ruling 2026-09-26, overwriting the 2026-09-16 `Sales Orders → Team` door, which does not exist on the current register) | a bare `Owner` · a name inside the sentence · an action word or avatar inside `Payment timing` (retired 2026-09-25) · `Nobody holds Delivery Duty.` / `Set the holder …` for a collection owner (retired 2026-09-16) · `Nobody is assigned to this order.` / `Assign it in Sales Orders → Team` (retired 2026-09-26) |
| The rail — the STATUS rail (owner ruling 2026-09-25; replaces the 2026-09-16 week plan) | section **`Status`**; groups **`Needs action`** · **`Waiting`** · **`Other owners`** · **`Done`**; rows **`Payment should have been received`** (the cell's own fact; replaces the row word `Missed`, owner time-word ruling 12 Oct 2026) · **`Ask customer today`** · **`Payment due today`** · **`Customer promised to pay today`** · **`Storage Invoice not paid`** · **`Payment due later`** · **`No delivery date`** · **`Waiting for goods`** · **`Finance hold`** · **`Needs review`** · **`Paid orders`** · **`All unpaid orders`** — each with its order count, `0` printed; loading **`Reading the collection desk…`** · failed **`The collection desk could not be loaded.`** | the week plan words (`Ask {n} customers to pay` · `Includes {n} not done since {day}` · `No follow-up planned`) · tabs · Open · Late · Overdue · Missed · Needs attention |
| Monitor footer / empty / scoped-empty | **`{n} orders · RM {x} unpaid`** · **`No customer money is needed right now.`** · **`No follow-up planned on {day}.`** · **`SO-{n} needs no payment right now. Its money is in Payment Records.`** | — |
| Opening a Monitor row | the chevron **`Show payment details`**; the row opens below itself; its sections **`Money · Delivery Dates · Items, Services & Stock · Storage · What to do · Collection owner · Related Payments · Communication History`** (no `Invoice` section — owner approval 2026-09-25); its doors **`Statement · Print · Create payment link · Record payment · Ask customer to pay`**, one blue; Money reads **`RM {x} unpaid`** over **`Total payable RM {t} · Paid RM {p}`** (owner approval 2026-09-26, Payment MASTER §3: the row's `▸` is the read-only History table and `SO No` opens the Payment page; this presentation is under the UI MASTER §0.3 item 11 combined review against the 2026-10-05 shared Working Panel — Payment MASTER §3 REAL GAP) | Show items · Open workspace · Details |
| Collection assignment and history (owner ruling 2026-09-29; NOT BUILT) | `Assigned to {name}` · `Updated by {name}` · `Completed by {name}` · `History`; retain governed formal-handover action/permission and prior assignment evidence | Normal owner · Today's cover · No cover today · Acting today · competing current names |
| Communication History entries | sent messages (**`Payment message sent`** …) and recorded results (**`Customer will pay on a date · promised {day}`** · **`Customer did not answer`** …) with **`Next: {sentence}`**; empty **`No messages or results recorded yet.`** | Notes · Log · Activity |
| Payment Records columns, in order | **`Paid date · Receipt No · Customer · SO No · Amount received · Method`** | Amount · Paid Date · Recorded |
| The exception beside the receipt | **`VOIDED`** · **`RM {x} needs review`** | Overpaid · Duplicate? · Recorded |
| Payment Records footer | **`{n} payments · RM {x} received`** | — |
| Printing selected documents | **`Print {n} receipts`** (one: `Print 1 receipt`) | Export receipts · Download |
| Payment Record header state | **`Payment recorded`** · **`VOIDED`** | Recorded · Success |
| Payment Record sections, in order | **`Payment facts · Allocated to · Evidence · Actions · Receipt · History`** | — |
| Evidence door · the two rare doors | **`View`** · **`Correct allocation`** · **`Void payment`** (overflow, authorised only) | Open slip · Edit · Delete · Reverse |
| Settings → Payments sections, in order | **`Receiving bank accounts · Which bank to use · Payment methods · Collection timing · WhatsApp templates · Invoice and Receipt numbers · Storage charges · Online payment provider`** | — |
| Collection timing fields | **`Start asking the customer to pay`** · **`Payment must be complete`** — each `{n} working days before Scheduled delivery` | T−3 · T−2 · Chase window |
| Storage rule card lines | **`Free storage {n} calendar days`** · **`Charge RM {x}`** · **`Charge every {n} calendar days`** · **`Operation may approve until Day {n}`** · **`Approver may approve until Day {n}`** · **`Extra free storage Not allowed`** · **`Check stored goods every {n} calendar days`** | Free days: · Rate · Cycle |
| The settings change record | **`Changes`** — `{what}` / `{who} · {when} · effective from {date}` / `{old} → {new} · {reason}` | Audit log · History (as the section name) |
| The retired approval door's refusal | **`Money must be in full before delivery. There is no approval that releases a delivery while money is owed. Collect the balance in Payments → Monitor.`** | Request payment approval |

### The Sales Order register and object words (owner ruling 2026-08-15)

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Sales Order register presentation (owner-requested pilot, 2026-10-01) | **`Table`** · **`Cards`**; existing `Sales Orders view` accessible group name. `Unavailable` for a Delivery fact whose source/identity is not sufficient; never inferred Fully delivered. | Board · a new status taxonomy |
| The register's search placeholder | **`Search sales orders…`** | `SO number, customer, phone or item…` — the box is a governed 200px, so the long form clipped at every width, not only a narrow one |
| The register column after SO No | **`Sales Location`** (owner ruling 2026-09-21) | `Showroom` · Outlet · Branch · Store |
| The register's footer count (Listing Standard, owner approved 2026-09-16) | **`{n} sales orders`** · singular **`1 sales order`** · narrowed or capped **`{n} of {m} sales orders`** (`{m}` is the SERVER's `salesOrderTotal` — every Sales Order this user may read, rentals excluded, search not applied; when it is unknown the footer prints **`{n} sales orders`** with no `of`) · ticked **`{n} selected sales orders`** / **`1 selected sales order`** | `{n} orders` · `{n} of {m} orders` · `{n} rows` |
| The register holds no sales order at all | **`No sales orders yet`** | `No orders yet` · No data |
| Search or header filters leave nothing | **`No sales orders match these filters`** + **`Clear filters`** (it clears the search too; while this state shows its button, the condition strip keeps its chips but not a second button) | `No matching sales orders.` · No results |
| The register could not be read | **`Sales orders could not be loaded`** + **`Try again`** — one kit error, no raw transport message | `The register could not be loaded` · an API error string |
| The footer's category tally | the governed words only — `Mattress · Bedframe · Sofa · Pillow · Mattress protector · Topper · Footrest · Service` | any raw SKU word, and above all `M.P` — the AutoCount sheet's abbreviation. ⛔ **`Other goods` is COUNTED BUT NO LONGER PRINTED here** (YH, 2026-08-27) — this overwrites the earlier "never dropped from the count". The word reports a CATALOG GAP (a line with no catalog row, or a catalogued `guarantee` item, since this vocabulary covers five of the catalog's six categories), which is not a fact about the customer's goods and is not actionable from a register footer. 🟡 The printed numbers therefore no longer sum to the order's item count; `footerWord` is untouched and still computes the bucket |
| Copy this order into a new one, from the object page | ⛔ RETIRED (2026-08-28) — and since 2026-09-27 the Register has no `New Sales Order` button and Operation no create door: a Sales Order is born in the Sales Portal only | Duplicate · Clone · New from this · `New Sales Order` on an Operation surface |
| The object MONEY card's door to the collections desk | **`Open this order in Payments`** | View payments · Go to Payments · Collect |
| The day the Sales Order was taken — register column, Order info, Order Route, field catalog | **`SO Doc Date`** (owner re-ruling Jess 2026-09-21; BUILT on the Sales Orders Register, Card 12 — Order info, Order Route and field catalogs follow in their own rounds) | `SO Date` (retired 2026-09-21) · `Ordered` · `Ordered Qty` · Order date · Placed · Created · Taken on. **REGISTERED 2026-09-01 (YH), five days after the screens started printing it.** `11e11ca2` renamed this fact on five surfaces and never wrote it down here, so the dictionary went on saying `Ordered: {date}` while every screen said `SO Date` — the exact drift Law 1 exists to stop, and it survived because nothing checks a rename against this file. **Why `SO Date` wins the tie:** `Ordered` is Purchasing's word. A Purchase Order is *Ordered* when it goes to the factory, and `Ordered Qty` is a purchasing column on the same operator's screen — one word for two modules' facts is how an operator learns to distrust the header. Sales Orders name their own fact after their own document. The row above under THE ORDER ROUTE WORDS moves with it: the Route node prints `SO Date: {date}`. |
| Payments' chip for that scope | **`Sales Order SO-{n}`** | Filtered by order · Order scope |
| Order Route, a promise with no trip arranged | **`Customer date {date} · Delivery not arranged`** | `Promised this day, no date yet` — retired 2026-08-15: it named a day and denied it in one line |
| Order Route, no promise at all | **`No delivery date`** | any second spelling — this is the same governed value the Register prints |
| Order Route first-layer heading | **`Order tracks`** | Overall status · Order status · Still owed |
| Order Route conditional linked-case heading | **`Linked problems`** | Service track · Other track · Exceptions |
| Order Route delivery-gate heading | **`Delivery release`** | Release checklist · Delivery status |
| Delivery release is blocked | **`Not ready for delivery`** | Cannot proceed · On hold · Blocked |
| Delivery release is clear | **`Ready for delivery`** | All done · Released · Complete |
| A required purchasing document does not exist | **`No Purchase Order yet`** | PO: — · Waiting Purchasing |
| A route document door | **`Open {document number}`** | an unexplained ↗ · View document · Go to document |
| The register's emergency-contact columns | **`Emergency contact`** (the NAME) · **`Emergency phone`** · **`Emergency relationship`** — three columns, three words (YH, 2026-08-28) | one `Emergency contact` column printing `name · phone · relationship`. `customer_emergency` stores the three joined, and the register printed the join raw — a dot-separated schema dump this file bans, and three facts nobody could filter or sort apart. `RegisterField.text` is one string that is printed, filtered, sorted AND exported, so a cell cannot carry a second line; three facts take three columns. The object page's own `Name` · `Phone` · `Relationship` labels stay as they are — they sit under an `Emergency contact` heading that supplies the subject, and a bare `Phone` column header would collide with the customer's own |

### The Sales Order entry-gate words (owner ruling 2026-08-15)

Two rules refuse an order at entry, and each refusal names what is wrong and exactly how to fix it
(the Error pattern above). **`(TBD)`, `Confirm later` and `For Further Notice` are RETIRED** — a
new Sales Order always carries a real `Requested Delivery Date`.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Step 3's standing note under the date picker | **`Ask the customer for the date before you save the order. An order without a delivery date cannot be filed.`** | Confirm later · TBD · For Further Notice · Optional |
| The wizard refuses a dateless step | **`Delivery date — ask the customer for the date, then pick it`** | `Delivery — pick a date, or tick 'Confirm later'` |
| **Any door** refuses a missing production start — the wizard, the POS schema, the office create door | **`Planned production start: pick the day production should start`** | …`or tick 'Confirm later'` · `Proceed date is required. Choose the day production should start.` — a second spelling that lived at `packages/shared/src/schemas/orders.ts:326` until 2026-08-28, so the POS wizard and its own schema refused the same thing in two different sentences. **One refusal, one wording, every door** (YH, 2026-08-28) |
| The office object page offers a planned production start that was never recorded | **`Never recorded. Fill it in once, then it locks`** | Optional · Add a date · Editable · Missing — the hint states the CONSEQUENCE of typing, because this control appears exactly once in an order's life and the operator has no way to learn that from the field |
| The save door refuses moving a planned production start that IS recorded | **`The planned production start is already recorded and cannot be changed here`** | Locked · Read-only · Not editable · Forbidden — the refusal names WHERE it cannot be changed (`here`), because moving a production start is a real act with a real door; it is simply not this one |
| Every other sentence that names the planned date (`orders.proceed_date`) — owner ruling 2026-10-06, two dates, two names | **`Planned production start: must be on or before the delivery date`** (every door: wizard, POS schema, SO page Edit, API) · **`Planned production start: can't be in the past (earliest {date})`** (wizard) · **`The planned production start has passed`** (API refusal) · POS order detail: **`Planned production start`** (field and checklist chip) · **`Set the planned production start once ≥50% of the total is paid.`** · **`Move back to edit · only before the planned production start`** · **`The planned production start has passed. This order can't be moved back.`** · SO page change review field name **`Planned production start`** (its consequence clause `Purchasing's release timing moves` contradicts Orders MASTER, which verified the planned date sets only the pull-back deadline; rewording it is a separate approval) · Orders control export header **`Planned production start`** | `proceed date must be on or before the delivery date` · `The proceed date is after the delivery date` · `Proceed date: …` · `The proceed date has passed` · the export header `Proceed` for this date |
| The create door refuses a dateless order | **`Delivery date is required. Ask the customer for the date before you save the order.`** | `delivery date is required unless marked TBD` |
| The cart refuses a service-only order | **`This order has no product — add the product this service belongs to`** | Invalid cart · Nothing to sell · Add an item |
| The create door refuses a service-only order | **`A Sales Order must contain a product. Add the product this service belongs to, or open a Service Case instead.`** | Bad request · Service not allowed |
| **Any door** refuses an order without a delivery address (owner ruling 2026-09-13, Delivery Card 18 — the `Fill in address later` tick is RETIRED at every create door) | **`Delivery address: ask the customer for the address before you save the order`** | Fill in address later · Address unknown · `Address — Line 1 (≥5 chars), or tick 'Unknown'` |
| **Any door** refuses a missing State | **`Delivery address: pick the State`** | `Address — State, or tick 'Unknown'` |
| **Any door** refuses a missing building type | **`Building type: pick the building the goods go to`** | `Address — Building type, or tick 'Unknown'` · Building type required |
| The office door refuses a missing floor or lift answer (the POS shape carries both) | **`Floor: enter the floor the goods go to`** · **`Lift: say whether the building has a lift`** | Floor required · Lift required |
| The wizard's address sub-step names the empty field | **`Address — Line 1 (≥5 chars)`** · **`Address — State`** · **`Address — City`** · **`Address — Postcode`** · **`Address — Building type`** | any of them followed by `, or tick 'Unknown'` |
| The office door's date field hint | **`Ask the customer for the date before you save the order. No lead-time floor.`** | `Any date — leave empty = TBD. No lead-time floor.` |

### The Sales Order object page words (owner ruling 2026-08-15)

The object page is ONE page in ONE state, so the words that named a MODE are retired with it.
**`Edit`, `Edit operational details`, `Order context` and `Save changes` no longer appear on the
object page** — nothing announces permission to type into a field that is already typeable. The
Register's context menu no longer carries `Edit` (owner ruling 2026-10-05): `View` opens the page,
and Edit is a button there.

#### Its section names — owner ruling 2026-08-26 (Jess), re-paired 2026-09-11

Jess ruled the Order tab MERGED: fewer, fuller cards. A merged section keeps its exact word as
an in-card heading — the merge moves a border, never a name.

**RE-PAIRED 2026-09-11, and no word changed.** The approved detail organisation moved two
headings to the card each belongs with: `Sales ownership` joined `Customer` (who sold it is part
of who bought it) and `Delivery address` became a heading of the new `Delivery` card, beside the
access conditions that decide whether the lorry can reach the address. The WORDS below are the
same words; only which card carries them moved.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The customer and who to ring | **`Customer`**, with **`Emergency contact`** and **`Billing`** as its in-card labels. `Sales ownership` is retired 2026-09-21 — Dealer, Sales Location and Salesperson live in `SO info` | Customer details · Buyer · Client · Contact · Ship to |
| The goods sold on the order — card and PDF heading (owner ruling 2026-09-21) | **`Items`** | `Goods` (kept only for readiness: `Goods ready` · `Goods not ready`) · Products · Lines |
| The Sales Order's own facts — the FIRST card, and the same heading on the PDF (owner ruling 2026-09-21) | **`SO info`** | `Order info` (retired 2026-09-21) · Order details · Sales Order info · Dates · Admin · Meta |
| SO page notice while a supplier commitment exists (owner ruling 2026-09-21) | **`This SO is already ordered from the supplier. Your change goes for approval first; the order changes only after it is approved.`** · the server offers **`Save`** only for permitted non-commercial corrections and **`Submit amendment request`** for commercial/protected changes, regardless of supplier commitment (owner-approved 2026-09-22) | Your Save submits an amendment request · Amend · Request change |
| The order's payment card (owner ruling 2026-09-21) | **`Payment`** on the page. The Sales Order PDF's payment table lists the ROWS only (`No payments recorded.` when there are none): **`TOTAL RECEIVED` is retired from BOTH page and PDF — owner approval 2026-09-22** — and money received is totalled once, as **`Paid to date`**, in the totals block | `Money` (retired 2026-09-21) · `TOTAL RECEIVED` (retired 2026-09-22) · Payment Received · Collections |
| The Sales Order payment table's five columns (owner approval 2026-09-22) | **`Date`** · **`Payment received`** (the method, with the kind — `Deposit` · `Storage fee` — beneath) · **`Approval code`** · **`Collected by`** · **`Amount (RM)`**. The receipt and the slip keep their facts under the approval code they prove: **`Receipt {no}`** / **`Receipt not recorded`** · **`View slip`** / **`Slip not recorded`** — an absent fact is NAMED, never a blank | `Method` · `Reference` · `Recorded by` as column headings · leaving an absent receipt or slip cell empty |
| The Sales Order money totals, on the page and on the PDF (owner approval 2026-09-22) | **`Goods`** · **`Services`** · **`Total payable`** · **`Paid to date`** · **`Balance due`** (the PDF prints `BALANCE DUE` in its own document case, and omits `Services` when the order has none) | `Goods total` for a COMBINED total · `TOTAL` · `PAID` · `OUTSTANDING` · `TOTAL RECEIVED` (retired 2026-09-22) |
| Where the goods go and what the lorry meets there | **`Delivery`** — one group with NO in-card headings (owner ruling 2026-09-21): address, building type, floor, lift, stair carry. The billing relationship and billing address belong to `Customer` | `Delivery address` / `Delivery access` as headings (retired 2026-09-21) · Ship to · Address · Logistics · Delivery details |
| Whether we already have this customer, beside the card's name | **`New customer`** · **`Existing customer`** · **`Checking…`** · **`Not known yet`**; an existing customer adds **`· {n} orders ›`** (singular **`· 1 order ›`**), a door to the Sales Orders Register searched by the phone (owner ruling 2026-09-21) | New/Returning · First-time · Repeat · a coloured status dot with no word |
| ⛔ RETIRED — the delivery legs, holder, partner and appointment | nothing. **`Order Route` owns them** and always did; the Order tab printed a read-only copy | `Delivery Journey` — and `Journey` was already banned two sections below, against `Order Route` |
| ⛔ RETIRED — the index of every linked document | nothing. **`Order Route` carries a door to each owner** | `Related Documents` · Linked documents · Attachments · Files |

### The delivery fee — ONE name, the reason as a qualifier (YH, 2026-08-28)

The charge for the delivery TRIP. It had no entry here at all, and the POS confirm step named
it **six** ways on one screen — the base line renamed itself to `Cross-category follow-up
delivery` or `Special delivery fee` depending on configuration the salesperson cannot see, and
the two component rows used two more nouns. A salesperson reading a customer's order could not
tell whether they were looking at one charge or four. Every row now opens with the same two
words and puts the reason after a `·`, exactly as stair carry already qualifies itself with
`(with lift)`.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The charge for the delivery trip | **`Delivery fee`** | Delivery charge · Transport fee · Trip fee · Freight · Shipping |
| That charge at a per-target override rate | **`Delivery fee · special rate`** | `Special delivery fee` (it reads as a different charge) |
| That charge reduced because an earlier order already paid the trip | **`Delivery fee · follow-up order`** | `Cross-category follow-up delivery` · Follow-up delivery |
| The extra charged when one order spans two product categories | **`Delivery fee · extra category`** | `Cross-category delivery` · Cross-category surcharge — **`cross-category` is an internal word and may not appear on screen** |
| The amount the store adds by hand | **`Delivery fee · added by store`** | `Additional delivery fee` · Extra fee · Surcharge |
| The operator input that adds to it | **`Add to the delivery fee (optional)`** | Additional delivery fee · Extra charge |
| The operator input naming the earlier order | **`Earlier order this delivery follows (optional)`** | `Previous SO — cross-category link` · Linked SO · Parent order |
| Who sets the rate, beside the section name | **`Head office sets the rate — you can add to it here`** | `Server-priced` · System-priced · Auto-calculated |

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The bar that appears when something has changed | **`⚠ {n} changes`** with **`Discard`** and **`Save`** | Unsaved changes · You have edits · Save changes · Apply |
| The mark on the document preview while changes are unsaved | **`UNSAVED`** | Draft · Preview · Not saved yet |
| A submitted amendment, above the document | **`⚠ Amendment pending approval: delivery date → {date}`** | Pending change · Proposed · Awaiting sign-off |
| The three-field section that moves the promised date | **`Change delivery date`**, with the note **`creates a Revision · needs approval`** | Amend delivery date · Reschedule · Postpone · `Change delivery date` WITHOUT its note (the note is what carries "this is not a quiet edit") |
| SO edit confirmation dialog | **`Your changes`** — opens from Save / Submit amendment request; Cancel keeps the draft | a second edit page |
| Its three fields, in order | **`Requested date (from customer)`** · **`New delivery date`** · **`Reason for change`** (required) | Request date · New date · Notes · Remark · the retired `Amend …` trio |
| Why the emergency contact is collected | **nothing — the section carries no note** (YH, 2026-08-27; overwrites the 2026-08-15 ruling that required the sentence). `Emergency contact` needs no explaining, and the collapsed summary already says whether one is recorded | Next of kin · In case of emergency · Backup contact · **`Used only if we cannot reach the customer on delivery day`** (the retired note) |
| The management-only door on Sales ownership | **`Change salesperson`** | Request ownership change (that stays the FORM's title) · Reassign · Change owner · **`Change salesperson — needs approval`** (the previous ruling; retired 2026-08-26). The suffix was one of THREE statements of the same fact stacked around an unpressed button — a line above it, the suffix, and a line below. The rule now lives once, on the modal the button opens, where it is read at the moment it is acted on. The verb alone is the door |
| Report a problem, now inside the `⋮` menu (icon only; its accessible name is `More actions` — owner ruling 2026-09-21) | **`Report a problem`** | Raise an issue · Log a complaint · New Service Case |
| The delivery address the customer has not given yet | **`Address not given yet`** | Unknown · Fill in later · TBC |
| The Sales Orders row context menu (ONE ROW MENU, owner ruling 2026-10-05) | **`View` · `Print` · `Cancel SO`** — `View · Print` are the shared row-menu words every register starts with (`documentRowMenu`); `Cancel SO` alone after the divider | `Edit` in the row menu (reached through View since 2026-10-05) · `Print PDF` (retired as a menu word 2026-09-26) · `Download official PDF` (the PO row's word until 2026-10-05) · `Preview` · `Copy to new Sales Order` · `Request Delivery Order` (Delivery's door, never a Sales Order row — Jess 2026-09-26) |
| A missing value in a register, record, card or document field — owner24Oct2026 | Leave the value empty; keep its label where needed | `Not recorded`, dash, N/A, fabricated zero/date or a fake business state. Read failures and missing required input remain explicit |
| Sales Orders register `PO No` cell with several documents (owner ruling 2026-10-06) | every number on one line, comma-separated, each its own link — `PO-20260902-8370, PO-20260910-4031`; the column keeps its width and is dragged wider to read more | `{first No} + {n} more` (withdrawn 2026-10-06) · `2 Purchase Orders` · a popover |
| Sales Orders register `DO No` cell with several documents | unchanged as built: `{n} Delivery Orders` opening the list of every number; changes only with the owner's approval | `{first No} + {n} more` |
| Sales Orders register `PO No` / `DO No` cell when no PO or DO exists for the order yet — OWNER RULING 2026-09-21 (Jess) · BUILT (Sales Orders Card 12) | **`No PO yet`** · **`No DO yet`**, muted, one line (owner preference 2026-09-21; also the SO goods expansion's `Deliver To` before any PO line). 🟡 SO Batch Purchase prints `Not ordered yet` for the same fact — converging it is Purchasing's own round | `Not recorded` (says Carres failed to write a number down; the document simply does not exist yet) · `No delivery order yet` (too long for the cell, and a second grammar beside `PO No`) · a blank cell |
| Billing that repeats the delivery address | **`Billing address same as delivery`** | Same as above · Use delivery address |
| SO goods with order/SKU association but no proven line association (2026-09-11 review) | **`Unit ID link not verified`**; full evidence remains inspectable | Not allocated · silently assigning the same IDs to every matching SKU line |
| Proven SO line Unit IDs exceed its ordered Qty | **`Unit ID count exceeds order quantity`** | truncating the IDs to fit Qty |
| SO expansion read fails | **`Could not load goods details`** · **`Retry`** | Not allocated · Not recorded |
| SO category footer breakdown — Register, object page and document (owner ruling 2026-09-22) | **`Qty:`** before quantities of the goods categories present; gifts count in their actual category; services never in `Qty:` — Register footer `· Services {n}` ({n} = service quantity, not lines), object page and document `Services: {names}` with `×{qty}` after a name whose quantity is above 1 (`Dispose old mattress ×2`, owner 2026-09-22); a goods line with no catalog row is counted apart as `· Not in catalog {n}` (only when n > 0; `{n}` = physical qty; clicking lists SO No · original SKU · product name · qty; owner 2026-09-22 — `Items to check` NOT adopted) and its goods Category cell reads `Not in catalog` — never dropped, never `Other goods` | `Other goods` (retired 2026-09-22: an unclassified line is a catalogue data error, reported, never printed) · `Service {n}` inside `Qty:` · Goods lines · Physical pieces · a partial breakdown presented as the complete item count |
| Saved SO configuration `gap=KIV` | **`Mattress gap: Confirm later`** — same meaning as the POS configurator | gap KIV |
| The stair-carry count, when the salesperson named none | **`0`** — the box carries the number it means, and the hint states the range (**`0 to {n}`**) | Auto · All · Default · ⛔ **`Empty = every item`** (the retired hint). Unset means NONE from 2026-08-27: somebody says how many pieces need carrying before the customer is charged for carrying them |
| The auto-detected customer type, before a dial-able phone | **`Not known yet`** | — · N/A · Unknown |
| What the ADMIN catalog door is, on its own page | **`The product list, from the selling side — what we sell and what the customer pays…  Costs and suppliers are on the Operations catalog.`** | a feature list (`Manage the SKU master, modular models, combos…`) — it names the tabs the reader can already see and answers nothing. Each door says which SIDE it is and where the other half lives, because the owner could not tell the two apart (2026-08-26) |
| What the OPERATIONS catalog door is | **`The product list, from the buying side — what each item costs us and who supplies it. Selling prices are shown for reference; only the Master Admin can change them.`** | `Isolated from POS selling prices` — that was the old ruling and it is no longer true; the read-only price is the whole point of the alignment |
| The two money columns on a catalog grid, told apart | **`cost = what we pay · price = what the customer pays`** as the grid's own hint | Buying/selling price · Purchase price · RRP · List price — the two words `Cost` and `Price` are the governed column headers; the hint exists because both now sit on ONE row (owner ruling 2026-08-26) and an operator must not have to guess which is which |
| A catalog money cell a role may read but not set | **`Prices: Master Admin only`** | Locked · Read-only · No permission · Contact admin |
| Whether the building has a lift — the QUESTION | **`Lift available?`** | Lift · Lift available · Elevator · Has lift? — the POS has asked it this way since the wizard was written; the object page asked the same fact as an unlabelled tickbox until 2026-08-26 |
| Its two ANSWERS, in this order | **`No lift`** · **`Has lift`** | Yes/No · ✓/✗ · With lift/Without lift · True/False — a tickbox cannot say the difference between *no lift* and *nobody asked*, which is why the answers are named. `No lift` leads because it is the stored default and the answer that costs the customer money. Both surfaces import `LIFT_OPTIONS` from `packages/shared/src/sales-order-form.ts`; neither may retype them |
| Carrying goods up stairs — the CHARGEABLE fact | **`Stair carry`** (two words, no hyphen) | Stair-carry · Staircarry · Carry charge · Portage · Walk-up fee. **The hyphen is correct only as a compound ADJECTIVE** — `stair-carry fee`, `stair-carry items` — and the bare noun never takes it |
| The count of items needing it, as a field label | **`Items needing stair carry`** | Stair carry items · Stair-carry items · Quantity · Qty |
| The sum, shown to whoever keyed it | **`{n} of {m} items × {f} floors above {free}F × {rate} = {total}`** | a bare total with no working-out. Both surfaces print the same sentence from the same `floorSurchargeRaw`; a second copy of the arithmetic is a Law D failure |

`Customer type (auto)`, `Existing customer`, `New customer` and `Checking…` are the Sales
Portal's own words and are printed unchanged on the object page — one fact, one spelling.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Printing while the form is dirty | **`You have unsaved changes. Printing the saved version`** | Save first · Unsaved · Print anyway |

### The Order Route words (owner ruling 2026-08-16 — OVERWRITES the 2026-08-15 version)

**The route is ONE NODE MAP.** The 2026-08-15 words for a three-section stack (`ORDER TRACKS`,
`GOODS ROUTES`, `DELIVERY RELEASE`) are retired with the layout that carried them; this table is
the only current version.

**`CURRENT` is the Route's position word, and it belongs to a ROUTE.** `YOU ARE HERE` stays
**REJECTED**: a Sales Order stands in up to three places at once, so a phrase that says *here* has
to point at one of them and be wrong about the others.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The whole surface | **`Order Route`** | Timeline · Journey · Progress · Flow chart · Diagram |
| A node's heading | **`SALES ORDER`** · **`PURCHASING`** · **`SUPPLIER`** · **`RECEIVING`** · **`STOCK`** · **`LOGISTICS`** · **`DELIVERY DATE`** · **`PAYMENT`** (owner ruling 2026-09-26 — `MONEY` retired on the Route as it was on the page 2026-09-21) · **`DELIVERY ORDER`** · **`DELIVER`** · **`DELIVERY PHOTO`** · **`LOAN`** | Step · Stage · Task · `MONEY` · any renaming of these |
| Where the work stands on a route | **`CURRENT`** | `YOU ARE HERE` (rejected) · Now · Active · Here |
| The conditional exception strip beside the map | **`LINKED PROBLEMS`** | Issues · Exceptions · Service · Alerts — and never a node |
| The convergence gate | **`DELIVERY ORDER`** | Release gate · Ready check · Can we deliver |
| Its two headlines | **`NOT READY FOR DELIVERY`** / **`READY FOR DELIVERY`** | Blocked · Not ready · OK to go · Cleared |
| The requirement count | **`{k} of {n} requirements met`** | {n} blockers · {n} still open · Everything done |
| The issued document | **`{DO number}`** + **`Delivery order issued`** | Released · Approved · Done |
| The zoom controls | **`Zoom out`** · **`Zoom in`** · **`Fit the whole route`** (aria-labels) | Reset · Recenter · 100% |

**⭐ EVERY ROUTE LINE NAMES WHO — OWNER RULING 2026-09-27 (Jess: *"confused. need clear who + object
+ who + action"* · *"i don't see sales order change what"*), APPROVED · BUILT 2026-09-27.** A line
on the Order Route is a sentence with its subject: WHO · the OBJECT · what they did or have not
done. A status with no subject (`Not received yet`, `2 on order`) is retired on this surface. This
ruling OVERWRITES every earlier spelling of the rows below, wherever this section still prints one.
**Unchanged by the owner's word the same day: `Logistics not assigned`.**

| Where | Use exactly | Retired 2026-09-27 |
|---|---|---|
| Goods plate | **`Customer ordered {n}`** · **`Carres ordered {m} from supplier`** · **`Carres has not ordered {k} yet`** | `Qty {n}` · `{m} on order` · `{m} to buy` · `{m} to buy from factory` |
| PURCHASING, no PO | **`Carres has not issued a Purchase Order`** | `No Purchase Order yet` |
| SUPPLIER, no date | **`Supplier has not confirmed the ready date`** | `Ready date not confirmed` |
| RECEIVING, nothing in | **`Warehouse has not received the goods`** | `Not received yet` |
| DELIVERY DATE, none | **`Logistics has not scheduled the delivery`** | `Not scheduled yet` |
| DELIVER, not done | **`Logistics has not delivered the goods`** | `Not delivered yet` |
| DELIVERY PHOTO, none | **`Logistics has not uploaded the delivery photo`** | `No delivery photo yet` |
| PAYMENT, owing | **`Hold delivery`** over **`Customer has not paid RM {amount}`** over **`Customer must pay by {weekday, date}`** | `RM {amount} unpaid · by {date}` |
| PAYMENT, paid | **`Customer paid in full`** | `Paid` |
| RECEIVING, counting (BUILT 2026-09-28) | **`Warehouse received {n} of {m}`** · **`Latest: {GRN No} · Received: {date}`** · **`{k} damaged or wrong`** (only when k > 0) · complete **`{GRN No} · Received: {date}`** | `{n} of {m} received` · `Not received yet` |
| STOCK (BUILT 2026-09-28) | **`Warehouse has {n} of {m} Units ready`** over **`Carres has not ordered the goods`** (no Purchase Order covers it) or **`Warehouse has not received the goods`** (issued, not received) · whole **`Warehouse has {n} Units ready`** over the Unit IDs | `{n} of {m} Units ready` · `Waiting for purchase` · `Waiting for receiving` |
| STOCK action, only when eligible Ready Stock exists | **`Choose Ready Unit`** · context **`{n} Units in Ready Stock`** · door **`Open Ready Stock →`** | `Create the Units` |
| SUPPLIER dates (BUILT 2026-09-28) | **`PO Delivery Date: {date}`** · **`Expected arrival: {date} · Delayed · {governed reason}`** · **`Expected arrival: {date} · Earlier`** | `Estimated ready: {date}` |
| Gate, goods | **`Warehouse has {n} of {m} Units ready`** · met **`Warehouse has {n} Units ready`** · scoped **`Warehouse has {n} Units ready for this delivery · {m} Units still open`** · **`Customer ordered no goods`** | `Goods not ready ({n} of {m})` · `Goods ready ({n} Units)` · `No goods on this order` |
| Gate, scheduled day | **`Logistics scheduled the delivery`** · **`Logistics has not scheduled the delivery`** | `Scheduled delivery recorded` · `Scheduled delivery not recorded` |
| Gate, money | **`Customer has not paid RM {amount}`** · met **`Customer paid in full`** | `Hold delivery · RM {amount} unpaid` · `Paid` |

**THE `PROPOSED CHANGE` BANNER — owner rulings 2026-09-25 and 2026-09-27 (Jess) · BUILT 2026-09-27.**
Printed above the canvas only while an amendment is `submitted` or `stale`; nothing otherwise. It
says WHO asked, WHAT changes and WHO decides. No dash is printed.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| Line 1 · who asked, who decides | **`{real staff name} asked to change this order on {weekday, date}. {approver name} has not approved it yet.`** The approver is named by Staff & Duties; when it names nobody, **`The approver has not approved it yet.`** | `A change to this order is waiting for approval — submitted …` (retired 2026-09-27) · Pending amendment |
| What changes · up to three rows | **`{field word}: {before} → {after}`** (`Customer Requested Delivery Date: Thu, 24 Sep → Mon, 5 Oct`); an empty side prints **`Not recorded`**; more than three rows end with **`and {n} more`** | announcing a change without saying what changes · a dash on either side of the arrow |
| The door | **`Open the request →`** | View · Details · See change |
| The reading rule | **`The map shows the order as it stands today, not the change.`** | omitting it |
| An out of date request | line 1 becomes **`{real staff name} asked to change this order on {weekday, date}. The order changed after that. {real staff name} must send the request again.`** | Stale · Conflict · `is out of date — submitted` (retired) |

**THE GATE REQUIREMENTS — one plain sentence each, with the count that makes them countable.**

| Requirement | Use exactly | Do NOT use |
|---|---|---|
| Goods partly ready | **`Goods not ready ({n} of {m})`** | Partial · Incomplete · Some ready |
| Goods all ready | **`Goods ready ({n} Units)`** | Ready (alone) |
| Goods ready for a scoped partial trip | **`Goods ready for this delivery ({n} Units in, {m} Units still open)`** | Ready (alone) — a met requirement on partial goods must show its scope |
| No company chosen | **`Logistics not assigned`** (owner ruling 2026-09-24 — one word everywhere) | `No logistics chosen` · `No logistics picked` (both retired) · No carrier · Unassigned · TBC |
| A company is chosen | **`Logistics chosen ({name})`** | Assigned · Booked |
| No scheduled day | **`Scheduled delivery not recorded`** | `Date + slot not confirmed` (retired 2026-09-24) · No booking · Unscheduled · TBC |
| A scheduled day (time optional) | **`Scheduled delivery recorded`** | `Date + slot confirmed` (retired) · Booked |
| Finance is not holding the delivery | **`No Finance hold`** | Money cleared · Paid enough |
| An OPEN Finance exception holds it | **`Hold delivery`** over **`Finance hold · {reason}`** (owner ruling 2026-09-25; Finance removes it) | Payment outstanding · Unpaid · On hold · a derived balance sentence |
| Nobody has priced the order | **`No price yet. Money does not hold this delivery`** | RM 0 · Unpriced · — |
| The agreed day is a Sunday | **`Date falls on a Sunday. Pick another day`** | Invalid date · Not a working day |
| The agreed day is a public holiday | **`Date falls on a public holiday. Pick another day`** | Closed · Holiday · Not available |

**⭐ MONEY IS A GATE REQUIREMENT, ABSOLUTE (owner rulings 2026-08-19 and 2026-09-01 — the
2026-08-16 "money left the gate" decision A is overturned).** The gate's money line shows
**`Paid`** when outstanding = 0, and **`Hold delivery`** over **`RM {amount} unpaid`** while any of it
is owed (owner ruling 2026-09-25; `Money in full` and `still to collect` retired); since 2026-09-01 there is no exception path, so no request sentence exists. **The OPEN
Finance exception stays the SECOND, independent money line**, stated with its reason and its
owner because Finance is the only party that can clear it. The collect ACTION and its amount
live on unchanged in the worklist. `docs/orders/MASTER.md` §8 carries the ruling.

**THE MISSING-FACT PHRASES — primary-school English, never a dash.** A node nobody has reached says
what has not happened yet, in the plainest words available:

| Node | Use exactly | Do NOT use |
|---|---|---|
| No Purchase Order covers this quantity | **`No Purchase Order yet`** | `PO: —` · No PO · Not ordered · Pending |
| The supplier has not confirmed a ready date | **`Ready date not confirmed`** | ETA unknown · TBC · — |
| Nothing has been received against the PO | **`Not received yet`** | Not received · GRN: — · Outstanding |
| Part of the PO arrived | **`{n} of {m} received`** | Partial · {n}/{m} |
| Units are short on the line | **`Warehouse has {n} of {m} Units ready`** + **`Carres has not ordered the goods`** / **`Warehouse has not received the goods`** | `Waiting for purchase` · Units not created yet · No stock · Not allocated |
| No company chosen yet | **`Logistics not assigned`** | `No logistics chosen yet` (retired 2026-09-24) · No carrier · Unassigned |
| Nobody has scheduled a delivery day | **`Not scheduled yet`** | `Date + slot not confirmed` (retired) · Appointment not confirmed · No booking · TBC |
| Not delivered | **`Not delivered yet`** | Pending · Open · In progress |
| No photo on file | **`No photo yet`** (shortened 2026-09-25) | No photo · Missing · — |
| The photo is on file | **`Uploaded by {name}`** + **`Uploaded: {date}`** | Done · Complete |
| A loan item is out | **`{n} {item} on loan to customer`** + **`Collect back on delivery day`** | On loan · Lent · Outstanding loan |
| A loan is still out after delivery | **`Loan not collected back`** | Overdue loan · Not returned |
| A line a Revision removed | **`{item} · Qty {n}`** + **`Cancelled · ({n})`** | Removed · Deleted · Void |
| PAYMENT node, money owed (owner ruling 2026-09-26) | **`Hold delivery`** over **`RM {amount} unpaid · by {weekday, date}`** | `RM {amount} still to collect` (retired 2026-09-26) · Outstanding · Balance |
| PAYMENT node, paid | **`Paid`** | `Paid in full` (retired 2026-09-26) · Settled · Cleared |
| PAYMENT node, an OPEN Finance exception | **`Hold delivery`** over **`Finance hold · {reason}`** | Finance is holding this delivery |
| PAYMENT node, no price | **`No price yet. Money does not hold this delivery`** | RM 0 · Unpriced |
| A DELIVERY lane's plate — a Journey leg | **`Leg {n} · {from} → {to}`** (`Leg 1 · Carres Klang → JB transit warehouse`) | Stage · Hop · Segment |
| A DELIVERY lane's plate — a split trip | **`Trip {n} · {goods, e.g. Sofa, 2 items}`** · a trip with no Delivery Order yet **`Trip {n} · not booked yet`** | Batch · Part · Shipment |
| Leg 2's extra gate requirement | **`Leg 1 arrived at {stop}`** met · **`Leg 1 not arrived yet`** unmet | Leg 1 complete · Transit done |
| DELIVER node, a scope with a Delivery Order | line 1 = Delivery's §8.4 rung through its ONE label function (`Scheduled` · `Waiting for {partner} pickup` · `Collected by {partner}` · `On the way to customer` · `Arrived at {stop}` · `Delivered to customer` · `Failed Delivery` · `Late`); line 2 = `Arrived: {date}` · `Delivered: {date}` · `ETA {time}` · the one reason | a second spelling written on this surface — `Delivered` alone · `In transit` |
| DELIVER node, no Delivery Order yet | **`Not delivered yet`** (dashed future node) | Pending |
| A read failed — Delivery | **`Could not read Delivery for this order.`** / **`This does not mean nothing is arranged.`** + **`Try again →`** | `Logistics not assigned` printed from a thrown read |
| A read failed — Payments | **`Could not read Payments for this order.`** / **`This does not mean the order is unpaid.`** + **`Try again →`** | a balance sentence from a thrown read |
| A read failed — Purchasing | **`Could not read Purchasing for this line.`** / **`This does not mean there is no purchase order.`** + **`Try again →`** | `No Purchase Order yet` from a thrown read |
| SUPPLIER node — the immutable original date (owner ruling 2026-09-26) | **`PO Delivery Date: {weekday, date}`** | `Estimated ready: {date}` (retired on the Route 2026-09-26) · ETA |
| SUPPLIER node — the supplier's newest promise | **`Expected arrival: {weekday, date}`**, then ` · Delayed · {governed reason}` when later than the original, ` · Earlier` when earlier | Latest date · Revised ETA · New date |
| RECEIVING node — partly received, a receipt posted | **`{n} of {m} received`** / **`Latest: {GRN No} · Received: {date}`** | printing the GRN alone as if complete |
| RECEIVING node — damaged or wrong goods in the receipt | **`{k} damaged or wrong`** (only when k > 0) | Rejected · Claim (the claim is the strip's) |
| RECEIVING node — complete | **`{GRN No} · Received: {date}`** | Done · Received (alone) |
| STOCK node — why the Units are short | **`Carres has not ordered the goods`** (no Purchase Order covers it) · **`Warehouse has not received the goods`** (issued, not received) | `Waiting for purchase` · `Waiting for receiving` · Not allocated · No stock |
| STOCK node action — eligible Ready Stock exists for the SKU | **`Choose Ready Unit`**, door **`Open Ready Stock →`** | `Create the Units` (retired 2026-09-26 — Units are minted at PO issue, nobody creates one) · Reserve · Allocate |
| The goods lane's plate | **`Qty {n}`** · **`Qty {n} · {m} on order`** (covered by an issued PO) · **`Qty {n} · {m} to buy`** (no PO covers it) | `{m} to buy from factory` (retired 2026-09-26 — it said *buy* about goods already bought) |
| A read failed — the change requests (the banner) | **`Could not read the change requests for this order.`** + **`Try again →`** | drawing no banner as if none were waiting |

**BANNED on this surface, as everywhere:** `No data` · `No results` · `Not available`. Every empty
state answers three things — what is missing, why, and who does what next.

**RETIRED FROM THE ROUTE 2026-09-26 (owner ruling):** `Create the Units` · `Estimated ready: {date}` ·
`{m} to buy from factory` · `still to collect` · `still outstanding —
collect, or request a payment approval` · `still outstanding — approval waiting for decision` ·
`Money in full` · `COD approved — collect before unloading` · `Payment approval waiting for decision`.
The Delivery Payment Approval door closed on 2026-09-01; no surface invites one.

**THE NODE ACTION LINE USES THE QUEUE WORD, and the queue word is the one this dictionary already
owns.** The node is compact and the fact line above it already names the amount or the document, so
the instruction is the short form and never repeats the party or the number.

| Node | Action line | Where the word comes from |
|---|---|---|
| PURCHASING, no PO | **`Issue PO`** | the action dictionary — the ONE act that creates a Purchase Order |
| PURCHASING, issued but its current version not marked sent | **`Send {PO No} to {Supplier}`** | the Purchasing PO window send line (Purchasing §5.6) |
| SUPPLIER, only while the day-before check is open | **`Ask {Supplier} for the Supplier DO for {PO No}`** | the day-before Work card (Purchasing §5.7); `Confirm ready date` is retired |
| RECEIVING | **`Check in`** | the act on arriving GOODS — **never `Receive`**, which this dictionary bans as a verb |
| STOCK, only when eligible Ready Stock exists | **`Choose Ready Unit`** | the Stock act; `Create the Units` is retired |
| LOGISTICS | **`Assign logistics`** | the action dictionary |
| DELIVERY DATE | **`Confirm delivery date`** | the action dictionary |
| MONEY | **`Collect`** | the action dictionary's queue word; the amount is on the fact line above |
| DELIVER, after a failed run | **`Arrange new delivery date`** | the action dictionary |
| DELIVERY PHOTO | **`Upload delivery photo`** | the action dictionary |
| LOAN | **`Collect the loan item`** | NEW, registered here 2026-08-16 — the generic form of the card's `Collect the loan sofa`, because a loan is not always a sofa |

**🔴 FIXED IN THE SAME PR (2026-08-16):** the shipped Route said **`Receive the goods`** on its
RECEIVING station. `Receive` as a verb has been banned since 2026-07-27 — the act is `Check in` —
and the string reached production because it was written on a surface nobody cross-checked against
this table. It now reads `Check in`.

**A ROUTE DATE ALWAYS CARRIES ITS MEANING.** The label says WHICH fact the day belongs to, and the
day itself is spelled by `fmtDate` under the year rule (`Wed, 12 Aug`). **A bare date never ships.**
The source may contain a full timestamp; the Route prints only the governed date. ISO timestamps
such as `2026-08-12T04:38:44.852046+00:00` never appear to staff. The Sales Order node is evidence
inside the object already open, so it has no circular `Open SO-{n} →` action.

| Fact | Prints |
|---|---|
| The day the order was taken | **`SO Doc Date: {date}`** (owner ruling 2026-09-26 — the Route follows the 2026-09-21 word; `SO Date` retired) |
| The day the customer asked for | **`Customer requested: {date}`** |
| The day the delivery is due | **`Due: {date}`** |
| The day the Purchase Order was issued | **`Issued: {date}`** |
| The Purchase Order's immutable original date (owner ruling 2026-09-26) | **`PO Delivery Date: {date}`** |
| The supplier's newest promise, when it differs (owner ruling 2026-09-26) | **`Expected arrival: {date}`** (` · Delayed · {reason}` / ` · Earlier`) |
| The day the goods arrived | **`Received: {date}`** |
| The agreed delivery day | **`Delivery appointment: {date}`** |
| The booked day, before it happens | **`Scheduled: {date}`** |
| The day it was delivered | **`Delivered: {date}`** |
| The day the photo went on file | **`Uploaded: {date}`** |

**THE EDGE WORDS.** A connector may carry a small grey label, and only these:
**`goods`** · **`(same line)`** · **`delivery`** · **`money`** · **`loan`** ·
**`{item} · Qty {n}`** · **`{n} on order`** · **`{n} to buy`** · **`collect back`**.

**`Logistics`, never `Carrier`** — already this dictionary's word for the delivery module,
restated here because the Route names the party on the delivery side and a second spelling on a new
surface is how a dictionary splits.

### The Sales Order amendment words

**APPROVED / LOCKED — owner approval 2026-09-22.** For the Sales Order object draft only,
`Add item` is the approved catalogue action. This explicit surface exception replaces the generic
`Add line` restriction here; other forms retain `Add line`. `Remove` / `Restore` describe draft
operations; `Cancelled · ({n})` describes approved cancellation. A receiving-state word does not
automatically become a Sales Order state. These words are approved target copy, not build proof.

| Meaning | Use exactly |
|---|---|
| Enter the whole-page Sales Order draft | **Edit** |
| Submit the governed request without changing the effective order | **Submit amendment request** |
| Add a catalogue-backed goods row in the SO object draft | **Add item** |
| Restore a row removed from the unsent SO draft | **Restore** |
| Compare changed values | **Before** / **After** |
| Open a complete historical revision | **View version** |
| Leave historical revision for effective order | **Return to current** |
| Print that revision's own retained document | **Print this version** |
| SO quantity footer, on page and document | **`Qty:`** followed by category quantities (e.g. `Mattress 2 · Accessory 1`) |
| SO services footer, separate from goods quantity | **`Services:`** followed by the actual service names (e.g. `Delivery fee · Stair carry`); billing quantities remain on their service rows |
| A submitted proposal awaiting its authorised decision | **Waiting for management** |
| Impact heading before a decision | **Before approval** |
| Decision field | **Management decision reason** |
| Negative decision | **Reject** |
| Positive decision that atomically creates the next revision | **Approve and apply** |
| Re-propose a complete historical version as a new governed change | **Propose this version again** |
| Stale proposal state/action | **Out of date. Propose again** |
| The customer's recorded basis for a commercial change (0564) | The screen words are governed by § "Customer agreement evidence — screen wording" below and are **PROPOSAL / NOT LAW**. There is no free-text evidence field and no tick box: a governed KIND always names a pointer outside the record. |
| Add a catalogue service to the SO object draft (0564) | **Add service** ⚠️ build wording 2026-09-23, owner confirmation owed |
| The SO `Delivery` field listing the order's services (same rows as Items, no money) | **Services** — the approved services-footer word above, reused |
| In Edit, add a (disposal) service from `Delivery` (the same act as the Items door) | **Add service** — the page's existing action word, reused (its own confirmation is still owed, row above) |

**PROPOSAL / NOT LAW (2026-09-24) — not screen copy.** `Disposal` as the Delivery field name and
`Add disposal` as its action would name the lorry's take-away job more exactly than `Services` /
`Add service`. Recorded here for owner review; until approved, the screen uses the two approved/existing
words above. Falsifier: the owner approves or rejects them.
| A draft line the promotion protects | **Free item. It follows the item it came with** ⚠️ build wording 2026-09-23, owner confirmation owed |
| Contract term field | **Instalment months** |
| Unknown promised date — History translation of a legacy `delivery_date_tbd` event only (owner ruling 2026-09-26: the Edit checkbox is retired; a date changes only into another date) | **Delivery date to be confirmed** |
| A locked goods line's discount cell (owner ruling 2026-09-26) | **`RM 0.00`** — never `—` |
| Empty immutable-version view | **No revisions recorded** |
| Empty event-ledger view | **No history recorded** |
| Those two views while the read is IN FLIGHT | **`Opening the revisions`** · **`Opening the history`** |
| Those two views when the read FAILED | **`These revisions could not be opened`** · **`This history could not be opened`**, with `Try again` |

⭐ **AN EMPTY SENTENCE MAY NEVER DOUBLE AS A FAILURE SENTENCE (2026-08-28).** The two rows above
exist because the ledger had neither a loading state nor an error state, so a 403, a 500 or an
expired token fell straight through to `No revisions recorded` — **a permission refusal rendering
as a factual claim about the order.** `No revisions recorded` says Carres looked and found none;
only a screen that actually got an answer may say it. The same rule binds every empty state in
this document: if a surface can fail, its empty word is not allowed to describe the failure.
| The drawer panel listing who to ring, one row per outside party | **Calls** | Chase Now · Actions · Follow-ups · Contacts — `Actions` is the ROW's open-action list and one word may not head two blocks (Jess 2026-07-28, PR #487); the panel's own empty state has read `0 calls to make · everything on track.` since C1, so the title is that sentence's noun, not a new word |

## The Purchase Order lifecycle words — CANONICAL HOME (Loo, 2026-07-29 · frozen by P6)

**Every Purchasing word lives here. No other file may redefine one; they reference this
section.** `docs/purchasing/MASTER.md` owns what the actions DO,
`docs/purchasing/MASTER.md` owns where the facts sit — neither respells a word.

**A Purchase Order and a customer order are different subjects, but neither uses a vague visible
`Open` status.** A numbered PO without a current-version sending confirmation shows `Sending not confirmed`; it is not called `Draft`, `Prepared` or `Pending`.

**Action ≠ Status. They may never be mixed.** An action is something a person does and it
LEAVES when its outcome is recorded. A status is what the PO currently is.

### Operation facts and current sending labels

| # | Label | Means |
|---|---|---|
| 1 | **`Waiting for goods from supplier`** | current-version sending is recorded and goods remain pending |
| 2 | **`In Production`** | supplier fulfilment is underway |
| 3 | **`Receiving`** | physical goods receipt has started |
| 4 | **`Completed`** | the PO is fully received and no remaining purchasing action exists |
| 5 | **`Cancelled`** | the PO will no longer be fulfilled |

**`Open` is never a visible Purchase Order status.** Register groups are
`Confirm PO sent to supplier`, `Waiting for goods from supplier`, `Completed`, `Cancelled`.
These revised labels are BUILT 2026-09-17 (SLICE 1) · authenticated walk OWED (approved Jess, 2026-09-17). Existing internal state keys
are not renamed merely to change display copy. There is no `Acknowledged` state; a sending
confirmation does not prove supplier receipt, reading or acceptance.

**Supplier Status is a SEPARATE axis** — what the factory and the logistics company report.
It is never merged into the five above, and it is not Purchasing's to redefine: two external
roles run their whole lifecycle on it.

### The Purchasing nouns and facts

| Concept | Canonical word | Do NOT use |
|---|---|---|
| Demand somebody has consciously reviewed and delayed | region **`Purchasing on Hold`** · row fact **`On hold until {date}`**, carrying **Held by** · **Reason** · **Held time** · **Resume date** | Snoozed · Paused · Excluded · Hidden · Pending |
| An item whose supplier cannot be worked out | **`Supplier not assigned`** — a FACT, under Missing Configuration. Supporting line: `Assign a supplier before this item can enter the purchasing plan.` | Orphan · Unknown supplier · Invalid SKU · Supplier error |

### Purchase Orders detail quantities and Register version evidence

**The Register has NO `Work` column.** A Register lists documents and authoritative facts; actions
live in My Work, Team Work, the Purchase Order detail and Order Route (the shared UI law in
`docs/ui/MASTER.md`). No register cell carries an action sentence, an owner avatar, an owner name
or a duty holder. A cell's second line is supporting EVIDENCE only (`PO V1` / `WhatsApp · Thu, 4
Sep`), never an instruction (`PO V1` / `Send the new version to supplier` is banned as a cell).

| Fact | Canonical word | Do NOT use |
|---|---|---|
| Total quantity on the current PO | **`Order Qty`** | Ordered (as this column) · Qty |
| Correct and accepted quantity posted through Receiving | **`Received Qty`** | Received (bare) |
| Order Qty − Received Qty − effective Cancelled Qty — pieces, never money | **`Pending Delivery Qty`** | Open Balance · Open · Outstanding |
| The current official document version on the PO register (owner 2026-10-01; approved target, not built) | **`PO Version`**, valued `PO-YYMMDD-RRRR-V{n}` for dated POs, e.g. `PO-260903-4389-V1` (two-digit year; stored identities unchanged); no intervening spaces; sending evidence remains a separate supporting line | PO V1 · spaced number/version · parenthesised register version · Current Version · PDF Version 1 |
| Current version sending evidence, inside PO Version on the listing | **`PO sent to supplier · {channel} · {date}`** / **`Sending not confirmed`** | Supplier Has · No current PDF |

The three quantity words above remain in PO detail and receiving progress, not PO listing columns
or its footer. Damaged, wrong and extra goods never reduce `Pending Delivery Qty`.

The structured work sentences survive unchanged where actions live — My Work, Team Work, the PO
detail's work card and Order Route:

| Fact (line 1) | Action (line 2, with structured owner avatar) |
|---|---|
| `The PO PDF has not been sent` | `Send {PO No}({n}) to {supplier}` (owner 2026-09-25 send line; `Issue the purchase order to {supplier}` retired 2026-09-29, the PO was already issued) |
| `Confirm tomorrow's supplier delivery` | `Ask {supplier} for the Supplier DO or confirmation for {date}` |
| `The supplier delivery date passed on {weekday, date}` | `Ask {supplier} when the goods will arrive` |
| `The balance delivery date is missing` | `Ask {supplier} for the balance delivery date` |
| `{PO No}({n}) has not been sent` | `Send {PO No}({n}) to {supplier}` |

The PO page (2026-09-29, Purchasing §9.3 composition) prints these lines in its `Current action` block, with `Issue current PDF` as its one primary button; with nothing due it reads `Nothing to do until {date}`, or `Nothing to do now` when no date is recorded. Its facts are `Supplier` · `Supplier Deliver To` · `PO Doc Date` · `PO Delivery Date` · `Sent`; its last block is `Document`; its header menu is `Edit` → `Revise quantity or Deliver To`.
| `Supplier changed the price` | `Ask the commercial approver to check the new price` |

The avatar is metadata, not part of the sentence. The PO and supplier are not repeated where their
columns already identify them. Completion comes from the named authoritative fact; there is no
manual `Done` tick.
### Why a purchase order was refused — CANONICAL HOME (CARD-2026-08-22-purchasing-02, 2026-08-24)

Every refusal on the Purchasing buying journey uses the portal two-line shape — LINE 1 the FACT,
LINE 2 the ACT with its object, who is asked and what completes it — and there is exactly ONE place
the words live: `packages/shared/src/purchasing-refusals.ts`. The API sends both lines, both surfaces
render both, and a refusal raised in SQL is translated into them rather than shown raw. Written three
times the same refusal becomes three sentences, and the operator learns that the message is
unreliable rather than that the document is blocked.

The load-bearing ones, verbatim:

| Refused because | Line 1 · the fact | Line 2 · the act |
|---|---|---|
| The caller is not active Operation staff (0627, owner ruling 2026-09-29) | `Only Operation staff may issue a purchase order.` | `Ask {name} to issue this purchase order.` |
| No duty holder is set for the month | `Nobody holds PO duty this month.` | `Ask management to set this month's PO duty holder.` |
| Catalog's price moved since the review | `{sku} costs a different price now.` | `Go back to buying and check the new price before you issue.` |
| Nobody checked the price of a line | `{sku} has no checked transaction cost.` | `Check the cost of {sku} on this page, then issue again.` |
| An exception has no manager's approval | `Nobody approved this price for {sku}.` | `Ask a manager to approve the price of {sku} for {supplier}.` |
| Catalog holds no price at all | `{sku} has no transaction cost.` | `Set the cost of {sku} in Catalog.` |
| A manager would approve their own exception | `You cannot approve a price you will use yourself.` | `Ask another manager to approve this price.` |
| The Deliver To split does not add up | `You arranged {n} units and must buy {m}.` | `Change the Deliver To split so the units add up, then issue again.` |
| A matched set was split across two places | `A sofa set cannot go to two places.` | `Send the whole set to one place, then issue again.` |
| The document on screen is out of date | `The purchase orders on screen are out of date.` | `Go back to buying, then open Review Purchase Orders again.` |
| The purchase order changed after rendering | `{po} changed after you opened it.` | `Open the new PDF, send it, then record it as sent.` |
| The day's number pool is exhausted | `Today has no purchase order number left.` | `Tell IT today. Issue this purchase order tomorrow.` |

Rules that bind every line, and are proved by test rather than reviewed:

- **Banned outright**, here as everywhere (one ruled exception: the Payment Monitor's rail FILTER
  `Needs attention`, owner ruling 2026-09-12 — a filter that gathers every row carrying a
  non-`Wait` action, never a state word on a row): `Needs attention` · `Next action` · `Something went
  wrong` · `Pending` · `Waiting` · `Priority` · a bare `Follow up` · `Invalid` · `Failed to`.
- **Fourteen words maximum per line**, and each line ends as a sentence.
- A refusal **names the SKU, supplier, document or destination** it is about whenever the server
  knows it; where it does not, a plain noun stands in — never an empty gap.
- An unrecognised code still names an act: `The Portal refused this purchase order.` /
  `Nothing was created. Tell IT the message on screen.` A message with no act is the defect the
  file exists to remove.
- **Nothing is created when a refusal fires.** The batch is atomic, so the operator stays where they
  were with the selection intact.

### Purchasing report words — central Reports and Register exports

Purchasing has no `Report` sidebar page or module tab. Central `Reports` and Register export may
use the exact measure words `POs`, `Ordered`, `Received`, `Outstanding` and `Total`. They
may also show Supplier, Category and exact date filters. There is no generic `Status` facet.

Operations reports contain quantity, Unit, supplier-performance and work facts. Supplier cost,
invoice, credit, settlement and payment amounts belong to Finance. An export is a snapshot, not a
second editable truth.

**Outbound channel is evidence, not a lifecycle status.** WhatsApp and Email may vary by supplier.
The recorded-send condition is complete only when staff confirm sending the current PDF version and the Portal records
recipient, channel, actor and time. Opening WhatsApp/email is not proof. Supplier silence does not
create an `Acknowledged` state.

**The eight terminology slots that stood open from 2026-07-29 are CLOSED by this section.**
Every word above is ruled. No terminology placeholder is left in Purchasing, and a chat that finds
one has found a document that was missed.

### Document line report words — central Reports (PROPOSED, awaits Jess's review)

Three `Reports` rows, one row per document line, read from each Register's own read (Houzs
detail-listing port, row 15): **`Sales order lines`** · **`Delivery order lines`** ·
**`Sales invoice lines`**. Columns reuse governed words: `Proceed date` / `DO date` /
`Invoice date` · `SO no.` / `DO No` / `Invoice No` · `SO no.` · `Customer` · `Item` · `Qty` ·
`Unit price` · `Amount` (no money on Delivery order lines). Each add-on is its own line after the goods,
`Item` = the add-on's catalog name. Footer: `{shown} of {total} lines ·`
then the exclusion: `Rentals are not listed.` · `Cancelled delivery orders are not listed.` ·
`Only issued sales invoices are listed.` Empty: `No lines yet.` + the same exclusion.
Sales invoice lines add **`Lines from`**: `Invoice` (the invoice's own line, frozen at issue) or
`Sales order today` (the invoice froze no lines, so the order's live line stands in).

## ⭐ THE YEAR RULE — owner ruling 2026-08-15 (Chai), portal-wide

**`Wed, 12 Aug`. The year appears only when it is not the current year.**

```
Wed, 12 Aug        a date in the year the operator is living in
Fri, 15 Jan 27     a date that is not — and now the year IS the news
```

**One formatter, ERP-wide.** `fmtDate()` in `@/lib/fmt-date` — Register columns, object dates,
Order Route, Activity, Calendar day headers and chips, Work rows, every one of them. There is no
second date formatter and no page may compose one.

**Why the year goes.** Nine dates in ten on an operational screen are this year. A `26` repeated
down a column answers nothing and costs width in the one column that has none to spare — and
because it is always there, it stops being read. **Dropping it turns the year into a signal:**
the moment `27` appears, it is carrying the whole meaning, and the operator sees it.

**Why the WEEKDAY never goes.** The no-relative-date-words rule above means an operator reads
the day off the date itself. `12 Aug` does not say whether the truck moves on a working day;
`Wed, 12 Aug` does. The year is context the reader already has; the weekday is not.

**THE ONE EXCEPTION: a PRINTED DOCUMENT always carries its year** — `fmtDate(iso, { year:
"always" })`. A screen is read today, so "this year" is a fact the reader is holding. A service
note or a receipt is printed, filed and re-read in a later year by a customer or a technician
who is holding nothing, and `Request Date: Wed, 12 Aug` has lost a fact the document exists to
carry. **It is an option ON the one formatter, never a second formatter.**

**The compact spelling is the ruled date LESS ITS WEEKDAY, not a second rule.** `fmtDateShort()`
prints `12 Aug` / `15 Jan 27` for a date inside a sentence — `received 12 Aug`, `due 12 Aug` —
where the sentence already says what the day is for. It reads the year off the SAME predicate
`fmtDate` does, so the two can never disagree about a day. A date COLUMN always uses `fmtDate`.

**`fmtMonth()` is untouched: `Jul 2026`.** It names a PERIOD in a switcher, where two adjacent
entries may sit either side of a year boundary and the year is what tells them apart.

**A BUSINESS ENGINE SPELLS NO DATES — it hands its caller DAYS and no words.** This is the same
rule the `dayWord()` deletion established, and it caught a fifth spelling: `workDayLabel` in
`packages/shared` fed the Work rows and Work day headings through `toLocaleDateString` (banned
above), dropped the comma so a Work row and a Register cell named one day two ways, and printed
NO year ever — indistinguishable from this rule until the work is due in another year, at which
point the heading hid the one fact that made it urgent. It is deleted, with `WorkItem.dueLabel`
and `WorkDayGroup.label`. A `WorkDayGroup` now carries `dayIso`, and the screen spells it.

**Enforcement is structural.** The year is decided in ONE predicate that every spelling in the
module calls, `fmtDayChip` is deleted, and the three page-local no-year formatters built by
string surgery on top of these — `railDayLabel` in To Order and Purchase Orders, `dayMon` in the
Order Detail drawer — are deleted with it. `work-engine.test.ts` asserts the engine exports no
label function and its items carry no label field. They were regexing off a year the formatter should
never have printed; the compensation is now the rule. `fmt-date.test.ts` pins the clock and
asserts the module exports exactly three functions, so a fourth spelling cannot be added quietly.

**A test may never hard-code a dated spelling.** "This year" moves. An expectation written as
`"Wed, 12 Aug 26"` asserts the wrong thing for half of every year and starts failing on 1
January with nothing deployed. Build the expected string with `fmtDate()`, or pin the clock.

## ⭐ CUSTOMER NAME — CAPITALIZE UP ONLY — owner ruling 2026-08-15 (Chai)

**Raise a word's first letter. Never lower a letter that is already raised.**

```
jimmy          →  Jimmy
mei emi        →  Mei Emi
KJ NG          →  KJ NG            ← initials survive
LIM KUAN YANG  →  LIM KUAN YANG    ← unchanged
```

**Why one-directional.** A title-caser that lowercases the tail is guessing that the capital was
an accident. On a Malaysian customer list that guess is wrong often enough to be a defect: `KJ`,
`TCF`, `AL` and the `Sdn Bhd` company forms are initials and acronyms, and `Kj Ng` is not the
reader's name. **Raising a letter can only ever fix a name typed in a hurry; lowering one can
destroy a name that was typed correctly.** So the rule only moves in the safe direction.

**Display only. The record keeps exactly what was typed.** This never runs on write, never
reaches an import, and no migration normalises the column. It is a lens, not a correction —
which is also why it must have ONE home: a name shown three ways on three screens reads as three
customers. `displayCustomerName()` in `@/lib/customer-name`, and no page-local copy. The one
that existed — `properCase` in To Order — had the WRONG rule and is deleted.

**Where it applies — EVERY surface that names a customer, owner ruling 2026-08-15.** The
Register's Customer column and its search, filter and export · the object header and CUSTOMER
card · Payments · Order Route · Activity · Work rows · the Quick Rail's Team, Calendar and Work
peeks · the Delivery workspace · **the WhatsApp greeting** · **every PDF document**.

**The WhatsApp greeting obeys the same rule.** `titleCaseName()` used to soften `LEE WEI YANG`
into `Lee Wei Yang` for politeness. The owner ruled it out, because the same guess that softens
a shouted name also turns `KJ NG` into `Kj Ng` — **and a message addressed to `Kj` is addressed
to nobody.** The function is DELETED rather than re-pointed at the shared helper: a second name
for one rule is how two rules come back. `salutationOf()` calls `displayCustomerName`, and the
preferred-name field still wins over both.

**A PDF prints what the screen prints,** and the helper is applied **in the TEMPLATE, not in the
payload each caller assembles.** That placement is the rule, not an implementation detail: there
are many doors into a document — the workspace, Payments, a regenerated historical PDF — and a
rule applied at each door is a rule that one new door will miss. Applied at the render, every
door and every later regeneration passes through it. A document whose casing disagrees with the
register it was raised from reads as a different customer.

**The ONE place it does not apply, and the boundary is deliberate: an EDIT field.** An input
stays on the raw stored value, because a cased field writes its casing back to the record on
save — which is the one thing this rule forbids. Display-only means display-only.

**Enforcement is structural.** `wa-templates.test.ts` asserts the module exports no second
casing entry point. `pdf/customer-name-display.test.ts` scans every `*-template.tsx` source —
not a render, because a render test only sees the branches its fixture reaches, and a signature
caption is exactly the branch a fixture forgets — and fails if any customer name reaches a
render unwrapped.

## ⭐ NO RELATIVE DATE WORDS — owner ruling 2026-08-15, portal-wide

**A date on screen names its actual day. `Today` and `Tomorrow` are not dates.**

The ban already existed in three places — the delivery word table, the rail day-row rule and
the 2026-08-14 delivery execution words. Each carved out its own exception, and the exceptions
were where the words survived. **The owner generalised the rule and deleted the carve-outs.**

| Where | Print | Never |
|---|---|---|
| A day heading / schedule group | **`Sat, 15 Aug`** (`fmtDate`) | `TODAY · 15 AUG 26` · `Today` · `Tomorrow` |
| A day CHIP | **`Sat, 15 Aug`** (`fmtDate` — the same string) | `Today` · `Tomorrow` |
| A range that spans days | **`This week`** | `Next 7 days` · `Week view` · `Upcoming` |
| A plan day that IS today (Payment Monitor rail, owner ruling 2026-09-16) | **`Tue, 15 Sep`** with the marker **`Today`** beside it — the date is always printed; the marker never replaces it and never lands on a weekend, a holiday or another day | `Today` alone |

**The chip row used to name a second formatter, and no longer can.** `fmtDayChip` existed
because a ~100px chip could not afford the year; THE YEAR RULE below drops the year from every
current-year date, so the chip's spelling and the portal's spelling became one string and the
second function is DELETED. A single-day chip also lost its hover: the full ruled date is now on
the chip's face, and a tooltip that repeats — or says less than — the thing it explains is a
defect, not a courtesy. A SPAN chip keeps its hover, because `This week` names no date.

**Why it is not a style preference.** A relative word is true only on the day it is read. It
rots in a screenshot, it re-sorts itself overnight, and an operator reading `Tomorrow` on a
chip at 00:05 is reading a lie about the day the truck moves. **`This week` survives because it
is a SPAN, not a day** — no date can spell it, and it stays true for its whole range.

**THE ONE EXCEPTION, and it is a different fact: a HISTORY group.** `Today · Yesterday ·
Earlier` remain the ruled headings for an append-only history (`ui/MASTER.md` §6.4 ⑦), because
a history group is *recomputed live over the past* — an event correctly moves from `Today` to
`Yesterday` as time passes, and the grouping never claims a specific day. A FUTURE date labelled
`Tomorrow` is a claim about one day, and that is what this rule bans. **Do not "fix" the history
headings, and do not cite them as licence for a relative future date.**

**Enforcement is structural, not vigilance.** `dayWord()` — the shared helper whose only product
was `Today` / `Tomorrow` — is DELETED, and `DeliveryRange` no longer carries a `label` field.
A range hands its caller DAYS and no word, so there is nothing left for a screen to print.

## The delivery calendar words (T10, locked with Jess 2026-07-27)

A calendar day answers ONE question: **which trucks move that day.** A day is
therefore filled by the BOOKING, never by the date we promised the customer —
those two dates diverge the moment anything is rescheduled, which is why D1
split them.

| Concept | Canonical word | Do NOT use |
|---|---|---|
| The three calendar views | **`Sat, 15 Aug` · `Sun, 16 Aug` · `This week`** — the two single-day views name their day (owner, 2026-08-15; this row read `Today · Tomorrow · This week` until then) | `Today` · `Tomorrow` · Next 7 days · Week view · Upcoming |
| The arranged delivery date | **Scheduled** (+ the time when recorded, e.g. `12pm–3pm`) — owner ruling 2026-09-24 | Booked · Locked · Confirmed (retired for this fact) |
| Only logistics have named this date | **Logistics' date** | Provisional · Tentative · ETA · Pencilled in · Carrier's date |
| Promised on this day, no booking yet | **Promised this day, no date yet** | Unscheduled · Not booked · Unbooked · Pending · anything with "needs" |
| No logistics company yet | **Logistics not assigned** | `No logistics picked` (retired 2026-09-24) · Unassigned · TBD · No carrier · — |
| Nothing booked on a day | **No deliveries booked this day.** | Empty · Free · Nothing |

- **"This week" means the REST of this week** — today through Saturday. Sunday
  is never in a delivery range: it is refused for every logistics company.
- A promised-but-unbooked order is never COUNTED as a delivery. It is listed
  under its own heading with the call that fixes it
  (`Call {customer}` over `Book the delivery date`), so a day never reads as empty when
  work is sitting on it, and never reads as booked when nothing is.
- Confirmed is the ONLY green on the calendar, exactly as in the Orders list's
  Delivery column (T1). The logistics company's own date is amber, always.

## The delivery window words (locked with Jess 2026-07-27)

**How long a delivery takes depends on the building**, and the POS already asks: the
customer step carries a building type (`Landed · Condo · Apartment · Office · Retail ·
Other`), stored in `entry_data.fields.building_type`. Today **nothing reads it** — it is
printed in the drawer and no rule uses it.

| Building type | The window | Why |
|---|---|---|
| `Landed` · `Retail` | **Full-day delivery** | the truck drives up to the door |
| `Condo` · `Apartment` · `Office` | **Half-day delivery** | the lift must be booked and the driver must report in |
| `Other` / not filled | **Full-day delivery**, and the booking is refused until it is filled | see the ruling below — the refusal STANDS |

**Building type is MANDATORY at go-live, and the blanks are not a reason to soften it**
(Loo, 2026-07-28). Measured live 2026-07-28, and the split matters:

```
37 AutoCount import rows   37 blank   0 filled   ← test data, gone at go-live
19 portal orders            3 blank  16 filled   ← the POS does NOT require the field TODAY
```

Those **3** are the real finding, not the 37. They are portal orders, and they are blank
because the POS writes the field only when it is non-empty — so "mandatory" is a change the
POS still has to make, not a state it is already in. The 37 disappear by themselves when the
database starts clean.

**Therefore the rule is not softened to fit them.** "No building type → no booking" stands as
written. This is CLAUDE.md's standing law made concrete: *test data is evidence about whether
CODE WORKS, never a reason to change what the business does.* A chat that meets those 40
blanks must not propose a default, a grandfather clause or a "legacy" branch — it must check
whether the row is an import, and the answer is that all 40 are.

Fixed phrasings — reuse, never invent a variant:

- The fact: `Half-day delivery · condominium` · `Full-day delivery`
- The refusal: `Fill in the building type first. A condominium can only take a
  half-day delivery.`

**Never** write "access restrictions", "site constraints", "delivery window policy" or
"lift booking required" on screen. Say what the building is and how long the truck has.

## The Delivery Order DOCUMENT words (blueprint card, owner ruling 2026-08-16)

The Delivery listing and the DO object page speak these words and no others. The status set is
the document's own lifecycle — registered here and in
`STATUS-STANDARD.md`; the ONE arithmetic is `deliveryOrderStatusOf` in `packages/shared`.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The sidebar door / one workspace | **Delivery** | Delivery Work · Delivery Orders · DOs · Dispatch |
| A fresh document, no run yet | **Created** | New · Open · Pending |
| Goods received by logistics, not yet resulted (derived from the §4 chain's `Received by logistics` fact, 0363 — never from the calendar) | **Out for delivery** | In transit · Dispatched · On the way |
| The trip completed | **Delivered** | Done · Complete · Closed |
| The trip did not complete | **`Failed Delivery`** or **`Partially Delivered`** on line 1 + its ONE reason from the T4 Reason Library on line 2 (owner ruling 2026-09-25; the umbrella `Delivery exception` is retired) | Delivery exception · Failed · Problem · a second word list |
| A voided document | **Cancelled** + `Order cancelled` / `Rescheduled` | Deleted · Void · Removed |
| No date on the document | **No delivery date yet** | — · TBC · N/A |
| The register's empty state | **`No delivery orders yet.`** over **`The system issues one when goods, logistics, date and money are ready.`** (owner ruling 2026-09-25) | No data · No results · the 2026-08-16 long sentence |
| An order's row before the document exists (drawer / detail) | **No delivery order yet — the system issues it when the goods, logistics and date are ready** | — · Not issued · a button |
| The reprint promise (Print hover) | **Reprint carries the same number** | Duplicate · Copy |

The T4 Reason Library gained the card's four remaining exception reasons —
`Goods damaged` · `Wrong goods` · `Delivery photo missing` · `Loan not collected back` — in the
library itself (`delivery-reasons.ts`), never as a second list. **No Release, Approve or Issue
button exists anywhere on this surface**: the SYSTEM issues the document
(`orders/MASTER.md` §8).

## The Delivery module words (CARD-2026-09-04-delivery-01 — overwrites the 2026-08-24 one-word ruling)

~~The Delivery module carries TWO navigation destinations under the module word **Delivery**:
**Monitor** (`?tab=delivery`) and **Delivery Orders** (the formal-document register).~~ OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): the
Delivery module carries **Monitor**, **Delivery Orders** and the four Carres-lorry pages **Fleet Day**,
**Live Map**, **Lorry Capacity** and **Crew Leave**, and (0725, the same decision) **Fleet**, **Fleet
Health**, **Delivery Zones** and **Rate Cards** (see "Carres lorries words" below). The DO
object page is a door on a number, never navigation. **The Edit Delivery page is retired (owner
ruling 2026-09-13)**: every arrangement write lives inside the Monitor row's expanded panels.
`Delivery Work` remains banned; a formal DO remains a Delivery Order and its number remains a
door.

| Concept | Canonical word | Do NOT use |
|---|---|---|
| The module | **Delivery** | Delivery Work · Deliveries |
| The daily delivery page and its sidebar child | **Monitor** | Schedule · Board · Overview · Dashboard |
| The register page and its sidebar child | **Delivery Orders** | DO list · Documents |
| No confirmed operational date | **No confirmed date** | Unscheduled · Pending · No ETA |
| Confirmed date is behind today with no result | **Late** as the one-word Delivery Status and rail word; the Monitor queue reads **Delivery date passed** (owner time-word ruling 12 Oct 2026) | Overdue · Missed · a bare Date passed · Late delivery |
| Calendar product receipt evidence (2026-09-14) | **Received Qty**; unknown **Receipt not verified**. Details: **Receipt for this product line. Delivery and current location are separate.** These refer to explicitly bound stock records, not SKU-pooled availability or payment release. | assuming an unbound or missing row means not received |
| No formal DO exists yet | **DO** in the Monitor DO No cell (owner correction 2026-09-14), muted and non-interactive; tooltip and accessible name **No delivery order yet**. Detail explanations keep the full absence wording. | Not issued · Create DO · Issue DO |
| Compact calendar card's doors (owner ruling 2026-09-25) | the **DO number** at the top of the card is the door to the Delivery Order — no footer button; a card without a DO carries one footer link **`See delivery details`**, which reveals and expands the Monitor row | Open DO · Edit Delivery · Show delivery brief · any `Open …` label on an act |
| Open the formal document | the actual **DO number** | View DO · Details |

A Monitor card carries the arrangement facts, DO number and Delivery Status in one place. This
does not merge their authority: Delivery arrangement remains editable operational truth (edited
inside the Monitor row's expanded panels, never on the calendar card) and the issued DO remains a
formal historical document.

**New Delivery Order words — Weisiang's decision (Mr Lim, WhatsApp 2026-10-22, relayed by YH
2026-10-23); Jess was not part of it.** Office staff may open a Delivery Order from a Sales
Order's lines, the Houzs way. This overturns the earlier ban on a `New DO` control (Delivery
MASTER §3, §15). `Issue`, `Release` and `Approve` stay banned.

| String | Where it appears |
|---|---|
| `New Delivery Order` | the Delivery Orders register's toolbar button and the dialog title |
| `Pick a Sales Order and the goods to deliver.` | the dialog's one sentence |
| `SO No` · `Find` | the dialog's Sales Order field and its button |
| `Bed set` · `Sofa` | one tick per delivery group still free to ship (the existing group words) |
| `{item} · Qty {n}` | each Sales Order line under its group |
| `Other items` over `Go with the whole order, when every group is ticked.` | accessories, offered only while no DO is live |
| `Everything on this Sales Order is already on a Delivery Order.` | nothing left to ship |
| `This order travels on a Delivery Journey. Each leg issues its own Delivery Order.` | a Journey order |
| `Sales Order not found.` | an SO No that matches nothing |
| `Cancel` · `Create Delivery Order` | the footer |
| `{DO No} created` | the toast after create |

**Monitor + Delivery Orders register words — owner UI correction 2026-09-06.** The correction
ruled these strings (the 2026-09-04 `NEEDS CHECKING` / `DELIVERY SCHEDULE` proposals are
RETIRED — the rail is ONE `WORK TO DO` group):

| String | Where it appears | Status |
|---|---|---|
| `Monitor` | the page title and sidebar child | **RULED 2026-09-06** (carried in the correction's own wording) |
| `WORK TO DO` | Monitor's one work group, and the Delivery Orders register's queue group — the same word Purchasing's rail already governs | **RULED 2026-09-06** |
| `Day` · `Week` · `Month` | Monitor's calendar-view control in the page toolbar; `Week` is the desktop default | **RULED 2026-09-07** |
| `All delivery work` | the WORK TO DO row listing every open scope — the unfiltered selectable listing | **RULED 2026-09-06** (month-calendar correction) |
| `STATE` · `LOGISTICS` | Monitor's second and third rail groups. The State dropdown offers **All states**; the Logistics dropdown offers **All** under its visible **LOGISTICS** heading. Each clears only that filter. | `REGION` · `LOGISTICS PARTNER` · `All partners` |
| `Deliveries {n}` · `Exceptions {n}` · `Logistics not assigned {n}` | the Month view's compact cell lines, label then count (the rail row grammar); `Exceptions` = the Late + Failed Delivery + Upload delivery proof rows of that date; zero lines are omitted | **RULED 2026-09-07** (`Unassigned` stays banned — the third line reuses `Logistics not assigned`) |
| `{n} deliveries` / `{n} of {m} deliveries` · `No deliveries` · `No matching deliveries.` | Monitor's work-list footer and empty states; `1 delivery` / `{n} deliveries` on the Assign logistics door | **RULED 2026-09-07** (`delivery scope(s)` RETIRED from every employee surface) |
| `Calendar view` | the Day · Week · Month control's accessible name only | **RULED 2026-09-07** |
| `Previous month` · `Next month` | the rail month calendar's arrow labels (the month itself prints locale-aware, e.g. `SEPTEMBER 2026`), and the toolbar arrows while `Month` shows (`Sep 2026` in the one month spelling) | **RULED 2026-09-06** (month-calendar correction) |
| `No deliveries` | one individually empty calendar day (the long T10 sentence is retired on Monitor) | **RULED 2026-09-06** |
| `No delivery scheduled this week.` · `No delivery scheduled on {day}.` · `No delivery scheduled this month.` | the ONE spanning state of a fully empty visible range | **RULED 2026-09-25** (replaces `No deliveries are scheduled from {first} to {last}.`), **BUILT 2026-10-05** |
| `{n} orders still need a delivery date.` / `1 order still needs a delivery date.` | under the spanning state, from the REAL count only; the sentence is the link (blue) to the `Get delivery date` queue — no `Open …` button | **RULED 2026-09-25** (replaces `{n} deliveries need a confirmed date.` and `Open No confirmed date`), **BUILT 2026-10-05** |
| `Get delivery date` | Monitor's WORK TO DO queue for scopes with a company but no Scheduled delivery | **RULED 2026-09-25** (replaces `Call customer`), **BUILT 2026-10-05**; `?view=call_customer`, `?view=no_confirmed_date` and `?view=get_delivery_date` all open it |
| `Clear filters` | the combined active-filter summary above the work list | **RULED 2026-09-06** |
| `{N} selected` · `{N} delivery orders selected` | the Monitor and Delivery Orders selection toolbars respectively | **RULED 2026-09-07** |
| `Print {N} delivery orders` | the register's selection output | **RULED 2026-09-06** |
| `Record delivery result` · `Upload delivery photo` · `Upload signed DO` · `Check delivery proof` | the register's WORK TO DO queues. `Check delivery proof` joined on 2026-09-13 with the §6.1 proof-review record (0489): a delivered or partially delivered result whose newest file no review has judged | **RULED 2026-09-06**, fourth queue **BUILT 2026-09-13** |
| `Proof Accepted` · `More Proof Required` · `Proof Rejected` | Operation's three review acts on the DO object's `Evidence` section (`delivery/MASTER.md` §6.1); the latter two require a `Reason`. The same three words print the review state and its history line (`{word} · {reason} · {date} · {reviewer}`), the Monitor status second line (`Proof Rejected · {reason}`) and the History entry | **RULED 2026-09-13** |
| `Evidence` | the DO object's §9 section: every file bound to the delivery it proves, the signed paper, the proof review. It replaces the pre-ruling `Delivery photo` and `Signature / proof` panels | **RULED 2026-09-13** |
| `Proof review` · `Not reviewed yet` · `Save review` · `Reason` | the Evidence section's review block: its heading, its absence, its one save word, its reason field | **RULED 2026-09-13** |
| `Upload signed DO` (button) · `Save signed DO` · `Signed DO file` · `Received & signed by` | the in-panel attach form on a delivered or partially delivered document; the file is filed against the latest attempt and re-records nothing (`Delivery Order` stays the paper's full name in prose and on the document; owner ruling 2026-09-25 shortens the act) | **RULED 2026-09-13**, shortened **2026-09-25** |
| `No files from this delivery yet` · `No delivery result yet.` | the Evidence section's two absences (the second shortened 2026-09-25) | **RULED 2026-09-13** |
| `Proof review saved` · `Signed Delivery Order saved` | the two toasts | **RULED 2026-09-13** |
| `Route` | the DO object's Delivery details fact on a Journey leg's document — `Klang WH → JB transit`, never a `Leg` word | **RULED 2026-09-13** (Card 14) |
| `Arrived` · `Record arrival` · `Arrival recorded` | an INTERMEDIATE Journey leg's result chooser word, its one save word and its toast — the goods reached the named warehouse, the customer leg still owes its result | **RULED 2026-09-13** (Card 14) |
| `Return to Warehouse for checking` · `Release the reservation` | the two actions for a Unit that did not reach the customer (the retired `Hold for Inspection` / `Return to Available`); the first plans the Inbound arrival, the second is the commercial release | **RULED 2026-09-13** (Card 14) |
| `Failed Delivery return` · `DO No` | the Inbound arrival kind of goods coming back from a failed visit, and its Document word when the source is the Delivery Order the goods went out on | **RULED 2026-09-13** (Card 14) |
| `Delivery Returns` · `New Delivery Return` · `Return No` · `DO No` · `SO No` · `Customer` · `Units` · `Site` · `Reason` · `Refund status` · `Back in stock at` · `Find` · `No delivered Units on this DO.` · `No delivered lines left to return on this DO.` · `{DO No} cannot be returned in the system: it has no line or Unit list of its own. Ask IT.` · `No delivery returns yet.` · `The delivery returns could not be loaded. Try again.` · `Search return, DO, customer or Unit ID…` · `Finance records the money. This is the status only.` | the Delivery Returns page (Delivery sidebar, `?tab=delivery-returns`), its New Delivery Return form and its Refund status form | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0716 NOT APPLIED** |
| `Condition` · `New` · `Opened` · `Damaged` · `Defective` | the condition picked for each returned Unit or line on the New Delivery Return form (default `New`). Follows Houzs `frontend/src/pages/scm-v2/DeliveryReturnFromDo.tsx:55` per Weisiang's ruling (2026-10-22): clear Carres rules, implement Houzs | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0716 NOT APPLIED** |
| `Delivery return lines` · `Return No` · `Return date` · `DO No` · `SO no.` · `Customer` · `Reason` · `Item code` · `Item` · `Units` · `Condition` · `Qty` · `Unit price` · `Line refund` · `Site` · `Received` · `Refunded` · `Pending refund` · `Refund status` · `{shown} of {total} lines · {n} returns` · `No lines yet. Every recorded return is listed.` | the Reports page `?tab=delivery-return-lines` (DATA → Reports), one row per Delivery Return line. `Pending refund` repeats the return's whole refund on each of its lines while Pending, so it has no footer total. `No price recorded`: Unit price / Line refund of a returned Unit that names no Sales Order line (0471). Follows Houzs `frontend/src/pages/scm-v2/DeliveryReturnDetailListing.tsx:32-153` and `backend/src/scm/routes/reports.ts:606-680` per Weisiang's ruling (2026-10-22): clear Carres rules, implement Houzs. Moved here from #2112 | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0716 NOT APPLIED** |
| `Pending` · `Refunded` · `Not refunded` | the Delivery Return `Refund status` words: a status only, Finance owns the money | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch** |
| `Load Scan` · `DO No or Unit ID` · `Mark delivered` · `Delivered` · `Already delivered` · `Scan a DO No or a Unit ID. Its Delivery Order is marked Delivered. No signed DO or photo is needed.` | the Load Scan page (Delivery sidebar, `?tab=load-scan`) and its result lines `{scan} · {DO No} · Delivered` / `Already delivered` | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0716 NOT APPLIED** |
| `Delivery Planning` · `Board` · `Regions` · `Residence rules` · `Region` · `No region` · `Building type` · `Residence rule` · `Delivery date` · `Lorry or Logistics` · `Own lorry` · `Own lorry · {lorry}` · `Not assigned` · `Lorry` · `Time slot` · `No time slot` · `Waiting for a date` · `Scheduled` · `Planned, {company} may change it` · `Planned` · `Delivery date · {SO No}` · `To change the Logistics company, use Change logistics on Monitor. The company may still change this date.` · `No orders waiting for delivery.` · `The delivery plan could not be loaded. Try again.` · `Search SO, DO, customer or location…` | the Delivery Planning page (Delivery sidebar, `?tab=delivery-planning`), its board, and its delivery date form. `Own lorry` is the own-fleet Logistics company `Carres Lorries` (YH 2026-10-23, same model as #2130/#2131); `Not assigned` is an arrangement with no company yet, never an own lorry | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0723 NOT APPLIED** |
| `State` · `Deliveries a day` · `New state` · `Region · {state}` · `No regions yet.` · `Search state or region…` · `Residence rule · {building type}` · `No residence rules yet.` | the Regions list and Residence rules inside Delivery Planning | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0723 NOT APPLIED** |
| `DP Orders` · `New DP Order` · `Planned` · `Cancelled` · `Cancel reason` · `Cancel delivery job` · `Cancel delivery job · {SO No}` · `{date} · {lorry or company} · {time slot}. The order goes back to Waiting for a date.` · `The Logistics company has agreed {date} for this delivery. Change it on Monitor.` (`Monitor` links to Monitor; the cancel is refused, YH 2026-10-26) · `cancelled {date}` · `No delivery jobs yet.` · `Search DO, SO or customer…` | the DP Orders page (Delivery sidebar, `?tab=dp-orders`): every delivery job against a DO, its New DP Order form and its cancel form | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0723 NOT APPLIED** |
| `Auto-schedule` · `Start from` · `Propose dates ({n})` · `Confirm dates ({n})` · `Proposed date` · `No orders waiting for a date.` · `Own lorry: the date becomes the delivery date. Logistics company: the date is planned and the company may still change it.` | the Auto-schedule page (Delivery sidebar, `?tab=auto-schedule`) | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0723 NOT APPLIED** |
| `Trips` · `{date} · {lorry or company} · {n} stops` · `Stop` · `Stop · {SO No}` · `Fill time slots ({n})` · `Every stop needs a time slot` · `No trips yet. Give an order a delivery date on Delivery Planning, DP Orders or Auto-schedule.` | the Trips page (Delivery sidebar, `?tab=trips`): one trip per day and lorry or Logistics company, a time slot for every stop | **OVERTURNED 2026-10-22 by Weisiang (Mr Lim, WhatsApp; Jess was not part of this decision): BUILT on branch, migration 0723 NOT APPLIED** |
| `Loan offer` · `No loan offered` · `Offer a loan` · `Record the offer` · `Customer accepted` · `Customer declined` · `Record the answer` | the Sales Order drawer's loan-offer block (0492, Delivery MASTER §14.2): its heading, its absence, the offer door, its save word, the two answer doors, the decline's save word | **RULED 2026-09-13** (Card 15) |
| `Loan offered` · `Customer accepted the loan` · `Customer declined the loan` | the three record words — the block's state line, its history and the order's History line | **RULED 2026-09-13** (Card 15) |
| `Waiting for the customer's answer` · `Prepare the loan Unit` · `Record the customer's answer` · `Lend out the loan Unit` | the Order Route LOAN node's second line and action while an offer is open or accepted and no item is out yet | **RULED 2026-09-13** (Card 15) |
| `Loan {Unit ID} · collect back on delivery day` | printed with the EXACT Unit ID on Monitor panel 4 (one line per loan Unit out) and on the DO object's Loan collection | **RULED 2026-09-12**, Unit ID **BUILT 2026-09-13** (Card 15) |
| `Delivery Order` · `Delivery history` · `Warehouse handover` · `Evidence` · `Exceptions` · `History` · `Related records` | the DO object's seven governed sections (`delivery/MASTER.md` §9), one scroll of kit `Panel`s, no tab strip; `Loan collection` renders between Evidence and Exceptions only while a loan exists | **RULED 2026-09-13** (Card 16) |
| `Goods on this trip` · `The document` · `Rendering the document…` · `The document could not be rendered here. Print opens the same document.` | inside section one: the trip's lines, and the live document rendered by the governed DO renderer (the same bytes `Print` opens), its loading word and its failure | **RULED 2026-09-13** (Card 16) |
| `Warehouse` · `ETA` · `Building type` · `Floor` · `Lift` · `No lift` · `Stairs` · `Access` · `Customer request` · `Instruction for logistics` · `No warehouse recorded` · `None recorded` | section one's site and arrangement facts and their absences (`Not recorded` remains the plain absence) | **RULED 2026-09-13** (Card 16) |
| `Delivery on {day} · {result}` · `Goods: {location}` | the Delivery history entry and its second line; `{day}` is the supported actual delivery/attempt date, not upload or review date. Exact time appears only when reliably recorded; no invented midnight or scheduled-time substitution. Upload and review retain their own actual actors and timestamps. | **RULED 2026-09-13; actual-date/time precision OWNER-APPROVED 2026-09-30 / NOT BUILT (Delivery §6)** |
| `No open problems` · `Hold delivery · Finance hold · {reason}` · `Payment approval requested: {reason}` | the Exceptions section's absence and its two money problems (a failed or partial visit prints its result and reason; the Work action lines follow with their owner) | **RULED 2026-09-13** (Card 16) |
| `SO-{n}` · `Order Route` · `Payments` · `Unit {Unit ID}` · `Case {Case No}` · `{DO No}` · `No exact Units recorded on this document` · `Service Cases could not be read` · `No Service Case on this order` · `No other delivery order on this Sales Order` | Related records' doors are the record's own number or name — never `Open … →` (owner ruling 2026-09-25) — and their absences | **RULED 2026-09-13**, doors re-worded **2026-09-25** |
| `Opening SO-{n}` · `Sales Order not found.` · `Back to Sales Orders` | the Sales Order object page opened by its NUMBER (`/operation/orders/so/SO-1362`): the one-moment loading word while the number resolves to the id, the absence when no order carries that number (the existing Unknown-SO word, reused), and its door | **REGISTERED 2026-09-13** (Delivery Card 19 — a number and an id open the same page; the owner may re-word) |
| `Check the delivery proof` / `Accept it, ask for more, or reject it` · `Delivery proof not reviewed` | the Work sentence (act / required result) and the Work problem word of the `check_delivery_proof` rule, Delivery Duty's | **RULED 2026-09-13** |
| `Upload delivery proof` | Monitor's WORK TO DO queue for a recorded delivered result with incomplete required evidence; each row names the exact missing file | **RULED 2026-09-07** |
| `DELIVERY STATUS` | Monitor's operational-status filter group, a kit dropdown over the §8.4 status words of `delivery/MASTER.md` | **RULED 2026-09-07**, words re-ruled **2026-09-13** |
| `DOCUMENT STATUS` | the register rail's status group — a governed **dropdown** offering `All` plus the ladder's words (`Arrived` joined 2026-09-13, Card 20), each with its live count | **RULED 2026-09-06**, control corrected **2026-09-11** |
| `Arrived` over `{partner warehouse}` · `This leg ends at a partner warehouse. It owes no delivery proof. The customer leg's document carries it.` | an intermediate Journey leg's document: its pill word and line two on the register, Monitor and the DO header; and the Evidence section's one sentence on such a document | **BUILT 2026-09-13** (Card 20 — the word is Card 14's ruled `Arrived`) |
| `Driver submission` | the Delivery Orders register's column for what came back from THIS delivery order's trip. It replaces the default `Proof Status` column (retired 2026-09-11) | **RULED 2026-09-11** |
| `Photos {n}` · `Videos {n}` | the two count buttons inside `Driver submission`. The number is the ledger's own count of files stamped with THIS document; a count is NEVER printed when the answer is unknown, and no button is offered for a kind with no files. **No video is not a shortage** — video is not required, so an absent video prints nothing at all | **RULED 2026-09-11** |
| `Signed Delivery Order` | the viewing link to the signed paper on file, on the second line of `Driver submission`. Already the governed proof name; here it is a door | **REUSED 2026-09-11** |
| `An uploaded file records what the driver sent. It is not proof accepted and not a successful delivery.` | the one sentence at the top of every attachment viewer. An upload is evidence of an upload — the portal never lets a count read as a verdict | **RULED 2026-09-11** |
| `Not recorded` | `Driver submission` when the ledger never reached the screen. An UNKNOWN is printed as an unknown, never as a reassuring `0` | **REUSED 2026-09-11** |
| `Showing only:` | the label opening the register's active-condition strip above the table; each live condition is a removable chip and `Clear filters` removes them all | **RULED 2026-09-11** |
| `Reset columns` | Register Columns menu: restores the page's default visible columns, order and widths; leaves filters, permissions and records unchanged. Purchase Orders per-account extension is APPROVED / NOT BUILT; other pages retain existing persistence. | **BUILT 2026-09-17 — shared DataGrid, PR #1396** |
| `Search: {query}` | the governed Register search's chip in the `Showing only:` strip; its ✕ and `Clear filters` both empty the search (and a server search returns to the whole register) | **BUILT 2026-09-17 — shared DataGrid, PR #1396** |
| `Row actions` | accessible name of the row menu opened by right-click, the Menu key or Shift+F10 (never drawn) | **BUILT 2026-09-17 — shared DataGrid, PR #1396** |
| `{column}: {full value}` | accessible name of a cut cell that opens its whole value in a Popover (never drawn) | **BUILT 2026-09-17 — shared DataGrid, PR #1396** |

| `Logistics` | the Delivery Orders register's COLUMN HEADING for the partner named on the document. The role word stays `Logistics` everywhere the role itself is named; the heading spends its width on the fact | **RULED 2026-09-11** |
| A CANCELLED document's `Driver submission` | **nothing at all** when no file was ever sent. The pill already says `Cancelled`; two absences beside it read as two outstanding jobs on a trip that will never happen. Files sent before the void are still shown — a void never erases a recorded fact | **RULED 2026-09-11** |

**ONE `Status` COLUMN, AND ITS FIRST LINE SAYS WHAT HAPPENED — owner ruling 2026-09-11, re-ruled
2026-09-25.** The Delivery Orders register prints the outcome ONCE. Line 1 is the DOCUMENT's own
word (`Created` · `Out for delivery` · `Arrived` · `Delivered` · `Partially Delivered` · `Failed
Delivery` · `Cancelled`); line 2 is the ONE reason (`Customer unreachable` · `Sofa not ready` ·
`Rescheduled`); `Arrived` carries the partner warehouse the goods reached (Card 20). The 2026-09-11
umbrella `Delivery exception` is retired: `Exception` is a banned word and it made the reader learn
a word that only pointed at the next line. **The search, the per-column filter and the Excel export
print the same spelling as the cell.** Combining a DISPLAY never changes the status arithmetic and
never removes a recorded result: the Delivery Order's own page still holds every result and its
whole history.
| `Search deliveries…` | the toolbar search placeholder | kept |
| `Previous days` · `Next days` | the range arrows' accessible labels | kept |

Already governed and merely REUSED (not new words): `No confirmed date` · `Late` ·
`No delivery order yet` · `Logistics not assigned` · `Hide filters` /
`Show filters` · `Requested Delivery Date` ·
`Scheduled delivery` · `Scheduled time` ·
`Not delivered yet` · `No photo yet` · `Delivery photo saved` ·
`Signed DO on file` / `No signed DO yet` (the DO object's pair; shortened 2026-09-25 from `No delivery photo yet`, `Signed document on file`, `No signed document yet`).

**The delivery-rule word law (T9, Jess 2026-07-27):** every one of these lines
WARNS and none of them blocks, so every one of them must name the logistics company and
end in something the operator can do — "call them" or "pick another day". A
warning that only states a fact ("capacity exceeded") tells a new hire nothing
about the next second. Sunday never appears in a logistics company's rules: it is refused
for everyone, and a per-partner Sunday line would read as though a phone call
could buy one.

**The Logistics word law (owner correction 2026-09-14).** Use
**`Logistics`** for the role/category and the actual company name, such as **`NETS
Logistics`**, for an assignment. `Logistics` always keeps the s. `Logistics Partner`, `Logistic`, `Carrier` and
`Delivery partner` are banned UI words; the standalone generic `Partner` is too ambiguous on a
Delivery surface. DB/schema names may retain their technical spelling.

**The three-dot column has NO header (Jess 2026-07-27).** The dots are three independent
facts, not one status. `Status` is wrong and `Checks` reads as "cheques" beside money — so
the column carries no header word, and each dot is labelled by its own small icon (goods ·
delivery · money) from the portal icon set, never emoji (UI-KIT). The actions column IS
headed, and its word is **`Actions`** — plural, because an order can have several.

**The booking-call words (SO V2 Card 3, owner ruling 2026-08-13).** The approved journey
opens the customer conversation **three working days before the Customer Promised Deadline,
regardless of stock readiness**, and names what Operations hands Logistics for it. These are
the words that panel may use, and no others:

| Word | What it names | Why not the alternatives |
|---|---|---|
| **`Before you call`** | the panel heading — the facts to have in hand before the phone rings | It is the only heading that says WHEN it is for. `Call brief` · `Pre-call` · `Summary` are jargon (rule 9) and none of them tells a new hire the panel is about a call that has not happened yet |
| **`Call by {date}`** | the day the conversation is due, from `logistics_call_working_days` | `Due {date}` alone does not say *do what*. The late spelling is the portal's existing **`Late: was due {date}`**, unchanged, so this step reads like every other late step |
| **`Not in yet`** | committed goods the register does not hold — the ruling's *"what is / is not expected in"* | `Waiting` alone is already banned; `Outstanding` is the money word; `Short` is warehouse jargon |
| **`Everything is on hand`** | the whole commitment is allocated, so no arrival is pending | States the fact positively so the row is not a blank. `On hand` is the Stock word law's own word, reused rather than re-coined |
| **`Expected arrival`** | the latest supplier ready date among the lines still short | The portal's existing column word (`Check Expected Arrival`). **`Stock ETA` may not reach the screen** — `ETA` is an abbreviation, and rule 9 bans those even when the ruling itself uses one internally |
| **`The factory has not given a date`** | lines are short and no supplier date is on file | An empty cell would read as "nothing is coming". This states the real gap, and it is the same fact `Check Expected Arrival` exists to close |

**A confirmed booking names the company it was AGREED WITH, never the one assigned now**
(migration 0346). When they differ the pane says so, and it says so with the fix, because
the delivery-rule word law above applies here too — a warning that only states a fact tells
a new hire nothing about the next second:

> `Assigned to {now} since the customer agreed this day with {then} — put the original
> company back, or call the customer to agree the day again.`

**No `Appointment` noun.** The ruling calls the fact a *confirmed delivery appointment*, but
the screen already has one word for it — the booking, spelt **`{logistics} · confirmed
{date} · {slot}`** (T1). A second noun for one fact is exactly the synonym rule 8 forbids, so
the ruling's phrase stays in the documents and the screen keeps the word it has.

**SUPERSEDED Stock word law — owner ruling 2026-09-01.** The former `On hand · Ready stock · In &
out` top-page model is historical evidence only. Warehouse now has exactly `Dashboard · Inbound ·
Inventory · Outbound`. Inventory is the one current Unit Register; Ready Stock is a saved eligible-
Unit view shared with Sales; History is a rail/detail/report view; Transfer projects into Inbound,
Outbound and Inventory; `Counts & Adjustments` is one Inventory control view. `Movements`, `Stock
Units`, bare Hold/Quarantine/Attention and the old master-list name `On hand` remain rejected.

**Aligning Purchase and Orders panels:** the Orders panel uses **Placed** only while a submitted
order still lacks a governed Proceed fact, or for a legacy/raw recovery record. A complete Sales
Portal final submit crosses Proceed automatically; a later payment, address, date or governed edit
retries automatically at the transaction's final state when it supplies the last fact. Raw/office
records do not receive the Sales final-submit fact. Historical recovery uses exact confirmed order
IDs and a recorded reason; it never guesses from completeness. The Purchase panel's ① stage therefore fires
after the canonical Proceed transition, not after a second Sales click, and uses the governed
**Issue PO** action. `Send` is not restored as a stage or action name.

---

## The Sales Order DOCUMENT words (owner ruling 2026-09-21)

The words ON the printed Sales Order. Layout is
[`docs/pdf/SO-PDF-STANDARD.md`](pdf/SO-PDF-STANDARD.md); this table is the
vocabulary, and the two files may not disagree.

| Block / cell | The word | Not |
|---|---|---|
| The facts block | **`SALES ORDER INFO`** | `ORDER DETAILS` · `Order Info` |
| The number | **`SO No`** | `Doc No` — a label says WHICH number |
| The document's own date | **`SO Doc Date`** | `Date` · `Ordered` |
| The date the order was released | **`Proceed Date`** | `Processing Date` |
| The date the customer asked for | **`Customer Requested Delivery Date`** | `Delivery Date` — it is a REQUEST, and T&C #3 says so |
| Where it was sold | **`Sales Location`** | `Showroom` · `Venue` · `Outlet` · `Branding` |
| Who the customer calls | **`Salesperson`** | `Agent` — Houzs prints both for one person |
| Who made the document | **`Issued by {name}`** (footer) | `Printed by` — a reprint would name a different person |
| No payments on file | **`No payments recorded.`** | a vanished block |
| The Sales Order totals (owner ruling 2026-09-23 — Carres is NOT SST-registered) | **`Total payable · Paid to date · BALANCE DUE`** — no tax row | `Total excluding SST` · `SST 8%` · `Tax —` · `incl. SST` · `excl. SST` · `Goods total` |
| Items table closing row | **`TOTAL PAYABLE`** — the same figure as `Total payable` | `GOODS TOTAL` (retired 2026-09-21) · `Subtotal` |
| What the customer owes in all | **`Total payable`** | `Total` alone · `Grand total` |

**`Salesperson` and `Issued by` may never read the same field.** `Salesperson`
is `salespersons.name`; `Issued by` is the `audit_log` actor for the creation
(the PO's cell, 0383). Two questions — "who do I call" and "who made this" —
so two sources. One field feeding both is the Houzs `Agent: Luis Teo /
Salesperson: Luis Teo` defect.

**No tax words on customer documents** (owner, 2026-09-23): Carres is not SST-registered, so no tax
row, no dash for tax and no "tax included / excluded" claim appears.

**Floor and lift are DELIVERY ORDER words, not Sales Order words** (owner,
2026-09-21). A document states a charge only where it prints the fact behind it.

## ⭐ AN ABSENT VALUE READS AS WORDS — owner ruling 2026-08-15

**⭐ NO DASH ANYWHERE ON A SCREEN — OWNER RULING 2026-09-26 (Jess: *"i don't want UI got dash — this bad
UI"*), portal-wide, VALUES AND RANGES BUILT 2026-09-28 (Orders MASTER §0.0 Scope D).** A dash (`—` or `–`) never stands for a value, an
empty cell, an unknown or a placeholder, on any page, in any register, table, card, route node,
PDF or prepared message. An empty cell draws nothing (UI MASTER §6.0), except on a Purchasing
goods table, where the cell says why (§ "A goods cell with nothing in it says why", Jess 2026-09-27); a missing fact prints its
word (`Not recorded`, `No PO yet`, `No {field word}`); a fact that is zero prints `0` / `RM 0.00`;
a control's placeholder is its label's word; a prepared message leaves out a line whose value is
missing; a range reads `to` (`Mon to Fri`, `09:00 to 17:00`).

**⭐ NO DASH AS A SEPARATOR EITHER — OWNER RULING 2026-09-28 (Jess: *"dash shouldn't have — which we
use 2 lines if needed or 1 line write clear"*), BUILT 2026-09-28 (#1709).** A select's empty option reads its
control's label (`Gender`, `Logistics`, `Store`), never `Select` or `Pick ...`. A dash never joins two
facts or two halves of a sentence on any screen, PDF or prepared message, including words approved
before this ruling. Two facts become **two lines** where the surface has room for a second line;
otherwise the text is **rewritten as one clear line** that needs no dash:

```
✔  Unit IDs missing on this line.        ✘  Unit IDs missing on this line — do not send this PO
   Do not send this PO.
✔  Reconstructed copy. The original issued document is unavailable.
                                         ✘  Reconstructed copy — original issued document unavailable.
✔  Total unchanged                       ✘  Total — unchanged
✔  Save changes: {what is missing}       ✘  Save changes — {what is missing}
```

A second line uses the surface's own second-line grammar (the kit's inline second line, a new
paragraph in a message); a rewritten line keeps the dictionary's words and adds none. A dash inside
stored data (a catalog description, a supplier's own document) is data and is printed as stored.


**A boolean's missing before-value prints `Not recorded → No` / `Not recorded → Yes` (owner ruling
2026-09-26); a stored History phrase the translation table does not know prints `Activity`, and the
V1 pipeline phrase `awaiting logistics triage` never reaches the screen.**

**A `—` on either side of a change arrow is a dash pretending to be a value.** The reader
cannot tell an empty field from a value that failed to load, and `— → —` says nothing at all.

```
✔  No payment status → Paid          ✘  — → Paid
✔  Tue, 21 Jul 26 → No logistics' date   ✘  21/07/2026 → —
```

**The pattern: `No {the field's own ruled label, lowercased}`.** The field name supplies the
noun, so the phrase says WHICH fact was missing. It is not one shared word for every field:
an Activity feed renders `status` and `payment_status` side by side, and a bare `No status`
on both would be ambiguous on its own screen.

This does not replace the ruled absence FACTS that already exist and name their own subject —
`Address not set` · `Logistics not assigned` · `Supplier not assigned` · `No date`. Those stay.
This rule covers the generic case: a change event whose before or after simply did not exist.

**And a `—` standing in for a whole missing record gets words too**: an activity row with no
order reads `No order`, never a dash.

## ⭐ NO INTERNAL ENUM ON SCREEN — owner ruling 2026-08-15

**No database word reaches an operator.** This is the state-vocabulary law that
`PLAN_STATUS_LABEL` and `EMERGENCY_STATUS_LABEL` already enforce, stated once for everyone:
every stored value is translated through the dictionary before it is printed, and that includes
the values inside an EVENT, not just the ones in a column.

| Stored | Prints |
|---|---|
| `place` | **`Placed`** |
| `proceed_order` | **`Proceed`** |
| `delivered` | **`Delivered`** |
| `cancelled` | **`Cancelled`** |

*Measured on production 2026-08-15: the Quick Rail's Activity panel was rendering
`Status changed — place → proceed_order` on 35 live events.*

**A raw value is never "close enough" because it is readable.** `proceed_order` is not a word
this business uses; `1000.00` is not the money spelling (`RM 1,000.00`); `2026-08-28` is not
the date spelling (`Fri, 28 Aug 26`). **An event value is formatted by its FIELD's own kind** —
status through the dictionary, dates through `fmtDate`, money through `fmtMoney`.

**An action the event taxonomy never declared prints `Activity`, not its key.** De-underscoring
a raw key (`stock_flag_repair` → `stock flag repair`) puts the database's vocabulary on screen
to describe an event the portal cannot name. An undeclared type is an engineering defect, and
the row still carries its order, its person and its time.

## The Work module words (SO V2 Card 10, owner ruling 2026-08-11)

Work adds **no new action vocabulary**: every task line is the same `orderActionLine` the Orders
list prints. The Workspace page's own strings are in "The Workspace page words" and the Tasks
panel's in "The Tasks panel words". These stay for every Work surface:

| Concept | Canonical word | Do NOT use |
|---|---|---|
| Work with no anchor date yet | **No date** | Unscheduled · Someday · TBD |
| Work assignment filter (owner ruling 2026-09-29; NOT BUILT) | `Assigned to` · `All staff`; assignment changes belong in history | Covering · Covered for · Covered by · Covering for others |

> **⭐ EVERY COUNT SAYS WHAT IT COUNTS — owner ruling 2026-08-16 (blueprint card §7).** A bare
> `open` beside a number told a low-English operator nothing. A Work number stands beside the word
> it counts: `To do {n}` · `Waiting {n}` · `Done {n}` · `{n} tasks`.

**THE TWO-LINE WORK ROW HAS ONE MAPPING (card §7).** Line 1 is the action's registered SHORT
display — **the dictionary's own QUEUE word**, no second definition of any act. Line 2 carries
names · document numbers · the due date, and only line 2 does.

**TWO NEW ACTS — registered by the blueprint card (owner-approved 2026-08-16):**

| Act | Queue / line 1 | Owner rule | Due |
|---|---|---|---|
| The loan comes back on the trip | **Collect the loan item** over **Bring back {Unit ID} on the delivery day** (the 2026-08-16 generic form — a loan is not always a sofa; two lines since 2026-09-13) | the `delivery_duty` rule through the Shared Duty Resolver (owner ruling 2026-09-13) | the delivery day itself |
| Finance lifts the one money blocker | **Resolve the payment exception** | the Finance owner — only Finance clears it, with evidence | immediately |

Neither is ever a button on a register or an object page; they are WORK, composed from the
module facts (`ops_sofa_loans` · `order_finance_exceptions`) by the Work engine. A duty with no
roster holder yet shows its DUTY WORD where a name cannot stand — never a hand-picked person.

**System work has NO Done button** — an item leaves when its owning module
records the completion fact. A human follow-up stays `ops_tasks`, labelled
human, and is the only explicitly completable thing.

## Carres lorries words — Weisiang's decision (Mr Lim, WhatsApp 2026-10-22) · BUILT ON BRANCH `feat/fleet-crew-gps-capacity`, 0724 not applied

Weisiang ruled "just clear Carress rules and Implement Houzs inside" (relayed by YH 2026-10-23); Jess was
not part of this decision. YH 2026-10-23: "Carres has its own lorries". The words below are the ones the
pages say (`apps/web/src/pages/operation/fleet.ts`, `FL`).

| Where | The words |
|---|---|
| Delivery page words (Weisiang, 2026-11-01, Delivery MASTER last section) | `Logistic Overview` · `Last Mile Delivery` · `Lorry Live Map` · `Carriers & Rates` · `Coverage & Fleet` · `Total DOs` · `Revenue` · `In transit` · `Delivered` · `Total Trips` · `Available Days` · `Orders/Delivery Trip` · `Delivery Revenue` · `Revenue/Order` |
| Delivery sidebar children | `Fleet Day` · `Live Map` · `Lorry Capacity` · `Crew Leave` |
| The own-fleet Logistics company | `Carres Lorries` (seeded by 0724; its Vehicles and Drivers live in Settings → Logistics) |
| Settings → Logistics → Drivers and Vehicles | `Role` · `Driver` · `Helper` |
| Fleet Day columns and acts | `Day` · `Lorry` · `Capacity` · `Driver` · `Helper` · `Stops` · `Revenue` · `Crew` · `Proposed` · `Confirmed` · `Confirm crew` · `Run sheet` · `Print run sheets` · `No driver` · `No helper` · `No lorry matched` (note: `Delivery dates for Carres Lorries whose vehicle is not one of its plates.`) |
| Fleet Day refusals | `This person is on leave that day.` · `This person is already on another lorry that day.` · `Choose an active driver.` · `Choose an active helper.` · `This lorry is not a Carres lorry.` · `Not saved. Try again.` |
| Run sheet (print) | `Run sheet · {plate}` · `No.` · `Sales Order` · `Customer` · `Address` · `Phone` · `Time` · `Revenue` · `Signed` · `Print` · `No stops on {day}.` |
| Live Map | `Lorry` · `Last seen` · `Position` · `Open map` · `No position yet` · `Over 30 minutes old` |
| Lorry Capacity | `Month` · `Working days` (Mon–Sat) · `Trips` · `Utilisation` · `Stops` · `Stops per trip` · `Revenue` · `Revenue per trip` |
| Crew Leave | `Crew` · `From` · `To` · `Reason` · `Add leave` · `Remove` · `No crew leave recorded.` |
| Delivery sidebar children (0725, same decision; Jess was not part of it) | `Fleet` · `Fleet Health` · `Delivery Zones` · `Rate Cards` |
| Fleet (0725) | `Lorries` · `Crew` · `Plate` · `Capacity` · `Type` · `Name` · `Role` · `Phone` · `Status` · `Active` · `Inactive` · `Add lorry` · `Add crew` · `Edit` · `Save` · `Cancel` · `Deactivate` · `Activate` · `Carres Lorries has no crew yet. Add a driver or helper.` |
| Fleet Health (0725) | `Lorry` · `PUSPAKOM` · `Road tax` · `Insurance` · `Service` · `Overdue` · `Due soon` · `OK` · `Not recorded` · `Save` |
| Delivery Zones (0725) | `Zone` · `Postcode ranges` (hint `47, 46-47, 58200-58299`) · `Add zone` · `Remove` · `No delivery zone yet.` · `Which zone is this postcode?` · `Postcode` · `Zone {name}` · `No zone` · `Not in the address list` |
| Rate Cards (0725) | `Logistics company` · `Zone` · `Every other zone` · `Per` · `Item` · `Delivery order` · `1st` · `2nd` · `Each further` · `Minimum` · `Add rate` · `This Logistics company has no rate card yet.` — never Carrier, 3PL or Partner |
| DO page (0725) | `Rate card cost` — `RM {amount} · Zone {name}` or `No rate card for this Logistics company and zone` |
| Rate Cards, Houzs charge rules (0725, Weisiang's ruling 2026-10-22: clear Carres rules, implement Houzs) | `Per`: `Item` · `Set` · `Delivery order` · `Customer` · `Trip` · `Outstation` (hint `Seremban 40, Rawang 22.50`) · `Write outstation as Seremban 40, Rawang 22.50.` · `Charge cap` · `Rounding`: `No rounding` · `Nearest 10 sen` · `Nearest RM` · `Calculator` · `Sets` · `Sofa compartments` (hint `3, 5`) · `Address` · `Total` · charge lines `Outstation {zone}` · `Charge cap` · `Rounding (nearest RM)` · `Rounding (nearest 10 sen)` · `Cap` · `Each over cap` · `Sofa bands` (hint `1-3 50, 4+ 80`) · `Write sofa bands as 1-3 50, 4-5 70, 6+ 90.` · `Service` · `Pickup` · `Disposal` · charge lines `{n} item(s)` / `{n} set(s)` / `{n} delivery order(s)` / `{n} customer(s)` / `{n} trip(s)` · `{n} over {cap}` · `Sofa {n} compartments` · `Service x{n}` · `Pickup x{n}` · `Disposal x{n}` · `Minimum` |
| Rate Cards → Reconciliation (0725, same ruling; Houzs DeliveryRateCards Reconciliation tab) | `Reconciliation` · `From` · `To` · `Delivery Order` · `Date` · `Logistics company` · `Bill` · `Zone` · `Items` · `Sets` · `Rate card cost` · `Billed` · `Difference` · `Status` · `Match` · `Mismatch` · `No rate card` · `No delivery order on a Logistics bill in these dates.` · `Service, pickup and disposal are not counted from the goods.` · `Only operation or Finance see delivery charges.` — Houzs' `Expected` / `Delta` / `3PL` are not used |
| Empty and failed states | `Carres Lorries is not set up. Add its Vehicles and Drivers in Settings, Logistics.` · `Carres Lorries has no lorry yet. Add one in Settings, Logistics, Carres Lorries, Vehicles.` · `This page could not be loaded. Try again.` |

## The Work Logistics card and external link words — owner rulings 2026-09-24 · model and link page BUILT · the card is NOT MOUNTED on any screen

The Logistics model (`workspace/MASTER.md` §5.9) and the external logistics link
(`delivery/MASTER.md` §5.5). The owner's own words are marked ⭐ and are not open to re-wording.
One arithmetic prints them: `logisticsCardModel` (`packages/shared/src/logistics-card.ts`).
FACT (13 Oct 2026, Workspace MASTER §5.9): the Logistics card is drawn on no screen, so the rows
`Card heading`, `Progress`, `Expanded section headings`, `External link — Carres side` and
`Communication` have no screen today. The words stay: they live in the model, and Delivery's pages
and the external link page print some of them.

| Where | The words |
|---|---|
| Delivery date facts | ⭐ `Requested delivery` · ⭐ `Scheduled delivery` · ⭐ `Delivered` — the time prints only when recorded: `Scheduled delivery · 27 Oct` / `27 Oct · 3:00 PM` |
| No company | ⭐ `Logistics not assigned` (every surface; `No logistics picked` / `No logistics chosen` are retired) |
| Card heading | `Logistics · {company}` · `Customer · {name}` · `Supplier · {names}` |
| Progress | `Checks {n} of 3` |
| The three checks | ⭐ `3 working days before · {date}` · ⭐ `2 working days before · {date}` · ⭐ `1 working day before · {date}`; not yet due `Opens {date}`; a check whose date was already behind the start `Passed before this delivery started` |
| Check facts | `{company} has the delivery details` · `Details not received yet` · `Scheduled {date}` · `Not scheduled yet` · `No answer` · `Requested another date · {date}` · `Cannot deliver · {reason}` · `Nothing missing` |
| Current action (line 1 · line 2) | `Assign logistics` · `Choose the company that carries this delivery` — ⭐ `Contact logistics today` (on or after the 3-day check; before it `Contact logistics`) · `Share the delivery details with {company}` — `Call {company}` · `Get the scheduled delivery date` — `Call the customer` · `Agree {date} with the customer, then record it` — `Decide the next step for this delivery` · `Keep {company} with a new date, or change logistics` — `Ask {company}` · `Record the driver and vehicle` / `Record the condo registration`; due `due {date}` (red when late — the date alone, never `Late —`, owner ruling 2026-09-27) |
| Day-before gaps (exceptions only) | `Goods not ready · {n of m}` · `Delivery Order not issued yet` · `Not received at {site} yet` · `Driver and vehicle not recorded` · `Condo registration not recorded` · `Hold delivery · RM {amount} unpaid` (only once money affects this delivery; the owner re-ruled the 2026-09-24 ⭐ `still to collect` to `unpaid` on 2026-09-25) · `Hold delivery · Finance hold · {reason}` |
| Expanded section headings, in order | `Current action` · `Checks` · `Scheduled delivery` · `Assignment` · `Stock route` · `External link` · `Communication` · `Evidence and recent history` |
| Stock route | ⭐ `Pickup from Carres Klang Warehouse` · ⭐ `Pickup from supplier` · ⭐ `Supplier sends directly to logistics` · `Supplier delivers to the customer` (the separate Ohana flow) · `Stock route not known yet`; lines `{PO No} · {supplier} · PO Delivery Date {date} · Received {date}` / `Not received yet` · `{n} Units reserved at {site}`; door `Open Purchasing` |
| External link — Carres side | `External link` · `No link yet` · `Active link` · `Link revoked · {date}` · ⭐ `Create link` (only when none is active) · ⭐ `Copy link` · ⭐ `Revoke link` (only while active) · `Created {date} · {name}` · `Opened by {company} via external link · {date}` · `Not opened yet` · `{company} answers in its own portal.` · `{company} answers through the external link.` · `Assign logistics first.` · toasts `Link created` · `Link revoked` · `Link copied` |
| The actor a link writes | ⭐ `{company} via external link` — a company, never a person |
| Communication | `Copy message` · `Open WhatsApp group` · `WhatsApp group not set` · `Copying or opening WhatsApp confirms nothing. Record the answer when it comes.`; the prepared message leads with the customer's reference, never the SO number, and ends `Answer here: {link}` |
| History titles | `Logistics assigned` · `Logistics changed` · `Logistics removed` · `Scheduled delivery saved` · `Requested another date` · `Cannot deliver` |
| External link page | `Delivery for` {company} · `Reference` · `Customer` · `Phone` · `Delivery address` · `Goods` · `Pickup` · `Requested delivery` · `Scheduled delivery`; answers `Scheduled date` · `Another date` · `Cannot deliver`; fields `Scheduled date` · `Scheduled time (optional)` · `Date you can deliver` · `Reason` · `Tell us more (optional)`; buttons `Save scheduled delivery` · `Save another date` · `Cannot deliver` |
| Link page results and refusals | `Saved. Carres has your delivery date.` · `Saved. Carres will call the customer.` · `Saved. Carres will reply.` (owner ruling 2026-09-26, shortened) · `This link no longer works.` / `Ask Carres for a new link.` · `The delivery could not be loaded.` / `Try again.` · `Sunday is not a delivery day.` / `Pick another date.` · `This date is a public holiday.` / `Pick another date.` · `This date has passed.` / `Pick another date.` · `Hold delivery` (alone, while the gate holds). The three save results and `Hold delivery` **BUILT 2026-10-06 (PR #1947)** |
| `Requested another date` reasons | `The customer asked for another date` · `We are full on that date` · `We do not go to that area on that date` · `The goods are not ready for pickup` |
| Carres refusals | `Assign logistics before you create a link` · `{company} answers in its own portal.` · `This delivery already has an active link. Revoke it first.` · `This delivery has no active link.` |

**`Contact logistics today` is the owner's exact phrase** and is the one admitted use of `today` in
an action line: it prints only on or after the check's own date, beside that date.

## The complete Work right panel words — owner ruling 2026-09-25 · the right panel is REMOVED (13 Oct 2026); the Route, Customer and Supplier model words remain

The three-column Work page and its right panel are removed (Workspace MASTER §5.10). This table
keeps the words of the models the task view still reads: the Order Route (`mission-route.ts`, drawn
in the task view's `Route` tab) and the Customer and Supplier models (`customer-card.ts`,
`supplier-card.ts`; their cards are drawn on no screen, Workspace MASTER §5.9). `Record as sent` is
drawn by the one task view (the Tasks panel words, below); `Not sent` · `Waiting for customer` ·
`Waiting for supplier` · `No answer · Follow up today` stay APPROVED / NOT BUILT, and the built
page says `Waiting` and `No answer by {date}`. The Logistics vocabulary is the section above.

| Meaning | Use exactly | Do not use |
|---|---|---|
| Route points | `Proceed` · optional `Loan` · `PO` · `GRN` · `Contact` · `Delivery` | Stock received as a second GRN point · permanent Payment/Logistics circles |
| Route progress | `{n} of {total}` · `{n} of {total} confirmed` · `Scheduled delivery · {date}` · `Delivered · {date}` | repeating `1 pending` beside equivalent progress |
| Customer collapsed states | `{company} contacts the customer · by {date}` · `Scheduled {date}` · `Customer requested another date · {date}` · `Customer refused delivery` · `Phone number is wrong` · `Delivery delayed · customer notice required` | routine Carres `Contact due today` · routine `Waiting for customer` · Customer confirmed |
| Customer normal state | read-only partner contact/deadline/result from Delivery; no automatic Carres task — but the communication side (`Open WhatsApp` · `Copy message` · `Open email` · `Record as sent` · history) is always on the card (Jess, 2026-09-26: "customer still need communication, never know") | a routine Carres date-agreement checklist · `Accepted date` as a second scheduling workflow |
| Customer exception actions | `Tell the customer the new date` · `Decide the next step for this delivery` · `Correct the phone number` | routine Carres scheduling · Follow up (alone) |
| Supplier mission progress | `{n} of {total} POs issued` · `{n} of {total} dates ready` · `{n} of {total} received` · `{n} delayed` · `No purchase order for this Sales Order` | supplier names/PO numbers/owner in the collapsed group summary |
| Supplier states | `PO not issued` · `Expected` · `Confirmation needed` · `Delayed` · `Arriving today` · `Received` · `Short received` | Ready without the exact fact · Stock received |
| Supplier follow-up | `Confirmation needed today` · `Waiting for supplier` · `Arrival date passed · Follow up supplier` · card summary `{n} arrival dates passed` (`1 arrival date passed`) · `Record supplier delay` | default-date confirmation immediately after PO issue |
| Communication receipt | `Record as sent` · `Not sent` · `Waiting for customer` · `Waiting for supplier` · `No answer · Follow up today` | treating Copy/Open WhatsApp as sent or complete |
| Missing contact | `WhatsApp unavailable · No phone number` · `Open customer record` (equivalent exact party door) | unexplained disabled control |
| Refresh failure | `Some information could not be refreshed.` · `Try again` while the last good reading stays visible | replacing it with a generic error |
| Missing order | `Order details unavailable` | empty fake Route · guessed `Logistics not assigned` |
| Customer stored-result and partner lines | `Customer refused delivery` · `Phone number is wrong` · `Customer requested another date` · `{company} contacts the customer · by {date}` · `{company} contacts the customer.` · `Logistics not assigned` · `Delivered · {date}` · `No email recorded` · `No phone recorded` · `No contact recorded yet` | a guessed reply · a Carres calling line |
| Customer current act | normally none: `{company} contacts the customer.`; exceptions only: `Tell the customer the new date` · `Decide the next step for this delivery` · `Correct the phone number` · `The customer asked for {date}` | `Contact customer today` as routine Carres work · `Agree the delivery date, then record the reply` |
| Customer card sections | `Current action` · `Delivery` · `Partner contact` · `Contact by` · `Latest result` · `Open in Delivery` · `Exception` · `Evidence and communication history` · `Name not recorded` · `WhatsApp reply · 1 photo` · `In person` | Record reply · Accepted date |
| Customer communication preview | always available on the card (owner ruling 2026-09-26; a governed exception or ERP-ARCHITECTURE §6.5 outstation release supplies its own template): `To {name} · {phone}` · source-owned template · `Copy message` · `Open WhatsApp` · `Open email` · `Was this message sent?` · `Recorded as sent` · `Message copied` · `Email unavailable · No email recorded` | routine `Confirm delivery date` template · Send |
| Route statuses and payment line | `Unavailable` · `Due` · `Done` · `Not proceeded` · `Offered` · `Accepted` · `Declined` · `Lent out` · `Returned` · `PO not issued` · `Issued` · `From stock` · `In stock` · `Received` · `Due today` · `Due {date}` · `Passed` under the Contact point's own date (owner time-word ruling 12 Oct 2026; was `Missed`) · `Scheduled` · `Requested` · `No date` · `{n} days left` · `{n} days late` · `Payment due {day}` (owner reconciliation 2026-09-25; the amount is said once, in the summary) · `Payment · Hold delivery · Finance hold · {reason}` | Blocked · a Payment circle · to collect · `Payment · Hold delivery · RM {amount} unpaid · by {date}` (retired 2026-09-25) |
| Customer exception doors | `Open Sales Order` (a known delay · a wrong phone number) · `Open in Delivery` (another date · a refusal) | a Work form |
| Customer card read failure | `Customer contact unavailable` + `Open Sales Order` | a guessed partner state |
| Supplier row labels | `PO Delivery Date` (the original, never changes) · ⭐ `Expected arrival` (the supplier's newest promised date) · `From stock · {ready} of {total} ready` · `No purchase order for this Sales Order · {n} items need one` · `{n} items need a PO` · `Open Sales Order` · `Delay reason` · `Evidence` · `WhatsApp · {date}` · `Supplier DO` · `Needed by {date}` · `Not needed yet` · `Deliver to` · `GRN` · `Received {date}` · `{r} of {n} received` · `Not received yet` · `Not recorded` · `{n} of 4 complete` · `Open {PO No}` · `Open Purchasing` · `Copy message` · `Open WhatsApp group` · `WhatsApp group not set` · `Message copied` · `The message could not be copied. Try again.` · `Supplier details could not be loaded.` · `Try again` | Stock received · `Latest date` |
| Permission | `You cannot view this record` · `Ask an authorised operation user for access.` | leaked party or money facts |

## The PO window card words — owner rulings 2026-09-24/25, card words chosen by Jess 2026-09-25 · BUILT, not live

Purchasing §5.6.1 owns the window law; Workspace §6.1 owns the card. One Work card per PO window —
never one `Issue PO` card per Sales Order. The send lines are Jess's own wording (2026-09-25).

| Meaning | Use exactly | Do not use |
|---|---|---|
| The window, as the card's document reference | `{time} PO window` (`11:30 AM PO window` · `4:00 PM PO window`) | Batch · Round · Cycle · `7 lines` |
| Before issue — what to buy | `Buy {n} items for {m} Sales Orders` (singular `1 item` · `1 Sales Order`) | `{n} lines from {m} Sales Orders` · a card per Sales Order |
| Before issue — the act and its time | `Issue the POs by {time}` | Review and issue · Order By |
| After issue — what is owed | `{k} POs issued · {x} not sent yet` (singular `1 PO issued`) | Acknowledged · Confirmed by supplier |
| After issue — the act | the earliest unsent PO's send line (Purchasing §5.6.1) | Chase · Follow up · `Send {x} POs to suppliers` |
| The send line, by the supplier's recorded channel | `Click WhatsApp, send {PO No} to {Supplier}` · `Click Email, send {PO No} to {Supplier}` · none recorded: `Send {PO No} to {Supplier}` | treating Open WhatsApp / Open email / Download PDF as sent |
| The completing act | `PO sent to supplier` (the one shared send area, Purchasing §5.6) | a Work tick-box · Mark done |
| Required result | `Every PO issued and marked as sent` | Supplier replied |
| Right panel sections | `To buy` (`{n} items · {m} Sales Orders` per supplier) · `POs to send` (`{PO No} · {Supplier}` · `Sending not confirmed` · `Sent`) | a second send form |
| SO Batch opened from the card | `{time} PO window · {date}` · `Clear filters` | the whole Sales Order's unrelated lines |

## Numbers, dates, money

- **Numbers**: tabular-nums font (`tabular-nums` class). `3 units` / `12 orders`.
- **Dates**: use `fmtDate()` from `@/lib/fmt-date` → `Sun, 19 Jul`. Never
  hand-format. Never `toLocaleDateString`. See THE YEAR RULE below.
- **Relative time**: `Today` / `Tomorrow` are BANNED as a date — see the
  no-relative-date-words ruling above. A live-recomputed HISTORY group
  (`Today · Yesterday · Earlier`) is the one exception, and it is never in
  stored text.
- **Currency**: `RM 1,250.00`. Never `$` or `MYR` in row text.

### A money figure is never rounded to make a column tidy (Loo, 2026-07-28)

**Two decimals, always, and the number on screen is the number owed.**

```
✔  Collect RM 1,250.50
✘  Collect RM 1,251          ← rounded up: the screen now asks for 50 sen nobody owes
✘  Collect RM 1,250          ← rounded down: the screen under-states the debt
✘  Collect RM RM 1,250.00    ← the currency word added twice
```

**The reason is not typography.** A collections figure is what a human will say out loud to a
customer and what a receipt must match. Rounding it makes the portal disagree with the ledger,
and it disagrees in whichever direction is worse for whoever is reading. **Visual consistency
with another column is never a reason to change a money figure** — if two columns must line
up, pad them, do not re-value them.

**This confirms the currency rule above rather than adding to it**, and it names the two ways
it has actually been broken so a chat can grep for them:

| The shape | What it means |
|---|---|
| `maximumFractionDigits: 0` on anything a human reads as money | breaks this rule |
| passing an already-formatted `RM …` string into a helper that adds `RM ` itself | prints the word twice |

**Where a helper owns the `RM `, the caller passes the bare number** — that split is the whole
reason both failures exist, so a caller that formats first is the thing to look for.

---

## Warehouse Settings — owner card 2026-09-09

The one Warehouse configuration surface (`stock/MASTER.md` §11). Two words here are
**exceptions written by the owner**, and the exception is scoped so the older rulings stand:

- **`Save changes`** is the Warehouse Settings header button. It stays banned on the Sales Order
  object page and in the `⚠ {n} changes` bar, whose spelling is still `Discard` · `Save`. The
  difference is real: those name an act inside a form that is already typeable; this one names
  the page's single commit, and the page has no other Save. It obeys the Receiving button law —
  a disabled Save NAMES its gap: `Save changes: say why this date is different`.
- **`Not configured`** is a SETTING nobody has recorded. It is not `Not recorded`, which stays
  the one word for an empty REGISTER cell. A register cell is a fact about a record; a settings
  row is a rule the business has not decided yet, and `Configure it` is the next act.

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The page | **`Warehouse Settings`** | Warehouse Maintenance · Warehouse Config · Site Settings |
| Its five sections | **`Warehouse Details`** · **`Working Hours`** · **`Public Holidays`** · **`Special Dates`** · **`Access`** | Closed Dates · Cut-off · Calendar · Permissions · Roles |
| A setting nobody has recorded | **`Not configured`** | Not set · None · N/A · Empty · a blank · **`0`** |
| A person nobody has named | **`Not assigned`** | Unassigned · Nobody · TBD · — |
| No such individual exists in the ERP at all | **`No individual recorded`** | Unknown person · No contact · a made-up name |
| The site's own state | **`Active`** · **`Closed`** | Open · Operating · Disabled · Inactive |
| The organisation that runs the site | **`Operated by`** | Operator · Vendor · 3PL · Partner. It names an ORGANISATION; a PERSON is `Key contact`, and the two are never merged |
| The person to call at the site | **`Key contact`** | Contact person · PIC · In charge · Owner |
| Goods coming IN | **`Receiving hours`** | Inbound hours · Delivery window · Goods-in |
| Goods going OUT | **`Collection hours`** | Outbound hours · Pickup window · Dispatch |
| That activity is unavailable that day | **`Closed`** | Unavailable · Off · Rest day · Holiday |
| The five kinds of Special Date | **`Closed all day`** · **`Receiving unavailable`** · **`Collection unavailable`** · **`Special receiving hours`** · **`Special collection hours`** | Blackout · Exception · Non-working day |
| The five public-holiday choices | **`Closed`** · **`Receiving only`** · **`Collection only`** · **`Normal working hours`** · **`Special hours`** | Half day · Skeleton crew · Limited |
| The policy nobody has saved | **`Public-holiday policy    Not configured`** | Disabled · Off · Default |
| Why a resolved day is what it is | **`Special hours`** · **`Company closure`** · **`{State} public holiday`** · **`Normal working hours`** · **`Not configured`** | Override · Rule 1 · System default |
| The four Warehouse capabilities | **`Manage Warehouse Settings`** · **`Confirm inbound receipt`** · **`Confirm collection from Warehouse`** · **`Perform stock count`** | Warehouse admin · Full access · Supervisor |

**`Chase`, `Handle`, `Review`, `Manage stock` and `Edit` do not appear on this page.** Neither
does a standing warning such as *"Changes apply to future work and never rewrite recorded
history"* — the rule is enforced by there being no writer, and by the audit trail; a sentence
that repeats a guarantee the operator cannot verify is noise.

---

## Finance ledger words — PROPOSAL, awaiting owner review

**PROPOSAL / NOT LAW.** Words the finance ledger builds (migrations 0475–0479) put on screen
before the owner has ruled on them. Each block names its build and pages; until a ruling, a word
here may appear only on the page its block names. Falsifier: a finance user reads a word here and
cannot say what it means or does. A stored key never reaches the screen.

### Journal · Trial Balance · Self-check (migration 0479)

| Group | Word | Meaning |
|---|---|---|
| Destinations | **`Journal`** | Every ledger entry, newest first. |
| | **`Trial Balance`** | Every account's balance on one day, debits beside credits. |
| | **`Self-check`** | The books test themselves and name what is wrong. |
| Journal columns | **`Entry No`** · **`Date`** · **`Source`** · **`Document`** · **`Narration`** · **`Amount`** · **`Reversal`** | The entry's number, day, what made it, its document, its note, its total, its reversed pair. |
| Journal column, one account picked | **`Running balance`** | The picked account's balance after the entry, counted by the ledger from everything posted before the first day read. Shows only while one account is picked and no column sort is on (the rows then run by date and entry number, newest first). |
| | **`{money} Debit`** · **`{money} Credit`** · **`RM 0.00`** | The side the balance sits on. An asset or expense account on its usual side reads Debit, the other kinds Credit; a balance that turned reads the other side, never a negative figure. |
| | **`The running balances could not be loaded. Try again.`** · **`Try again`** | The balance read failed; the column is not shown, never a blank or a zero. |
| Sources | **`Sales invoice`** · **`Customer payment`** · **`Supplier bill`** · **`Supplier payment`** · **`Payment voucher`** · **`Other debtor invoice`** · **`Other receipt`** · **`Rental payment`** · **`Manual journal`** | What made the entry. |
| | **`{source} reversal`** | The entry that cancels one of those. |
| | **`Other entry`** | A source this list does not name yet. Never the key. |
| Reversed pairs | **`Not reversed`** · **`Reversed`** · **`Reversal`** | The entry stands · it was cancelled · it cancels another. |
| | **`Reversed by {Entry No}`** · **`Reverses {Entry No}`** | Links each half of a pair to the other. |
| Entry lines | **`Account`** · **`Debit`** · **`Credit`** · **`Party`** · **`Memo`** · **`Total`** | One line of an entry, and its totals. |
| | **`Customer · {name}`** · **`Supplier · {name}`** · **`Other party`** · **`No party`** | Who the line belongs to. |
| Entry page | **`Entry`** · **`Lines`** · **`Same document`** | The entry's facts · its lines · other entries on that document. |
| Absent values | **`No document number`** · **`No narration`** · **`No memo`** · **`Name not available`** · **`Account name not available`** | The value is missing, said in words. |
| Journal scope | **`All accounts`** · **`{code} {name} only`** · **`From {date}`** · **`Up to {date}`** · **`Show all entries`** | The account and dates the Journal is narrowed to, and the way out. |
| Buttons | **`Show lines`** · **`Open entry`** · **`Back to Journal`** · **`Open Self-check`** · **`Check again`** | Row expand · open one entry · return · go to the checks · read the checks again. |
| Trial Balance | **`Kind`** · **`Asset`** · **`Liability`** · **`Equity`** · **`Income`** · **`Expense`** · **`Other account`** | The account's kind, used to group the page. |
| | **`As of`** | The day the balances are taken on. |
| | **`Since {date} · No opening balances`** | Figures are movement since the ledger started, not a full position. |
| | **`Difference {money}`** · **`Difference not checked`** | Debits less credits · the read failed, so no figure. |
| Self-check verdicts | **`Clean`** · **`{n} findings`** · **`Finding`** · **`Not checked`** | Nothing wrong · how many problems · this check failed · the read failed. Never zero for a failed read. |
| Self-check cards | **`Debits and credits`** · **`Customer receivables`** · **`Supplier payables`** · **`Rental months`** · **`Ledger checks`** · **`{code} {name}`** | One card per question; one per customer or supplier account. |
| | **`Checked {date and time}`** | When the checks were read. |
| | **`Ledger {money} · Bills {money}`** | One supplier's ledger figure beside its bills less payments. |

Sentences these pages print follow the Empty-state and Error patterns above, for example
`No entries yet. Invoices, payments and bills add entries here.` ·
`The Journal could not be loaded. Try again.` · `No entry has that number. Check it and try again.`
The Self-check finding sentences (`1 line for RM 5.00 names nobody.`) are composed in
`finance-ledger.ts` from the row's own numbers.
A balance on the other side turns the sentence round (`Carres owes customers RM 2,815.00` ·
`suppliers owe Carres RM 100.00`), never a negative figure.

### Reports (Profit and Loss · Balance Sheet)

Page: Finance → `Reports`. Both statements are read from the ledger (migration 0469); every figure
is one the ledger summed. The page also uses these words from the Journal block above, with the same
meaning: `Account` · `Amount` · the kind words · `As of` · `Since {date} · No opening balances` ·
`Account name not available` · `Open Self-check` · `Try again`.

| Group | Word | Meaning | Falsifier (NOT LAW) |
|---|---|---|---|
| Statements | **`Profit and Loss`** | Income less expense for a period. Panel title. | A finance user calls it something else (`P&L`, `Income Statement`) and does not recognise this name. |
| | **`Balance Sheet`** | What Carres has and owes on one day. Panel title. | As above, for `Statement of Financial Position`. |
| Period | **`Month`** | Picks one whole month for the Profit and Loss. | A user picks a month expecting it to change the Balance Sheet too. |
| | **`Custom Date Range`** | Shown in `Month` when the dates are not one whole month. | A user reads it as a button that opens a date range. |
| | **`From`** · **`Up to`** | The first and last day of the Profit and Loss, as field labels. `Up to` includes that day. | A user asks whether the `Up to` day is included. |
| Totals | **`Net result`** | Income less expense for the period, as the ledger served it. Bottom line of the Profit and Loss. | A user reads a negative figure here and does not see it is a loss. |
| | **`Net result not yet closed`** | Income less expense up to the day, not yet moved into equity. A line inside Equity. | A user adds it to Equity a second time, not seeing it is already in the Equity total. |
| Accounts | **`Advances to suppliers`** | The name of account 1230 (migration 0507), the line label on Reports → Balance Sheet and in the month-end pack. Money Carres paid to suppliers before their bill: a supplier whose payables balance is below zero. The Balance Sheet shows that money here and leaves it out of Payables (report only — the Trial Balance and the Journal still show it on 2110, or 2120 for an other creditor). **APPROVED (YH, 14 Sep 2026).** | A finance user reads it as money lent (1250 Loans and advances given) or as a supplier claim (1220) and looks for it in the wrong place. |
| Sentences | **`No income in this period.`** · **`No expenses in this period.`** | Under the Profit and Loss Income or Expense band when every account in it is at RM 0.00. APPROVED (YH, 14 Sep 2026). | A user opens the Journal for that period and finds income or expense entries that did not cancel out. |
| | **`No assets on this day.`** · **`No liabilities on this day.`** · **`No equity on this day.`** | Under the Balance Sheet Asset, Liability or Equity band when every account in it is at RM 0.00. APPROVED (YH, 14 Sep 2026). | As above, for the day. |
| | **`Includes {money} from customers who paid before their invoice.`** | About `2210 Customer deposits held`. Shown in the tooltip of the info mark next to the account on Reports → Balance Sheet, and as its own row in the month-end pack. A customer whose receivable balance is below zero paid before the invoice; the Balance Sheet shows that money here and leaves it out of Receivables (migration 0506, report only — the Trial Balance and the Journal still show it on 1210). The line label is the account's own name. **APPROVED (YH, 14 Sep 2026).** | A finance user opens 2210 in the Journal, finds no entries, and cannot tell where the figure came from. |
| | **`Leaves out {money} that customers paid before their invoice.`** | About `1210 Trade receivables`. Shown in the tooltip of the info mark next to the account on Reports → Balance Sheet, and as its own row in the month-end pack. The other side of the note on 2210: the amount 0506 moved off receivables, so the line still reconciles to the Trial Balance and the Journal. **APPROVED (YH, 14 Sep 2026).** | A finance user compares Receivables with 1210 on the Trial Balance, sees two different numbers, and cannot tell why. |
| | **`Includes {money} paid to suppliers before their bill.`** | About `1230 Advances to suppliers`. Shown in the tooltip of the info mark next to the account on Reports → Balance Sheet, and as its own row in the month-end pack. A supplier whose payables balance is below zero was paid before its bill; the Balance Sheet shows that money here and leaves it out of Payables (migration 0507, report only — the Trial Balance and the Journal still show it on 2110, or 2120 for an other creditor). The line label is the account's own name. **APPROVED (YH, 14 Sep 2026).** | A finance user opens 1230 in the Journal, finds no entries, and cannot tell where the figure came from. |
| | **`Leaves out {money} paid to suppliers before their bill.`** | About `2110 Trade payables` (and `2120 Other payables`). Shown in the tooltip of the info mark next to the account on Reports → Balance Sheet, and as its own row in the month-end pack. The other side of the note on 1230: the amount 0507 moved off payables, so the line still reconciles to the Trial Balance and the Journal. **APPROVED (YH, 14 Sep 2026).** | A finance user compares Payables with 2110 on the Trial Balance, sees two different numbers, and cannot tell why. |
| | **`Shows the stock on hand from Stock's Units, {money} more than the books hold. It is provisional until Stock confirms the month.`** (or `less`) | About the stock account (AutoCount's SBS, `330-0000`). Shown in the tooltip of the info mark next to it on Reports → Balance Sheet, under All departments. The line shows the stock on hand worked out from Stock's Units on the day in place of what the books hold, and the difference joins `Net result not yet closed` (migration 0688, Chew 2026-10-12, Finance MASTER §3.5). **PROPOSAL / PENDING CHEW.** | A user expects the line to match the Trial Balance. |
| | **`Stock at the start and at the end of the period is worked out from Stock's Units. It is provisional until Stock confirms the month, and a Unit with no cost recorded is not counted. Stock value under Reports lists the Units.`** | Under the Profit and Loss, under All departments. The opening stock (SOS, `600-0000`) adds to the cost of goods sold and the closing stock (SCS, `620-0000`) takes off it (0688). **PROPOSAL / PENDING CHEW.** | A user reads the closing stock's minus as a mistake. |
| | **`Stock is worked out from Stock's Units on this day. It is provisional until Stock confirms the month, and a Unit with no cost recorded is not counted. Stock value under Reports lists the Units.`** | Under the Balance Sheet, under All departments (0688). **PROPOSAL / PENDING CHEW.** | As above. |
| | **`Stock on hand is shown under All only: it is not split by channel.`** | Under either statement when a department is chosen (0688). **PROPOSAL / PENDING CHEW.** | A user looks for a channel's stock. |
| | **`⚠ Assets differ from liabilities plus equity by {money}.`** | The ledger's own check failed on that day; followed by `Open Self-check`. The only place the difference prints. | A user cannot tell which side is larger, and needs to. |
| | **`The ledger has no start date yet. Nothing can be totalled.`** | The ledger has no go-live day, so neither statement can be read. | A user does not know who sets the start date. |
| | **`The ledger started on {date}. Pick a day from then on.`** | The chosen day or period ends before go-live. | A user picks a later day and still sees it. |
| | **`The profit and loss could not be loaded. Try again.`** · **`The balance sheet could not be loaded. Try again.`** | The read failed; no figure is shown. Same sentence as the API sends. | A user retries and gets the same sentence every time, so `Try again` promises nothing. |
| By month | **`One period`** · **`By month`** | The tab bar on the Profit and Loss. `One period` is the statement for the `Month` or the `From` and `Up to` days; `By month` is one column per month. | A user picks `By month` and looks for the `Month` field to choose which months. |
| | **`One day`** · **`By month`** | The tab bar on the Balance Sheet. `One day` is the statement `As of` one day; `By month` is one column per month, each as of that month's last day (today for this month). | A user reads a `By month` column as the movement in that month, not the position on its last day. |
| | **`Profit and Loss view`** · **`Balance Sheet view`** | What each tab bar switches, for a screen reader. Never drawn. | A screen reader user cannot tell which statement the tabs change. |
| | **`Months`** · **`3 months`** · **`6 months`** · **`12 months`** | How many month columns `By month` shows, the latest month first and older months to the right. Six when nothing is picked. | A user wants a month further back than twelve and cannot find where to get it. |
| | **`Profit and Loss by month`** · **`Balance Sheet by month`** | The by month table's name for a screen reader, the first line of its Excel file, and the start of the file name: `Profit and Loss by month {Mon YYYY} to {Mon YYYY}.xlsx`, with the department name last when one is picked. The table reuses `Account`, the kind words, `Net result`, `Net result not yet closed`, `Export Excel`, `Department` and, only when a month does not balance, `Assets differ from liabilities plus equity by`. | A column in the file or on screen differs from the statement for that month and department. |
| | **`The ledger started on {date}. Months before then have no figures.`** | Above the by month table when some of its months ended before go-live. Those columns print nothing, never RM 0.00. When every month ended before go-live, the table is replaced by `The ledger started on {date}. Pick a day from then on.` | A user reads an empty column as a month with no sales. |

### Manual journal (principal only)

**PROPOSAL / NOT LAW.** The words of the principal's manual journal door on the Journal
(`?entry=new`, `ManualJournalForm.tsx`, `routes/finance/manual-journals.ts`). They may appear only
there. Falsifier: the principal reads one of these and cannot say what happens next, or records
a second entry because a sentence told her to try again after the first one stood.

| Group | Word | Meaning |
|---|---|---|
| Door | **`New journal entry`** | The Journal's one create action (Row 2), principal only; also the form's heading. Same pattern as `New receipt`. |
| Form | **`Entry`** · **`Lines`** · **`Date`** · **`Narration`** · **`Account`** · **`Debit`** · **`Credit`** · **`Memo`** · **`Add line`** · **`Remove`** · **`Back to Journal`** | Reused from the Journal block and the line-list controls; nothing new. |
| | **`Choose an account`** · **`Loading accounts…`** | The account picker empty, and while the chart loads. |
| | **`The ledger started on {date}. Opening balances take that date.`** | The date hint. |
| | **`Customer, supplier and other party accounts are not listed. They move only through their own documents.`** | Why control accounts are missing from the picker. |
| | **`Total · Debit {money} · Credit {money} · Difference {money}`** | The live totals; the difference is red until it is RM 0.00. |
| Button | **`Record journal entry`** | Records the entry; it gets its JE number at once. Asks first. Same verb as `Record receipt`. |
| | **`Record journal entry: {gap}`**, gaps: `choose the date` · `choose a day from {date} on` · `type the narration` · `check line {n}` · `choose an account on line {n}` · `type a debit or a credit on line {n}` · `add a second line` · `the total is larger than the ledger can hold` · `make debits equal credits` | The disabled button names the first thing missing (the `Save method — type a name` pattern). |
| Dialog | **`Record this journal entry?`** · **`{money} debit and credit, dated {date}. A recorded entry cannot be changed. To correct it, record another entry.`** · **`It gets its entry number now.`** · **`Cancel`** · **`Record journal entry`** | The ask-first dialog. |
| Done | **`Journal entry recorded.`** | The toast; the new entry then opens. |
| Unknown outcome | **`The connection dropped. Check the Journal for this entry before you record it again.`** · **`The answer did not come back. Check the Journal for this entry before you record it again.`** | No answer came back, so the entry may stand, and the API cannot vouch that the request key (0502) is honoured. Never `Try again`: a second press could be a second entry. |
| | **`The answer did not come back. Press Record journal entry again. This entry is never recorded twice.`** | No answer came back, and the API has seen the keyed `gl_manual_journal` answer (0502 applied). The form keeps one request key per entry, so a second press returns the first entry or records it once. Shown only on a 503 with `retry_safe: true`. |
| Resend refused | **`This entry was already recorded as {entry no} before it was changed. Open it in the Journal. To record another, start a New journal entry.`** (without a number: `This entry was already recorded before it was changed. …`) | The same request key came back with other details (`idempotency_mismatch`): the first press stood, then the form was edited. Nothing new is recorded. |
| Field refusals | `Type the amount in numbers, like 1500.00.` · `The amount must be more than RM 0.00.` · `An amount has at most two decimals.` · `The amount is larger than the ledger can hold.` · `A line takes a debit or a credit, not both.` | Under the field as it is typed. |
| Entry refusals | `Choose the entry date.` · `Type the narration.` · `The narration is at most 500 characters.` · `A memo is at most 500 characters.` · `Choose an account on every line.` · `Type a debit or a credit on every line.` · `A journal entry needs at least two lines.` · `A journal entry takes at most 100 lines.` · `Debits and credits must be equal.` · `The total is larger than the ledger can hold.` · `The entry adds up to RM 0.00.` · `The ledger started on {date}. Pick a day from then on.` · `The entry date is before the ledger started.` · `The ledger has no start date yet.` · `The lines could not be read. Check them and try again.` | The whole entry is refused; the form stays as typed. |
| Line refusals | `Line {n} ` + `uses a customer, supplier or other party account. Those accounts move only through their own documents.` · `has no account. Choose one.` · `names an account that is not in the chart.` · `names an account that is no longer in use.` · `names a heading account. Choose an account under it.` · `needs its amount in numbers.` · `has an amount below RM 0.00. Put it on the other side instead.` · `has a debit and a credit. A line takes one of them, not both.` · `has no debit and no credit.` · `could not be read. Check it and try again.` | The ledger refused one line and names it (`A line …` when it gives no number). |
| Other refusals | `Only the principal may record a journal entry.` · `The journal entry could not be recorded. Try again.` (the database answered and rolled back) · `The journal entry was refused. Check it and try again.` · `The chart of accounts could not be loaded. Try again.` | Who may, and the fallbacks. |


### Supplier bills and payment vouchers (migration 0477)

Pages: Finance → `Bills`, `Payment Vouchers`, `Unpaid by Supplier`; the AP drawer's doors.

| Where | Word on screen | Stored value it replaces | Note |
|---|---|---|---|
| Destination / nav | **Bills** · **Payment Vouchers** · **Unpaid by Supplier** | — | three listings, each its own menu row; their toolbar switch is retired (Chew, 5 Oct 2026: the menu is the one way between them); the Finance sidebar names the third **AP · Payables** (RULING below) |
| Bill status | **Draft** · **Confirmed** · **Cancelled** | `draft` · `confirmed` · `cancelled` | `Posted` never reaches the screen: a confirmed bill *is* entered in the ledger |
| Voucher status | **Draft** · **Prepared** · **Checked** · **Approved** · **Cancelled** | same, lower case | `Voided` never reaches the screen |
| Voucher purpose | **Pay supplier bills** · **Direct payment** | `SUPPLIER_BILLS` · `DIRECT` | |
| Pay method | **Bank transfer** · **Cheque** · **Cash** · **Other** | `BANK_TRANSFER` … | |
| History | **Created** · **Changed** · **Confirmed** · **Prepared** · **Checked** · **Approved** · **Returned to draft** · **Cancelled** · **File added** | `created` … `file_added` | |
| Creditor type | **Supplier** · **Other creditor** | `suppliers.kind` | an other creditor is a landlord, an advertiser, a lorry company on credit — its bills go to 2120 Other payables |
| Money a SUPPLIER is still owed | **Unpaid** | — | `Outstanding` stays customer money only (§ Vocabulary); `Balance` stays banned for money |
| Voucher form | **Left to pay** · **Pay now** · **Paid from** · **Payee** | — | the voucher **Total** is added up, never typed |
| Price check | **Same as PO price** · **RM x above PO price** · **RM x below PO price** · **No PO price** · **`n` lines differ from PO** | — | a flag, never a block |
| Line source | **Not from a GRN** | `warehouse_receipt_id is null` | |
| No number yet | **Draft, no number yet** | `bill_no` / `voucher_no` null | numbers are drawn on confirm / prepare |
| Ledger link | **Ledger entry** · **reversed by `JE-…`** | `gl_entries` | |
| An unknown stored value | **Not known** | anything the word map lacks | never the raw value |
| Buttons | **+ New Bill** · **Convert GRN to bill** · **Confirm bill** · **Cancel bill** · **+ New Payment Voucher** · **Prepare voucher** · **Check voucher** · **Approve payment** · **Return to draft** · **Cancel voucher** · **Add other creditor** · **Attach file** · **Use this GRN** | — | form buttons stay `Save` / `Cancel`; line lists stay `+ Add line` / `Remove` |
| Bill form: the disabled Save NAMES its gap (the Receiving button law; first gap wins, top to bottom); in Finance a colon joins Save and the gap | **Save: pick the supplier** · **Save: type the supplier invoice No** · **Save: pick the bill date** · **Save: add a line** · **Save: type the amount on line `n`** · **Save: pick the department on line `n`** | — | a greyed `Save` that says nothing is the defect this row closes |
| Payment voucher form: the disabled Save NAMES its gap (the Receiving button law; first gap wins, top to bottom) | **Save: pick the supplier** · **Save: type the payee** · **Save: pick the voucher date** · **Save: pick Paid from** · **Save: type the Pay now amount on each ticked bill** · **Save: type the advance in numbers** · **Save: tick a bill or type an advance** · **Save: pick the account on line `n`** · **Save: type the description on line `n`** · **Save: type the amount on line `n`** · **Save: pick the department on line `n`** · **Save: add a line** · **Save: the total must be above RM 0.00** | — | the supplier, line amount, department and add a line words are the bill row's approved words, reused |

**Three dictionary conflicts, reported rather than decided:**

1. **`Prepare`** was retired with `Prepare PO` on 2026-07-30. The voucher's first step keeps
   it (`Prepare voucher`) because the brief names the Houzs structure Draft → Prepared →
   Checked → Approved, and the preparer is the person the separation-of-duties rule excludes
   from the next two steps. *Overturned by:* an owner ruling for another word (e.g. `Submit
   voucher`); only the word map and the button change.
2. **`Check`** means establishing a missing fact. `Check voucher` fits loosely — the fact
   established is "the bills, amounts and payee match the papers attached" — but the object is
   a document, not an absent fact. *Overturned by:* the owner reading `Check` as the
   Purchasing-only verb.
3. **`Approve`** is ruled for a purchase nobody's customer ordered. `Approve payment` names what
   is approved, as the rule demands, but widens the verb to money leaving Carres. *Overturned
   by:* an owner ruling that money out takes its own verb (e.g. `Release payment`).

The brief's `Reject` is shown as **`Return to draft`**: the voucher goes back to the person who
prepared it, which is the dictionary's `Return` exactly.
**NOT LAW.** Words the finance ledger builds put on screen that this dictionary did not have.
Each carries its meaning; the owner accepts, renames or strikes it.

### Invoice doors and payment methods (migration 0476)

| Meaning | Proposed words | Do NOT use |
|---|---|---|
| The ledger account a payment method's money lands in (Settings → Payment → Payment methods) | **`Money account`** · `Money account: {code} · {name}` | GL account · Posting account · Clearing |
| A method with no money account yet (reuses the Warehouse Settings word for an unrecorded setting) | **`Money account: Not configured`** | Not set · None · a blank |
| The door that adds a method | **`Add a payment method`** | New method · + Method · Create |
| The method form's Save, naming its gap while disabled | **`Save method`** · `Save method: type a name` · `Save method: choose a money account` | Save changes · Submit |
| The account picker's empty state | **`Choose a money account`** | Select · Pick one |
| The saved toast / the failed read | **`Payment method saved`** · `Payment methods could not be loaded. Try again.` | Success! · Error |
| The proof a manager-added method asks for (the six governed methods keep their §16 words) | **`Payment proof`** | Attachment · Upload · Evidence file |
| The method the provider records (a receipt row, never a manual choice) | **`Online payment`** | e-wallet · Stripe · Online |
| An invoice before the issue draws its number (Generate invoice header · PDF preview stamp) | **`Draft`** · **`DRAFT`** on the preview paper | a predicted `INV-YYYY-…` number · Pending |
| Where a Sales Invoice is issued (the old AR drawer door is gone) | **`To issue a Sales Invoice, open the order and choose Generate invoice.`** | Issue invoice (AR drawer) |
| The correction door on an issued invoice | **`Void and replace`** · `Void and replace: say why this invoice is wrong` | Void invoice · Cancel invoice · Edit invoice |
| Its reason field | **`Why is this invoice wrong?`** | Void reason · Remarks |
| What it will do, said before the act | **`{INV No} is voided and keeps its paper. A replacement draft with the same lines is created; issue it from the order with Generate invoice. It gets a new number.`** | Are you sure? |
| After the act | **`{INV No} voided — the replacement draft is ready. Issue it from the order: Generate invoice.`** | Done · Voided successfully |

### Money in that is not a sale — Other debtors and Other receipts (migration 0478)

| Word | Meaning |
|---|---|
| `Other debtors` | Finance destination: parties that are not customers and owe Carres money, and the invoices raised to them. |
| `Other receipts` | Finance destination: money into our bank or cash that is not customer order money (loan in, director's money, other income, or payment of an other debtor invoice). |
| `Party` / `Parties` | Someone Carres bills or receives money from who is neither a customer nor a supplier — a sister company, a lender, a director. |
| `Company or person` · `SSM or IC number` | The party's kind and its registration number. |
| `New invoice` · `New party` · `New receipt` | The one create action on each register (Row 2). |
| `Issue invoice` | Gives the draft its ARI number and adds its total to what the party owes. Asks first. |
| `Save draft` | Keeps the invoice without a number; it owes nothing yet. |
| `Cancel invoice` | A draft simply stops. An issued invoice is reversed on its own date by the finance approver. |
| `Record receipt` | Records money received; it gets its RV number at once. Asks first. Same verb as `Record payment`. |
| `Cancel receipt` | The finance approver reverses a receipt; the invoices it paid owe that money again. |
| `Draft` · `Issued` · `Cancelled` | An other debtor invoice's status. |
| `Recorded` · `Cancelled` | An other receipt's status (the database words `posted` / `voided` never reach the screen). |
| `Draft, no number yet` | The Invoice No cell of a draft. |
| `Not issued yet` · `Paid in full` | The Outstanding cell of a draft, and of an issued invoice with nothing left to pay. |
| `Outstanding` | Extended here: what a party that is not a customer still owes on issued invoices. `Balance` stays banned. |
| `What for` | The column saying what an invoice or receipt was for, in the chart's own account names. |
| `Received from` · `Received into` · `Payer name` | Who paid; which bank or cash account the money went into; the payer when there is no party. |
| `Against invoices` · `Received for {ARI No} (RM)` | The part of a receipt that pays a party's open invoices. |
| `Ledger entry {JE No}` | The History line naming the journal entry a document posted or reversed. |
| `Active` · `Not active` | Whether a party can be chosen on a new invoice or receipt. |

### Supplier advances (migrations 0484–0485)

`Advance` itself is **APPROVED** — YH ruled it on 11 Sep 2026 for money paid to a supplier before
its bill: the voucher's advance box, the knock-off on the bill, and the unused-advance column on
Unpaid by Supplier (see the Vocabulary row). The money back number's prefix `SMB` is **APPROVED**
— YH ruled it on 14 Sep 2026. Every other word below is **PROPOSAL — PENDING APPROVAL**, listed
with where it appears.

| Word | Where · meaning |
|---|---|
| `Advance` (field) · `Money paid before the bill. It is applied to a bill later, or the supplier sends it back.` | Payment voucher form, the Advance card under Bills to pay. |
| `Pays confirmed bills, or an advance before the bill.` | The Purpose help on the voucher form (replaces the 0477 sentence's first clause). |
| `An advance cannot be less than RM 0.00` | Form and API refusal. |
| `No advance` · `{RM} · {RM} left` | The Advance column of the Payment Vouchers register. |
| `Advance on this voucher` · `Applied to bills` · `Money back` · `Advance left` | The voucher's Advance card and its facts. |
| `Not paid yet. Approving the payment pays it` | Advance left before the voucher is approved. |
| `Apply advance` · `Apply advance to a bill?` · `Apply advance to this bill?` | Action on the voucher's Advance card and the bill's Payments card, and its modal. |
| `Take advance off` · `Take this advance off the bill?` | Undo one knock-off; needs a reason. |
| `Record money back` · `Cancel money back` · `Cancel this money back?` | The supplier sent part of an advance back (money back); the approver reverses it. |
| `Advance applied` · `Advance taken off` · `Money back recorded` · `Money back cancelled` | History lines (event words) and toasts. |
| `Applied` · `Taken off` | A knock-off's status (database `applied` / `cancelled`). |
| `Recorded` · `Cancelled` | A money back's status (database `posted` / `voided`) — same pair as Other receipts. |
| `Money back No` · `SMB-YYMMDD-NNNN` | The money back number. Prefix SMB = supplier money back, **APPROVED** (YH, 14 Sep 2026); it is one line, `supplier_money_back_prefix()` in 0485. |
| `This money back was already recorded as {No} with different details. Open the form again to record another.` | Refusal (`idempotency_mismatch`) when a key is re-sent with a different voucher, amount, account or date. |
| `Received into` | Reused from 0478: the bank or cash account the money back came into. |
| `Advance from {PV No}` | A knock-off row on a bill's Payments card. |
| `This supplier has no advance left.` · `Choose the advance` · `Choose the bill` · `Loading advances…` · `The advances could not be loaded. Try again.` | The Apply advance modal. |
| `More than can be applied` · `More than the advance left` | Amount warnings in the modals. |
| `Nothing is entered in the ledger: the advance is already on the supplier's account. The bill shows it as paid by this amount.` | Apply advance modal. |
| `Nothing is entered in the ledger. The bill is unpaid again by this amount, and the advance is left to use.` | Take advance off modal. |
| `The supplier sent part of the advance on {PV No} back. It is entered in the ledger on the date below.` | Record money back modal. |
| `The ledger entry is reversed on its own date, and the amount is left on the advance again.` | Cancel money back modal. |
| `An advance applied to a bill or sent back must be taken off or cancelled first.` | Added to the cancel-voucher sentence when the voucher carries an advance. |
| `A bill already on a payment voucher, or with an advance applied, cannot be cancelled.` | Cancel bill sentence (extends 0477's). |
| `Advance Left` · `Unpaid After Advance` | Columns on Unpaid by Supplier (`advance_open`, `net_owing`). |
| `Show all suppliers` | PROPOSAL (Chew 2026-10-13, the Finance look): the checkbox on Unpaid by Supplier that adds the suppliers with nothing open. |
| `Supplier money back` · `Supplier money back reversal` | The Journal's Source for `SUPPLIER_MONEY_BACK` and its reversal (finance-ledger.ts). |
| `{Bill No} · {Supplier invoice} · {RM} left to pay` | An option in the Bill picker of Apply advance (from the voucher). |
| `{PV No} · {date} · {RM} left` | An option in the Advance picker of Apply advance (from the bill). |
| `Taken off — {reason}` · `Cancelled — {reason}` | Status cell of a knock-off taken off, and of a money back cancelled, with the reason. |
| `This voucher is cancelled, so its advance was never paid or has been reversed.` | The Advance card of a cancelled voucher, in place of Applied / Money back / Advance left. |
| `Loading accounts…` · `The accounts could not be loaded. Try again.` | Record money back, in place of the Received into list while it loads or fails. |
| `Advance` (picker label) · `Bill` · `Date` · `Amount` · `Reference` | Field labels in the Apply advance and Record money back modals. |
| `Bill No` · `Supplier invoice` · `Draft bill` · `Loading bills…` · `The bills could not be loaded. Try again.` · `This supplier has no confirmed bill left to pay.` · `Choose the bank or cash account` · `Bank reference or cheque No` | Reused from 0477 — the Apply advance and Record money back modals and the knock-off table. |

### Money moves and the three-person voucher (migration 0529)

**PROPOSAL — PENDING APPROVAL.** Every word below is new. Page: `Money moves` at
`/finance/money-moves` (Finance sidebar, after `Other receipts`), and one new refusal on the
payment voucher's Approve.

| Word | Where · meaning |
|---|---|
| `Money moves` | Sidebar row, page header and export name: Finance moving its own money between its own accounts. |
| `New money move` · `Prepare money move` | Toolbar button that opens the form; the form's press (prepares, posts nothing). |
| `Bank transfer` · `Card payout` | The two kinds (`TRANSFER` · `CARD_PAYOUT`), and the Journal's Source for `MONEY_TRANSFER` / `CARD_PAYOUT` (with ` reversal`). `Bank transfer` is already a pay-method word. |
| `Move No` · `MM-YYMMDD-NNNN` | The number column and the number (prefix MM = money move). |
| `Kind` · `Date` · `Paid from` · `Paid into` · `Amount` · `Fee` · `Reference` · `Note` · `Status` | Register columns and form labels. `Paid into` is new; the rest are reused. |
| `Amount (RM)` · `Paid into the bank (RM)` · `Card company fee (RM)` · `{RM} leaves {code}` | Form amount label for a transfer · for a card payout · the fee · the gross hint under the fee. |
| `Prepared` · `Approved` · `Reversed` · `Cancelled` | Status (database `prepared` · `approved` · `reversed` · `cancelled`). |
| `Approve` · `Cancel money move` · `Cancel this money move?` | Row actions and the cancel modal title. |
| `Nothing was entered in the ledger yet.` · `The ledger entry is reversed on the money move date.` | Cancel modal description for a prepared · an approved move. |
| `Nothing is entered in the ledger until another finance approver approves it.` | The form's description. |
| `You prepared this. Another finance approver approves it.` | Expanded row of your own prepared move. |
| `{RM gross} from {account} · {RM} into {account} · Fee {RM}` · `Prepared · {when} · {name}` · `Approved · {when} · {name}` | Expanded row facts and history. |
| `No reference` · `No note` · `No reason on file` · `Name not available` | Empty values in the Reference column and the expanded row (reused from Other debtors). |
| `{n} money moves · {n} to approve` · `Search money moves…` · `Inspect money move` | Register footer, search placeholder, expand control. |
| `No money move yet. Press New money move to record a bank transfer or a card payout.` | Empty state. |
| `Money move prepared. A finance approver approves it next.` · `{MM No} approved.` · `Money move cancelled.` | Toasts. |
| `Choose where the money came from.` · `Choose where the money went.` · `The money must move between two different accounts.` · `A bank transfer has no fee.` · `Choose a bank transfer or a card payout.` · `The fee cannot be below RM 0.00.` · `Type the fee.` | Form refusals (shared schema). |
| `Paid from must be a cash or bank account in use.` · `Paid into must be a cash or bank account in use.` · `A card payout comes from a card or online holding account in use.` · `A card payout goes into a bank account in use.` · `A bank transfer has no fee. Record a bank charge on a payment voucher.` · `The amount must be more than RM 0.00, in sen at most.` · `The fee must be RM 0.00 or more, in sen at most.` · `Choose the date the money moved.` · `Only Finance records a money move.` · `Approving a money move takes the finance approver.` · `You prepared money move {MM No}, so somebody else must approve it.` · `Money move {MM No} is {status}, so it cannot be approved.` · `Reversing a posted money move takes the finance approver.` · `Type why the money move is cancelled.` · `Money move {MM No} is already {status}.` · `Money moves are for Finance.` | Database refusals, shown as they come. |
| `You checked payment voucher {PV No}, so somebody else must approve it. Three different people prepare, check and approve a payment.` | Payment voucher Approve refusal (`checker_cannot_approve`). |

### Finance Dashboard · AR · Receivables (build/finance-old-reads)

**RULING — YH, 2026-09-14.** The Finance sidebar row that opens `/finance/ap-outstanding` is
**`AP · Payables`** again (PR #1248 had renamed it `Unpaid by Supplier`), and it sits above
`AR · Receivables`: `Dashboard` · `AP · Payables` · `AR · Receivables`, then the rest. The page
it opens is unchanged; its header keeps `Unpaid by Supplier` (the Bills toolbar switch that also
said it is retired, Chew 2026-10-05). The
Dashboard keeps its pre-#1248 layout (figure tiles, then the Payables card) with every number
read through `money-owed.ts`.

**PROPOSAL / NOT LAW** for the rest of this block. Pages: Finance → `Dashboard` and
`AR · Receivables`, and the AR drawer. Both figures add up the same per-row numbers as the page
they open (`money-owed.ts`). The words may appear only on these pages until the owner rules.

| Word on screen | Meaning | Falsifier |
|---|---|---|
| `AP · Payables` | RULING: the Finance sidebar row and the Dashboard card for what Carres still owes suppliers and other creditors on confirmed bills. | — (owner ruling) |
| `AR · Receivables` | Destination: every order a customer still owes money on, where Finance records a receipt. | The owner rules one global Dashboard with no Finance AR page (COPY 1690), or recording moves to the Invoices register. |
| `Outstanding` · `Unpaid` · `{n} orders` · `{n} suppliers` | Dashboard figure tiles: what customers still owe HQ (storage included, unpriced orders left out), and what Carres still owes on confirmed bills; the count under each. | A tile differs from the footer of the page its door opens. |
| `Open AR · Receivables` · `Open AP · Payables` · `Open invoice` | Doors to the page that adds a figure up, and to the order's invoice (`Open {module}`). | A door opens a page whose total differs from the figure it sits under. |
| `includes storage {RM}` | Second line under Outstanding: the storage part of what the customer owes (Payment MASTER). | Storage owed shows as a separate total that the Outstanding figure leaves out. |
| `Could not load {source}` · `Last available {date and time} · {RM}` · `Try again` | A figure whose read failed: said in words, never RM 0.00, with the last figure it had. | A failed read shows a zero or a blank. |
| `Invoices could not be loaded. Try again.` | The AR register's failed read (Error pattern). | The page shows an empty list when the read failed. |
| `No customer owes money.` | The AR register's empty state with no filter and no age condition on: nothing at all is owed. Also Reports → Payment · Customer balances when no order is excluded for having no value. | It shows while an order still owes money, or while a filter is what emptied the list. |
| `No customer in this department owes money.` | The AR register's empty state while the Department filter names one department (or one type) and nothing in it owes. | It shows with the Department filter on All. |
| `No order owing money matches these filters` | The AR register's no-match state — the search box or a column filter matched nothing, carrying the `Clear filters` door (Listing Standard, the same pattern as `No sales orders match these filters`). | It shows while the list is empty for a reason no filter can clear. |
| `No order with a recorded value owes money.` | Reports → Payment · Customer balances, when every remaining balance is settled AND orders with no recorded value are excluded: the section cannot say nobody owes, only that nothing it can read does. | It shows while no order is excluded, or while a priced order still owes. |
| `Search orders…` | Search placeholder on the AR register. | Search also matches something that is not an order or customer. |
| `SO not available` | The SO No cell when the order has no SO number (absent value in words). | A raw id or blank shows instead. |
| `Record payment received` · `Receipt failed: {reason}` · `Recorded {RM} for SO-{n}` | Heading, failure and success of the drawer's Record receipt form. | The form fails silently. |
| `Type the amount.` · `Type the amount in numbers, like 1500.00.` · `The amount must be more than RM 0.00.` · `An amount has at most two decimals.` | PROPOSAL, awaiting approval (branch fix/finance-ar-receipt-safe): under the drawer's Amount field while what is typed cannot be recorded; Confirm stays off until it can. The same words as the Manual Journal field refusals. They replace `Amount must be positive`. Commas are thousands (`1,200.00` is RM 1,200.00). | The form records `1,200.00` as RM 1.00, or `1200abc` as RM 1,200.00, or Confirm works while a refusal shows. |
| `This receipt is already recorded with another amount. Cancel, then check Payment history.` | PROPOSAL, awaiting approval (branch fix/finance-ar-receipt-safe): the reason in `Receipt failed: {reason}` when the form's first try was recorded but its answer was lost, and the retry has a changed amount. The form keeps one key while it is open, so the server refuses the second payment. | The same money is recorded twice, or the database's own sentence shows. |
| `No receipts recorded yet.` · `Receipt number missing` · `Method not recorded` · `VOIDED` | Payment history: none yet · a receipt without its RC number · a receipt without its method · a cancelled receipt. | A stored method key or a blank reaches the screen. |
| `Overdue (>30d)` | Dashboard tile, and the AR register's removable condition, for what customers still owe on sales invoices issued more than 30 days ago (Malaysia days; the old `finance_ar_aging` buckets, aged from the invoice date by owner ruling YH 18 Sep 2026 — not a due date). An order whose invoice is not issued is never counted. Kept in the pre-#1248 spelling by the owner's 2026-09-14 layout ruling; it breaks "No abbreviations" and is flagged for a ruling. | The tile differs from the AR register's footer at `?age=over-30`, or an invoice issued exactly 30 days ago is counted. |
| `A/R Aging · Outstanding by age` · `{bucket} days` (`0-30 days` · `31-60 days` · `61-90 days` · `90+ days`) · `{RM} · {n} orders` | The Dashboard's aging card: what customers owe, split by how many days ago the sales invoice was issued; each row opens AR · Receivables narrowed to that age. An order whose invoice is not issued yet stays in Outstanding and is in no bucket. Pre-#1248 heading kept by the owner ruling; `A/R` flagged as above. | A bucket differs from the AR register's footer at that `?age=`, or the four buckets do not add up to Outstanding less the orders whose invoice is not issued yet. |
| `Age` · `{n} days` · `1 day` · `Not issued yet` | The AR register's Age column: days since the sales invoice was issued (owner ruling YH 18 Sep 2026); an order whose invoice is still a draft reads `Not issued yet` — the same words the Other debtors Outstanding cell uses for a draft, here meaning the order's sales invoice. | An order whose invoice is not issued shows 0 days or lands in a bucket or in Overdue. |
| `No order owing money is this old.` | The AR register's empty state while an age condition is on. | It shows while an order of that age still owes money. |
| `Net cash · 12 wks` · `In {RM} · Out {RM}` · `Since {date} · {n} of 12 weeks` · `Since {date}` | Dashboard tile: money in less money out on the cash and bank accounts (under 1100 in the chart) over the last twelve weeks, never before the ledger's go-live; the second line shows while fewer than twelve whole weeks exist — with the count while fewer than twelve week columns exist, and as `Since {date}` alone when twelve columns show but the first starts mid-week on go-live (never `12 of 12 weeks`). It is a movement, never a balance: the ledger has no opening balances. Pre-#1248 spelling kept by the owner ruling; `wks` flagged as above. | The tile differs from the sum of the Cashflow weeks, or from the cash and bank rows of the Trial Balance over the same days. |
| `Cashflow · Last 12 weeks` · `Money in less money out on cash and bank accounts · No opening balances` · `Inflow` · `Outflow` · `Inflow total` · `Outflow total` · `Net` · `The ledger started on {date}. {n} of 12 weeks so far.` · `The ledger started on {date}.` | The Dashboard's weekly chart of the same movement: one column per week, the week's net under it, and the totals. The notice carries the count only while fewer than twelve week columns exist; with twelve columns whose first starts mid-week on go-live it names the date alone. | A week's column counts an entry dated outside that week, or a move between two cash accounts shows as In or Out. |
| `Could not load Cash and bank` · `Could not load Journal` · `The ledger has no start date yet.` · `The ledger starts on {date}.` | A Dashboard ledger read that failed, a ledger with no go-live date, and a go-live date still ahead of today (no week has begun): said in words in place of the Net cash figure and the Cashflow chart, never RM 0.00. | A failed read or a go-live still ahead shows a zero, a blank or an empty chart. |
| `Activity · Recent transactions` · `Open Journal` | The Dashboard's card of the newest posted ledger entries (Date · Entry No · Source · Amount); each Entry No opens that entry in the Journal. | An entry number opens a different entry, or the card lists an entry the Journal does not. |
| `Month` · `Export month-end pack` · `The month-end pack could not be exported. Try again.` | The Dashboard's one export: a workbook `Month-end pack {Mon YYYY}.xlsx` with three sheets — `Trial Balance`, `Profit and Loss`, `Balance Sheet` — for the chosen month (last complete month by default; this month when last month ended before go-live). The sheets reuse the report pages' own words (`As of {date}` · `Since {date} · No opening balances` · `Account` · `Kind` · `Debit` · `Credit` · `Total` · `Amount` · `Net result` · `Net result not yet closed` · `Assets differ from liabilities plus equity by`). | A sheet's figure differs from the page of the same name on the same days, or a sheet is written after a failed read. |
| `Export Excel` · `Export PDF` · `The profit and loss could not be exported. Try again.` · `The balance sheet could not be exported. Try again.` · `Department` | Reports: one pair of buttons on each statement, off until the statement has figures. Each writes the statement on screen, the same rows as its sheet in the month-end pack (`Profit and Loss` for the period and department picked, `Balance Sheet` as of the day picked), with a `Department` row under the title when one is picked. File names: `Profit and Loss {Mon YYYY}.xlsx` for a whole month, `Profit and Loss {date} to {date}.xlsx` for any other period, `Balance Sheet as of {date}.pdf`, with the department name last when one is picked. | The file shows a row, subtotal or total the table on screen does not, or leaves out the department the figures were narrowed to. |

### Finance Settings — money accounts (migration 0512) and the Finance Approver (migration 0514)

**APPROVED — YH merged #1360 (Finance Settings) and #1364 (0514) on 15 Sep 2026, and picked the
0515 refusal wording the same day.** Page: `Finance Settings` at `/finance/settings`, opened from
the header gear (`GlobalTopBar.tsx`, `moduleSettingsFor`). The money accounts (cash, each bank, and
the holding account of each card or online payment company) are kept on its Chart of accounts tab
since 0692 (Chew 2026-10-13); there is no Money accounts tab. A word already in this file keeps its
meaning; a word with a second meaning says so here.

| Group | Word | Meaning |
|---|---|---|
| Page | **`Finance Settings`** | The page word, and the header gear's label on every Finance page. |
| Button | **`Add a money account`** | On Chart of accounts' toolbar, after `Add account`; also the heading of its form. Same pattern as `Add a payment method`. |
| Form | `Money account` | The form's heading when one account is opened. Same word as the Invoice doors block. |
| | `Name` · `Kind` · `Active` · `Save` · `Cancel` | The form. `Kind` shows only when adding; `Active` only when an account is opened. |
| Kind | **`Cash`** | The cash account, which is already on the list; adding never offers it. |
| Kind | **`Bank account`** | A real bank account. Paid from and Received into both take it. |
| Kind | **`Card and online holding`** | Where card and online money waits until the card payout moves it to a bank. Received into takes it; a voucher's Paid from never does, and a card payout pays out of it. Also the holding field's label on Card payout banks. |
| | | These are the `Kind` of a money account, words of their own. They are not the pay method words `Bank transfer` and `Online payment`, and not the Trial Balance kind (`Asset` and the rest). Adding offers only `Bank account` and `Card and online holding`. |
| Status | `Active` · `Not active` | **Second meaning.** In the Other debtors block they say whether a party can be chosen. Here they say whether the account is in use: `Active` is the money account form's checkbox, and `Not active` the grey mark after its name on Chart of accounts. A `Not active` account is not offered in any Paid from or Received into picker. |
| Failed read | `The money accounts could not be loaded. Try again.` · `Try again` | On Chart of accounts, when the money accounts cannot be read. |
| Refusals (database, 0512) | `The money accounts are for Finance.` · `Only Finance changes the money accounts.` | Who may read the list, and who may change it. |
| | `Type the account name.` · `Keep the name to 60 characters.` · `Choose the kind: a bank, or an online payment company.` | The form's checks. The API and the database say the same sentence. |
| | `A money account named {name} is already on the list.` | Two accounts cannot share a name. |
| | `Every number under {code} {name} is used. Type a number for the new account.` | Since 0577. A new bank or holding account goes under the chart's money accounts heading, both kinds alike, and takes the smallest free number that follows the heading's own (NNN-K000 under NNN-0000, HH01 to HH99 under HH00), or the number Finance types. The 0512 sentence with fixed ranges for each kind is gone. |
| | `That money account is not on the list.` | No account has that code. The API says it too, for a code that is not four digits. |
| | `{code} {name} is not at RM 0.00 in the ledger. It stays in use until it is.` | Taking an account out of use while the ledger still holds money in it. |
| Refusal (database, Staff & Duties, 0514) | `the Finance Approver must be an active Finance user` | Database log text only (detail `invalid_holder` / `invalid_cover`). The page prints `{name} cannot be assigned to Finance Approver. Choose an eligible active staff member.` or `{name} cannot be assigned to Finance Approver. Choose an eligible active staff member.` (workspace/MASTER.md §4.4.1). |
| Refusal (database, 0515) | `{method} still uses {code} {name}. Move {method} to another account first.` | **APPROVED — YH picked this wording on 15 Sep 2026.** Taking an account out of use while a payment method still puts its money there. Used on Finance Settings. Since 0523 it counts every payment method row, on or off, and the two rows no screen shows: `{method}` is then `Online payment` (Stripe, the existing word) or `POS card` (POS credit, debit and instalment money; **APPROVED — YH, 17 Sep 2026**; since 0525). |
| Refusal (database, 0515) | `{code} {name} is out of use. Move {method} to another account first.` | **APPROVED — YH, 16 Sep 2026.** The same rule from the other side: turning a payment method on while its account is out of use. Built only from the approved sentence above. Used on Settings → Payment → Payment methods (the Active switch). |

An empty list would show the grid's default `No data.`, which the Empty-state pattern bans. The
list always holds the cash account (1110), so it does not show today. A real empty sentence needs
the page to pass its own.

---

### Payment terms in days (migration 0530) — PROPOSAL — PENDING APPROVAL

Owner ruling (YH, 17 Sep 2026): terms are set per supplier and per PO; the PO's win. The words
below are **PROPOSAL — PENDING APPROVAL**. Pages: Operation → Purchasing Settings, Purchase
Order detail, Finance → Supplier bill form.

| Where | Word | Meaning |
|---|---|---|
| Settings section | **`Payment terms`** | Heading for the per-supplier terms. |
| | **`Days after the supplier's bill date that the bill is due. A PO's own terms come first.`** | What the number does. |
| Supplier row · PO detail | **`Terms (days)`** | The number of days. Blank = not set. |
| PO detail hint | **`Blank uses the supplier's terms`** | An empty PO field falls back. |
| Both fields, refused | **`0 to 365`** | The allowed range. |
| Bill form, under Due date | **`Bill date + {n} days, from the PO's terms`** · **`Bill date + {n} days, from the supplier's terms`** | Where the filled-in due date came from. Gone once the user types a date. |
| PO detail, refused | **`The terms could not be saved`** | The save failed. |

### Supplier addresses (migration 0611) — BUILT 2026-09-29

Settings → Purchasing. One address per supplier (owner ruling 2026-09-29): the `Address` prints on the
PO and is also where Purchase Returns go. A `Return address` is filled only when the supplier wants
returns somewhere else (Purchasing MASTER §9.6).

| Where | Word | Meaning |
|---|---|---|
| Settings section | **`Supplier addresses`** | Heading for the per-supplier addresses. |
| | **`The Address prints on the PO. Purchase Returns go there too. Fill Return address only if returns go somewhere else.`** | What each address is for. |
| Supplier row | **`Address`** | The supplier's full address, printed on the PO and Repair Order PDFs. |
| Supplier row | **`Return address`** | Where a Purchase Return goes (`Return To`), filled only when returns go somewhere else. Blank reads **`Same as Address`** and `Return To` uses the `Address` (owner ruling 2026-09-29); only when both are blank does Issue Purchase Return refuse `Add the address of {Supplier}`. |
| Each field | **`Save`** | Saves that one address. |

## Header rules (see UI-KIT for the shell)

Purchasing has no module tab bar. Each destination uses the approved compact Destination Header:
the current page word once at 24px, no leading page icon and no `Purchasing ·` prefix. Search,
help and Settings stay in their governed header positions. See `ui/MASTER.md` §4.2.

---

## Review checklist (paste into every UI PR)

Before merging a UI change:

- [ ] Every button label starts with a verb.
- [ ] Every list row ends with a ≤10-word action-line.
- [ ] Every empty state teaches what to do next.
- [ ] Every error gives the fix.
- [ ] No new synonyms — checked against the vocabulary table above.
- [ ] Zero jargon (rule 9).
- [ ] Tooltips do not repeat the label.
- [ ] Dates go through `fmtDate()`.


### Delivery legacy warehouse pick refusal · Card 21 · 2026-09-13

`This action is no longer available. Use Ready Stock in SO Batch Purchase.` — HTTP 410 refusal for the retired `warehouse` and `transfer-ready` doors. The drawer no longer offers `Transfer to ready`. The destination uses the existing governed Ready Stock journey, never a replacement stock writer.

Warehouse receiving summary: **Physical arrived Qty {n}** is physical arrival, separate from accepted **Received Qty {n}**. **Loading** opens the owning exact-Unit loading workspace. **Back to Outbound** returns to the preserved register.

Warehouse operator-flow review, 2026-09-16: **Loading recorded. Awaiting driver confirmation.** distinguishes the Warehouse act from the driver's act. **Loading and driver confirmation recorded.** requires both facts. **Loading evidence is still missing.** names the separate evidence gap. **Open Delivery Order** opens the owning DO. A refused scan stays visible: **{Unit ID} is not a Unit this delivery order requires. Check the label and scan the required Unit.** or **{Unit ID} was already loaded. Scan a Unit still to load.** The entered ID remains available for correction or retry.

### Date-first listing contract — APPROVED (Jess, 2026-09-17) · BUILT on Sales Orders, SO Batch, Manual Purchase and Purchase Orders 2026-09-17

Exact leading columns: Sales Orders `Proceed Date · SO Doc Date · SO No` (2026-09-21); SO Batch `Proceed Date · SO No`;
Manual Purchase `MPR No · Proceed Date` (Purchasing §9.2); Purchase Orders `PO No · PO Doc Date`;
Receiving `GRN No · GRN Doc Date`; Delivery Orders `DO No · DO Doc Date`;
Payment Records `Paid date · Receipt No`. Pin both at canvas ≥768px, identity alone below768px.
**Supplier Claims is the owner-approved exception (2026-09-18):** its order is
`Supplier Claim No · Claim status · Claim Reported`, it pins the leading controls plus
`Claim status` and `Supplier Claim No` at ≥768px and `Supplier Claim No` alone below it, and its
date is never pinned (Purchasing §9.5). Do not "restore" the date-first pair there.
Date-first adoption: Sales Orders small patch → Manual Purchase Round 2 → Purchase Orders.
Personal saved layouts pilot on Purchase Orders only; rollout requires owner acceptance.

### Personal column layouts — APPROVED (Jess, 2026-09-17) · BUILT 2026-09-17, Purchase Orders only

PO-only opt-in pilot in the Purchase Orders round. Exact Columns menu copy:
`Save layout as…` · `Load layout` · `Set as my default` · `Reset columns` · `Best fit` ·
`Expand all` · `Collapse all`. Reset returns to company defaults. Saved layouts belong only to
one signed-in user, up to 10 per listing; their contents and responsive pinning follow UI MASTER
§6.7. Other pages do not expose this capability until the owner accepts rollout.

Supporting copy (BUILT 2026-09-17): the name field `Layout name` and its button `Save`; the
refusals `You can keep 10 layouts. Save under an existing name to replace one.` ·
`The layout could not be saved. Try again.` · `Your default could not be saved. Try again.`
Purchase Orders rail: `All suppliers` · `All destinations`; row disclosure hover `Show goods`.

**Other money in: printed documents (PROPOSAL — PENDING APPROVAL, 17 Sep 2026).** The other
debtor invoice and the other receipt pages each get `Download PDF` (already in this standard).
New words: on the invoice PDF `INVOICE` · `INVOICE · CANCELLED` · `CANCELLED · {reason}` ·
`Reg No` · `Due` · `Description` · `Amount (RM)` · `TOTAL DUE` · `Note: {narration}`; on the
receipt PDF the right-hand signature line `Payer signature`; and the failure toasts
`The invoice could not be opened — {error}` · `The receipt could not be opened — {error}`. A draft
invoice has no number and no PDF.

### PO copy and Portal-wide readability — BUILT 2026-09-17 (SLICE 1) · authenticated walk OWED (approved Jess, 2026-09-17)

Canonical PO group labels: `Confirm PO sent to supplier` · `Waiting for goods from supplier` ·
`Completed` · `Cancelled`. Button: `PO sent to supplier`. PO Version supporting line:
`Sending not confirmed` or `PO sent to supplier · {channel} · {date}`. Channel is recorded data,
never hardcoded WhatsApp. Shared completion: `Current PO version marked as sent`.
`Waiting for goods from supplier` is an exact approved exception, not permission for vague Waiting.
Under `Supplier reply`, on chips and in exports, use the complete supplier-date labels defined in
the PO Register dictionary — one label, written once (owner correction 2026-09-18). The wording
never changes the existing predicate or evidence.
UI MASTER §6.7 owns Portal-wide readability (13 main/11 fact/12 helper/13 error or cannot-act).
No page-local copies of its appearance rules; this does not authorize new business copy.

### Receiving approved goods expansion — 2026-09-18

`Category · Supplier · Supplier Deliver To · PO No / Ref No` (Unit ID beneath) `· Items · Received Qty · Damaged Qty · Wrong Item Qty · Extra Qty`.
This is the read-only expansion of a saved GRN, not a purchasing selector. Normal GRNs have no
Status column; cancelled ones show `Cancelled` beneath GRN No — and the rail's date and exception
counts are counts of GRN records, never uncompleted tasks or product quantities.

**The Unit cell inside it answers with the words this file already governs**, never a new one:
a quantity-managed line reads `Counted stock` (0453 — the technical `QTY-` key is not a Unit ID),
a read that FAILED reads `Could not be loaded`, and extra goods read `—`, because goods that were
never on the order never became a Unit. The source cell reads `Extra goods` on those rows rather
than borrowing the purchase order they did not arrive on.

**`Clear filters` — RECONCILED, owner confirmation 2026-09-18.** An earlier planning round read
the removal of the rail's `Clear filters` button as a Purchase Orders correction that applied
there only. The later owner confirmation removes the permanent bottom-of-rail button on
Receiving too. Active-filter clearing stays in the TOOLBAR, where each active condition names
itself and clears itself, and pressing a chosen rail row again still clears that one group.

### PROPOSAL — PENDING APPROVAL (chart-tab)

Finance Settings gains a second tab, the chart of accounts (migration 0539). Words already in
this file keep their meaning: `Account` · `Name` · `Kind` and the kind words · `Status` ·
`Active` · `Not active` · `Save` · `Cancel` · `Type the account name.` ·
`Keep the name to 60 characters.` · `The chart of accounts could not be loaded. Try again.`

| Group | Word | Meaning |
|---|---|---|
| Tabs | **`Chart of accounts`** · `Posting accounts` · `Item groups` · `Card payout banks` · `Closed months` · `Payment requests` | The tabs of Finance Settings: the chart first, at the plain address (Chew 2026-10-12, 「B 可以」). The Money accounts tab went in 0692 (Chew 2026-10-13); the chart keeps the money accounts. |
| Chart | `{code} {name}` | One account, indented under its parent. A heading account (one that other accounts sit under) is bold; nothing is ever posted to it. |
| Form | `Account` · `{code} · {kind}` | The account form's heading, and the line under it. The name and the number change here, for an account and a heading alike (0570); a heading's accounts stay under it when its number changes. |
| Refusals (database, 0539) | `Only Finance changes the chart of accounts.` · `That account is not in the chart.` · `An account named {name} is already in the chart.` | Who may rename, a code that is not in the chart (the API says it too for a code that is not four digits), and two accounts with one name. |
| Account | **`Accrued expenses`** | The name of account 2130, under 2100 Payables: expenses owed at month end that no bill has arrived for yet. Posted by a manual journal, cleared by a payment voucher line. |
| Refusals (database, 0557 — moving an account) | `The chart changed while you were dragging. Open it again and redo the move.` · `Move an account only among the accounts under the same heading.` · `Send every account under this heading, in the order you want them.` · `Send the order the chart was in before the drag.` · `The same account is listed twice.` · `The order has a blank where an account should be.` | Six causes, six sentences — **a refusal may not borrow another refusal's cause.** In order: somebody else moved an account while this screen was open, so this move is refused whole and nothing of theirs is lost · the move crossed into another heading, which is a reparent and a different ruling · the list left an account out, or was empty · the caller sent no before-order to check against · one account twice · a blank where a code should be. `Only Finance changes the chart of accounts.` and `That account is not in the chart.` are reused from 0539, unchanged. |

**The move control IS built** (0557, owner ruling: *"for chart of accounts, actual dragging"*). A row on
Finance -> Settings -> Chart of accounts is dragged among the accounts under its own heading; `rowDrag`
was added to the shared `DataGrid` for it, using the browser's own drag and drop. The six sentences
above are the server's refusals and the screen prints them as they come, so their wording is already
settled. A drop on an account under the same heading reorders; a drop of a posting account on a
heading it may go under puts it there, a heading beside it included (0570, below). Alt + arrow only
reorders. `Move an account only among the accounts under the same heading.` stays the refusal for an
order that names an account from another heading; the screen never sends one.

| PROPOSAL - PENDING APPROVAL | ~~`Drag an account to move it. Hold Alt and press the up or down arrow to move it from the keyboard.`~~ | **REPLACED in 0570** by the two sentences in the 0570 table below; no longer on the screen. It was never approved. |

**An account can move under another heading, and a heading's number can change (0570).** Owner:
*"it doesnt change account number or name, it's just that it falls under different header so that in
report that account belongs in the new header"* and *"header name and number need to be changeable as
well"*. The move changes the heading and the place under it; the P&L and the Balance Sheet print the
account under its new heading on their next read. Only a POSTING account changes heading; a heading keeps
its place among its siblings. Nothing moves into or out of a heading whose accounts decide how money may be
recorded (CUSTOMER_MONEY_HEADING, STOCK_HEADING), and the last account under a heading never leaves it.
Every sentence below is NEW and NOT APPROVED.

| Group | Word | Meaning |
|---|---|---|
| APPROVED 2026-09-23 (YH) — refusals (database, 0570 — the number) | `A number is four digits, like 1210, or AutoCount's form, like 100-0001 or 900-A001.` · `An account numbered {code} is already in the chart.` | The number's shape, and a number another account has. The shape is four digits, or three digits, a dash, a digit or capital letter, and three digits (AutoCount's form); ASCII only, and a lower-case letter is stored in capitals. The first sentence replaces the earlier one with an EM DASH, which is no longer on the screen. Both are shown under `Number` on the account form, for an account and a heading alike; the form checks the shape itself, with the same sentence. |
| PROPOSAL - PENDING APPROVAL: refusals (database, 0570: a new money account's number) | `There is no free number left under {code} {name}.` · `A new account is numbered from its heading, and {code} {name} does not end in 00 or -0000.` | Adding a bank or holding account on Finance Settings. The number is the smallest free one under the money-accounts heading: NNN-K000 under NNN-0000, HH01..HH99 under HH00. The first says every such number is taken; the second says the heading's own number has neither form, so no number can be made from it. |
| PROPOSAL - PENDING APPROVAL: the usual account (0570) | `{code} {name} (usual)` · `The usual account` | The blank choice on a bill's Payables account and on a GRN line's account. The account is the chart's role (trade or other payables, cost of goods sold), named from the chart. `The usual account` shows only while the chart loads or when it could not be read. |
| APPROVED 2026-09-23 (YH) — refusals (database, 0570 — a move under another heading) | `That account is already under this heading.` · `{code} {name} is a heading. A heading stays where it is; drag it among the headings beside it to change its place.` · `{code} {name} is not a heading. Move the account under a heading.` · `An account moves only under a heading of the same kind.` · `{code} {name} decides how money may be recorded, not only where an account prints. No account moves into or out of it.` · `{code} {name} is the last account under {code} {name}. Move another account under that heading first.` | Six causes, six sentences. In order: the target is the heading it is under now · the account being moved is a heading (the P&L and Balance Sheet group by the immediate parent only, so a heading under another heading would print 0.00 there) · the target has no accounts under it, so it is an account, not a heading; this also covers the account itself · the target is another kind (asset, liability, equity, income, expense), which would put the account on a different statement · the heading left or joined is CUSTOMER_MONEY_HEADING or STOCK_HEADING, whose accounts `fin_money_in_account_problem` reads to decide how money may come in, so a move there would switch a money guard on or off · the account is the last one under its heading, active or retired, and an empty heading would become a posting account. The screen never offers any of these; they are the database's own guard. Reused unchanged: `That account is not in the chart.` (0539) and the 0557 sentences above, which now also cover the heading an account joins. |

Finance words that never appear on screen. A finance person says the word on the left; the screen
always says the word on the right. One fact, one word (rule 2).

| Said in finance | On screen |
|---|---|
| Sundry debtor | `Other debtor` |
| Sundry creditor | `Other creditor` |

## PROPOSAL — PENDING APPROVAL (bank-charge)

Money moves gain two kinds (0537). Nothing below is approved yet.

| Words | Where and meaning |
|---|---|
| `Bank charge` · `Bank credit` | The two new kinds (`BANK_CHARGE` · `BANK_CREDIT`), and the Journal's Source for them (with ` reversal`). A bank charge is money the bank took; a bank credit is money the bank added with no document (interest). |
| `Goes to {code} {name}.` | Hint under the amount on a bank charge. The account is the chart's bank-charges role (0570), not a number the screen knows; today 6500 Bank and payment charges. `Loading accounts…` while the chart loads, `The chart of accounts could not be loaded. Try again.` when it fails. |
| `Goes to {code} {name}. Money from a customer is recorded as a payment, not here.` | Hint under the amount on a bank credit. The account is the chart's other-income role (0570); today 4900 Other income. |
| `Only a card payout has a fee.` · `Only a card payout has a fee. Record a bank charge as its own money move.` | Form refusal · database refusal, replacing `A bank transfer has no fee.` and its database sentence. |
| `Choose a bank transfer, a card payout, a bank charge or a bank credit.` | Refusal when no kind is chosen, replacing `Choose a bank transfer or a card payout.` |
| `A bank charge is taken from a bank account in use.` · `A bank charge goes to {code} {name}.` · `A bank credit comes from {code} {name}.` · `A bank credit goes into a bank account in use.` | Database refusals for the wrong account on each side. Since 0570 the account is named from its role, so a renumbered chart prints its own number. |

## APPROVED by YH on 24 Sep 2026, with the four changes (card-routing)

New words on Finance Settings, Money moves and Settings → Payment (migration 0541):

- `Card payout banks` (section heading, Finance Settings) · `Add a card payout bank` (button) · `Card payout bank` (form title)
- `Card and online holding` · `Machine at` · `Pays out to` (field labels; the first is the kind word from Finance Settings, which replaced `Card account` on 1 Oct 2026) · `Showroom` · `Dealer` (Machine at choices)
- `Online payment · Stripe checkout` (the Stripe row on Settings → Payment → Payment methods; `POS card` and `Online payment` are already approved)
- Refusals: `Choose a card account that is in use.` · `Choose a bank that is in use.` · `Choose showroom or dealer.` · `Choose the card account.` · `Choose the bank.`

## PROPOSAL / NOT LAW (card-routing tab)

Card payout banks moves from a block under Money accounts to its own Finance Settings tab (`?tab=card`).

- `Card payout banks` (the tab name, the same word as the section heading above)
- `A card account and machine that is not listed here fills in no bank. Whoever records the card payout chooses it.` (the line at the top of the tab: there is no catch-all route, so an unlisted card account and machine leaves Paid into empty on the card payout form)
- The routes are a table (Chew 2026-10-13, 「这个card payouts banks 要做成表」): columns `Card and online holding` · `Machine at` · `Pays out to`, the field labels of the form; `Add a card payout bank` on the toolbar; a row opens `Card payout bank`.

## Finance Settings — Closed months (migration 0622)

The last closed day. The ledger refuses every entry dated on or before it. Finance reads it; only the principal changes it.

| Where | Words |
|---|---|
| Tab (`?tab=closed`) | `Closed months` |
| Status line | `Books closed up to {date}` · `No month is closed` |
| Line under the status, when a day is closed | `The ledger takes nothing dated on or before this day.` |
| Date field (principal only) | `Close up to` · the button `Save` |
| Line in place of the field (finance) | `Only the principal can change this.` |
| Load and save failures | `The closed month could not be loaded. Try again.` · `The closed month could not be saved. Try again.` |
| Refusal (database) on any form that posts | `The books are closed up to {d Mon yyyy}. Date this in an open month.` |
| Refusal (database) on a void or cancel | `The books are closed up to {d Mon yyyy}. An entry dated {d Mon yyyy} cannot be reversed.` |
| Refusals (database, saving the day) | `Choose a day that has ended. {d Mon yyyy} has not ended yet.` · `Only the principal may close or reopen a month.` |

## PROPOSAL — PENDING APPROVAL (exception-buttons)

BR-7: Finance holds and clears a delivery from the Payment Record overflow (Finance and principal only).

| Where | Proposed words |
|---|---|
| Overflow item, form title and button to open a hold | **`Hold delivery`** |
| Form sentence | **`The Delivery Order is not issued while Finance holds this delivery.`** |
| Reason field label | **`Why is Finance holding this delivery`** |
| Overflow item, form title and button to lift it | **`Clear hold`** |
| Clear form sentence | reuses **`Hold delivery · Finance hold · {reason}`** |
| Evidence field label | **`What shows the money is found`** |
| Toasts | **`Delivery held`** · **`Hold cleared`** · **`The delivery was not held — {error}`** · **`The hold was not cleared — {error}`** |

### PROPOSAL — PENDING APPROVAL (subscription-views, migration 0538, 18 Sep 2026)

Page: Finance → `Subscriptions` at `/finance/subscriptions` (sidebar word and page header, both
PROPOSAL). One calendar month across every subscription agreement. Month picker label `Month`.
Totals: `Due` · `Collected` · `Outstanding`. Columns of the unpaid list: `Customer` · `Phone` ·
`Sales Order` · `Agreement` · `Amount` · `Due Date` · `Days Late` (a month not yet late reads
`Not late`) · `Salesperson`. Search hint `Search customer, SO or agreement…`. Footer
`{n} unpaid · {amount}`. Export name `Unpaid subscriptions`. Empty state
`Every subscription month due in this month is paid.` Failure
`The subscription months could not be loaded. Try again.` Nothing on this page says how the
monthly money arrives; that is not settled.

Rental Approver card, two optional fields kept with approve or reject: `Credit check used`
(hint `e.g. CTOS`) · `Check reference`.

### PROPOSAL — PENDING APPROVAL (dealer-maintenance)

Finance sidebar entry `Dealers` (opens the same dealer list as Admin > Dealers; Finance has no
`+ Invite dealer` button and no Suspend / Reactivate). Dealer drawer fields: `Dealer code` with
placeholder `e.g. JB1`, and `State` with the first option `Not set`. A dealer's code, when set,
shows before its name in the list and replaces the id at the top of the drawer.

Dealer bank account (0598, proposal awaiting approval). Dealer drawer fields, for principal and
finance, where a commission payment goes: `Bank` · `Account number` with the hint
`Digits only, 6 to 20.` · `Account holder`. Refusal when the account number is wrong:
`Account number must be 6 to 20 digits.` An empty field clears it.

## PROPOSAL — PENDING APPROVAL (receipt-data)

NOT LAW until approved. Words added by the receipt-data slice (0535, 2026-09-18).

| Where | Proposed words | Note |
|---|---|---|
| Reference label for a card / cheque payment (order drawer, storage collect, AR drawer, top-up) | `Approval code` · `Cheque number` | Same words `lib/payment-methods` already shows on Invoice → Record payment. |
| Toast when that reference is empty | `Enter the approval code` · `Enter the cheque number` | |
| Writer refusals (0535) | `choose how the customer paid` · `a cheque payment needs its cheque number` · `a card payment needs its approval code` | Reach the operator through the API's error message. |
| Reference label for a bank transfer / DuitNow QR payment (0551 — Invoice → Record payment, order drawer Money card, storage collect, AR drawer, top-up) | `Reference number` | The database's own word. Replaces the bare `Reference` on those two methods; a method the writer leaves optional keeps `Reference`. |
| Toast when that reference is empty (0551) | `Enter the reference number` | Same sentence shape as `Enter the approval code`. |
| Principal → Approvals, top-up drawer field heading (0551) | `Reference number (required to approve)` · `Cheque number (required to approve)` | Matches the sibling heading `Method (required to approve)` already on that drawer. Stays `Reference (optional)` for cash. |
| Writer refusals (0551) | `a bank transfer needs its reference number` · `a DuitNow QR payment needs its reference number` | Reach the operator through the API's error message. |
| Payment receipt PDF, detail row | `Invoice` — the invoice number(s) the payment settles | Payment MASTER §4. |
| Sales Invoice PDF totals card, when money came before the invoice | `Received before this invoice` · `BALANCE DUE` | Line 2132 lists `Balance due` as a rejected word for the delivery gate refusal; this is a different surface (a printed total), so it needs its own ruling. |

## PROPOSAL — PENDING APPROVAL (bank-movement)

Finance → Dashboard, per-account panel (RPT-3). Movement only: the ledger holds no opening balances, so the panel never says "balance".
- Panel heading: `Cash and bank · Movement since go-live`
- Note under it: `Money in and out of each account since {date}, when the ledger started. Money held before then is not counted.`
- Table label (screen readers): `Movement since go-live`
- Columns: `Account` · `Inflow` · `Outflow` · `Net` (Inflow and Outflow are the Cashflow chart's own words on the same page)

Finance → Reports, twelve-month trend (RPT-6), read from gl_profit_and_loss one month at a time:
- Panel heading: `Profit and Loss · Last 12 months`
- Legend: `Income` · `Expense`; each month shows its net result under the bars
- Screen-reader line per month: `Income {amount} · Expense {amount}`
- Read failed: reuses `The profit and loss could not be loaded. Try again.`

## PROPOSAL — PENDING APPROVAL (commission-report)

New on-screen words from Reports → Dealer commission (migration 0544). Not law until approved.

| Where | Proposed words |
|---|---|
| Page and report door | `Dealer commission` |
| Report columns and export | `Commission on collected` · `Commission still to collect` · `Rebate this month` · `Quota left` · `No quota` |
| Report note | `Commission is earned only on money collected. The rebate is the dealer's whole collections, whatever showroom is picked.` |
| Filters | `All` (as the no-filter choice for Dealer and Showroom) |
| Rates section | `Commission rates` · `Default rate (%)` · `Product rate` · `Rate (%)` · `Add a product rate` · `Edit` · `Remove` |
| Quota section | `Renovation quotas` · `Renovation quota` · `Add a renovation quota` · `Quota (RM)` · `Rebate rate (%)` · `Counts from` · `<RM> · <rate>% from <month>` |
| Quota list, dealer gone | `Dealer not available` |
| API refusals | `Pick a month.` · `That product is not on the list.` · `That dealer is not on the list.` |

## PROPOSAL — PENDING APPROVAL (card-charges)

New on-screen words from Reports → Card charges (migration 0623). Not law until approved. The columns
reuse Card settlement's approved words for the same facts: `Card company` · `Sales total` · `Fee` ·
`Paid into bank`, and the card company names `Public Bank` · `GHL` · `Maybank`.

| Where | Proposed words |
|---|---|
| Page, tab title and report door | `Card charges` · tab `Card charges · Carres` |
| Report door line | `Sales total · Fee · Paid into bank · Fee % · by month and card company` |
| Report columns and export | `Month` · `Fee %` (fee over Sales total, two places, `1.50%`) |
| Filters | `From` · `Up to` (month choices) · `Department` with its existing choices |
| Footer note | `{n} of {m} rows · Only card settlement days whose payout is approved are counted.` |
| Footer note, a department picked | adds `A Maybank fee is shared across departments by their sales.` |
| Empty | `No approved card payout in these months. Only card settlement days whose payout is approved are counted.` |
| Load failure | `Card charges could not be loaded. Try again.` · `Try again` |
| Refusals (API and database) | `Pick the months.` · `Card charges are for Finance.` |

## PROPOSAL — PENDING APPROVAL (departments)

NOT LAW. Words the 0540 departments slice puts on screen. Falsifier: Jess or Finance
reads "Department" as the HR department (org_departments) on a Finance page.

| Word / sentence | Where | Meaning |
|---|---|---|
| Department | Finance line pickers, Journal, Trial Balance, P&L, Balance Sheet, Finance lists | Which part of the business an income or expense line belongs to |
| Showroom | Department type | One outlet of a showroom-channel dealer |
| Dealer | Department type | One dealer that is not a showroom |
| Subscription | Department type | Rental / subscription business, one department |
| Office | Department type | Head office costs, one department; expenses only |
| Choose the department. | Line refusal | A new line was saved without a department |
| That department is not on the list. | Line refusal | The chosen outlet or dealer is not a department |
| Office has expenses only. Choose another department for income. | Line refusal | Office was picked on an income account |
| All | Department filter | Every department; the filter is off |
| All Showroom · All Dealer | Department filter | Every outlet (or every dealer) of that type |
| Department… · Choose the department | Line picker placeholder | No department picked yet on this line |

### PROPOSAL — PENDING APPROVAL (pv-checks-print)

Payables, 18 Sep 2026. Words new to this standard:
- Payment voucher form, the bill list: column `Price Check`, with the Bills register's own cells
  `{n} line differs from PO` · `{n} lines differ from PO` · `Matches PO` · `No PO price`
  (a flag, never a block).
- Payment voucher line without a description (0536): `Line {n}: say what this payment is for.`
  and, before the request is sent, `Say what this payment is for`.
- Unpaid by Supplier, under a supplier: heading `Advances`; one line per advance with money left
  `{voucher No} · {date} · RM {x} left of RM {y}`; failure `The advances could not be loaded. Try again.`
- Payment voucher detail: button `Print`; failure toast `The voucher could not be opened — {error}`.
- Payment voucher PDF: `PAYMENT VOUCHER` · `PAYMENT VOUCHER · CANCELLED` · `CANCELLED · {reason}` ·
  `Pay To` · `Voucher Details` · `Payee` · `Supplier` · `Voucher No` · `Date` · `Paid from` ·
  `Method` · `Reference` · `Description` · `Amount (RM)` · `TOTAL` · `Note: {narration}` ·
  `{bill No} · Supplier invoice {No}` · `Advance` · signature blocks `Prepared By` (left),
  `Checked By` and `Approved By` (right), each with the recorded name and date, or `Date:` when
  not yet signed. A draft voucher has no number and no PDF.

### APPROVED by YH on 24 Sep 2026, with the four changes (card-settlement, migration 0572, PR 1538)

**APPROVED by YH on 24 Sep 2026.** Page: Finance → `Card settlement` (`/finance/card-settlement`).
`·` is U+00B7, `…` is U+2026, `—` is U+2014; everything else is ASCII. The approval came with four
changes, already written into the list below (built in migration 0576 and the web):

1. The expand row says `Machine {id}`, not `Terminal {id}`: the column is called Machine.
2. The payout reference names the card company as the screen does and the day as D Mon YYYY:
   `Card settlement Public Bank {machine} 1 Sep 2026`. A payout prepared with the old reference
   is still that day's payout: a day's payout is found by its link, never by its reference.
3. The two refund refusals end `Carres cannot import it yet. Give the file to IT.`
4. The red expand line says `has no card settlement day`, and the Money moves `Paid from` hint
   is shorter.

- Nav and header: `Card settlement` · tab title `Card settlement — Carres`
- Columns: `Card company` · `Paid out` · `Sale date` (GHL only) · `Machine` · `Sales` · `Matched` ·
  `Sales total` · `Fee` · `Paid into bank` · `Recorded in Carres` · `Status` · cells
  `Nothing matched` · `All machines · {merchant}` (Maybank) · `Not in the file` (a GHL file whose
  name carries no statement date)
- Status: `To check` · `Matched` · `Payout prepared` · `Payout approved`
- Toolbar: placeholder `Choose the card company` · options `Public Bank` · `GHL` · `Maybank` ·
  button `Import file` · search `Search card settlement…` · summary `{n} days · {n} to check`
  (`day` when 1)
- Empty: `No card settlement file yet. Choose the card company and press Import file.`
- Expand title: `Check the sales`
- Row: `Row {n} · {date} · {RM} · Approval code {code}` (`not printed` when blank; left out for
  GHL) `· Machine {id} · Card {masked}`
- Matched: `Matched by approval code` · `Matched by amount and date` · `Suggestion approved` ·
  `Adjusted by hand`
- Suggestions: `Same approval code and amount` · `Same approval code, another amount` ·
  `Approval code may be typed wrong` · `Same amount, same day` · `Same amount, {n} days apart`
  (`day` when 1)
- Payment: `{RM} · {date} · {receipt} · SO-{n} · Approval code {typed}` ·
  `Approval code not typed` · `Payment not available`
- Buttons: `Approve match` · `Adjust match` · `Take off match` · `Approve day` · `Save match`
- `No recorded card payment is close to this sale. Adjust the match by hand.`
- `{n} sales are not matched yet. Match every sale before you approve the day.` (`1 sale is`)
- `Payout prepared · {move no}` · `Payout approved · {move no}` · `Move number not available`
- Approve day opens the Money moves card payout form with the file's amount, fee and reference
  read only; its date label reads `Date the bank received it`.
- Picker: title `Adjust the match for row {n}` · description
  `{date} · {RM}. The payment and its approval code are not changed.` · label `Card payment` ·
  placeholder `Choose the card payment` · `No open card payment within 31 days`
- Toasts: `Row {n} matched.` · `Row {n} is open again.` ·
  `{i} of {r} rows imported · {m} matched.` · `Choose the card company first.`
- Load failure: `Card settlement could not be loaded. Try again.`
- Refusals (API and database): `Only Finance works on card settlement.` ·
  `Choose Public Bank, GHL or Maybank.` · `The file has no name.` · `The file has no sales.` ·
  `This file was imported before.` ·
  `This is not a {Public Bank|GHL|Maybank} settlement file. Check the card company and the file.` ·
  `Row {n} is a refund, void or chargeback. Carres cannot import it yet. Give the file to IT.` ·
  `Row {n} could not be read. Import the file as it came from the card company.` ·
  `This file has refunds or adjustments. Carres cannot import it yet. Give the file to IT.` ·
  `The file's totals do not add up. Import the file as it came from the card company.` ·
  `That settlement row is not there.` · `Choose a card payment that is not voided.` ·
  `That payment is already matched to another row.` · `The file name is too long.` ·
  `The file is too big for a card settlement file.` · `Choose a date.` ·
  `That card settlement day is not there.` · `Match every sale before you approve the day.` ·
  `The payout for this day is already prepared.` ·
  `The payout for this day is already prepared. Cancel that money move before you change a match.` ·
  `Row {n} is for a day whose payout is already prepared. Cancel that money move first.`
- Payout reference: `Card settlement {Public Bank|GHL|Maybank} {machine} {D Mon YYYY}`, for example
  `Card settlement Public Bank 900000000001 / 90000001 1 Sep 2026`
- Added in the PR 1538 fix (23 Sep 2026):
  - Import toast tail: `· {n} opened again to check` (after `{m} matched`, only when an
    automatic match was taken off because another file made it uncertain)
  - Expand line (red, one per payout): `Card payout {move no} of {RM} from {code} on {date} has no
    card settlement day. Check it is not this day's money before you approve the day.`
  - Money moves → Card payout, `Paid from` hint: `A card account is paid out on Card settlement.`
    `Card settlement` in it is a link that opens the Card settlement page.
  - Refusals (database): `A card payout from this card account is prepared on Card settlement.
    Approve the day there.` · `This form was used before. Close it and press Approve day again.`
- Added in the PR 1538 round 3 fix (23 Sep 2026):
  - Approve day's card payout form offers only a card account that has a payout bank in Finance
    Settings and that account's payout bank, each chosen already when it is the only one. `Paid from`
    hint when none has: `No card account has a payout bank in Finance Settings yet. Set one there first.`
  - Refusals (database): `Choose a card account that has a payout bank in Finance Settings.` ·
    `Choose the payout bank Finance Settings sets for this card account.`

#### PROPOSAL — PENDING APPROVAL (card-day, migration 0595)

**PROPOSAL / NOT LAW.** New words on Finance → `Card settlement`. Approve day now needs the
matched payments to add up to the day's Sales total, and no matched payment may be voided since.

- Disabled Approve day names its gap (the Receiving button law; first gap wins; in Finance a colon
  joins the button and the gap): `Approve day: a matched payment was voided` ·
  `Approve day: Recorded in Carres is {RM} short` · `Approve day: Recorded in Carres is {RM} over`.
  A day with a sale not matched keeps the approved line `{n} sales are not matched yet. Match every
  sale before you approve the day.`
- A matched day with a voided payment, or whose Recorded in Carres does not add up, keeps the
  status `To check` and counts in `{n} to check` (no new word).
- Matched row whose payment was voided since, in red:
  `{matched word} · Payment voided · {RM} · {date} · {receipt} · SO-{n} · Approval code {typed}`
- Refusals (database): `A matched payment on this day was voided. Take off its match before you
  approve the day.` · `Recorded in Carres is {RM} short of the Sales total. Check the matches
  before you approve the day.` · `Recorded in Carres is {RM} over the Sales total. Check the
  matches before you approve the day.`

## Monthly demand words — owner ruling 2026-09-26 · composition built; correctness close-out per Orders MASTER

| Meaning | Use exactly | Do NOT use |
|---|---|---|
| The rail's view selector | **`Listing`** · **`Monthly demand`** | Register · Report · Forecast · Dashboard |
| The period controls (owner ruling 2026-09-26: any count 1–6, never only 3 or 6) | **`Starting month`** select · **`Months`** select `1 · 2 · 3 · 4 · 5 · 6` (default 6), resolved window printed as **`Oct 2026 – Mar 2027`** | Range · From/To · Horizon · two fixed period buttons |
| The month table (owner correction 2026-09-26: dictionary words only, one row per month) | rows **`Before {Mon YYYY}`** · **`{Mon YYYY}`** … · **`After {Mon YYYY}`** · **`No delivery date`** · **`Total`**; columns **`Month`** · the catalog categories `Mattress` · `Bedframe` · `Sofa` · `Accessory` · **`Total Qty`** · **`Delivered`** · **`Not delivered`** · **`To buy`** | `Earlier` · `Later` · `No date` · `Product` (all retired 2026-09-26) · Overdue · Backlog · TBD |
| A cell whose source could not be read | **`Unavailable`** | `0` · a blank · a dash |
| `To buy` when the chosen Product category is not bought per order by SO Batch Purchase (`Accessory`: mattress protectors and pillows are warehouse ready stock; Purchasing agreed 2026-10-05), in every month row and `Total`, on screen and in Export | **`Not applicable`** | `0` (reads as "nothing to buy") · `Unavailable` · a blank · a dash |
| The three this-month numbers (owner correction 2026-09-26, second round: one month, three numbers, no repetition of the table) | heading **`This month · {Mon YYYY}`** · **`Total Qty`** · **`Delivered`** · **`Not delivered`**; the table's last columns **`Total Qty`** · **`Delivered`** · **`Not delivered`** · **`To buy`** (SO Batch Purchase's word); `Reserved` and `Pending Delivery Qty` do not appear on this view | `Still owed` · `Reserved from stock` · `On purchase orders` · `Still to buy` · `Supplier may be late` · `Arrival not known` · `{n} pieces have no delivery date` (all retired 2026-09-26 — words the owner did not understand) · Demand · Allocated · Covered · Shortage |
| Its door | **`Open SO Batch Purchase →`** | Buy now · Create PO |
| The rail groups' titles (owner ruling 2026-09-28: no description under a group) | Listing: `Sales Location` · `Customer Delivery Location` · `Delivery` · `Obligations` · `Service Cases` (no `Date` group: a date filters on its own column's ▽, owner ruling 2026-09-28); Monthly demand: `Period` · `Sales Location` · `Customer Delivery Location` · `Product category`; the two views are the tabs `Listing` · `Monthly demand` | a description line under a title · `View` as a group · `Delivery State / City` (the dictionary word is `Customer Delivery Location`) |
| The Listing's own rail groups (owner approved 2026-09-22; BUILT 2026-09-28) | `Sales Location` · `All sales locations` · `Customer Delivery Location` · `All states` · `All cities` · `Delivery` · **`Not delivered`** · **`Partially delivered`** · **`Fully delivered`** · `Obligations` · **`Outstanding obligations`** · **`No action required`** · `Service Cases` · **`Has open cases`** · **`Closed cases only`** · **`No cases`**; an unreadable server fact reads **`Could not read what the orders still owe.`** / **`Could not read the Service Cases.`**; an active filter reads `{group}: {value}` (`Sales Location: {name}`) | `Dealer / Sales Location` (renamed 2026-09-28) · a `Date` group in the rail · `Clear filters` inside the rail · a status word · `Delivered` alone |
| The table's one-line heading | **`By month · Customer Requested Delivery Date · {Mon YYYY} – {Mon YYYY}`** and under the table **`Click a month to open its Sales Orders`** · **`Open SO Batch Purchase →`** | a sentence of invented words · a legend |
| Filtered empty | **`No Sales Orders in these months`** | `No confirmed demand in these months` (retired) · No data · No results |
| Failed | **`Monthly demand could not be loaded`** + **`Try again`** | an API error string |
| The Listing rail groups and rows | `Sales Location` · `Customer Delivery Location` · `Delivery` (`All` · `Not delivered` · `Partially delivered` · `Fully delivered`) · `Obligations` (`All` · `Outstanding obligations` · `No action required`) · `Service Cases` (`All` · `Has open cases` · `Closed cases only` · `No cases`) | Status · Stage · Progress |

The 2026-09-22 ruling's `Today` / `This week` / `This month` are the names of RANGE CHOICES in a select,
which the NO RELATIVE DATE WORDS rule permits; a printed date is still `fmtDate`.

## Sidebar words follow Houzs — Weisiang, WhatsApp 2026-11-01; Houzs menu re-read 11 Nov 2026

**This table overturns every older sidebar word in this file, including the Purchasing groups `BUY` · `RECEIVE` · `PROBLEMS` · `SHOWROOM`, `Outright` and `Receiving` as rows.** Source: Houzs-ERP `frontend/src/components/Sidebar.tsx` at Houzs `68c04607b` (the code `engine/` now carries). Service Cases, Projects and Supply Chain rows each open the engine page of the same name (portal-nav `ENGINE_PAGES`). Page and document words are not changed by this table.

| Place | Exact words |
|---|---|
| Top | `Workspace` (its first row is `Overview`) · `Operations` · `Supply Chain` (row, inside Operations) · `System` |
| Supply Chain | row `Product Request` first, then the modules `Sales Order` · `Consignment` · `Procurement` · `Transportation` · `Warehouse` |
| Sales Order | `Sales Orders` · `Fair Links to Settle` · `Sales Order Amendment` · `Payment Backdate Requests` · `Delivery Orders` · `Sales Invoices` · `Delivery Returns` |
| Consignment | `Consignment Order` · `Consignment Note` · `Consignment Return` · `Purchase Consignment Order` · `Product Request` · `Purchase Consignment Receive` · `Purchase Consignment Return` |
| Procurement | `Procurement Overview` · `Products & Maintenance` · `Suppliers` · `MRP · Stock Status` · `Purchase Orders` · `PO Amendments` · `Cancellation Requests` · `Goods Receipt` · `Purchase Invoices` · `Purchase Returns` · then Carres's own row, last: `Supplier Pickups` (Loo, 15 Nov 2026; Houzs has no such page) |
| Transportation | `Logistic Overview` · `Delivery Planning` · `Last Mile Delivery (Driver)` · `DP Orders` · `Last Mile Delivery` · `Crew Leave` · group `Maintenance`: `Coverage & Fleet` · `Delivery Zones` · `Carriers & Rates` · `Fleet Health` |
| Warehouse | `Loading List` · `Warehouses` · `Racks & Bins` · `Inventory` · `Adjustments` · `Transfers` · `Stock Take` |
| Service Cases | `Quality Overview` · `Service Cases` · `Service Maintenance` · `My Cases` |
| Projects | `Project Overview` · `Project List` · `Calendar` · `Project Maintenance` |
| System (after Supply Chain; owner 11 Nov 2026; completed 12 Nov 2026) | caps `System` · module `Team`: `Directory` · `Org Chart` · `Departments` · `Mailboxes` · `Roles & Permissions` · rows `Mail Center` · `Announcements` · module `IT`: `Change History` · `AI Usage` · rows `Change Log` · `Assistant` · `Agent Console` · `IT Support` · `OCR` |
| Menu bottom | `Settings` (opens Houzs Settings). No `Report a problem to IT` row (owner 14 Nov 2026): IT Support is in the SYSTEM group. |
| Finance modules | `Money in` · `Money out` · `Bank & cards` · `Books` · `Reports` |
| Finance rows renamed | `Outstanding` · `Other Debtors` · `AP Invoices` · `Supplier Maintenance` · `Merchant Recon` · `Journal Entries` · `P&L` · `Merchant charges` · `Forecast P&L` · `Opening Balance` |

## Change History and the moved System Health page · PROPOSED 1 Jan 2027, awaits the owner's review

The owner asked for System Health of every system to move to IT Support. What is left in Carres:

| Place | Exact words |
|---|---|
| Menu, module `IT`; phone app's Menu, group `System` | `Change History` (takes the place of `System Health`; on the phone it is new) |
| Change History | title `Change History` · `Who changed what in accounts, roles, settings and sales orders. The newest 100 are listed. For the fields changed on one document, open Change Log.` · `24 hours` · `7 days` · `30 days` · `90 days` · `Accounts, roles and finance settings only` · `Refresh` · columns `When` · `Who` · `Action` · `What` · `By action` · `By what was changed` |
| Change History, nothing or failed | `No changes in the last 24 hours.` (or the chosen time) · `The changes could not be loaded:` and the reason |
| Old System Health address | `System Health moved to IT Support` · `IT now looks after the health of every system in one place. You need an IT Support account to open it.` · `Who changed what stays in Carres, in Change History.` · `Open IT Support` · `Change History` |

## Supplier Platform words — owner's redesign 17 Nov 2026 · BUILT · DEPLOYED 17 Nov 2026 (#2347) · AWAITS THE OWNER'S REVIEW

Rules and ownership: ERP-ARCHITECTURE §6.6. These are the words of the owner's redesign of the supplier pages (Claude
Design, "Supplier Portal v2", 17 Nov 2026), live at supp.carresofficial.com since 17 Nov 2026. A date is the engine's one format (`2026/11/20`,
`2026/11/20 10:30`), a month `2026/12`. A weekday may stand in front of a date (`Sun 2026/11/22`), and the pickup
calendar's heading names the month (`November 2026`). A pickup time is the warehouse's 12-hour clock (`2:00 PM`).
Money is `RM 1,234.00`. A value that is not known is said in words, never a dash. A button names the act.

The supplier pages draw their own list, so its words are theirs: the search box · `{n} rows · {n} of {n} cols` (`1 row`) ·
`Export` (`Export ({n})` with rows ticked, `Exporting…`) · `Wrap` · `Columns` and its panel (`Reset to default` ·
`Done`) · a column's edge `Drag to resize · double-click to reset` · ticked rows `{n} selected`, what they add up to,
and `Clear` · the foot `Total · {n} orders` (`items`, `months`) · `Table` · `Cards` · on an open row `Open full page ↗`.
Export writes the rows showing with the columns showing; when it cannot: `The file was not made. {why}`. A person
whose access has no Export does not see the button. A page that does not load: `Could not load.`

**The supplier's pages** (`/supplier`).

| Place | Exact words |
|---|---|
| Sign in | eyebrow `Supplier sign in` · title `Sign in` · `Your account opens the pages your company's role allows: Warehouse and Operation, or Finance.` · `Email` · `Password` · `Forgot password?` · button `Sign in` (`Signing in`) · `Enter your email and password.` · refusal `Email or password is incorrect.` · lock `Too many attempts. Wait 15 minutes and try again.` · foot `Cannot sign in? Ask your {company} contact for a new link.` |
| Forgot password (owner, 16 Nov 2026) | title `Forgot password` · `Enter the email you sign in with. {company} emails you a link to choose a new password.` · `Email` · button `Send link` (`Sending`) · link `Back to sign in` · afterwards, the SAME words for every email: title `Check your email` · `If that email signs in here, a link is on its way. It works once, for 1 hour. Look in your spam folder too.` |
| The Forgot password email | subject and button `Choose a new password` (`Choose your password` for a person who never chose one) · `Hello {name},` · `Someone asked for a link to choose a new password for your {company} supplier account.` · `The link works once, for 1 hour. Use at least 10 characters.` · `If you did not ask for this, do nothing. Your password stays as it is.` · signed `{company}` |
| The invite email (a supplier's admin adds a person) | subject `You are invited to the {company} supplier pages` · `Hello {name},` · `{admin} added you to the {company} supplier pages for {supplier}.` · button `Choose your password` · `The link works once, for 72 hours. Use at least 10 characters.` · `If you did not expect this email, do nothing.` |
| Choose a password | `Choose your password` (first time) · `Choose a new password` · `For {name} ({email}). This link works once.` · `Password` · `Password again` · `Use at least 10 characters. A few words together are strong and easy to remember.` · button `Save password` · `The two passwords are not the same.` · `Checking your link` · `This link cannot be used` · `This link is no longer valid.` · `This link is not complete. Open the link you were sent again, or ask for a new one.` · link `Ask for a new link` · after saving the person is signed in, with no message; only when the supplier has no access yet: `Your password is set. Sign in with it.` |
| Header | tabs by what the person may open, in this order: `Sales Orders` · `Collections` (right of `Sales Orders`, Loo 19 Nov 2026) · `Forecast` · `Pickup Requests` (with the number waiting) · `By Month` · role chip `Warehouse and Operation` / `Finance` · the company and the person · `Settings` · `Sign out` · a page's grey bar names its department over the title |
| Sales Orders | figure cards `Total Orders` · `Incoming` · `In Production` · `Pickups to Accept` · pills `All` · `Incoming` · `In production` · `Delivered` · search `Search SO No, customer or item` · columns `SO No` · `SO Date` · `Customer` · `Items` · `Qty` · `Processing Date` (off until turned on) · `Delivery` · `Delivery Address` (off until turned on) · `Stage` · `Pickup` · gaps `No date` · `No name` · `Not processed` · `Not set` · `No address` · ticked `{n} SKUs` · `units` · empty `No sales order matches "{search}".` · `No incoming orders right now.` · `No sales orders are shared with you yet.` · an open row `Your items` (`Item` · `Item Code` · `Specification` · `Qty` · `Pickup`) · `History` · `Relationship map` · `No pickup requested yet` |
| One Sales Order | `Back to Sales Orders` · `Previous order` · `Next order` · cards `Your items` · `History` · `Note from Carres` (`No note on this order`) · facts `SO Date` · `Sale Type` (`Subscription` / `Outright`) · `Processing Date` (`Not processed yet`) · `Delivery Date` (`Not set yet`) · `Delivery Address` (`No address on the order`) · pickup `Not requested` · `By Carres` · `Not yet` · `Planned {date}` · `Date not set` · documents `Sales Order · your items only` · `Delivery Order · {request no}` · `Download {file}` · `The file could not be made.` · `Relationship map` |
| Stage (Houzs's words) | `Submitted` · `In Production` · `Ready to Ship` · `Shipped` · `Delivered` · `Invoiced` · `Closed` · `On Hold` · `Returned` · `Cancelled` |
| Pickup, on an order | `Not requested` · `Pickup requested` · `Pickup accepted` · `Part collected` · `Collected` |
| History | `Order received` · the stage · `Pickup requested for {date}` · `Pickup accepted` · `Pickup moved to {date}` · `Collected by Carres` · `Pickup request cancelled`, each with its time and request number |
| Relationship map | tiles `Sales Order` · `Pickup Request` · `Collected` · `Out for Delivery` · `Delivered` · rows `Order to pickup` · `After collection` · a step not reached says when it comes: `When Carres asks` · `On the pickup day` · `After collection` · `After shipping` |
| Forecast | figure cards `Open Orders` · `Incoming` · `In Production` · `Total to Prepare` · search `Search item, code or specification` · columns `Item` · `Item Code` · `Model` (off until turned on) · `Specification` · `Unit` · `Incoming` · `In Production` · `Total` · one column a month `{2026/12}` · `No date yet` · empty `No item matches "{search}".` · `No open orders carry your items right now.` · an open row lists the open orders carrying the item (`SO No` · `SO Date` · `Customer` · `Specification` · `Stage` · `Delivery` · `Qty`, `No open order carries this item right now.`), and an order opened there `All items on this order` · `History` |
| Pickup Requests | figure cards `To Accept` · `Accepted` · `Next Pickup` (`None`) · `Collected` · pills `To accept` · `Accepted` · `Collected` · `Cancelled` · `All` · search `Search request no or SO no` · columns `Request No` · `Carres collects on` · `Sales Orders` · `Lines` · `Qty` · `Requested` · `Note from Carres` (off until turned on) · `Status` · status `Waiting for you` · `Accepted` · `Waiting for Carres` (the supplier asked; Carres has not answered) · `Collected` · `Cancelled by Carres` · `Cancelled by you` (Carres agreed to the supplier's ask) · empty `Nothing to accept. New requests from Carres appear here.` · `No pickup requests here.` · `No pickup request matches "{search}".` |
| One pickup, opened | facts `Carres collects on` · `Requested by Carres` (`Not known`) · `Accepted` (`Not accepted yet`) · `Collected` (`Not collected yet`) · `Date changed` (`{from} → {to}`) · `Waiting for Carres` (`New date {date} asked {time}` / `Cancel asked {time}`) · `Carres answered` · `Delivery Order` · `Note from Carres` (`No note`) · per Sales Order `Open order` · buttons `Accept pickup` · `Done, goods collected` · `Change date` · `Request cancel` |
| Marking collected | `Attach the Delivery Order signed by Carres` · `Upload DO (PDF)` · `Required before marking collected` · `Choose a PDF file.` · `The PDF is larger than 10 MB.` · buttons `Mark collected` · `Back` |
| Asking Carres (owner ruling 17 Nov 2026: a new day or a cancel is a request Carres approves) | `New pickup date` · calendar `Previous month` · `Next month` · `Tomorrow` · `+3 days` · `Next Mon` · `Now {date}` · `Pick a new day` / `→ {weekday} {date}` · `Carres agrees the new day before it changes.` · button `Send to Carres` · `Ask Carres to cancel this pickup? If Carres agrees, its sales orders go back to Not requested and wait for Carres to send a new request.` · buttons `Yes, ask to cancel` · `Keep` · while it waits: `You asked to move this pickup from {date} to {date}. Waiting for Carres.` · `You asked Carres to cancel this pickup. Waiting for Carres.` · `Take the request back` |
| Pickup messages | `{request no} accepted` · `Date change sent to Carres` · `Cancel request sent to Carres` · `Request taken back` · `That did not work. Try again.` · `The file could not be read.` |
| Ticked pickups, the review | `Review before accepting` · `Review before marking collected` · `Nothing to do` · `Products to prepare` · `Pickups and sales orders` · `Sales order(s)` · `Products` · `Units` · `Delivery Orders (PDF)` · `One DO for all` · `One DO per request` · `Upload one DO (PDF)` · `Not attached` · `No DO attached` · the confirmation the person ticks `These {n} units will be ready on {days}.` / `Carres has collected these {n} units.` (one unit: `This 1 unit…`, `…this 1 unit.`; a count of one is always singular: `1 line` · `1 unit` · `1 sales order`) · `{n} of the selected requests is/are not accepted (waiting for you) and will be left as it is (they are).` · `Nothing selected needs an action.` · buttons `Accept {n} pickup(s)` · `Mark {n} pickup(s) collected` · `Cancel` |
| Collections | figure cards `Order Value` · `Customers Paid` · `Your Share Earned` · `Your Share to Come` · `Bad Debt` (a card the person may not see is left out) · pills `All` · `On time` · `Behind` · `In default` · `Paid in full` · search `Search order, agreement, customer or item` · columns `Order` · `Agreement No` (off until turned on) · `Customer` · `Item` · `Term` · `Monthly` · `Order Value` · `Paid So Far` · `Still to Come` · `Overdue` · `Share Earned` · `Share to Come` · `Status` · status `On time` · `Behind` · `In default` · `Paid in full` · `Ended` · `Open` · empty `No order matches "{search}".` · `No subscription orders here.` · when nothing is shared `No subscription orders are shared with your company.` · `When Carres shares subscription collections with you, they appear here.` · an open row `Collection` · `Instalments` · `Next Due` (`Nothing due`) |
| Instalment status | `Paid` · `Overdue` · `Not paid` · `Next due` · `To come` · `Not charged` |
| One subscription order | eyebrow `Subscription Order` · `Back to Collections` · `Back to By Month` · `Back to {month}` · figure cards `Order Value` · `Paid So Far` · `Your Share Earned` · `Overdue` (`Bad Debt` for an order in default) · instalments `Month` · `Due Date` · `Instalment` · `Status` · `Received On` (`Not received`) · `Your Share` · facts `Agreement No` · `Sales Order` (`Not linked`) · `Start Date` (`Not started`) · `Last Received` (`Nothing yet`) · `Next Due` (`Nothing due`) · `The statement could not be made.` · `Order not found.` |
| By Month | search `Search month` · columns `Month Due` · `Instalments Due` · `Collected` · `Not Collected` · `Collection Rate` (`None` when nothing was due) · `Your Share Earned` · `Your Share Open` · `Your Share Due` (off until turned on) · empty `No month matches "{search}".` · an open row `All of {month}` · one month: figure cards `Instalments Due` · `Collected` · `Not Collected` · `Your Share Earned` · `Your Share Open` · `Orders due this month` · `Nothing falls due this month.` |
| Settings | `My account` (`Profile and password`) · `Users and access` · `Your profile` · `Name` · `Email` · `Company` · `Role` · `Change password` · `Current password` · `New password` · `New password again` · `The two new passwords are not the same.` · `Password changed. Other devices were signed out.` · when the admin asked them to: `Choose your own password before you go on. Your admin set the one you signed in with.` |
| Users and access (a supplier's admin) | `Users` · `Add user` · `You` · `Last in` (`Not yet`) · `Add user` / `Edit {name}` · `Full name` · `Email` · `How they sign in`: `Send invite email` (`They choose their own password from the link`) · `Set password now` (`You give them the password yourself`) · `Password (at least 10 characters)` · `Ask them to change it at first sign in` · `Access` · presets `Full access` (`Everything, including users`) · `Warehouse` (`See pages and handle pickups`) · `View only` (`See pages, no buttons`) · on Finance `Full access` · `Finance staff` (`See all money, export`) · `View only` (`Pages only, no amounts at risk`) · `Pages they can see` · `Buttons they can use` · `What they can see` · `Needs the page turned on first` · `Your access` · `Remove access` · buttons `Send invite` · `Create user` · `Save changes` · `Cancel` · `Back to users` · messages `Invite sent to {email}` · `They get an email link to choose a password.` · `They can sign in right away.` · `Changes saved` · `This email already has an account.` · a colleague from the other department: `{name} already has an account. {Warehouse and Operation / Finance} is added to it, and they sign in as before.` · `Password needs at least 10 characters.` · `The change could not be saved.` · `Access could not be removed.` · when the email did not leave, Carres's words for why (`Supplier emails are switched off at Carres.`) |
| What a person may see and press | Warehouse and Operation: `Sales Orders` (`Orders that carry your items, and the full order page`) · `Forecast` (`Units to prepare by month`) · `Pickup Requests` (`Requests from Carres and their goods`) · `Accept pickups` (`Tell Carres the goods will be ready`) · `Mark collected and upload DO` (`Close a pickup with its Delivery Order`) · `Change pickup date` (`Ask Carres to move an accepted pickup`) · `Request cancel` (`Ask Carres to cancel an accepted pickup`) · `Export` (`Download lists as a file`) · `Manage users` (`Add people and change their access`). Finance: `Collections` (`Every subscription order and its term`) · `By Month` (`Instalments due and collected per month`) · `Customer names` (`Otherwise shown as the order number only`) · `Your share amounts` (`Share earned, to come and at risk`) · `Overdue and bad debt` (`Orders behind on payment or in default`) · `Export` · `Statement PDF` (`Download an order statement`) · `Manage users` |
| The PDFs drawn on the page | `Your items only · {supplier}` · `Made {time} from the supplier pages. No price is shown.` · `Subscription order · {supplier}` · `Made {time} from the supplier pages. Figures as Carres's books show them.` · `Page {n} of {n}` |
| Refusals from the server | `Your account does not open this page.` · `Your account does not allow this.` · `Only an accepted pickup can be changed.` · `Carres has not answered your last request yet.` · `Choose a day other than the one already set.` · `The new pickup day cannot be in the past.` · `There is no request waiting for Carres on this pickup.` · `Attach the Delivery Order for every pickup.` · `A Delivery Order must be a PDF file.` · `The files are too large. Upload at most 10 MB a file.` · `{request no} is not accepted yet. Accept it first.` · `{request no} was cancelled by Carres. Refresh and try again.` · `You cannot take away your own Manage users.` · `You cannot remove yourself.` · `Carres turned off this person's access. Ask Carres to turn it on again.` |

**Carres's pages.**

| Place | Exact words |
|---|---|
| Settings tab | `Supplier Access` · cards `Suppliers` · `Access` · `Sales Orders this supplier sees` · `Finance` · `People` · `Latest activity` · badges `Access on` · `Access off` · `Subscription share` |
| What a supplier sees | switch `{supplier} may sign in` · `Product categories` · `Products` · `Single items` · `Its own items` · count line `With this, the supplier sees {n} Sales Orders today ({n} incoming), {n} units on {n} lines.` (a count of one is singular: `1 Sales Order` · `1 unit` · `1 line`) · `Nothing is ticked: this supplier would see no Sales Orders.` · switch `This supplier is paid a share of subscription collections` |
| People | roles `Warehouse and Operation` · `Finance` · buttons `Add person` · `Add and make link` · `New link` · `New password link` · `Disable` · `Enable` · link card `Link for {name}`, `WhatsApp or email it to them` · states `Waiting for them to choose a password` · `No password, link expired` · `Never signed in` · a person Carres adds holds every page and button of their department; their company's admin narrows it |
| Activity | `Signed in` · `Sign-in failed` · `Chose a password` · `Changed password` · `Set-password link made` · `Person added` · `Person changed` · `Access saved` · `Pickup requested` · `Pickup accepted` · `Pickup collected` · `Pickup cancelled` · `Asked to move a pickup` · `Asked to cancel a pickup` · `Took back an ask` · `Ask approved` · `Ask declined` · Forgot password: `Asked for a password link` · `Password link emailed` · `Password link not emailed`, followed by why: `Supplier emails are switched off in Settings.` · `Email is not set up.` · `The mail service could not be reached.` · `The mail service refused the message ({code}).` · `The message could not be made.` · `Too many links were asked for. The limit starts again after an hour.` · `The person was disabled before the link was made.` |
| Supplier Pickups | page `Supplier Pickups` · button `New Pickup Request` · tabs, each with its count, `Open` · `Asked by supplier` · `Collected` · `Cancelled` · `All` · the staff table, search `Search request no, supplier or SO no` · columns `Request No` · `Supplier` · `Collect on` · `Sales Orders` · `Qty` · `Status` · `Requested` · status `Waiting for supplier` · `Accepted` · `Collected` · `Cancelled`, and beside it while an ask waits `Supplier asks to move` · `Supplier asks to cancel` · empty `No pickup request is open. Start one with New Pickup Request.` · `No supplier is waiting for an answer.` · `No pickup requests here.` |
| New Pickup Request | steps `1 · Supplier` · `2 · Sales Orders to collect` · `3 · When Carres will collect` · `Tick all` · fields `Pickup date` · `Time (optional)` · `Note to the supplier (optional)` · button `Request pickup` · `Cancel` |
| One request | buttons `Mark collected` · `Cancel request` (asks why: the supplier reads the reason) · facts `Requested` · `Accepted by supplier` · `Collected` (`{time} · {person} ({supplier})` when the supplier marked it) · `Date changed` · `Delivery Order` (a link to the PDF the supplier uploaded) · `Note to supplier` · `Cancelled: {reason}` · `Cancelled at the supplier's request.` |
| The supplier's ask | `Supplier asks to move` (`Move to {date}`) · `Supplier asks to cancel` · buttons `Approve new day` · `Approve cancel` · `Decline` · confirmations `Move {request no} to {date}?` · `Cancel {request no}?` · `Keep {request no} on {date}?` · `Keep {request no}?` · `Why the pickup stays as it is (optional)` · `The supplier reads your answer. A reason helps them, but you may leave it empty.` · afterwards `Supplier's last ask` · `Approved` · `Declined` · refusal `The day the supplier asked for has passed. Decline it, and the supplier can ask for another day.` · a cancel Carres approves gives the supplier the reason `Asked by the supplier` |
| Request number | `CR-PKR-{YYMM}-{NNN}`, by the month of the pickup day |
| The staff bell, System tab (owner, 17 Nov 2026; everyone who can answer the ask) | a move: title `{request no}: {supplier} asks to move the pickup` · `{supplier} asks Carres to move pickup {request no} from {date} to {date}. Nothing changes until you answer it in Supplier Pickups.` · a cancel: title `{request no}: {supplier} asks to cancel the pickup` · `{supplier} asks Carres to cancel pickup {request no}, set for {date}. Nothing changes until you answer it in Supplier Pickups.` · switched off once the ask is answered, taken back or overtaken |


### A 3PL company's Deliveries (owner, 19 Nov 2026) · BUILT, deploys with its pull request
Tab and page `Deliveries` (eyebrow `Logistics`) · pills `To deliver` · `Delivered` · `All` · columns `Delivery date`
(a date picker for someone who may set it), `Document`, `Customer`, `Goods` ("1 × <item>, …"), `Qty`, `Address`,
`Phone`, `Sales Exemption Expiry`, `Stock` (`Ready to deliver` · `Goods due <day>` · `Not in stock yet` · `No goods
listed`), `Balance`, `Lorry`, `Driver`, `Last Mile` · per line `In stock` · `Part in stock` · `Not in stock`, `Goods due
<day> · <PO no>` or `No Purchase Order date yet` · Last Mile words `Waiting for
Delivery Order`, `Planned`, `Loaded`, `On the way`, `Arrived`, `Delivered` · facts `Customer's date`, `Planned date`,
`Left`, `Arrived`, `Delivered`, `Proof of delivery` (`Received` / `Not yet`) · button `Set delivery date`, then
`Set <day>` · toast `Delivery date set to <day>` · permissions `Deliveries` ("A 3PL's own delivery jobs and their Last
Mile") and `Set delivery date` ("Plan the day of a delivery on your lorries").
A 3PL's own header shows the 3PL company's name and the chip `Logistics`; its Users and access presets are `Full
access` ("Deliveries, set dates, export and users"), `Dispatcher` ("Deliveries and set dates") and `View only`
("Deliveries, no buttons"); its invite email reads "<inviter> added you to the Carres delivery pages for <3PL>: your own
deliveries, their dates and Last Mile."
Staff side: section `Login for this 3PL` on the 3PL company form ("They sign in at supp.carresofficial.com and see
only the deliveries on their own lorries.") · `Invite person` · `Send invite` / `Sending` · toast `Invite emailed to
<email>` · "Choose this company's Supplier above and save, then you can invite its people." · "Nobody from <3PL> can
sign in yet." · badges `Waiting for them to choose a password`, `Password set`, `Signed in <time>`, `Disabled` · per person
`New link` / `New password link` (toast `Link emailed to <email>`) and `Disable` / `Enable` (owner, 20 Nov 2026) · in
Settings › Supplier Access a `3PL` mark, and the link notice "Emailed to them. It lets them choose their own password
and works once, until <time>. You can also WhatsApp this link; it is shown only now." (or "Not emailed: <reason>").
## Sales Orders navigation — owner approved 2026-09-23 · BUILT 2026-09-23

| Meaning | Approved wording | Do not use for this entry |
|---|---|---|
| Shared portal navigation parent | `Sales Orders` | A duplicate standalone Sales Orders destination |
| Ordinary outright customer sales | `Outright` (menu item under `Sales Orders`; page title `Sales Order / Outright` — owner-confirmed template 2026-10-08) | `Purchase` · `Outright Sales` (retired 2026-10-08) |
| Subscription-owned customer journey | `Subscription` | `Purchase` |
| The approver's queue of every SO amendment (Weisiang's decision, Mr Lim, WhatsApp 2026-10-22; Jess was not part of this decision) | `Amendments` (menu item and page title) | `Amendment Requests` · `Revisions` |

**Amendments queue words (Weisiang's decision, 2026-10-22).** Reused approved words: `Waiting for
management`, `Reason for change`, `Management decision reason`, `Approve and apply`, `Reject`.
New on this screen:

| Meaning | Use exactly |
|---|---|
| An amendment approved and applied | **Approved** |
| An amendment the approver refused | **Rejected** |
| An amendment its submitter took back | **Withdrawn** |
| Column: who sent / who decided, and when | **Submitted by** · **Submitted** · **Decided by** · **Decided** |
| Column: whether the customer's agreement is on record | **Customer agreement** — **Recorded** / **Not recorded** |
| Footer count | **`{n} amendments · {w} waiting for management`** |
| Empty queue | **No amendments yet.** |
| Read failed | **The amendments could not be opened.** with `Try again` |

The label does not rename the Sales Order document, its SO number, or the separate Purchasing
module. Subscription reporting stays separate. Removing old navigation entries does not delete
historical orders or documents.

`Outright` is also the Admin area's word for the same register, and the word the header search
prints for it: one destination never carries two words. `Monthly demand` is removed from this
page (owner ruling 2026-10-08).

## Sales Order Outright list — the cell words (owner instruction 2026-10-09)

Every column reads the module that owns its fact. Three states are never merged: a record that
was read and holds nothing, a read that failed, and a record this person may not see.

| Meaning | Approved wording | Do not use for this entry |
|---|---|---|
| The `Items` cell (v12 template · BUILT 14 Oct 2026) | **`{n} pcs`** · **`1 pc`**, a sofa in sets **`{n} sets`** · **`1 set`**, joined **`3 pcs + 1 set`**; under it v12's category codes **`MS`** · **`BF`** · **`SOF`** · **`M.P`** (a category without a code prints its word, e.g. **`MS, Pillow`**), the full words on hover (v12 Items line 2, owner 11 Oct; design reply 14 Oct) | a `›` pop-up |
| The list footer (design fix list 14 Oct 2026, point 7 and its answer 1 · BUILT 14 Oct 2026) | **`{n} orders · Qty: Mattress {n} · Pillow {n} · Bedframe {n} · Mattress protector {n} · Sofa {n} sets · Service {n} · Others {n}`**, in that fixed order, a category only when above zero, one space each side of every `·`; two lines at most: when the full words need a third, the same parts in short forms **`MS`** · **`BF`** · **`M.P`** · **`SOF`** (`Qty: MS 72 · Pillow 91 · BF 14 · M.P 4 · SOF 22 sets`) with the full words on hover; never a third line | `Bed frame` (the catalog's word is `Bedframe`) · the most-first order · a gap before the first `·` |
| What `▸` opens on a row (v12 template · BUILT 14 Oct 2026) | the button **`Show items`** / **`Hide items`**; the item sub-header **`Item`** · **`Qty`** · **`Supplier`**; Qty in words (`1 pc` · `2 pcs` · `1 set`); no items: **`No items on this order`** | `Items in order` (the retired pop-up's title) |
| The item row's `Supplier` (owner 14 Oct 2026 · DEPLOYED 15 Oct 2026, #2066 `41bc9a6d3`, production read checked) | the supplier's name from Purchasing's own record: the PO that sources the line, else the PO its bound Unit was born on (Orders MASTER, Order Route PURCHASING and STOCK); neither holds a supplier record: **`Not recorded`** (grey, read and empty — supplier provenance only: PO existence stays the `PO No.` cell's fact and stock coverage the `Stock` cell's); a read that failed or did not happen: **`Could not read`** + **`Could not read Purchasing for this order.`** **`This does not mean there is no supplier.`**; a name this person may not see: **`No access`** | the Catalog's default supplier · `Not recorded` for a supplier that was not read · `No PO yet` here (a PO fact; counted warehouse goods carry no provenance, which is not missing supply) · `Warehouse stock` (not a source record) |
| Sales Order listing date headings · owner3Nov2026 | **`Proceed Date`** · **`Customer Original ETA`** (two lines `Customer` / `Original ETA`); full names in filters, chooser, accessibility and exports; existing date sources retained | `Processing Date` · `Customer’s original requested delivery` on this listing |
| A date cell (COPY "THE YEAR RULE"; fix list 14 Oct 2026, point 2 · DEPLOYED 15 Oct 2026, #2066 `41bc9a6d3`, production read checked) | the day **`17 Sep`** over the weekday **`Thu`**, the year only when it is not this year (`3 Jan 27`); the preserved request adds **`Tue · Delivered`** (green) once delivered and no today-based word ("SO requested-date header": never a today-based countdown) | `17 Sep 26` in this year · `· passed` on the preserved request · `Overdue` · `Late` |
| The customer's name under `SO no.` (owner 14 Oct 2026 · DEPLOYED 15 Oct 2026, #2066 `41bc9a6d3`, production read checked) | one line; it ends with **`…`** when its column is short, the full name on hover and in the order | a second line of the name · widening the identifier column for a long name |
| The owner's record was read and holds nothing | **`Not recorded`** (grey) | `Not set` (retired here 2026-10-09: it meant a read the list did not do yet) · None · a blank · a dash |
| The owner's read failed | **`Could not read`** (amber); on hover the governed sentence **`Could not read {owner} for this order.`** + **`This does not mean {the empty fact}.`** (`Purchasing` · `Receiving` · `Delivery` · `Stock` · `Payments` · `Finance` · `Service Cases` · `the SO PIC`) | `Not recorded` · `Not yet` · `No Finance hold` · `0` from a failed read |
| The record exists but this person may not see it | **`No access`** (grey); hover **`You may not see this record.`** / for the PIC **`A PIC is recorded, but you may not see this person's name.`** | `Not recorded` · `Unknown` |
| A read still running | **`Loading`** | a blank · a spinner alone |
| A document that does not exist yet (Supplier DO · GRN · Receipt · DO · Loading) | **`Not yet`** | `Not recorded` (a document not issued is not a missing record) |
| Customer confirmed delivery date | the day (`20 Oct` over `Tue · {time}`), **`Delivered`** under the delivered day, else **`Not scheduled`** | `To confirm` · TBC |
| Appointment | **`Scheduled`** (green, time below when recorded) · **`Not scheduled`** · **`Delivered`** | `Confirmed` · `To confirm` · `Done` (mock words, not dictionary) |
| Logistics | the company name · **`Not assigned`** | `Logistics not assigned` (the Work card's sentence, too long for a cell) |
| Loading | **`Ready for handover`** · **`Handed over`** · **`Received by logistics`** (Delivery §4 record words) · `Not yet` | Loaded · Shipped |
| Location | the Stock Location site name · **`Fully delivered`** once every piece is delivered · `Not yet` while no Unit is reserved | Customer · With customer |
| Pay by | Payments' deadline day (amber when late) · **`Paid`** · Payments' own fact when it has no day (`No delivery date`) | a second arithmetic · `Overdue` |
| Finance hold | **`Hold delivery`** over **`Finance hold · {reason}`** · **`No Finance hold`** | `On hold` (Stock's word) · `None` · `No Finance hold` from a failed read |
| Order Route status card (owner handoff 2026-10-09) | title **`Delivery date`**; facts **`Customer original delivery date`** (or **`Customer new delivery date`** with `Originally {day}`) · **`Customer confirmed delivery date`** with `Same` / `{n} days later` / `{n} days earlier` under it, else **`Not scheduled`** · **`Days left`** (`{n} days left` · `Today` · `Passed {n} days ago · not delivered` · `Delivered {day}`) · **`Status`** (`On track` · `{Goods} · problem` · `Delivered`) | `Not confirmed yet` (retired 2026-09-16) · two 20px dates with an arrow (the 2026-10-08 card) |


## An old version's own sentences — owner ruling 2026-09-23

**TWO SENTENCES ARE APPROVED VERBATIM AND ARE NOT OPEN TO RE-WORDING.** They are the only words in
this section that appear on the CUSTOMER DOCUMENT as well as the page, and they print identically on
both — a statement that lives only on screen is not made at all by the time a printed sheet reaches
a customer.

| Meaning | Approved wording | Status |
|---|---|---|
| The sheet is reconstructed, not the file issued at the time | **`Reconstructed copy. The original issued document is unavailable.`** | **APPROVED 2026-09-23 · document + page** |
| A signature exists but its version is not recorded | **`Signature version not recorded.`** | **APPROVED 2026-09-23 · document + page** |
| A capture that cannot be placed in time | `One payment has no date, so it is not counted in this version.` | PROPOSAL · page only |

**Three rules that are NOT open to re-wording:**

1. Neither surface may call an old version **unsigned**. The record cannot place the signature on a
   version, so *signed* and *unsigned* are both claims the data does not support.
2. On the document, the signature sentence **REPLACES the signing box** — it never sits beside it.
   An empty dashed box under a `Customer Signature` caption is byte-for-byte what a genuinely
   unsigned document prints, so leaving one made exactly the claim rule 1 forbids.
3. A stored original document, where one exists, is served as the file it is. It never passes
   through the reconstruction path and never carries either sentence.

## Customer agreement evidence — screen wording · ⚠️ PROPOSAL / NOT LAW

**The RULE is APPROVED / LOCKED (owner ruling 2026-09-22, `docs/orders/MASTER.md`
§ "Customer agreement evidence"). THE WORDS BELOW ARE NOT.** They were written by the chat that
built the gate, they ship behind the approved rule so the capability is usable, and they are
**proposed for owner review — being written in this file does not approve them.** Adding wording to
the dictionary is how a proposal is recorded, never how it becomes law.

Approved wording is reused wherever it already exists: the decision controls stay
**`Management decision reason`** · **`Reject`** · **`Approve and apply`**, the waiting state stays
**`Waiting for management`** and the impact heading stays **`Before approval`** — all from
§ "The Sales Order amendment words" above. Nothing in that approved table is re-spelled here.

| Meaning | Proposed wording | Status |
|---|---|---|
| The block heading on a waiting amendment | `Customer agreement` | PROPOSAL |
| The picker | `How did the customer agree?` | PROPOSAL |
| A document the customer signed | `Signed document` | PROPOSAL |
| A traceable reference to the customer's own message | `Customer confirmation` | PROPOSAL |
| A Staff correction leaning on the agreement already signed | `Original agreement` | PROPOSAL |
| The optional description | `What did the customer agree to? (optional)` | PROPOSAL |
| The commit | `Record customer agreement` | PROPOSAL |
| Nothing recorded yet | `Nothing on record shows the customer agreed to this change, so it cannot take effect yet. The proposal is kept.` | PROPOSAL |
| Recorded, but the terms moved | `The proposed change is no longer what the customer agreed to. Record the customer agreement again before this can be approved.` | PROPOSAL |

Each kind's field label names what to type, because a blank box called `Reference` teaches nobody:
`The file name of the document the customer signed` · `Where the customer's own message can be
found — for example WhatsApp, the date and the number` · `The revision whose signed agreement
already covers this — for example Rev 1`. **All three are PROPOSAL.**

**What IS approved, and is not open to re-wording:** there is no tick box and there never may be
one. *"A manager's statement or checkbox saying the customer agreed is not sufficient by itself and
cannot substitute for the evidence."* Every kind carries a reference that points at something
findable outside the record. `Approve and apply` is refused until one is recorded and still covers
the proposal; `Reject` never is.

## PROPOSAL — PENDING APPROVAL · Money accounts: the number changes on an opened account (24 Sep)

The rule is YH's (24 Sep 2026): an opened money account (opened from Chart of accounts since 0692)
shows its number, and the number can be changed there. The placement below
is the proposal. No new sentence is added.

- Field `Number` on the `Money account` form, below `Active`, holding the account's number. A blank
  box keeps the account's own number, so clearing it by mistake changes nothing. Same word as the
  add form's `Number` (0577, still pending); the hint `Leave blank to use the next free number.`
  shows only when adding.
- A new number is saved by the Chart of accounts form's own request, so every record follows it,
  exactly as on that tab.
- Shown under `Number`, as the database wrote them (already in this file):
  `A number is four digits, like 1210, or AutoCount's form, like 100-0001 or 900-A001.` and
  `An account numbered {code} is already in the chart.` (approved 23 Sep, 0570), and
  `Only Finance changes the chart of accounts.` (0539). The last one differs from this form's own
  `Only Finance changes the money accounts.`, because the number is changed through the chart.
- Any other refusal from the chart (a name already in the chart, an account no longer in the chart,
  a server break) shows at the foot of the form, never under `Number`.
- A new name goes with the new number in that one request, so a name the chart refuses is never
  saved. When `Active` changed too, `Active` alone is saved first (under the old name), so a refusal
  about money still in the account comes before the number is touched. If the chart then refuses,
  `Active` stays saved, and the sentence says why the name or number did not change.

## APPROVED by YH on 25 Sep 2026, as written (0576, Approve day pays from the day's card account)

- The sales on this day were paid into more than one card account ({codes}), so one payout cannot cover them. Check the payment method of each sale.
- The sales on this day were not paid into a card account, so they cannot be paid out here. Check the payment method of each sale.
- Pay this day out from {code}, the card account its sales were paid into.
- {code} has no payout bank in Finance Settings yet. Set one there first.
- The payout banks did not load. Close this and try again.

## PROPOSAL — PENDING APPROVAL · Chart of accounts: add, heading move, typed money number (0577)

Screen words (Finance Settings):
- Button: `Add account`. Modal title: `Add account`.
- Fields and the Save gaps of Add account: since 0656 in "Chart of accounts in AutoCount's sections (0656)" under Finance (Chew), with `Section` first.
- Money account add, field `Number`, hint `Leave blank to use the next free number.`

Database sentences (shown as written):
- `<code> <name> is not a heading. Add the account under a heading.`
- `<code> <name> is inside <code> <name>. A heading cannot go under a heading inside it.`
- `Every number under <code> <name> is used. Type a number for the new account.`
- `Type a number for the new account. <code> <name> does not end in 00 or -0000, so no number is picked for you.`
- `<code> <name> holds money accounts. Add one with Add a money account.` (0693: either money heading, bank and cash or card and online holding)
- `<code> <name> decides how money may be recorded. A heading cannot go under it.`


### Sales Order existing-reference revisions and delivery Activity

SO revision records display `<existing reference>(n)` with no space; the current version appends ` · Current`. Preserve the saved base reference and historical issued documents. Parenthesized revisions are presentation, not a new allocated number. Delivery Activity names `confirmed_date` as **Confirmed date**, `confirmed_time_slot` as **Confirmed time**, and `confirmed_partner` as **Logistics**; stored events remain unchanged.

## APPROVED by YH on 25 Sep 2026, as written · Chart of accounts: any move between headings of the same kind (0580)

YH's rulings of 24 Sep 2026: a drag works for every move between headings of the same kind; the last
account under a heading may leave it, and the emptied heading stays a heading (bold, never posted to,
never offered in an account picker, still takes accounts); an account that is not a bank or cash
account never goes under the money accounts heading or a heading inside it, while a bank or cash
account still moves out and back in. Rule headings stay locked, a heading never goes under itself or
a heading inside it, and the staleness check stays.

New database sentences (the screen prints them as written):

| Word | Meaning |
|---|---|
| `{code} {name} is not a money account. Only money accounts go under {code} {name}.` | An account that is not a money account, moved under a money heading (bank and cash, or card and online holding, 0693) or a heading inside one. The second `{code} {name}` is that money heading. Tag `move_into_money_heading`. |
| `{code} {name} holds {code} {name}, which is not a money account. Only money accounts go under {code} {name}.` | The same for a heading: it names the first account under it (by number) that is not a money account. A heading holding only money accounts, or nothing, may go in. |

Retired by 0580 (never raised again, so never on screen):

- `{code} {name} is the last account under {code} {name}. Move another account under that heading first.`
  (approved 23 Sep, tag `move_last_child`). The last account may now leave; its heading stays a heading.

Same words, new meaning:

- `{code} {name} is not a heading. Move the account under a heading.` and
  `{code} {name} is not a heading. Add the account under a heading.`: "a heading" is now the stored flag,
  so a heading whose last account left is still a heading and takes a move or an add.
- `Account {code} {name} is a group heading. Pick an account under it.` and
  `{code} {name} is a heading. Choose one of the accounts under it.`: now also said for a heading with
  nothing under it. The pickers never offer one, so a person meets these only from a form opened before
  the heading was emptied.
- Balance Sheet and Profit and Loss: a heading with nothing printed under it prints no line, not a `0.00`
  line. This also covers a heading whose accounts are all retired and have never moved.

Not screen words (a direct database change only, never raised by a screen): the flag guards
`account {code} has accounts under it and stays a heading` and
`account {code} has {n} posted line(s) and cannot become a header`.

**Workspace Module order row — owner correction 2026-09-28:** show only `{SO No}` and a right-aligned numeric count of tasks in the selected Attention/day and module scope. Do not repeat the customer name, `actions`, `Late`, or `No date` on that row. Example: `SO-1333` with `2`.

Workspace message availability: `Message not available` replaces a placeholder draft when no governed message is available. Disable `Copy message` in that state; never report success when clipboard copying fails.

## The Communication card and in-place act words · Workspace MASTER §5.10 · their place in the task view was deployed 13 Oct 2026 (#2049); seen signed in on production 13 Oct 2026 at 1025, 1164 and 1440, view only

Drawn with the one task view on the Workspace page; the words are the earlier page's, unchanged.
The page's own words are in "The Workspace page words"; the task view's are in "The Tasks panel
words".

| Where | Use exactly | Do not use |
|---|---|---|

### Cancelled orders holding money (migration 0729)

**PROPOSAL, PENDING APPROVAL.** Every word below is new. Page: `Cancelled orders holding money` at
`/finance/cancelled-money` (Finance sidebar, before `Card settlement`). Read only: no refund and no
move is offered; Finance has not ruled which (Q15).

| Word | Where, meaning |
|---|---|
| `Cancelled orders holding money` | Sidebar row, page header and export name. |
| `SO No` · `Customer` · `Paid` · `Refunded` · `Cancelled` | Columns, all reused. `Cancelled` is the day the order was cancelled. |
| `Money held` | Column: paid minus refunds already paid out. |
| `Search cancelled orders…` | Search placeholder. |
| `No cancelled order is holding customer money.` | Empty state. |
| `Cancelled orders holding money are for Finance.` | Database refusal. |
| Act buttons | the owning form's own word: `PO sent to supplier` · `Record supplier answer` · `Update date and time` · `Assign logistics` · an act with no in-place form yet: `Open {record}` | a Workspace-invented button |
| Communication | `Communication` · tabs `Supplier` · `Warehouse` · `Logistics` · `Customer` · `To` (recorded channels only: `{party} · WhatsApp group` · `{party} · WhatsApp` · `{party} · Email`) · `Template` · `Message` · `Message not available` · doors `Open WhatsApp` · `Open email` · `Copy message` · `Message copied` · `The message could not be copied.` · `History {n}` | a typed recipient · a message with a missing field · a dash |

| Sales Orders pilot page-tools overflow (owner approved 2026-10-01) | `Page tools` (accessible trigger/menu name); `Export` · `Columns` with existing submenu words | Order business actions in page-tools menu |

| Sales Orders pilot compact search (owner approved 2026-10-01; scope words follow what the server matches — linked document numbers since PR #1850, phone digits since 2026-10-06) | `Search orders…`; accessible scope `Search sales orders by SO number, customer, phone, imported reference or linked document number` | Unverified whole-database item search claim · naming a field the server search does not match |

## The Tasks panel words — owner 12 Oct 2026 (03 §8) · round 3 brief, 13 Oct 2026 (point 2) · DEPLOYED 13 Oct 2026 (#2047); the list seen signed in on production 13 Oct 2026 at 1025, 1164 and 1440, view only; a task open inside the 320 panel measured on the fixture preview only

The shell's right panel. Work words stay the Work engine's own sentences (the card title is the act, naming the
party); this section holds the panel's frame and the card rows.

| Where | Use exactly | Do not use |
|---|---|---|
| Title row | `Tasks` · `{weekday} · {n} left`, where `{n}` is today's `To do` | a second number that differs from the `To do` tab |
| Day strip | `Mon` · `Tue` · `Wed` · `Thu` · `Fri` (`Sat` only while work is dated on it) over the day number, with that day's `To do` under it · `Previous week` · `Next week` | a count of Waiting or Done under a day |
| Tabs | `To do {n}` · `Waiting {n}` · `Done {n}` | `Waiting for answer` · `Done today` (retired with the earlier Workspace page) |
| Party head | the party's name and its count; a purchase batch sits under `SO Batch Purchase`; work with no party sits under its page's name | a module group in place of the party |
| Card rows, label left and value right | `PO No` · `SO No` · `MPR No` · `Supplier DO` (a record of another kind: its page's name) · `Deadline` `{weekday, date}` · late: `{weekday, date} · {n} days late` / `1 day late`, or `· passed` when the working days cannot be counted · `Deadline` `No date · set by {page}` · a purchase batch: `Cut-off` `{time}`, late `{time} · passed` · waiting: `Asked` `{date}` · `Next contact` `{date}` · back from waiting: `No answer by` `{date}` · covering: `For` `{name}` · finished: `Record` `{record}` · `Done` `{time}` | `Overdue` · `Missed` · a tag or a button on a card · amber on any row but the one that has passed |
| Empty | `Nothing to do today` · `Nothing planned for this day` · `Nothing is waiting for an answer` · `Nothing done on this day` | `0` while loading or failed |
| Opened task, above the view | `All tasks` · `{n} of {m}` · `Previous task` · `Next task` | `Tasks` as the way back |
| The one task view: head | the task in its list card's own words · `{page} / {record}` (`Purchasing / PO-2609-0042`; a purchase batch: `SO Batch Purchase` alone) · the record's door `Open {record}` · the initials of who does it now, with the full name on hover | `Open` as a second button in the head · a status tag · the owner's name inside the task sentence |
| The one task view: fact rows | the list card's own rows without the record, then `Contact` `{party}` or `{party} · {channel}` (`WhatsApp` · `Email` · `Phone` · `In person`) once a request is recorded, then the owning module's facts in its own dictionary words (`Supplier Deliver To` · `PO Delivery Date` · `This task` · `Whole batch`), then `Sales Order` `{SO No}` or `{n} Sales Orders` | `Customer date` (the fact is `Customer’s original requested delivery`, shown on the Route) · `Sales order` in lower case · `Show each` |
| The one task view: tabs | `Steps` · `Route` · `History` · `Files {n}` (`Files` alone when there is none); spoken as `Task sections` | `Info` · `Timeline` · `Notes` (not built) · a count on any other tab |
| Steps of an act with no form of its own | the Work item's own problem, then the step named by its required result with `Finish when: {completion}` only when that adds to the name, the one button `Open {record}`, and `Then: {next consequence}` when the rule has one | `Record the answer` · `Save` · `Not now` · `Mark done` |
| Goods of a PO inside its task | the item, its size or SKU, then `Order Qty {n}` · `Received Qty {n}` · `Pending Delivery Qty {n}` | a table that scrolls sideways inside the panel |
| Route | the Order Route's own points and words (`Proceed` · `PO` · `GRN` · `Contact` · `Delivery`, its header and its Payment line) · several Sales Orders: `Order Route of` `{SO No}` · `Open {SO No}` · `No Sales Order is linked to this task` · `Loading the Order Route` · `The Order Route could not be read` | `PO placed` · `Supplier delivers` · `Goods in warehouse` · `Paid` (the package's words) |
| History | `Asked {party}` with `{channel} · Next contact {date}` · `No answer` with `No answer by {date}` · `Answer recorded` · a PO: `PO sent to supplier` with `{PO No}-V{n} · {channel}` · `{channel} opened` · `Supplier answer recorded` with `Supplier date {date}, {date}` and `Delayed` · `Supplier DO {number} recorded` · `Email · Sending not confirmed` · each with `{weekday, date} {HH:MM}` and who recorded it · `No history yet` | `sent` for opening a channel · an invented time |
| Files | stages `Sales Order` · `Purchase Order` with `{n} Sales Orders` · `{n} Purchase Orders` when more than one · a file `{SO No}.pdf` · `{PO No}-V{n}.pdf` with its kind under it · `View {file}` · `Download {file}` · `No file yet` · `No file is recorded for this task` · `Loading PDF` · `This file could not be opened. Try again.` | `Sent and received` · `Customer not recorded` under a file |
| A form wider than the panel, on the full surface | the act as its title and `{party} · {record}` beside it (`Record supplier answer` · `Nice Future · PO-2609-0042-V2`), then the owning module's own form with its own `Cancel` and saving button | a second `Close` or `Back` beside the form's `Cancel` · the form inside the 320 panel |
| `Record as sent`, between the facts and the tabs | `After you asked {party}` · `Communication channel` with `WhatsApp` · `Email` · `Phone` · `In person` · the button `Record as sent` · the toast `Asked {party} · {channel} · Next contact {date}` · a refusal in the door's own sentence (`This work changed. Refresh and try again.` · `This work is no longer open.`) · a lost answer `Not recorded · Try again` | `Mark sent` · `Sent` for opening WhatsApp or copying a message · `Not now` · a free-text contact |
| Toast after a task is saved | the owning module's own success words · `Next: {party}` when another task of the same kind waits · `Close message` | `Undo` · `Saved` with nothing after it · a green line in the panel |
| Failure | `Tasks could not be refreshed` · `Last updated {time}` · `Could not refresh {source}` · `Try again` | a silent empty list |

## The internal task words · owner 2026-10-14 (Workspace MASTER "Employee-created internal tasks") · BUILT 14 Oct 2026; deployment and the signed-in production check owed

A task one employee adds for another with `+ Task`. It is internal work: it replaces no task the Portal raises by
itself, `Mark done` closes this task only, and being given one grants no permission. The words below are the only ones
it prints; the dialog's field words come from the owner's kit (`Carres Shell.dc.html`, "New task").

| Where | Use exactly | Do not use |
|---|---|---|
| The button | `Task` with the plus icon, in the Tasks panel's title row and in the Workspace `Module` title row · named `New task` for a screen reader · hint `Add a task for you or a colleague` | `Add` or `New` alone · `Create task` · `Assign task` |
| The dialog | title `New task` · fields `Task name` · `Description (optional)` · `For` (the signed-in person reads `Me`) · `Due date` · buttons `Cancel` · `Add task` · placeholders `What must be done` · `What they need to know: who to call, what to check, what to send back` | `Assignee` · `Assign to` · `Owner` · `Deadline` as the field word (`Deadline` is the card's row) · `Submit` · `Save` · `Time` · `Linked to` |
| A refusal, under its field | `Task name is required.` · `Task name is too long. Use 160 characters or fewer.` · `Description is too long. Use 2,000 characters or fewer.` · `Choose a due date.` · `This date has passed. Choose today or a later day.` · `This is not an Office working day. Choose a working day.` · `This person cannot be given a task. Choose another person.` · a save that did not reach the Portal: `Not added · Try again` | `Invalid` · `Error` · `Saturday and Sunday are not working days` (the Office calendar decides, not the weekday) |
| After adding | the dark toast `Task added · for {name}` · your own: `Task added · for you` | `Sent to {name}` · `Assigned` · `Add another task` (not built) |
| Its module | `Staff tasks`: the Workspace `Module` row, the page word in the task's head, the group in the Tasks list | `Workspace` as a module row on the Workspace page · `Internal tasks` · `Manual tasks` · `Added by you` |
| The card and the row | the title is the task's own name · rows `Deadline` `{date}` or `{date} · passed` · `Added by` `{name}` · the Workspace row's second line `Staff tasks · Added by {name}` | a record row (`PO No`, `SO No`) · `Contact` · `From {name}` |
| Opened | tabs `Steps` · `History` only · the description as its creator wrote it · step `Do this task` · `Finish when: the task is done` · button `Mark done` · failure `Not saved · Try again` | `Route` · `Files` · `Open {record}` · `Complete` · `Tick` · `Close task` · `Approve` |
| After `Mark done` | the dark toast `Done · {task name}` | `Completed` · `Task closed` |
| History | `Added by {name} · for {name}` · `Done by {name}`, each with its date and time | `Created` · `Assigned to` · `Marked` |

## The Workspace page words · owner's round 3 brief, 13 Oct 2026 (points 3 and 4) · DEPLOYED 13 Oct 2026 (#2049, #2050); seen signed in on production 13 Oct 2026 at 1025, 1164 and 1440, view only

The page at `/operation?tab=work` (Workspace MASTER §5.10). It lists the same tasks as the Tasks
panel, so a task's own words are the Tasks panel's; this section holds the page's frame and the
table. The package prints `Today` in `Due` and `Owner` as a column head; the page prints the date
("NO RELATIVE DATE WORDS", owner ruling 2026-08-15) and `Assigned to` (Workspace MASTER §3).

| Where | Use exactly | Do not use |
|---|---|---|
| Page and menu row | `Tasks` (owner 14 Dec 2026: the row is back in the WORKSPACE group, after `Sales Orders`) | `Work` · `Workspace` as the page or menu word |
| Left panel | `Module` · `All modules` · `Sales Orders` · `Purchasing` · `Warehouse` · `Delivery` · `Payment` · `Issue Tracker` · `Staff tasks` (internal tasks), each with ONE plain number; above them the Tasks panel's day strip | `Page` · `All pages` · `Attention` · a second number or a late word on a row · `0` while loading or failed |
| Scope | `My Task` · `Team Work` (spoken as `Whose work`) | `My Tasks` · `My Work` · a person's name as a scope · `Take over` |
| Tabs | `To do {n}` · `Waiting {n}` · `Done {n}` (spoken as `Show`, as in the Tasks panel) | `Waiting for answer` · `Done today` |
| Columns | `Due` · `Task` · `Contact` · `Last contact` · `Assigned to` (Team Work only) · `Status`; on the `Done` tab the first column is `Done` and the person column is `Completed by` | `Owner` as a column head · a column the table does not need to decide the next step (03 §2) |
| `Due` | `{weekday, date}` · `No date`; a purchase batch's cut-off time under it; a late date in amber. `Done`: the time it was finished | `Today` · `Tomorrow` · `Overdue` · an invented date |
| `Task` | the task in its list card's own words, over `{page} · {record}`; a purchase batch: `SO Batch Purchase` | the owner's name inside the task sentence |
| `Contact` | the party, with `WhatsApp` · `Email` · `Phone` · `In person` under it once a request is recorded · `Not recorded` | a guessed party |
| `Last contact` | `Asked {date}` · `No answer by {date}` · `Answer recorded {date}` · `Not recorded` | `sent` for opening a channel |
| `Assigned to` · `Completed by` | the person's name · `Not assigned` | `Take over` · a hand-picked person where nobody is assigned |
| `Status` | amber: `Broken commitment` · `{n} days late` / `1 day late` · `passed` (the working days cannot be counted) · `Cut-off passed` (a purchase batch); grey: `To do` · `Waiting`; green: `Done` | `Overdue` · `Missed` · colour without the word |
| Footer | `{n} tasks` / `1 task`; narrowed: `{k} of {n} tasks` | `{n} actions to do` |
| A search or a column filter that matches nothing | `No work matches these filters` | the tab's empty words (`Nothing to do today`) when work exists |
| Opened task | `Back to all tasks` | `Close` · `Go back` |
| Empty, loading and failure | the Tasks panel's words | `Nothing assigned to you` · `No open work. Every track is clear.` · `Work could not be loaded. Try again.` |

### Accepted Sales Orders shared template — 2026-10-01

Owner-accepted screen vocabulary: `Order summary` · `Stock Status` · `Not applicable` · `Clear all` · `Open full page` · `Related documents`. These describe the accepted read-only template. `Receipt unconfirmed` is retired (owner ruling 2026-10-05): a failed stock read shows its error with `Try again`.

### Sales Order Stock Status — owner ruling 2026-10-05 · APPROVED / NOT BUILT

Goods only (never Delivery release, never a service line); meanings and tones in Orders MASTER "Stock Status".

| Where | Words | Never |
|---|---|---|
| Stock Status | `To purchase` · `Awaiting goods` (legend `Waiting for goods from the supplier.`) · `Partially ready` · `Ready` (all required quantity usable and reserved to this order) | `Receipt unconfirmed` · `Awaiting receipt` / `Partially received` / `Fully received` as an SO Stock Status · `Ready` for goods that are not reserved to this order |
| Manual line action | `Reserve stock` · `{n} in stock. Reserve for this order.` Shown only while the line has an uncovered quantity; reserves at most that quantity | reserving goods that were bought for the line (they are reserved on receipt) · showing it on a line fully covered by POs and reservations · hiding it only because the line has a PO |

### Purchasing PO monitoring rail — owner-approved 2026-10-01 / TARGET NOT BUILT

Group labels: `Sending` · `Supplier reply` · `Receiving` · `Exceptions`.
Filter labels: `Confirm PO sent to supplier` · `Confirm tomorrow's supplier delivery` ·
`Supplier Confirmed Delivery Date changed` · `Supplier delivery date passed` ·
`Balance delivery date not confirmed` · `Partly received` · `Supplier cannot supply` ·
`Waiting for supplier to agree` · `Open supplier claims`.
These label factual PO filters with distinct-PO counts, not new workflow states. Actions and
predicates stay with Purchasing MASTER §9.3 and their source owners. A missing count is never 0.

### Sales Order linked documents and grouping — owner confirmed2026-10-02

Use `Amendment No`, not `Amendment status`. Genuine absence is `No amendment`, without a link; unnumbered recorded amendments use `Not recorded`, unread source `Unavailable`. Never print an internal UUID as a document number. Related columns: `PO No`, `DO No`, `Invoice No`, `Receipt No`; genuine receipt absence `Receipt not recorded`. Page tools: `Group by: None`, `Group by: Delivery Status`, `Group by: Stock Status`, `Group by: Payment Status`.

## Compact module card words — owner confirmed 2026-10-03 / 2026-10-04 / 2026-10-05

The words of UI MASTER §4.3's card, as confirmed on the owner's reference pages. They live once in
`CARD_WORDS` (`components/kit/CompactModuleCard.tsx`); a module adds only its own facts and editors.

| Where | Words |
|---|---|
| Header | accessible names `Order details` (the ▾/▴, no visible words) · `Delivery address` · `Open order` · `Close panel`; sales facts `SO Doc Date` · `Planned production start` · `Sales Location` · `Salesperson` |
| SO table and filters | `Customer Original ETA` means version 1’s preserved request; its table, card, filtering and export use the same original source. The mutable requested date in other module-owned forms remains separate. Customer-confirmed date and Logistics ETA remain separate. |
| SO Batch listing date | `Customer’s original requested delivery`, with two header lines `Customer’s original` / `requested delivery`. Table display, date filtering, sorting and export read the preserved revision 1 request; missing/TBD original evidence reads `Not recorded`, never the later current request. Purchasing planning and stock-priority inputs remain separate. |
| SO access facts | Group building and floor on one line, lift and positive `Stair carry: {n} items` on the next; omit missing or zero stair carry. |
| SO requested-date header | `Customer` / `Original ETA` (two lines); listing tooltip/accessibility/export: `Customer Original ETA`. Still the preserved revision1 customer-request date, separate from confirmed delivery and Logistics ETA; no today-based countdown. The compact card’s existing calendar-day annotation is unchanged: `Calendar days from Planned production start to customer’s original requested delivery`; it measures the two source dates, not today. |
| Module bar | `Order modules` · icon names `Communication` · `Items` · `Show timeline` / `Hide timeline` |
| Info summary | `Total payable` · `Paid to date` · `Balance due`; order items `Item` · `Qty` · `Unit price` · `Amount` |
| Delivery summary | `Stock` (value `{ready}/{goods}`, status `Ready`; service lines are not goods and read `Service` in the item list) · `Logistics ▾` (empty `Not assigned`) · `Customer ▾` (before agreement `Date not confirmed`; after agreement `{d Mon}` · `{d Mon} · Morning` · `{d Mon} · Afternoon` · `{d Mon} · {h:mm AM/PM}` with status `Date confirmed`; final customer leg only — a warehouse leg names its receiver) · `DO`, empty `Data not loaded`; editors `Assign logistics` · `Choose company` · `Record delivery arrangement` · `Customer Requested Delivery Date` · `Contact result` · `Choose result` · `Next follow-up` · `Confirmed Delivery` · `Confirmed Time · optional` · `Not specified` · `Morning` · `Afternoon` · `Specific time` · `Choose time` · `Delivery Order` · `Stock ready` · `Payment cleared` · `Customer confirmed date`; buttons `Cancel` · `Save`; refusals `Choose the contact result.` · `Choose the confirmed date.` · `Choose the time.` · `Choose the company.`; save failed `Customer date not recorded · Try again` (the input stays) |
| Communication | `Communication` · `Communication channel` · `WhatsApp` · `Email` · `To` · `Subject` · `Message` · `Message options` · `Find template…` · `Save as template…` · `Manage templates…` · `Find template` · `Search templates` · `Choose template` · `Save template` · `Name` · `Saved templates` · `No saved templates yet.` · `Attach evidence` · `Evidence · none attached` · `Evidence · {n} attached (preview only)` · `Copy message` · `Open WhatsApp` · `Open email` |
| Communication placeholders | `Choose contact or enter phone (+country code)` · `Enter email address` · `Enter email subject` · `Draft a message` |
| Communication answers | `Copied. Contact result is unchanged.` · `Select the message and copy it.` · `Template saved in this browser.` · `Enter a template name.` · `Write a message first.` · `This name is already used. Choose another name.` · `Could not save in this browser.` · `Replace the current draft with this template?` |
| Accessible names and small controls | `Close communication` · `Close timeline` · `Close save template` · `Message template` · `Remove {file name}` · `Close` · `Delete` (a saved template) |
| Timeline | `Timeline` · `Recorded by {name}` (avatar label) · time `{d Mon} · {h:mm AM/PM}` with no zone suffix, title `Recorded {d Mon yyyy}, {h:mm:ss AM/PM}` · date only: `{d Mon yyyy}` and `· Time unavailable`, title `{d Mon yyyy} · Exact time unavailable` |

Never on this card: `Order info` as visible text, `MYT`, a "saved" completion note or recorded-at
stamp, a repeated explanation under the DO conditions, `No logistics picked` (retired 2026-09-24), a dash
for a service line.

## Finance (Chew)

Words for Finance's own screens, approved by **Chew** (Finance) as recorded in [`docs/finance/MASTER.md`](finance/MASTER.md). They are added beside the rest of this dictionary and change none of its other entries.

### APPROVED by Chew on 3 Oct 2026, as written · Finance menu modules (Finance MASTER §4)

The Finance area of the Portal sidebar groups Finance's own pages into modules. The Payments module (`Monitor` · `Payment Records`), `Rental Approver`, `Subscriptions` and `Dealers` keep their rows exactly as they are.

| Module row | Pages under it (their words unchanged) |
|---|---|
| `Payables` | `AP · Payables` · `Payment Vouchers` · `Bills` · `Payment Requests` · `Credit Notes` · `Suppliers` |
| `Receivables` | `AR · Receivables` · `Other debtors` · `Other receipts` |
| `Bank & Cards` | `Daily Bank` · `Card settlement` · `Card money waiting` · `Money moves` |
| `Ledger` | `Journal` · `General Ledger` · `Trial Balance` · `Self-check` |
| `Reports` | `Profit and Loss` · `Balance Sheet` · `Cash Flow` · `AP Aging` · `AR Aging` (0686) · `Collection` · `Card charges` · `Dealer commission` · `Stock value` · `Stock drops` (0714) · `Payment` (Payment's own report, unchanged) |

- `Dashboard` stays a plain row at the top. `Forecast` is a plain row after `Reports` (Chew, 3 Oct 2026).
- A menu row's word is its page's title; the one exception is `AP · Payables`, which opens `Unpaid by Supplier` (RULING YH 2026-09-14). The Profit and Loss and the Balance Sheet are two pages, titled `Profit and Loss` and `Balance Sheet`; the browser tab reads `{title} · Carres`. The Reports page's door cards (`Open →`) are retired, because every report is a row.
- The rows' words above are approved as menu words. A page's own words keep the status of their own entry below.
- `Payables` sits above `Receivables` to keep the ruling of 2026-09-14 that `AP · Payables` sits above AR.
- The modules are not named `Money in` / `Money out`, because customer `Money In` is Payment's word (Payment MASTER §1) and `Money in full` is already a governed phrase.
- An area title folds its area with its chevron alone; no word is added (Finance MASTER §4.1).

### APPROVED by Chew on 3 Oct 2026 · One person may check and approve a voucher (0635)

0635 retires the refusal `You checked payment voucher {PV No}, so somebody else must approve it. Three different people prepare, check and approve a payment.`, which is listed under "Money moves and the three-person voucher". The database no longer raises it. That entry is left as it is.

### PROPOSAL — PENDING CHEW · Suppliers: Finance's own tax and bank details (0636)

These words are on screen in the branch and are not approved yet.

| Where | Words |
|---|---|
| Menu | `Suppliers`, under `Payables` |
| Page | Title `Suppliers`. Columns, where the money goes first: `Supplier` · `Bank` · `Account No` · `Account holder` · `Last changed` (`{date and time} · {name}`) · `Tax No` · `Registration No` · `Creditor Type`. Search: `Search suppliers…`. Footer: `{n} suppliers · {m} with a bank account`. |
| Missing values | None on the list: a detail nobody keyed is an empty cell (UI MASTER §6.0). |
| Row | `Inspect supplier` · `Pay to {bank} · {account no} · {holder}` · `No bank account on file. A payment to this supplier names no account.` · `Edit details` |
| Form | Title: `Edit details`. Description: `{supplier} · {creditor type}. Finance's own details; the supplier stays Purchasing's.` Fields: `Tax No` · `Registration No` · `Bank` · `Account No` · `Account holder`. Buttons: `Back` · `Save details`. On save: `Details saved.` |
| Refusals | `An account number is 6 to 20 digits.` · `Choose the bank for this account number.` · `The tax number is too long.` · `The registration number is too long.` · `The bank name is too long.` · `The account holder's name is too long.` · `Only Finance edits a supplier's finance details.` · `That supplier does not exist.` |
| Empty list | `No supplier yet. Purchasing adds suppliers; an other creditor is added from a bill.` |
| Payment voucher | The fact `Pay to` shows only until the voucher is approved. On the form: `Pay to {bank} · {account no} · {holder}`. Missing or not loaded: `No bank account on file` · `Bank details could not be loaded` · `Loading bank details…` |

### PROPOSAL — PENDING CHEW · Daily Bank (0637)

These words are on screen in the branch and are not approved yet. Words borrowed from another Finance page keep that page's meaning.

| Where | Words |
|---|---|
| Menu | `Daily Bank`, first under `Bank & Cards` |
| Toolbar | `Previous day` · `Next day` (icon buttons; the words are their names) · `Day` (the date field's name) · `Today` · `Since {date} · No opening balances` (the Trial Balance's words) · on an earlier day: `Waiting for approval shows the vouchers still waiting now.` · Search: `Search accounts…` |
| Columns | `Account` · `Kind` with the Money accounts words `Cash` · `Bank account` · `Card and online holding` · `Brought forward` · `Inflow` · `Outflow` (the Dashboard's words) · `Balance` · `Waiting for approval` · `Available to pay` · `Waiting for card payout` |
| Meaning | `Brought forward` is the balance at the end of the day before. `Balance` is brought forward plus inflow less outflow. `Waiting for approval` is the checked payment vouchers that will pay out of the account. `Available to pay` is balance less waiting for approval, on cash and bank accounts only. `Waiting for card payout` is the balance of a card and online holding account: money not yet paid out to a bank, never available to pay. |
| Footer | Each money column's total. `{n} accounts · {date}` |
| Opened row | Toggle hover `Show lines` (the Journal's word). Columns `Entry No` · `Source` · `Document` · `Party` · `Inflow` · `Outflow` · `Waiting for approval` · `Description` · `Total`. The Journal's words for sources, parties and missing values (`No party` · `No memo` · `Name not available` · `No document number`). A voucher with no number yet: `Draft, no number yet` (the Payment Vouchers word). A voucher's purpose when it has no note: `Pay supplier bills` · `Direct payment`. Empty: `Nothing moved on this account on {date}, and no voucher is waiting to pay from it.` |
| States | `Daily Bank could not be loaded. Try again.` · `Try again` · `The ledger has no start date yet. Nothing can be totalled.` · `The ledger started on {date}. Pick a day from then on.` · `No bank or cash account yet. Finance adds them in Settings.` |

### PROPOSAL — PENDING CHEW · Cash Flow (0638)

These words are on screen in the branch and are not approved yet. The period controls, export buttons and states are the Profit and Loss's own.

| Where | Words |
|---|---|
| Menu | `Cash Flow`, a row under `Reports` |
| Page | Title `Cash Flow`. `Since {date} · No opening balances` · `Month` · `From` · `Up to` · `Custom Date Range` · `Export Excel` · `Export PDF` · `The cash flow could not be exported. Try again.` |
| Statement | Panel `Cash Flow`. Columns `Code` · `Account` · `Amount` (Chew 2026-10-21, approved: the code is its own column, the code alone the link, as on the Trial Balance and the other statements; the line's words no longer carry it). Sections `Inflow` · `Outflow`, each with its total. A line's Account is `{name}`, or `Transfer from {name}` · `Transfer to {name}` between two of Carres's own cash and bank accounts, or `Card payout from {name}` when card or online money reaches a bank, with that account's code under `Code`. A row that names no account (the empty-section words) leaves `Code` empty. Empty sections: `No money came into the cash and bank accounts in this period.` · `No money went out of the cash and bank accounts in this period.` Bottom line `Net cash flow`. Under it: `Brought forward` · `Carried forward` · `Card and online payments in this period` · `Waiting for card payout at the end` |
| By account | Panel `By account`. Columns `Code` · `Account` · `Brought forward` · `Inflow` · `Outflow` · `Carried forward`, and a `Total` row |
| Meaning | `Inflow` and `Outflow` are money into and out of the cash and bank accounts. A line names the account on the other side of the money. `Carried forward` is brought forward plus inflow less outflow. Card and online money is not cash until its card payout reaches a bank. |
| States | `Loading Cash Flow…` · `Cash Flow could not be loaded. Try again.` · `Try again` · `The ledger has no start date yet. Nothing can be totalled.` · `The ledger started on {date}. Pick a day from then on.` |

### PROPOSAL — PENDING CHEW · General Ledger (0639)

These words are on screen in the branch and are not approved yet. The period controls, department filter, sources, balance words and states are the Ledger pages' own.

| Where | Words |
|---|---|
| Menu | `General Ledger`, under `Ledger` after `Journal` |
| Page | Title `General Ledger`. `Since {date} · No opening balances` · `Month` · `From` · `Up to` · `Custom Date Range` · `Department` · `Search accounts…` (accessible name `Search accounts`) · `Export Excel` · `The general ledger could not be exported. Try again.` |
| Table | A band per account: `{code} {name} · {kind}`. Columns `Date` · `Entry No` · `Source` · `Document` · `Description` · `Debit` · `Credit` · `Balance`. Rows `Brought forward` and `Total`. A balance reads `{money} Debit` · `{money} Credit` · `RM 0.00`, as on the Journal. A line with no memo or narration: `No memo` |
| Footer | `{n} accounts · {date} to {date}`, and `{n} accounts of {m}` while a search narrows them |
| Empty | `No account moved or carried a balance in this period.` · `No account matches this search.` |
| States | `Loading the General Ledger…` · `The General Ledger could not be loaded. Try again.` · `Try again` · `The ledger has no start date yet. Nothing can be totalled.` · `The ledger started on {date}. Pick a day from then on.` |
| Sheet | `General Ledger` · `Account` · `Date` · `Entry No` · `Source` · `Document` · `Description` · `Debit` · `Credit` · `Balance` · `Department` · `Brought forward` · `Total` |

### Report drill-down (Chew 2026-10-21, approved)

The feature is Chew's (Finance MASTER §3.6); Chew approved these words on 2026-10-21. Only the six marked new are new; the rest are the General Ledger's, the Journal's and the statements' own.

| Where | Words |
|---|---|
| Disclosure on an account line (Profit and Loss, Balance Sheet, Trial Balance) | **new** `Show entries` (accessible name; the Trial Balance's chevron reads **new** `Hide entries` while open) |
| Entries under the line | Columns `Date` · `Entry No` · `Description` · `Document` · `Party` · `Amount`. `Brought forward` · `No memo` · `Name not available` (a party whose name could not be read) |
| Empty | **new** `No entries in this period.` (Profit and Loss) · `No entries up to this day.` (Balance Sheet, Trial Balance, the Trial Balance's own) |
| Balance Sheet, money paid before its document moved between lines (0506, 0507) | **new** `Moved to {line}` (on the line the money leaves) · **new** `Moved from {line}` (on the line it reaches); `{line}` is that line's account name, e.g. `Moved to Customer deposits held` |
| When the entries do not add up to the line (red) | **new** `Entries add up to {RM x}; the line shows {RM y}.` |
| States | `Loading the General Ledger…` · `The General Ledger could not be loaded. Try again.` · `Try again` |

### Row menu and preview (Chew 2026-10-21, approved)

The feature is Chew's (Finance MASTER §4.2). The menu is the kit's ONE ROW MENU (UI MASTER §6.7 rule 5): `View` · `Print`, ONE divider, then the page's own items. Its words, and the preview's, are existing words; the one new word is **new** `Duplicate`, approved by Chew 2026-10-21 for Finance's Payment Vouchers only (the Sales Order bans on `Duplicate` stay). `Open`, `Pay` and `Receive` are not used. The same menu opens on Shift+F10 or the Menu key.

| Page | Row menu |
|---|---|
| Bills | `View` · then `New Payment Voucher` when the bill is confirmed with something unpaid (the bill page's own condition and door) |
| Payment Vouchers | `View` · `Print` (a voucher with a number; a draft has no paper) · then **new** `Duplicate`: the new-voucher form, filled from this voucher, dated today, no reference and no number; a bill or debit note stays ticked only while something is left to pay on it, at most that; nothing is saved until `Save` |
| Unpaid by Supplier | `New Payment Voucher` for that supplier (a supplier has no page of its own, so no `View`) |
| Credit Notes · Debit Notes · Payment Requests · Notes to follow up | `View` |
| Other debtors (invoices) | `View` · `Print` (issued or cancelled; a draft has no paper) · then `Record receipt` when issued with something outstanding (the invoice page's own door) |
| Other receipts | `View` · `Print` |
| AR · Receivables | `View` (the order's drawer, as a double-click) · then `Record receipt` while something is owed (the drawer's own door). The row itself carries no `Record receipt` button (Chew 2026-10-21, approved) |
| Journal | `View` |
| General Ledger | `View` on a line, to its entry on the Journal; `Brought forward` and `Total` have no menu |

**The preview** (a double-click on a document row: Bills, Payment Vouchers, Credit Notes, Debit Notes, Other debtors invoices, Other receipts, Journal, General Ledger lines). Every word is the document page's own.

| Where | Words |
|---|---|
| Title | `{Doc No} · {party}`; a draft `Draft bill` · `Draft voucher` · `Draft credit note` · `Draft debit note` · `Draft, no number yet`; a journal entry its `{JE No}` |
| Facts | the page's own labels, e.g. `Status` · `Supplier` · `Supplier invoice` · `Bill date` · `Due date` · `Total` · `Unpaid` (`Not confirmed`); a voucher `Purpose` · `Payee` · `Voucher date` · `Paid from` · `Method` · `Amount`; a receipt `Received from` · `Receipt date` · `Received into` · `Reference`; a journal entry `Date` · `Source` · `Document` · `Narration` (`No narration`) |
| Lines | heading `Lines`; columns `Description` · `Account` · `Amount`; row `Total`; a voucher's bill `{Bill No} · Supplier invoice {no}` and `Advance`, as it prints; a receipt's invoice `{Invoice No} · Invoice of {date}`; empty `No line yet.` (the voucher form's) or the page's own (`This credit note has no lines.` · `This debit note has no lines.` · `No direct line.`) |
| General Ledger | heading `General Ledger`; each entry `Ledger entry {JE No}`, then its reversal's; columns `Account` · `Description` · `Debit` · `Credit`; row `Total`; `Account name not available` · `No memo`; nothing posted yet: the page's own `None yet. Confirming the bill makes it` (credit note, debit note alike) · `None yet. Approving the payment makes it` · `Nothing was entered in the ledger yet.` (Other debtors, Other receipts) |
| Button | `View`, the one button: opens the document's page |
| States | `Loading bill…` (and each document's own) · `{This bill} could not be loaded. Try again.` · `Loading entry…` · `This entry could not be loaded. Try again.` · `Try again` · `This entry has no lines.` |

### PROPOSAL — PENDING CHEW · AP Aging (0640)

These words are on screen in the branch and are not approved yet.

| Where | Words |
|---|---|
| Menu | `AP Aging`, a row under `Reports` |
| Page | Title `AP Aging`. `As of` (the Trial Balance's word) · `Age by` with `Bill date` · `Due date` · `Columns` with `By month` · `By days` · `Search suppliers…` |
| Columns | `Supplier` · `Creditor Type` (hidden until asked for; `Supplier` · `Other creditor`) · `Balance` · by month `This month` · `1 month` · `2 months` · `3 months` · `4 months and over`, or by days `0 to 30 days` · `31 to 60 days` · `61 to 90 days` · `91 to 120 days` · `Over 120 days` · `Not tied to a bill` |
| Meaning | `Balance` is what the supplier's payables accounts hold in the books on the day. The age columns are its confirmed bills still owed that day. `Not tied to a bill` is the rest of the balance: below zero, money paid ahead of a bill; above zero, money owed with no bill behind it, such as an opening balance. A bill with no due date ages by its bill date. |
| Opened row | Toggle hover `Show bills`. Columns `Bill No` · `Supplier invoice` · `Bill date` · `Due date` · `Bill total` · `Still owed` · `Age`. Empty: `No bill is open. The balance is money not tied to a bill.` |
| Footer | `{n} suppliers · In the books ({account codes}) on {date}: {money} · Difference {money}`; while it is not zero, above the table: `⚠ The suppliers differ from the books by {money}.` and `Open Self-check` |
| States | `AP aging could not be loaded. Try again.` · `Try again` · `The ledger has no start date yet. Nothing can be totalled.` · `Nothing was owed to a supplier on {date}.` |

### PROPOSAL — PENDING CHEW · AR Aging (0686)

Chew asked for it on 2026-10-12 (「就根据开了invoice还没还的就出现…包括普通顾客」). These words are on screen in the branch and are not approved yet. A word AP Aging uses keeps its meaning here.

| Where | Words |
|---|---|
| Menu | `AR Aging`, a row under `Reports` after `AP Aging` |
| Page | Title `AR Aging`. `As of` · `Age by` with `Invoice date` · `Due date` · `Columns` with `By month` · `By days` · `Search debtors…` |
| Columns | `Debtor` · `Debtor Type` (hidden until asked for; `Customer` · `Other debtor`) · `Channel` (the one channel the debtor's balance sits in, money paid ahead of an invoice included (0690): a showroom's or dealer's name, `Showroom`, `Dealer`, `Subscription`; `Several channels`; or empty) · `Balance` · the age columns as AP Aging's · `Not tied to an invoice` |
| Meaning | `Balance` is what the debtor's accounts hold in the books on the day. The age columns are its invoices still owed that day: a customer's sales and storage invoices, the order's money filling its earliest invoice first; an other debtor's invoices, less what was received against them. `Not tied to an invoice` is the rest of the balance: below zero, money paid ahead of an invoice, such as a deposit; above zero, money owed with no invoice behind it. A customer's invoice has no due date and ages by its invoice date. |
| Opened row | Toggle hover `Show invoices`. Columns `Invoice No` (an other debtor's opens its invoice) · `Invoice Type` (`Sales Invoice` · `Storage Invoice` · `Additional Storage Invoice` · `Other debtor invoice`) · `SO No` (`SO-{n}`) · `Invoice date` · `Due date` · `Invoice total` · `Still owed` · `Age`. Empty: `No invoice is open. The balance is money not tied to an invoice.` |
| Above the table | `{n} invoice(s) worth {money} was/were issued before the books started. The books do not hold it/them, so it is/they are not aged here.` |
| Footer | `{n} debtors · In the books ({account codes}) on {date}: {money} · Difference {money}`; while it is not zero, above the table: `⚠ The debtors differ from the books by {money}.` and `Open Self-check` |
| States | `AR aging could not be loaded. Try again.` · `Try again` · `The ledger has no start date yet. Nothing can be totalled.` · `No customer or other debtor owed money on {date}.` |

### Opening balances (Chew 2026-10-22, approved design)

The design is Chew's (Finance MASTER §3.5 "Opening balances", 2026-10-21/22). The words below are BUILT ON BRANCH with 0705 (not applied); the design is approved, the exact sentences are proposed with it. A word other Finance pages already use keeps its meaning here (`Save` · `Discard` · `Not saved` · `Post` · `Reverse` · `Reason` · `Cancel` · `Remove` · `Add line` · `Brought forward` · `Debit` · `Credit` · `Account` · `Code` · `Type` · `Total` · `Due date` · `Document No` · `SO No` · `Customer` · `Supplier` · `Debtor` · `Debtor Type` · `Customer` · `Other debtor` · `Paste from Excel`). No dash on screen; `go-live` is never printed, the screen says `the books start`.

| Where | Words |
|---|---|
| Menu | `Opening balances`, a row under `Ledger` after `Journal` |
| Page | Title `Opening balances`. Tabs `Accounts` · `Customers and other debtors` · `Suppliers` · `Stock` · `Customer deposits` |
| The bar above the tabs | Draft: `Draft · Not in the ledger yet · Posts dated {date}`. Posted: `Posted · {JE No} · Dated {date} · by {name}`. Then `Debit {money} · Credit {money} · 160-0000 Opening balance {money}` (the last red while it is not RM 0.00). Button `Post` (only the verb; disabled while blocked, with the reason as a line beside it: `Correct the Units not found before posting.` · `Correct the orders not found before posting.` · `Enter the balances before posting.` · `Make debits equal credits before posting.`) and, once posted, `Reverse` |
| The note under the bar | `Post writes one ledger entry. Debits must equal credits, so 160-0000 Opening balance is RM 0.00 after it.` · posted: `To change a figure, Reverse first. The opening balances return to draft.` · not the principal: `Only the principal may post or reverse the opening balances.` · closed: `The books are closed up to {date}. The opening balances can no longer be posted or reversed.` · then `Saved by {name} on {date time}.` and `Reversed on {date time} by {name}: {reason}` |
| Post window | Title `Post the opening balances?` · `{money} debit and credit, dated {date}.` · `Every report then shows them as Brought forward. To change them later, Reverse them before the first month is closed.` · `Cancel` · `Post` · toast `Opening balances posted` |
| Reverse window | Title `Reverse the opening balances?` · `The entry is reversed and the opening balances return to draft.` · `Reason` · `Cancel` · `Reverse` (`Reverse: type the reason` while empty) · toast `Opening balances reversed. They are a draft again.` |
| Accounts | Note `Every account that is not a customer, supplier or other debtor account, bank and cash included. Income and expense accounts take their total for the year up to the day the books start.` Columns `Code` · `Account` · `Type` · `Debit` · `Credit`, footer `Total`. A saved account that may no longer take one: `{name} · Can no longer take an opening balance`. `Not saved` · `Discard` · `Save` · toast `Accounts saved`. Field words `Debit for {code} {name}` · `Credit for {code} {name}`; error `{code} {name}: An account takes a debit or a credit, not both.` (and the amount words below). Empty `No account can take an opening balance.` |
| Customers and other debtors · Suppliers | `Add customer or other debtor` · `Add supplier`. Columns `Debtor` (or `Supplier`) · `Debtor Type` · `Account` · `Total` · `Open invoices` (or `Open bills`) · `Remark`; the remark `Open items are {money} more than the total` or `Open items are {money} less than the total` (never a money figure below zero in a sentence), filter values `Does not tally` · `Tallies`. Opened row `Show open invoices` · `Show open bills`, columns `Document No` · `Date` · `Due date` · `Amount`, empty `No open invoice.` · `No open bill.` Footer `{n} debtors` (`suppliers`) `· Total {money} · {n} not tallying`. Empty `No customer or other debtor yet. Press Add customer or other debtor.` · `No supplier yet. Press Add supplier.` |
| The party window | Title: the party's name, or `Add customer or other debtor` · `Add supplier`. Line `The total the debtor owed on the day before the books start, then each invoice still open. Below zero when Carres owed the debtor.` (supplier: `The total Carres owed the supplier on the day before the books start, then each bill still open. Below zero when the supplier owed Carres.`). Fields `Debtor Type` · `Find` (`Type part of the name or the phone number.`) · `Customer` · `Other debtor` · `Supplier` (`Choose the customer` · `No match`) · `Account` (`Choose the account`) · `Total`. `Open invoices` · `Open bills`; lines `Document No` · `Date` · `Due date` · `Amount` · `Remove` · `Add line`; `No open invoices yet. The whole total shows as not tied to one.` Tally `Open invoices {money} · Total {money} · Difference {money}` (the difference without a sign) and, when it is not RM 0.00, `The open invoices are {money} more than the total. It may still post; the row shows the difference.` (or `less than the total`) Buttons `Remove from the list` (then `Remove from the list: yes`) · `Cancel` · `Save` with its gap (`Save: choose the party` · `Save: choose the account` · `Save: check the total` · `Save: type the total` · `Save: type the document number on line {n}` · `Save: choose the date on line {n}` · `Save: date line {n} before {date}` · `Save: check the due date on line {n}` · `Save: type the amount on line {n}`). Toasts `Saved` · `Removed from the list` |
| Stock | `Paste from Excel`. Columns `Unit` · `SKU` · `Qty` · `Cost` · `Value` · `Remark` (`Unit not found`). Above: `{n} Unit(s) is/are not found. Correct or remove it/them before Post.` Selection `Remove {n} Unit(s)`. Footer `{n} Units · Value {money} · {n} not found`. Empty `No Unit yet. Press Paste from Excel: two columns, Unit and cost.` Toasts `Stock saved` · `Stock saved. {n} Unit(s) is/are not found.` |
| Customer deposits | `Paste from Excel`. Columns `SO No` · `Customer` · `Customer as pasted` (hidden until asked for) · `Account` · `Deposit` · `Remark` (`Order not found` · `Delivered on {date}` · `Customer on the order is {name}`). Above: `{n} order(s) is/are not found. Correct or remove it/them before Post.` Selection `Remove {n} deposit(s)`. Footer `{n} orders · Deposits {money} · {n} not found`. Empty `No customer deposit yet. Press Paste from Excel: SO No and deposit, one order a line.` Toasts `Customer deposits saved` · `Customer deposits saved. {n} order(s) is/are not found.` |
| Paste window | Stock: `Paste Units and costs from Excel` · `Two columns: Unit and cost, one Unit a line. A Unit already listed takes the new cost.` Deposits: `Paste customer deposits from Excel` · `SO No and deposit, or customer, SO No and deposit, one order a line. Typing works too. An order already listed takes the new deposit.` Field `Pasted rows`; `{n} row(s) read`; `Line {n}: {text}. {reason}` (reasons `No Unit.` · `No cost.` · `No SO No.` · `No deposit.` and the amount words); `{n} more lines cannot be read.` `Cancel` · `Save` (`Save: paste the rows` · `Save: correct the lines below`) |
| Amount words | `Type the amount in numbers, like 1500.00.` · `An amount has at most two decimals.` · `The amount is larger than the ledger can hold.` |
| The database's refusals (shown as they are) | `Choose the party.` · `That party is not found.` · `Choose the party's account.` · `Type the total.` · `This party is already on the list. Open its row to change it.` · `That row is no longer on the list. Reload to see it.` · `Type the document number on line {n}.` · `Line {n} has a date that cannot be read.` · `Choose the date on line {n}.` · `Line {n} is dated {date}. An open item is dated before the books start on {date}.` · `The due date on line {n} is before its date.` · `Type the amount on line {n}.` · `Account {code} is listed twice.` · `Account {code} has a debit and a credit. An account takes one of them.` · `Account {code} cannot take an opening balance here.` · `Row {n} has no Unit.` · `Type the cost of {Unit}.` · `Unit {Unit} is listed twice.` · `Row {n} has no SO No.` · `Type the deposit on {SO No}.` · `{SO No} is listed twice.` · `{what} must be a number.` · `{what} has more than two decimals.` · `{what} is larger than the ledger can hold.` · `{what} must be more than RM 0.00.` · `The opening balances are posted. Reverse them to change them.` · `Someone else changed the opening balances. Reload to see them.` · `The opening balances are already posted. Reverse them to change them.` · `The ledger has no start date yet.` · `The books are closed up to {date}. The opening balances can no longer be posted.` (`… reversed.`) · `A Unit on the Stock tab is not found. Correct or remove it first.` · `An order on the Customer deposits tab is not found. Correct or remove it first.` · `Nothing is entered yet.` · `Debits and credits differ by {money}. 160-0000 Opening balance must be RM 0.00 after posting.` · `160-0000 Opening balance would hold {money} after posting. It must be RM 0.00.` · `The opening balances are not posted.` · `Type the reason.` · `The reason is longer than 500 characters.` · `Only the principal may post or reverse the opening balances.` · `The opening balances are for Finance.` · loading `Loading the opening balances…` · read failure `The opening balances could not be loaded. Try again.` |
| Every report | Row 2 and the go-live caption read `Since {date} · Brought forward` once the opening balances are posted, in place of `Since {date} · No opening balances` (Trial Balance, General Ledger, Profit and Loss, Balance Sheet, their by-month views and exports, Cash Flow, Daily Bank and the month-end pack). The Dashboard's cash chart keeps `No opening balances`: it adds money in and out from go-live and never includes them. |
| AR Aging · AP Aging | An opening item's type `Opening balance` (AR's `Invoice Type`; AP's `Bill No`, beside the supplier's own number under `Supplier invoice`). |
| The ledger | Source `Opening balances` (reversal `Opening balances reversal`), document `OB-{yyyymmdd}`, narration `Opening balances`; line memos `Opening balance` · `Opening stock, {n} Units` · `Deposit SO-{n}`. |
| Payment voucher (0705) | Form section `Opening bills to pay`, columns `Supplier invoice` · `Bill date` · `Due date` · `Total` · `Left to pay` · `Pay now` (the bill picker's own words), tick `Pay opening bill {document no}`, field `Amount for opening bill {document no}`, `More than is left to pay`. The voucher's page: card `Opening bills paid`, columns `Supplier invoice` · `Bill date` · `Due date` · `Bill total` · `Paid by this voucher`. The ledger line: `Pays opening bill {document no}`. |
| Unpaid by Supplier (0705) | Under a supplier's row: `Opening bill {document no} · {date} · due {date}` (or `no due date`) ` · {money} unpaid`; read failure `The opening bills could not be loaded. Try again.` Its figures count each opening bill as a bill, and Net owing adds the rest of the supplier's opening total. |
| The voucher's refusals (shown as they are) | `Choose a bill, a debit note or an opening bill` · `The opening balances are not posted, so an opening bill cannot be paid.` · `That opening bill does not exist.` · `Opening item {document no} is not a supplier's bill.` · `Opening bill {document no} belongs to a different supplier. One voucher pays one supplier.` · `Opening bill {document no} is RM {money} and RM {money} of it is already on a payment voucher, so it cannot take RM {money} more.` · `These opening bills can no longer take this payment: {list}. Return the voucher to draft and correct it.` · Reverse: `A payment voucher pays an opening bill ({PV No or a draft voucher}). Cancel it, or take the opening bill off it, first.` |

### PROPOSAL — PENDING CHEW · Card money waiting (0641)

These words are on screen in the branch and are not approved yet. This is the menu draft's "Unmatched" for cards: it also lists payments that are matched but not yet paid out, so it is named after what it shows.

| Where | Words |
|---|---|
| Menu | `Card money waiting`, under `Bank & Cards` after `Card settlement` |
| Page | Title `Card money waiting`. `Search payments…` |
| Columns | `Paid on` · `Document` · `Source` (hidden until asked for; the Journal's source words) · `SO No` (`SO-{n}`, the Payment Records word) · `Customer` · `Card account` · `Amount` · `Days` · `Waiting` (hidden until asked for: `0 to 7 days` · `8 to 14 days` · `15 to 30 days` · `Over 30 days`) · `Where it is` |
| Where it is | `No card company file shows it yet` · `Matched · card payout not prepared` · `Card payout {MM No} waiting for approval` (each opens Card settlement) |
| Footer | `{n} payments · {money} waiting · The card and online accounts hold {money} in the books`; while they differ, above the table: `⚠ The card and online accounts hold {money} more than these payments.` (or `less`) and `Open Money moves` |
| States | `Card money waiting could not be loaded. Try again.` · `Try again` · `No card or online money is waiting. Every payment has reached the bank.` |

### PROPOSAL — PENDING CHEW · Supplier credit notes (0642)

These words are on screen in the branch and are not approved yet. `Credit Note` is already a kept business noun of this dictionary; `knock off` is the supplier advance's word (0485), used here the same way. A word borrowed from Bills, Payment Vouchers or the advances keeps its meaning there.

| Where | Words |
|---|---|
| Menu | `Credit Notes`, under `Payables` after `Payment Vouchers` |
| Register | Title `Credit Notes`. `New Credit Note` · `Search credit notes…`. Columns `Credit Note No` (a draft: `Draft, no number yet`) · `Date` · `Supplier` · `Supplier's credit note` · `Status` (the bill's `Draft` · `Confirmed` · `Cancelled`) · `Total` · `Knocked off` · `Left to knock off` (both empty until confirmed) · `Files`. Footer `{n} credit notes · {money} left to knock off`. Empty: `No credit note yet. A supplier's credit note appears here once it is entered.` |
| Number | `PCN-YYYYMMDD-RRRR`, drawn when the credit note is confirmed, like a bill's number. 0681 (Chew 2026-10-07): before it, `SCN-…`, which those credit notes keep; `SCN` stays the subscription credit note's |
| Credit note page | Header `{SCN No}` or `Draft credit note` · `Edit` · `Cancel credit note` · `Confirm credit note`. Card `Credit note facts`: `Supplier` (`{name} · {creditor type}`) · `Supplier's credit note` · `Date` · `Payables account` · `Total` · `Knocked off` · `Left to knock off` (`Not confirmed` before it is) · `Note` · `Ledger entry` (`None yet. Confirming the credit note makes it` · ` · reversed by {JE No}`) · `Cancelled` (`{date and time} · {name} · {reason}`). Card `Lines`: `Description` · `Account` · `Department` · `Amount` · `Total`; empty `This credit note has no lines.` Card `Knocked off bills`: `Knock off a bill`; a row `{Bill No} · Applied · {date} · {money}` with `Take off the bill`, or `{Bill No} · Taken off · {date} · {money} · {reason}`; empty `Not knocked off any bill yet.` or, before confirming, `A credit note is knocked off bills once it is confirmed.` Files and History are the bill's own cards. |
| Confirm | `Confirm this credit note?` · `{money} comes off what Carres owes {supplier}, dated {date}. A confirmed credit note cannot be edited.` · `Check the lines against the supplier's credit note first.` · `Back` · `Confirm credit note` |
| Cancel | `Cancel this credit note?` · confirmed: `The ledger entry is reversed on the credit note's date. A credit note still knocked off a bill cannot be cancelled.` · draft: `The draft is kept, marked cancelled.` · `Cancel credit note` (a reason is asked, as on a bill) |
| Knock off | `Knock off a bill` · `{money} of {SCN No} is left. Nothing is entered in the ledger; the bill owes less.` · `Bill` (`Choose a bill`; each `{Bill No} · {bill date} · {money} left to pay`) · `Amount (RM)` (`At most {money}`) · the button names the gap: `Choose a bill` · `Type the amount` · `At most {money}`, then `Knock off` · `Loading bills…` · `The supplier's bills could not be loaded. Try again.` · `This supplier has no bill left to pay on account {code}.` |
| Take off | `Take this credit note off the bill?` · `Nothing is entered in the ledger. The bill is unpaid again by this amount, and the credit is left to knock off.` · `Take off the bill` |
| Form | Title `New Credit Note`. Card `Who sent this credit note`: `Supplier` (`Choose who sent this credit note`) · `Supplier's credit note No` · `Date` (`The date printed on the supplier's credit note. It is entered in that month.`) · `Payables account` (`{code} {name} (usual)`, or `The usual account` while the chart loads; `Knocked off only bills on the same payables account.`) · `Note`. Card `Lines`: `Add line` · `Line {n} · Description` · `Account` (`Choose an account`; an expense, asset or income account) · `Amount (RM)` · `Department…` · `Remove` · `Total {money}`. `Back` · `Save`, or the gap: `Choose who sent this credit note` · `Type the supplier's credit note number` · `The credit note number is too long` · `A credit note needs at least one line` · `Choose an account` · `Say what this credit is for` · `The description is too long` · `The amount must be more than RM 0.00`. `Only a draft credit note can be changed.` · `Back to the credit note` · `Loading credit note…` |
| Toasts | `Credit note saved` · `Credit note confirmed` · `Credit note cancelled` · `Credit note knocked off the bill` · `Credit note taken off the bill` |
| History | `Credit note knocked off` · `Credit note taken off`, on both the credit note and the bill |
| Journal | Source `Supplier credit note`, and `Supplier credit note reversal` |
| A bill | Its Payments card: `Credit note {SCN No} · Applied · {date} · {money}` (opens the credit note, where it is taken off). The cancel refusal becomes `RM {money} of this bill is on a payment voucher, an advance or a credit note. Cancel the voucher, or take the advance or the credit note off this bill, first.` |
| Unpaid by Supplier | Column `Credit Left` after `Advance Left`. `Unpaid After Advance` becomes `Unpaid After Advance and Credit`, because the database's figure (`net_owing`) now subtracts credit too. Opened row: `Credit notes` · `{SCN No} · {date} · {money} left of {money}` · `The credit notes could not be loaded. Try again.` |
| Refusals | `Only Finance enters a supplier credit note.` · `Choose who sent this credit note.` · `Type the number printed on the supplier's credit note.` · `The credit note number is too long.` · `Type the date printed on the supplier's credit note.` · `Credit note {paper No} from {supplier} is already entered, as {SCN No}.` (or `as a draft credit note`) · `A credit note needs at least one line.` · `A credit note can have at most 300 lines.` · `Line {n}: say what this credit is for.` · `Line {n}: the description is too long.` · `Line {n}: the amount must be more than RM 0.00.` · `Line {n}: {account} is a control account. A credit note line takes back a cost or records a rebate. Choose an expense, asset or income account.` · `Line {n}: {account} is not an expense, asset or income account.` · `Line {n}: {account} is a cash or bank account. A credit note does not move money.` · `A credit note of RM 0.00 takes nothing off.` · `Say why this credit note is cancelled.` · `Cancelling a confirmed credit note takes the finance approver.` · `RM {money} of this credit note is knocked off bills. Take it off the bills first.` · `Credit note {SCN No} is not confirmed. Only a confirmed credit note is knocked off a bill.` · `Bill {Bill No} is not confirmed. A credit note is knocked off only a confirmed bill.` · `Bill {Bill No} belongs to a different supplier. A credit note is knocked off only its own supplier's bills.` · `Bill {Bill No} is in account {code}, but credit note {SCN No} is in account {code}. They cannot be matched.` · `Credit note {SCN No} is already knocked off bill {Bill No}. Take it off first to change the amount.` · `Only RM {money} of credit note {SCN No} is left. RM {money} is more than that.` · `Bill {Bill No} has RM {money} left to pay. RM {money} is more than that.` · `Say why the credit note is taken off this bill.` · `This credit note is already taken off the bill.` · `That credit note does not exist.` · `A file belongs to a bill, a payment voucher or a supplier credit note.` The bill line refusal loses its dash: `… is a control account. A bill line is a cost. Choose an expense or asset account.` |

### PROPOSAL — PENDING CHEW · Supplier debit notes (0681)

Chew ruled the document (Finance MASTER §3.2, 2026-10-03: its own document, number and list, never mixed with bills; paid by a payment voucher; counted in AP and AP Aging) and its prefix (2026-10-07); the words below are proposed with them. `Debit note` is the follow-up list's word (0676), used here the same way. A word borrowed from Bills, Credit Notes or Payment Vouchers keeps its meaning there.

| Where | Words |
|---|---|
| Menu | `Debit Notes`, under `Payables` after `Credit Notes` |
| Register | Title `Debit Notes`. `New Debit Note` · `Search debit notes…`. Columns `Debit Note No` (a draft: `Draft, no number yet`) · `Date` · `Supplier` · `Supplier's debit note` · `Status` (the bill's `Draft` · `Confirmed` · `Cancelled`) · `Due Date` · `Total` · `Paid` · `Left to pay` (both empty until confirmed) · `Files`. Footer `{n} debit notes · {money} left to pay`. Empty: `No debit note yet. A supplier's debit note appears here once it is entered.` |
| Number | `PDN-YYYYMMDD-RRRR`, drawn when the debit note is confirmed, like a bill's number |
| Debit note page | Header `{PDN No}` or `Draft debit note` · `Edit` · `Cancel debit note` · `Confirm debit note` · `New Payment Voucher` (confirmed, with something left to pay). Card `Debit note facts`: `Supplier` (`{name} · {creditor type}`) · `Supplier's debit note` · `Date` · `Due date` (`No due date`) · `Payables account` · `Total` · `Paid` · `Left to pay` (`Not confirmed` before it is) · `Note` · `Ledger entry` (`None yet. Confirming the debit note makes it` · ` · reversed by {JE No}`) · `Cancelled` (`{date and time} · {name} · {reason}`). Card `Lines`: `Description` · `Account` · `Department` · `Amount` · `Total`; empty `This debit note has no lines.` Card `Payment vouchers`: a row `{PV No} · {voucher status} · {date} · {money}` (`Draft voucher` with no number yet); empty `Not on a payment voucher yet.` or, before confirming, `A payment voucher pays a debit note once it is confirmed.` Card `Notes it settles` (as a credit note's). Files and History are the bill's own cards. |
| Confirm | `Confirm this debit note?` · `{money} is added to what Carres owes {supplier}, dated {date}. A confirmed debit note cannot be edited.` · `Check the lines against the supplier's debit note first.` · `Back` · `Confirm debit note` |
| Cancel | `Cancel this debit note?` · confirmed: `The ledger entry is reversed on the debit note's date. A debit note still on a payment voucher cannot be cancelled.` · draft: `The draft is kept, marked cancelled.` · `Cancel debit note` (a reason is asked, as on a bill) |
| Form | Title `New Debit Note`. Card `Who sent this debit note`: `Supplier` (`Choose who sent this debit note`) · `Supplier's debit note No` · `Date` (`The date printed on the supplier's debit note. It is entered in that month.`) · `Due date` (`When the supplier wants it paid. AP Aging can age it by this day.`) · `Payables account` (`{code} {name} (usual)`, or `The usual account` while the chart loads) · `Note`. Card `Lines`: `Add line` · `Line {n} · Description` · `Account` (`Choose an account`; the accounts a bill line takes) · `Amount (RM)` · `Department…` · `Remove` · `Total {money}`. `Back` · `Save`, or the gap: `Choose who sent this debit note` · `Type the supplier's debit note number` · `The debit note number is too long` · `A debit note needs at least one line` · `Choose an account` · `Say what the supplier charges more for` · `The description is too long` · `The amount must be more than RM 0.00` · `The due date cannot be before the debit note's date`. `Only a draft debit note can be changed.` · `Back to the debit note` · `Loading debit note…` |
| Toasts | `Debit note saved` · `Debit note confirmed` · `Debit note cancelled` |
| Journal | Source `Supplier debit note`, and `Supplier debit note reversal` |
| A payment voucher | Form: card `Debit notes to pay`, after `Bills to pay`, only when the supplier has one: `Debit Note No` · `Supplier's debit note` · `Date` · `Due date` · `Total` · `Left to pay` · `Pay now`; `Pay {PDN No}` · `Amount for {PDN No}` · `More than is left to pay`. Page: card `Debit notes paid`: `Debit Note No` · `Supplier's debit note` · `Date` · `Due date` · `Total` · `Paid by this voucher`. Register column `Bills Paid` becomes `Bills and Debit Notes Paid`. |
| Unpaid by Supplier | Column `Debit Notes Unpaid` after `Paid`; `Unpaid` adds it. Opened row: `Debit notes unpaid` · `{PDN No} · {supplier's debit note} · {date} · due {date} · {money} unpaid` (`no due date`). |
| AP Aging | A debit note is a row among the bills, `{PDN No}` opening the debit note. |
| Refusals | `Only Finance enters a supplier debit note.` · `Choose who sent this debit note.` · `Type the number printed on the supplier's debit note.` · `The debit note number is too long.` · `Type the date printed on the supplier's debit note.` · `The due date cannot be before the debit note's date.` · `Debit note {paper No} from {supplier} is already entered, as {PDN No}.` (or `as a draft debit note`) · `A debit note needs at least one line.` · `A debit note can have at most 300 lines.` · `Line {n}: say what the supplier charges more for.` · `Line {n}: the description is too long.` · `Line {n}: the amount must be more than RM 0.00.` · `Line {n}: {account} is a control account. A debit note line is a cost. Choose an expense or asset account.` · `Line {n}: {account} is not an expense or asset account.` · `Line {n}: {account} is a cash or bank account. A debit note does not move money; the payment voucher does.` · `A debit note of RM 0.00 charges nothing.` · `This debit note is already {status}.` · `Say why this debit note is cancelled.` · `Cancelling a confirmed debit note takes the finance approver.` · `RM {money} of this debit note is on payment vouchers. Cancel those vouchers first.` · `That debit note does not exist.` · on a voucher: `Bill {n}: choose a bill or a debit note, not both.` · `Debit note {PDN No} is not confirmed. Only a confirmed debit note can be paid.` · `A direct payment does not pay debit notes.` · `Debit note {PDN No} belongs to a different supplier. One voucher pays one supplier.` · `Debit note {PDN No} is RM {money} and RM {money} of it is already on a payment voucher, so it cannot take RM {money} more.` · `The bills and debit notes on this voucher add up to more than the voucher total.` · `These debit notes can no longer take this payment: {PDN Nos}. Return the voucher to draft and correct it.` · `A file belongs to a bill, a payment voucher, or a supplier credit or debit note.` |

### PROPOSAL — PENDING CHEW · A bill's foreign currency (0682)

Chew ruled what is kept (Finance MASTER §3.2 "Foreign currency", 2026-10-03: the foreign amount and the rate only; the books stay in RM; no exchange gain or loss worked out); the words below are proposed with it. A bill keeps its own words; these are added to its page only.

| Where | Words |
|---|---|
| Bill page | Fact `Foreign currency`, after `Unpaid`: `None`, or `{currency} {amount} at {rate} · {money} at this rate` (`USD 1,250.00 at 4.215 · RM 5,268.75 at this rate`). Finance sees `Record foreign currency`, or `Change` once one is recorded |
| Form | Title `Foreign currency` · `What the supplier's invoice says, when it is not in ringgit. A record only: the bill stays at {money} and nothing is entered in the ledger.` Fields `Currency` (`USD`) · `Amount on the supplier's invoice` · `Rate (RM for 1)`, its hint `{money} at this rate. The bill is {money}.` · `Cancel` · `Remove` (once one is recorded) · `Save`, or the gap: `Save: type the currency` · `Save: type the amount` · `Save: type the rate` · `Save: type the currency as three letters, like USD` · `Save: a bill in ringgit has no foreign currency` · `Save: type the amount on the supplier's invoice` · `Save: type the rate as a number above 0` · `Save: keep the rate to six decimals` |
| Toasts | `Foreign currency recorded` · `Foreign currency removed` |
| History | `Foreign currency {currency} {amount} at {rate}` · `Foreign currency removed` |
| Refusals (the database's) | `Only Finance records a bill's foreign currency.` · `That bill does not exist.` · `A cancelled bill takes no change.` · `Type the currency as three letters, like USD.` · `A bill in ringgit has no foreign currency. Leave the currency empty.` · `Type the amount on the supplier's invoice, like 1250.00.` · `Type the rate as a number above 0, like 4.215.` |

### PROPOSAL — PENDING CHEW · A bill line's channel (0683)

Chew ruled that a supplier bill's channel comes from the order its goods were bought for, never typed by hand (Finance MASTER §0 ruling 2, 2026-10-06), and approved the plan on 2026-10-12 (「分渠道做」). The words below are proposed with it.

| Where | Words |
|---|---|
| Department name | `Not yet in a channel`: goods on a bill that no order has taken yet (Ready Stock). Reports and lists filter by it; no form offers it |
| Bill form, a goods line's department | The channel's name, shown and never picked. `From its orders` when it is not read yet. A line going to more than one channel lists `{channel}: {qty}` for each, then `Split when saved` |
| Refusal (the database's) | `Line {n}: {qty} of it is too little to charge at this price. Check the quantity and the unit price.` |

### PROPOSAL — PENDING CHEW · Cash Flow by channel (0684)

Chew ruled that cash flow is split by channel (Finance MASTER §0 ruling 1, 2026-10-06) and approved the plan on 2026-10-12. The words below are proposed with it; Cash Flow keeps its own words otherwise.

| Where | Words |
|---|---|
| Filter | `Department`, as on the other reports: `All`, each channel, `Not yet in a channel` |
| One channel's note | `Only money tied to {channel}. Transfers between Carres's own accounts, supplier advances not knocked off a bill yet, card payouts made by hand and bank charges are in no channel, so they show only under All.` |
| One channel's summary | Title `Card and online money`: `Card and online payments in this period`. No `Brought forward`, `Carried forward` or `Waiting for card payout at the end`; the By account table has no `Brought forward` or `Carried forward` column |
| Export | Sheet title `Cash Flow · {channel}`; file `Cash Flow {channel} {period}` |
| Refusal (the database's) | `Choose the department.` |

### PROPOSAL — PENDING CHEW · Transport on each delivery order (0689)

Chew ruled that transport is recorded as a cost of each order, a logistics bill split over the delivery orders it lists and equally when it gives only a total (Finance MASTER §0 ruling 5, 2026-10-06), and approved the plan on 2026-10-12 (「分渠道做」). The words below are proposed with it; a bill keeps its own words otherwise.

| Where | Words |
|---|---|
| Bill form | Button `Add delivery orders`, after `Convert GRN to bill`. No line yet: `No line yet. Convert a GRN, add the delivery orders a transport bill is for, or add a line for any other bill.` The lines' first column is `From` (was `GRN`): the GRN No, the DO No, or `Not from a GRN` |
| A delivery order's line | Item `Transport · {DO No} · SO-{n}`, which Finance may change. Account: the empty choice names the posting account, `{code} {name} (usual)`. No qty or unit price: one amount. `Against PO` stays empty: transport has no PO price. Department: its order's channel, shown and never picked; `From its order` until it is read |
| Add delivery orders | Title `Add delivery orders`; `The delivery orders a logistics bill is for. Each becomes a line on delivery transport, in the channel of its order.` Field `Logistics company` (`Choose the logistics company`). Columns `DO No` · `Delivery date` · `SO No` · `Channel` · `Amount (RM)`; each row's tick is named `Charge {DO No}`. `Total on the bill (RM)` with `Split equally`: whole sen, the first lines taking the odd sen. Footer `Cancel` · `Add {n} lines` (`Add 1 line`), or the gap: `Add: tick a delivery order` · `Add: type each amount, or split the total`. `Loading delivery orders…` · `No delivery order is waiting to be billed.` · `Every delivery order of {company} is on this bill already.` · `The delivery orders could not be loaded. Close this and try again.` |
| Bill page | The lines' first column is `From`: a delivery order's line shows its DO No |
| Refusals (the database's) | `Line {n}: a line charges for a goods receipt or a delivery order, not both.` · `Line {n}: that delivery order does not exist.` · `Line {n}: delivery order {DO No} is voided.` · `Line {n}: delivery order {DO No} is on this bill twice.` · `Line {n}: delivery order {DO No} is already on {bill No}.` (`on a draft bill` before it has a number) · `Line {n}: the order of delivery order {DO No} has no channel.` · `Only Finance reads the delivery orders a bill can charge for.` |

### PROPOSAL — PENDING CHEW · Codes for creditors and other debtors (0691)

Chew ruled on 2026-10-12 (「A 可以」) that every supplier, other creditor and other debtor has a code in AutoCount's form, made by the system and changeable by Finance (Finance MASTER §3.2 "Codes"). The words below are proposed with it.

| Where | Words |
|---|---|
| Suppliers | Column `Code`, first (`400-A001`, an other creditor `405-B001`); the opened row starts `{code} · {name}` |
| Edit details (a supplier) | Field `Code`, first; hint `Made by the system in AutoCount's form, like 400-A001. You may change it.` A blank one keeps the code |
| Other debtors → Parties | Column `Code`, first (`305-A001`). Edit party: field `Code` (a saved party only), hint `Made by the system in AutoCount's form, like 305-A001. You may change it.` |
| Pickers | A creditor reads `{code} {name}` on the bill, the credit and debit notes and Notes to follow up; the payment voucher's reads `{code} {name} · {Supplier or Other creditor}` |
| AP Aging | Column `Code`, first |
| Field refusal | `Type a code like 400-A001.` (the page's own, before anything is sent) |
| Refusals (the database's) | `{code} is an account in the chart. Choose another code.` · `{code} is already the code of {name}.` · `Only Finance changes a code.` · `Only Finance reads the codes.` · `Choose a supplier or an other debtor.` · `That supplier does not exist.` · `That party does not exist.` · `Every code from {NNN-X}001 to {NNN-X}999 is taken. Type a code.` · `There is no account to number the code from.` |
| Finance Settings → Money accounts | `Show not active`, beside `Add a money account`: the list shows the accounts in use until it is ticked (Chew 2026-10-12, 「B 可以」) |

### PROPOSAL — PENDING CHEW · Notes to follow up (0676)

Chew ruled the list and how notes start, are followed up and close (Finance MASTER §3.2 "Credit and debit notes to follow up", 2026-10-06, 2026-10-07 and 2026-10-09 「可以，开始做」); the words below are proposed with them.

| Where | Words |
|---|---|
| Finance menu | Payables → `Notes to follow up` |
| The list | Groups `Follow up today` · `Waiting` · `Settled or closed`. Columns `Supplier` · `Note` (`Credit note` · `Debit note`) · `Why` (`Price differs from PO` · `Purchase return` · `Other`) · `From` (`{bill no} · line {n}` · `{PR no}` · `Added by hand`) · `Amount` · `Left` · `Next follow-up` (`Not set`) · `Last follow-up` (`{day} · {what the supplier said}` · `Not followed up yet`) · `Status` (`Waiting` · `Part settled` · `Settled` · `Closed`). Toolbar `Add a note`; search `Search notes…`. Empty `No supplier owes a note. Mark a bill's line from the bill, or add one here.` Footer `{n} notes · RM {n} of credit notes still to come · A reminder only: nothing here posts to the ledger.` |
| Add a note | Title `Add a note to follow up`; `A credit or debit note the supplier owes that no bill line or purchase return shows. A reminder only: it posts nothing.` Fields `Supplier` (`Choose`) · `Note` · `Amount (RM)` · `What it is for` · `Next follow-up`. Save names its gap: `Save: choose the supplier` · `Save: type the amount` · `Save: say what it is for`. Done `Note added` |
| One note | Header `Credit note to follow up` / `Debit note to follow up`, the supplier beside it, the status pill. Buttons `Close note` · `Record a follow-up`. `Note facts`: `Supplier` · `Note` · `Why` · `From` · `Line` (`{item} · {qty} at RM {n} · RM {n} above PO price`) · `GRN and PO` · `Amount` · `Settled` · `Left` · `Noted on` · `Next follow-up` · `Remark` · `Added by` (`Added by itself from the purchase return`) · `Closed`. `Follow-ups` (`Not followed up yet.`). `Settled by`: `{credit or debit note} · RM {n} · {day}` (opens that note), `Taken off`, `Credit note cancelled`, `Take off`; empty `No credit note has settled it yet. Settle it from the supplier's credit note.` or (0681) `No debit note has settled it yet. Settle it from the supplier's debit note.` Loading `Loading note…` |
| Record a follow-up | Title `Record a follow-up`; `Leave the next follow-up empty to stop the reminders.` Fields `Day` · `What the supplier said` · `Next follow-up`. Save names its gap: `Save: pick the day` · `Save: the day cannot be after today` · `Save: say what the supplier said` · `Save: the next follow-up is before this one`. Done `Follow-up recorded` |
| Close and take off | `Close this note?` · `It leaves the notes still owed. Say why, for example the supplier refused or replaced the goods.` · `Close note`; done `Note closed`. `Take this credit note off the note?` (the note's page) · `Take this settlement off?` (the credit note's page) · `The note is owed again by that much.` · `Take off`; done `Taken off` |
| A bill's line | A confirmed bill's line priced off its PO price: `Follow up`. A marked line: `Credit note · Waiting` (the note's status). Window `Follow up a note from the supplier`; `Line {n}: {item} · RM {n} against the PO's RM {n}. A reminder only: it posts nothing.` Fields `Note` · `Amount (RM)` · `Remark` · `Next follow-up`; Save gap `Save: type the amount`. Done `Added to Notes to follow up` |
| A credit note, and (0681) a debit note | Card `Notes it settles`: `RM {n} settled · RM {n} left to settle notes owed`; each settlement `{from} · {why} · RM {n} · {day}` with `Take off`; each note owed `{from} · {why} · RM {n} left` with `Settle`; `This supplier owes no other credit note to follow up.` (a debit note: `… no other debit note …`). Before it is confirmed: `A credit note settles the notes its supplier owes once it is confirmed.` (a debit note: `A debit note settles …`). `Loading notes owed…` · `The notes owed could not be loaded. Try again.` Window `Settle a note owed`; `{from} · RM {n} left. Settling part of it leaves the rest owed. A reminder only: it posts nothing.` Field `Amount (RM)` (`At most RM {n}`); gaps `Settle: type the amount` · `Settle: at most RM {n}`. Done `Note settled` |
| A payment voucher | `This supplier still owes {n} credit notes (RM {n}) and {n} debit note (RM {n}).` with `See Notes to follow up` |
| Refusals (the database's) | `Only Finance follows up the notes suppliers owe.` · `Choose a credit note or a debit note.` · `The amount must be more than RM 0.00.` · `Type the amount in ringgit and sen, like 1250.00.` · `Keep the remark to 500 characters.` · `The next follow-up cannot be before today.` · `That bill does not exist.` · `Bill {no} is not confirmed. Follow up a line of a confirmed bill.` · `That line is not on bill {no}.` · `Line {n} of bill {no} has no PO price to compare.` · `Line {n} of bill {no} is at its PO price.` · `Line {n} of bill {no} already has a note to follow up.` · `Choose the supplier.` · `Say what the note is for.` · `A purchase return adds its own note to follow up.` · `Choose why the supplier owes a note.` · `Choose the day you followed up.` · `The follow-up day cannot be after today.` · `Say what the supplier said.` · `Keep what the supplier said to 1000 characters.` · `The next follow-up cannot be before this one.` · `That note to follow up does not exist.` · `This note is closed.` · `Say why this note is closed.` · `Keep the reason to 500 characters.` · `This note is already closed.` · `This note is already settled.` · `That credit note does not exist.` · `Credit note {no} is not confirmed. Only a confirmed credit note settles a note owed.` · `A credit note settles only a credit note owed.` · `This note is owed by another supplier.` · `Credit note {no} already settles this note. Take it off first to change the amount.` · `Only RM {n} is left on this note. RM {n} is more than that.` · `Only RM {n} of credit note {no} is left to settle notes owed. RM {n} is more than that.` · `Say why it is taken off.` · `That settlement does not exist.` · `It is already taken off.` · 0681, the same for a debit note: `Debit note {no} is not confirmed. Only a confirmed debit note settles a note owed.` · `A debit note settles only a debit note owed.` · `Debit note {no} already settles this note. Take it off first to change the amount.` · `Only RM {n} of debit note {no} is left to settle notes owed. RM {n} is more than that.` · `Choose a credit note or a debit note` |

### PROPOSAL — PENDING CHEW · Reading a supplier's paper (bill scanning)

These words are on screen in the branch and are not approved yet. The reading only pre-fills the form; a person checks and saves.

| Where | Words |
|---|---|
| Bill form | `Read the bill`, on the `Who sent this bill` card; while it reads: `Reading…` |
| Credit note form | `Read the credit note`, on the `Who sent this credit note` card |
| Notes after a reading | `Read from {n} page(s). Check every figure before you save.` · `From {supplier}.` · `From {supplier}: the paper prints {name}. Check it is the same supplier.` · `The paper names {name}. No supplier has that name, so choose the supplier.` · `The supplier's name could not be read. Choose the supplier.` · `It reads as a proforma invoice, not a final invoice.` · `It reads as a quotation, not an invoice.` · `It reads as a credit note. A credit note is entered under Credit Notes.` · `It does not read as a credit note. Check the paper.` · `The paper is in {currency}. Carres enters it in ringgit.` · `The lines were not changed, as the form already has lines.` · `No item line could be read. Add the lines.` · `{line}: {money} off was read. Take it off the lines it belongs to.` · `The total could not be read.` · `The lines come to {money}, but the total reads {money}. Check the lines.` |
| Picking the pages | `Choose the paper to read.` · `Read at most 8 pages at a time.` · `{file} is not a PDF or a photo (JPEG, PNG or WebP).` · `{file} is too big to read. 10 MB at most.` · `{file} could not be opened.` |
| After saving | `The bill is saved, but a page that was read could not be attached. Attach it on the bill.` (and the same for a credit note) |
| Refusals | `Reading bills is not set up yet. Type the bill in.` (until the key is given) · `These pages could not be read. Try a clearer photo, or the PDF.` · `Reading the bill took too long. Try again.` · `The bill could not be read. Try again, or type it in.` · `Read a PDF or a photo (JPEG, PNG or WebP).` · `That file is too big to read. 10 MB at most.` · `That file is empty.` · `That file could not be read.` · `Choose the bill to read.` · `A bill is read with at most 8 pages.` |

### PROPOSAL — PENDING CHEW · Stock value, provisional (0643)

These words are on screen in the branch and are not approved yet. Stock's own words for a Unit's status (`Free` · `Reserved` · `On hold` · `Transferred`) are read from Stock (`opsStockStatusLabel`), never copied.

| Where | Words |
|---|---|
| Menu | `Stock value`, a row under `Reports` |
| Page | Title `Stock value`. `Month` (each month as `Sep 2026`; opens on the last month that has ended) |
| Note | `Provisional. Worked out from Stock's Units, at the end of {date}, until Stock confirms its month-end count.` · for the month not yet ended: `This month has not ended, so the Units are as they are now.` · `{n} consignment Unit(s) is/are left out: they belong to their suppliers.` |
| Groups | `Group` · `Units` · `Value` · `No cost recorded` · `Total`. The groups: `Warehouse` · `Showroom` · `In transit` · `Sent for repair` · `Not placed` |
| Units | `Unit ID` · `SKU` · `Group` · `Status` · `Site` · `Held by` (hidden until asked for) · `Qty` · `Cost` · `Value` · `PO No`. A Unit with no cost recorded has empty Cost and Value cells. Search: `Search Units…` |
| Footer | `{n} Units · {money}` · ` · {k} with no cost recorded` |
| States | `Loading the stock value…` · `The stock value could not be loaded. Try again.` · `Carres held no Unit at the end of {date}.` |

### PROPOSAL — PENDING CHEW · Stock drops, read-only (0714)

YH (chat, 2026-10-26): a write-off posts no journal. Finance reads Stock's write-offs here instead. Each Unit is valued the way Stock value values it. These words are on screen in the branch and are not approved yet.

| Where | Words |
|---|---|
| Menu | `Stock drops`, a row under `Reports` after `Stock value` |
| Note | `The Units Stock wrote off, each at its PO line cost. Nothing is posted to the ledger.` · ` Known value {money}` · ` · {k} with no cost recorded` |
| Units | `Date` · `Adjustment No` · `Site` · `Reason` · `Unit ID` · `SKU` · `Qty` · `Cost` · `Value deducted`. A Unit with no cost recorded reads `No cost recorded` in Cost and Value deducted, never `RM 0.00`. Search: `Search adjustment, reason or Unit ID…` |
| Footer | `{n} Units · {money}` · ` · {k} with no cost recorded` |
| States | `The stock drops could not be loaded. Try again.` · `Stock has written off no Unit.` |

### PROPOSAL — PENDING CHEW · Collection report (0644)

These words are on screen in the branch and are not approved yet. `SO Doc Date` and `SO No` are the Orders words (Orders MASTER).

| Where | Words |
|---|---|
| Menu | `Collection`, a row under `Reports` |
| Page | Title `Collection`. `Month` · `From` · `Up to` (Cash Flow's words; `Custom Date Range` when the period is not a whole month) · `Below (%)` (50 unless changed) · the tab bar `Deposit` · `Balance` · `Search salespeople…` |
| Deposit | `Salesperson` · `Orders` · `Order value` · `Deposit` · `Deposit %` · `Below {N}%` (empty when none) |
| Balance | `Salesperson` · `Delivered` · `Invoiced value` · `Deposit` · `Balance due` · `Balance paid` · `Balance %` · `Outstanding` |
| Opened row | Toggle hover `Show orders`. `SO No` (`SO-{n}`) · `SO Doc Date` · `Customer` · `Order value` · `Deposit` · `Deposit %` · `Invoice` · `Balance paid` · `Outstanding` (both empty until delivered). Empty: `No order of theirs placed in the period is delivered yet.` |
| Group | `No salesperson` (an order with no salesperson recorded) |
| Footer | The money columns' totals and the shares of the whole. `{n} salespeople · {k} orders · {m} below {N}%`, or on Balance `{n} salespeople · {k} delivered` |
| States | `The Collection report could not be loaded. Try again.` · `No order was placed from {date} to {date}.` · `Choose a period whose start is not after its end.` |

### PROPOSAL — PENDING CHEW · Payment Requests (0645)

These words are on screen in the branch and are not approved yet. The Operations rail entry is the one shared-menu change Chew approved (Finance MASTER §3.3).

| Where | Words |
|---|---|
| Menu | `Payment Requests`: in Finance under `Payables` after `Payment Vouchers`; in Operations under `Workspace` after `Issue Tracker`, shown only to the staff Finance or the boss allows, and to the boss; since 0687 (Chew 2026-10-12), on the HR rail after `People cost` and as a pill on the BD POS top bar after `Accounts`, each shown only to the staff allowed. On the page a BD person opens from the POS: `Back to POS` |
| Register | Title `Payment Requests`. Finance's tab bar `Waiting for Finance` · `All requests`. `New Payment Request` · `Search payment requests…`. Columns `Request No` · `Date` · `Requested by` (Finance only) · `Pay to` · `Amount` · `Stage` · `Pay by` · `What it is for` · `Paid by` · `Files`. Footer `{n} requests · {money}`. Empty: `No payment request is waiting for Finance.` · `No payment request yet. Ask Finance to pay a bill with New Payment Request.` |
| Stage | `With Finance` · `Finance is preparing the payment` · `Payment waiting for approval` · `Finance is entering the bill` · `Bill entered, not paid yet` · `Partly paid` · `Paid` · `Payment cancelled, Finance pays it again` · `Returned` · `Withdrawn` |
| Request page | `Edit` · `Withdraw request`. `Returned by {name}: {note}`. `No bill is attached yet. Finance pays a request once its bill is attached.` Card `Answer the request` (Finance): `Pay it now with a payment voucher, or enter it as a bill to pay later. Each answers this request.` · `Make payment voucher` · `Make bill` · `Return request`. Card `What is asked`: `Requested by` · `Pay to` · `Amount` · `Pay by` · `What it is for` · `The bill` · `Pay into` · `Note` · `Stage` · `Paid by`. Card `The bill`: `Attach file` · `No file attached.` Card `History`: `Sent to Finance` · `Changed` · `Changed and sent to Finance again` · `Withdrawn` · `Returned` · `Answered with {document}` · `File attached` |
| Withdraw | `Withdraw this request?` · `Finance will not pay it. A withdrawn request cannot be sent again; ask again with a new request.` · `Back` · `Withdraw request` |
| Return | `Return {PRQ No}?` · `{name} reads why, changes the request and sends it again.` · `Return request` (a reason is asked) |
| Form | Title `New Payment Request`. Cards `What to pay` (`Pay to` · `Amount (RM)` · `What it is for` · `Pay by`, `Leave empty when there is no date.`) · `The bill` (`Bill No`, `The number printed on the bill.` · `Bill date` · `Attach the bill` · `Remove`) · `Pay into` (`Bank` · `Account No` · `Account holder`) · `Note to Finance` (`Note`). `Back` · `Send to Finance`, or `Send again`; until ready the button names the gap: `Say who is to be paid` · `Type the amount` · `The amount must be more than RM 0.00` · `Type the amount in ringgit and sen` · `Say what the payment is for` · `An account number is digits only` · `Attach the bill`. `Only a request waiting for Finance, or returned to you, can be changed.` · `Back to the request` |
| Toasts | `Request sent to Finance` · `Request changed` · `Request withdrawn` · `Request returned` · `File attached` · `Files attached` · `The request is sent, but the bill could not be attached. Attach it on the request.` · on a voucher or bill made from a request: `{PRQ No} is answered by this voucher` (or `bill`) · `The voucher is saved, but it does not answer {PRQ No}: {reason}` (or `bill`) |
| Finance Settings | Tab `Payment requests`. `Operation, HR and BD staff ticked here may ask Finance to pay a bill, from Payment Requests. Finance and the boss always may.` · `Only Finance and the boss change who may ask.` Columns `May ask` · `Staff` · `Works in` (`Operation` · `HR` · `BD`, 0687) · `Allowed since` · `Allowed by`. `{name} may ask Finance to pay` · `{name} may no longer ask` · `No Operation, HR or BD staff account is active.` |
| Refusals | `Only staff allowed by Finance or the boss can ask Finance to pay.` · `Say who is to be paid.` · `The payee's name is too long.` · `Say what the payment is for.` · `Keep what it is for to 300 characters.` · `Keep the note to 2,000 characters.` · `A bank or bill detail is too long.` · `An account number is digits only.` · `That payment request is not one you can open.` · `Only the person who asked changes a request. Finance returns it instead.` · `Payment request {no} is answered by Finance and can no longer change.` (or `is withdrawn`) · `Only the person who asked can withdraw a request.` · `Finance has answered {no} already. Ask Finance to cancel the payment instead.` · `Only Finance returns a payment request.` · `Say why it goes back. The person who asked reads it.` · `Only Finance answers a payment request.` · `Answer with one payment voucher or one bill.` · `Payment request {no} has no bill attached. Return it so the bill is attached.` · `A cancelled document cannot answer a request.` · `{Document} answers payment request {no} already.` · `This payment request takes no file from you now.` · `Only Finance or the boss decides who may ask Finance to pay.` · `Only an active Operation, HR or BD staff member can be allowed to ask.` (0687) |

### PROPOSAL — PENDING CHEW · Forecast (0646)

These words are on screen in the branch and are not approved yet. `Net result` is the Profit and Loss's own word for its foot; `Not saved` and `Discard` are already in this file.

| Where | Words |
|---|---|
| Menu | `Forecast`, its own row after `Reports` |
| Page | Title `Forecast`. `Month` (each month as `Sep 2026`; opens on this month) · `Copy plan from {Mon YYYY}` · `Not saved` · `Discard` · `Save` |
| Note | `Plan income as an amount. Plan a cost as an amount or as a % of the month's planned income; the other box shows what it works out to. Difference is actual less plan.` · ` Saved by {name} on {date and time}.` |
| Table | `Account` (`{code} {name}`) · `Plan` · `% of income` · `Actual` · `Difference`. Bands `Income` · `Cost of sales` · `Expense`, each with its totals. The line `Gross profit` after cost of sales. Foot `Net result`. A retired account shows washed out, only with a plan or an actual |
| Boxes | Accessible names `Plan for {code} {name}` · `% of income for {code} {name}`. A wrong box, named once above the table: `{code} {name}: type the amount in ringgit and sen.` · `{code} {name}: a share is 0% or more, to two decimals.` |
| No actual | `This month has not started, so it has no actual yet.` · `The ledger starts on {date}, so this month has no actual.` · `The ledger has no start date yet, so there is no actual.` · `The month's actual could not be loaded. Try again.` |
| Toasts | `Forecast saved` · `Plan copied from {Mon YYYY}. Save to keep it.` |
| States | `Loading the forecast…` · `The forecast could not be loaded. Try again.` · `No income or expense account is in the chart.` |
| Refusals | `Only Finance plans a forecast.` · `Choose the month.` · `The plan could not be read.` · `Account {code} cannot be planned: it is not an income or expense account.` · `{code} {name}: plan an amount or a share, not both.` · `{code} {name}: the amount is not a number.` · `{code} {name}: type the amount in ringgit and sen.` · `{code} {name}: an income account is planned as an amount.` · `{code} {name}: the share is not a number.` · `{code} {name}: a share is 0% or more, to two decimals.` · `Someone else saved this month after you opened it. Open it again to see their plan.` · `The forecast could not be saved. Try again.` |

### PROPOSAL — PENDING CHEW · Chart of accounts: AutoCount numbers and the import (0654, 0655)

The chart's own account names follow Chew's AutoCount chart, in capitals as AutoCount prints them (`CASH AT BANK`, `TRADE CREDITORS`, `MERCHANT - PBB` …); the top headings read `ASSETS` · `LIABILITIES` · `EQUITY` · `INCOME` · `COST OF GOODS SOLD` · `EXPENSES` · `TAX`. A test account the new chart has no place for, and which still carries test lines, ends its name with `(TEST ONLY)`; the card account still in use until each machine has its method reads `CARD - MACHINE NOT KNOWN`.

| Where | Words |
|---|---|
| Chart of accounts | Button `Import from AutoCount`, beside `Add account` |
| Modal | Title `Import from AutoCount`. One line under it: `AutoCount's printed chart of accounts, as a PDF.` Button `Choose the PDF`, then `Reading…`, then `Choose another PDF`. Footer `Cancel` and the primary button, which names its state: `Import: choose the PDF` · `Nothing new to import` · `Import {n} account(s)` · `Fill in {n} section(s)` (0656: nothing new, but sections to fill) |
| Answer | Summary `{n} new · {n} already in the chart · {n} not imported`, and since 0656 ` · {n} section(s) filled in` when there are any. Table `Accounts in the PDF`: `Account` (`{code} {name}`) · `Under` (the number it goes under) · `What happens`: `New` · `Already in the chart` · `Already in the chart · section filled in` (0656) · the reason it is not imported. Rows not imported come first |
| Reasons (the database's) | `{code} is not an account number.` · `{code} is listed twice.` · `{code} has no name.` · `{code} {name} is longer than 60 characters.` · `{code} {name} is under {section}, a section the chart does not know.` · `{code} {name} is a bank or cash account. Add it with Add a money account.` · `{code} {name} is a debtor or creditor control account, which the system sets up.` · `{code} {name} is a stock or retained earnings account, which the system sets up.` · `{code} {name} is under {parent}, which is not imported.` · `{code} {name} is under {parent}, which is another kind of account.` · `{code} {name} is under {parent}, an account the ledger posts to. Accounts can only go under a heading.` · `{code} {name} is under {parent}, which is not in the chart.` · `{code} {name} is under {parent}, which is retired.` · `{code}: an account named {name} is already in the chart ({code}).` |
| Reading the PDF | `{code} is printed before any section line.` · `{code} is printed twice.` · `No account was found in this PDF. Choose AutoCount's chart of accounts.` · `This PDF could not be read. Choose AutoCount's chart of accounts.` |
| Done | Toast `{n} account(s) added to the chart.` · `{n} section(s) filled in.` · `{n} account(s) added to the chart, {n} section(s) filled in.` |
| Refusals | `Only Finance changes the chart of accounts.` · `There is no account to import. Pick AutoCount's chart of accounts.` · `A chart of more than 2,000 accounts is not imported in one go.` |

### PROPOSAL — PENDING CHEW · Chart of accounts in AutoCount's sections (0656)

Chew approved the layout (「可以」, 2026-10-07) and the row icons (「直接做，这个是我finance 的使用方式」); the words below are proposed with it. AutoCount's section names (`CAPITAL` … `TAXATION`) and special types (`SFA`, `SAD`, `SRE` …) are AutoCount's own and print as AutoCount prints them.

| Where | Words |
|---|---|
| The chart | Groups `{SECTION} · {Kind}` with the count beside, in AutoCount's order (`CAPITAL · Equity`, `FIXED ASSETS · Asset` …); a top account with no section yet groups under `No section yet`. Columns `Code` · `Name` · `Special` · `Type` (Chew 2026-10-14: the special type is its own column, every account's code, SBK · SCH · HLD on the money accounts too). After a name, `Heading` on a heading, `Retired` on a retired account, `Not active` on a money account out of use. Under `Type`, a money account's kind word (`Bank account` · `Cash` · `Card and online holding`) in place of `Asset`. An account under a heading starts `└ `. A heading's fold control is named `Fold {code} {name}`, then `Open {code} {name}`. Each row ends with two icons named `Edit {code} {name}` and `Retire {code} {name}`; only the first on a row the retire door always refuses (a retired account, an account the system posts to, a bank, cash or card account, a control account, a heading with accounts in use) |
| Toolbar | Checkbox `Show not active` (retired accounts and money accounts out of use) · `Add account` · `Add a money account` · `Import from AutoCount`. A money account's row and edit icon open the `Money account` form, not the account window |
| The account window | Title `Account` (or `Heading`), the number and kind under it. Fields `Name` · `Number` · `Section` (only the sections of the account's kind) · `Under` (`Top of the section`, then the section's headings). Footer `Retire account` (or `Bring back` on a retired account) · `Cancel` · `Save`, which names its gap: `Save: pick the section` · `Save: type the number` · `Save: type the name` (`Save: type the heading number` · `Save: type the heading name` for a heading) |
| Retiring | Title `Retire account`, the number and name under it. `A retired account leaves the chart and can no longer be picked. An account the ledger has posted to stays.` Footer `Cancel` · `Retire` |
| Add account | Title `Add account`. Fields `It is a heading` · `Section` · `Under` (`Top of the section`, then the section's headings; never the bank and cash heading) · `Number` (`Heading number`) · `Name` (`Heading name`). Save names its gap as above |
| Refusals (the database's) | `Choose the section.` · `That heading is in another section.` · `{SECTION} is not a section for an account of this kind.` · `A top heading is not changed here.` · `A top heading is not retired.` · `{code} {name} has accounts under it. Retire them first.` · `{code} {name} has postings, so it stays. A used account is never retired.` · `{code} {name} is a bank, cash or card account. Open it and untick Active instead.` · `{code} {name} is an account the system posts to, so it stays.` · `{code} {name} is under {code} {name}, which is retired. Bring that heading back first.` · reused: `That account is not in the chart.` · `Only Finance changes the chart of accounts.` and the 0570, 0577 and 0580 sentences a move or an add can still raise |

Retired by 0656 (no longer on any screen): the line above the chart `Drag an account onto a heading to move it, or onto another account to reorder. Keyboard: Alt+Up/Down reorders, Shift+F10 moves.`; the row menu's `Move under {code} {name}`; Add account's `Top of the chart`, `Kind`, `Save: pick Under` and `Save: pick the kind`; and the two 0608 sentences about a heading at the top of the chart. The chart reads by number, a move is the `Under` field, and a new top account goes at the top of its section.

### PROPOSAL — PENDING CHEW · Posting accounts (0657, 0658, 0675, 0685, 0689)

Chew approved the page's purpose (MASTER §0 "Automatic posting accounts", 「其他的收入，费用同理」), on 2026-10-07 (「1 可以」) Finance changing the money account a way of being paid lands in (0658), on 2026-10-09 (「可以，放上去」) the dealer commission accounts (0675), and on 2026-10-12 (「分渠道做」) the debtor accounts by channel (0685, kept by the system) and transport charged by delivery order (0689); the words below are proposed with them.

| Where | Words |
|---|---|
| Finance Settings | Tab `Posting accounts` |
| The list | Groups, each saying when it posts (Chew 2026-10-13): `Sales · when Operation issues a sales invoice, each line by its kind` · `Purchases and charges · when a bill, a card payout or a bank line is recorded` · `Dealers · when a month's dealer commission is closed` (0675) · `Customer money · when a customer payment is recorded, by how it was paid` · `Kept by the system · renamed in Chart of accounts`. Columns `Posting` · `Account`; a changed posting reads `Changed {date} · {who}` on a grey line under its account. An add-on with no account reads `No account yet`, in red: its invoices cannot be issued until it has one |
| Postings | `Goods sold, when the item group has no sales account` (0659) · `Goods sold ({source})` · `Subscription fees` · `Storage charges` · an add-on's own name · `Goods bought that are not in the catalog` (0659) · `Bank and card charges` · `Money the bank pays in` · `Transport to customers, by delivery order` (0689) · `Dealer commission` · `Dealer commission owed` · `Renovation rebate` · `Renovation rebate owed` · `KPI allowance` · `KPI allowance owed` (0675) · `Owed by showroom customers` · `Owed by dealers' customers · one account per dealer under it` · `Owed by subscription customers` (0685) · `Suppliers owed for goods` · `Suppliers owed for other bills` · `Customer deposits` · `Stock` · `Retained earnings` · `Opening balance` · a payment method's name, with ` · Not active` when it is off · `POS card` · `Online payment` · `Online payment · Stripe checkout` |
| The window | Title `Posting account`, the posting under it. Field `Account ({Kind})`; for a way of being paid `Money account`, offering the money accounts Payment settings offers. `The new account takes the postings made from now on. Earlier postings keep their account.` Footer `Cancel` · `Save`, which names its gap: `Save: pick the account` · `Save: pick another account` |
| Changes | Heading `Changes`. Columns `When` · `Posting` · `From` (`No account yet` when there was none) · `To`. Empty `No posting account has been changed yet.` |
| Refusals (the database's) | `Only Finance changes the posting accounts.` · `This posting account is kept by the system and is changed in Chart of accounts.` · `This posting has no account yet.` · `This is not a posting the system makes.` · `Choose the account for each add-on.` · `Account {code} is not in the chart.` · `Account {code} {name} is retired.` · `Account {code} {name} is a group heading. Pick an account under it.` · `Account {code} {name} is kept by its own documents and cannot be picked here.` · `Account {code} {name} is not an income account.` · `Account {code} {name} is not an expense account.` · `Account {code} {name} is not a liability account.` (0675) · `Someone else changed this posting after you opened it. Open it again to see their change.` · `A recorded change to a posting account cannot be altered.` · a way of being paid (0658): `This is not a way of being paid that Payment settings knows.` · `Account {code} is not a bank, cash or card account in use. Choose one in use.` |

### PROPOSAL — PENDING CHEW · Item groups (0659)

Chew approved item groups and their starting accounts (MASTER §0 "Item groups", 「1 可以 2 可以 3 开新的，cost of service」) and the build (「可以，直接做」, 2026-10-08); the words below are proposed with them.

| Where | Words |
|---|---|
| Finance Settings | Tab `Item groups` |
| The list | Columns `Item group` · `Purchase` · `Sales` · `Sales return` · `Purchase return` · `Products` · `Status` (`Active` · `Not active`). An empty account reads `No account yet`, in red. Toolbar `Add item group` |
| The group window | Title `Item group`, the group's name under it, or `Add item group`. Fields `Name` · `Purchase account` · `Sales account` · `Sales return account` · `Purchase return account` · `Active` (a group already there). `A change applies to bills and sales from now on. Earlier ones keep their accounts.` Footer `Cancel` · `Save`, which names its gap: `Save: type the name` |
| Products | Heading `Products`. Columns `Product` · `Category` · `SKUs` · `Item group`. Empty `No product is in the catalog yet.` A row opens `Item group`, the product under it: field `Item group`, `The new item group takes the bills and sales from now on. Earlier ones keep their accounts.` Save names its gap: `Save: pick the item group` · `Save: pick another item group` |
| Sales posted to the goods account | Shown only when there are some. Heading `Sales posted to the goods account`. `Their item group had no sales account, or the product is not in the catalog. Give the group an account; a journal moves what is already posted.` Columns `Invoice` · `Order` (`#{SO}`) · `Date` · `Item group` (`Not in the catalog`) · `SKUs` · `Amount` · `Account` |
| Changes | Heading `Changes`. Columns `When` · `Item group` · `Change` · `From` · `To`. Changes `Added` · `Name` · `Active` (`Active` · `Not active`) · `Purchase account` · `Sales account` · `Sales return account` · `Purchase return account` · `Product {name}`. Empty `No item group has been changed yet.` |
| Catalog: New Model and New SKU (Chew's §1 exception) | Field `Item group`, under Category: it starts on the category's own group and follows the category until someone picks another. A guarantee has none. When the database does not set the group, its sentence shows; the product is made either way, in its category's group |
| Supplier bill | A goods line's empty account reads `The item group's account (usual)`. Confirm refusal: `These item groups have no purchase account yet: {groups}. Give them one in Finance Settings → Item groups, then confirm this bill.` |
| Refusals (the database's) | `Only Finance changes the item groups.` · `Give the item group a name.` · `Keep the name to 40 characters.` · `Another item group is already called {name}.` · `Someone else changed this item group after you opened it. Open it again to see their change.` · `An item group keeps an account once it has one. Pick another account instead.` · `New products of a catalog category start in {group}, so it stays in use.` · `{group} still has products. Move them to another item group first.` · `That item group is not in the list.` · `That product is not in the catalog.` · `{group} is not in use. Choose an item group in use.` · `Someone else moved this product after you opened it. Open it again to see their change.` · `The item group of a product already in the catalog is changed by Finance.` · `A recorded change to an item group cannot be altered.` · reused from 0657: `Account {code} is not in the chart.` · `Account {code} {name} is retired.` · `Account {code} {name} is a group heading. Pick an account under it.` · `Account {code} {name} is kept by its own documents and cannot be picked here.` · `Account {code} {name} is not an income account.` · `Account {code} {name} is not an expense account.` · reused from 0656, now also for an item group's account: `{code} {name} is an account the system posts to, so it stays.` |

### PROPOSAL — PENDING CHEW · Payment methods in two steps (0660)

Chew ruled the methods and the two steps (Finance MASTER §0 "How money is recorded", 「付款方式应该是online, cash, cheque, merchant。 我选了merchant 才会跳merchant选项」) and the build (「你直接做完先」, 2026-10-08); the words below are proposed with them.

| Where | Words |
|---|---|
| Settings → Payment → Payment methods | `Online transfer` (the method named `Bank transfer` before; order entry's word) · `Merchant · PBB` · `Merchant · GHL` · `Merchant · HLBB` · `Merchant · MBB` · `Merchant · AhaPay`. Chew wrote `Merchant - PBB`; a screen shows no dash, so ` · ` joins them |
| The first picker (`Method`) | `Online transfer` · `Cash` · `Cheque` · `Merchant` |
| The second picker, after `Merchant` | Label `Card machine`; empty choice `Card machine`; choices `PBB` · `GHL` · `HLBB` · `MBB` · `AhaPay` |
| A machine payment | Reference `Approval code` · proof `Card terminal receipt` (the §16 card words) |
| Order entry (Sales Portal settings) | `Online transfer` (`FPX / DuitNow`) · `Cash` (`Paid in store`) · `Cheque` · `Merchant` (`Card machine`); Merchant asks `Card machine` with the five choices |
| Refusal (the database's) | Reused: `a card payment needs its approval code` |

### PROPOSAL — PENDING CHEW · Commission rates with start dates (0661)

Chew and management confirmed the rates rules (Finance MASTER §3.2 "Dealer commission rules", 2026-10-05 to 2026-10-07) and the build (「可以，从第1步开始做」, 2026-10-08); the words below are proposed with them.

| Where | Words |
|---|---|
| Reports → Dealer commission | The switch keeps `Commission rates` |
| The list | Groups `Standard rate` · `Dealer rates` · `Product rates` · `Promotion items` · `Kinds of product`; an empty group reads `No dealer has its own rate` · `No product has its own rate` · `No promotion item`. Columns `Applies to` (`Every product`, a dealer, a product, a kind: `Mattress` · `Bedframe` · `Sofa` · `Accessory`) · `Rate` (`{n}%` · `{n} points off` · `Not a promotion item` · `Earns commission` · `Earns nothing`) · `From` (`From the start` or the day) · `Status` (`In use` · `Replaced` · `Starts later`) · `Memo` (`No memo`) · `Added` (`{day} · {who}`). Footer `{n} of {m} rows · An order takes the rates in force on its order day.` Toolbar `Add a rate` |
| The add window | Title `Add a rate`. Fields `For` (`Standard rate` · `A dealer's rate` · `A product's rate` · `A promotion item` · `A kind of product`) · `Dealer` · `Product` (`{product} · {kind}`) · `Kind of product` · `Commission` · `Rate (%)` · `Promotion` (`Promotion item` · `Not a promotion item`) · `Points off` · `Starts on` · `Memo`, hint `The rule it comes from, like the memo's name and date.` A picker reads `Choose`. `Orders placed from this day take it. Earlier orders keep what they had.` Save names its gap: `Save: pick what the rate is for` · `Save: pick the dealer` · `Save: pick the product` · `Save: pick the kind of product` · `Save: type the rate` · `Save: type the points off` · `Save: pick the day it starts` |
| A row's window | Title `Commission rate`, what it applies to under it. `Rate:` · `From:` · `Status:` · `Memo:` · `Added:`. A row from a day: `Removing it gives the orders from {day} the one before it.`, footer `Cancel` · `Remove`. A row from the start: `A rate from the start stays. Add a new one from a day instead.`, footer `Close` |
| First rows' memos | `The rate before rates had a start date` · `Sofas earn commission (Chew 2026-10-06)` · `Accessories earn commission (Chew 2026-10-05, management 2026-10-07)` |
| Refusals (the database's) | `Only Finance changes the commission rates.` · `Only Finance sees the commission rates.` · `Choose what the rate is for.` · `Choose the day the rate starts.` · `Keep the memo to 200 characters.` · `Choose a dealer.` · `Choose a product that earns commission.` · `Choose a kind of product.` · `The rate is a percentage from 0 to 100, with at most two decimals.` · `Say whether this kind of product earns commission.` · `Say whether the product is a promotion item.` · `Type the points a promotion item takes off, more than 0 and at most 100.` · `There is already one for this from {day}. Remove it first.` · `That rate is not on the list.` · `A rate from the start stays. Add a new one from a day instead.` |

### PROPOSAL — PENDING CHEW · Dealer commission by order (step 2, 0662)

Chew and management confirmed the calculation (Finance MASTER §3.2) and Chew the build (「可以，开始做第2步」, 2026-10-08); the words below are proposed with them.

| Where | Words |
|---|---|
| The switch | `By order` joins the switch (the whole switch: step 3 below) |
| By dealer | `Commission on collected` becomes `Commission this month`; a totals row under the money columns |
| By order | Groups `New orders this month` · `Balances this month` · `Cancelled this month` · `Taken back this month` · `Still waiting for money`. Columns `SO` · `Dealer` · `Customer` (`Customer not recorded`) · `Order day` (`Day not recorded`) · `Order total` · `Commission in full` · `Paid by month end` · `Commission this month` · `Still to earn` · `Note` (`Commission taken back` · `Cancelled` · `Earns nothing` · `Paid in full` · `Under half paid` · `Waiting for the balance`). Footer `{n} of {m} orders · What earns nothing is paid first. Nothing is earned before half the order is paid.` |
| An order's window | Title `SO-{n}`, `{customer} · {dealer}` under it. `Order day:` · `Order total:` · `Earns nothing, paid first:` · `Earns commission:` · `Commission in full:` · `Half paid on:` (`Not yet`) · `Paid by the end of {month}:` · `Commission by the end of {month}:` · `Commission this month:` · `Still to earn:` · `Cancelled on:` · `Commission taken back on:`. A cancelled order: `What it earned on money Carres kept stays. Taking it back counts in the month you do it.` or `Keeping it gives the commission back in the month you do it.`; footer `Cancel` · `Take commission back` or `Keep commission`. Any other order: `Close` |
| Refusals (the database's) | `Only Finance takes commission back.` · `Say whether to take the commission back.` · `That dealer order is not on the list.` · `Only a cancelled order's commission is taken back.` |

### PROPOSAL — PENDING CHEW · Dealer statement and the store's own commission (step 3, 0664)

Chew and management ruled the statement and the dealer's own view (Finance MASTER §3.2 "Dealer statement", D3) and Chew the build (「可以，开始做第3步」, 「直接做完」, 2026-10-09); the words below are proposed with them.

| Where | Words |
|---|---|
| The switch | `By dealer` · `By order` · `Statement` · `Commission rates` · `Renovation quotas` |
| Statement | Toolbar `Dealer` (`Choose`); no dealer yet: `Choose a dealer` · `Its statement shows what Carres owes it and what was paid.` Columns `Date` · `Description` (`Commission {month}` · `Commission {month} so far` · `Renovation rebate {month}` · `Payment {voucher no}`) · `Due` · `Commission` · `Paid` · `Balance`; a totals row. Footer `Owed to {dealer} now RM {n} · Due {day} RM {n} · Commission still to come RM {n}` (no `Due` part when nothing is owed; `Loading` while it reads). Toolbar `Add a payment` |
| The add window | Title `Add a payment`, the dealer under it. Field `Payment voucher` (`Choose`, `Loading`; each `{voucher no} · {day} · {payee} · RM {n}`); none: `No paid direct payment voucher is waiting. Pay the dealer with a payment voucher first.` Note `A paid direct payment voucher counts as a payment to {dealer} on its statement.` Save names its gap: `Save: pick the payment voucher`; footer `Cancel` · `Save` |
| A payment's window | Title `Payment {voucher no}`. `Paid on:` · `Amount:` · `Taking it off leaves the payment voucher as it is; only this statement stops counting it.`; footer `Cancel` · `Take off this statement` |
| POS top bar, the store owner only | `Commission` |
| The store's Commission page | The dealer's name over the title `Commission`; `Back`. Cards `Owed to you now` (`Due {day}` and the amount, when something is owed; `Each month's commission is paid on the 15th of the month after.`) · `Commission still to come` (`Earned as your customers pay. Nothing is earned before half the order is paid.`). `Statement` (`Pick a month to see its orders`) with the statement's columns; none: `No commission yet.` `Orders · {month}` (`{n} orders`), columns `SO` · `Customer` · `Order total` · `Commission this month` · `Still to earn` · `Note` (the By order notes); none: `No order in {month}.` While it reads `Loading`; when it cannot: `Your commission could not be opened.` · `Try again` |
| Refusals (the database's) | `Only Finance records payments to a dealer.` · `That dealer is not on the list.` · `That payment voucher is not on the list.` · `Only a paid direct payment voucher counts as a payment to a dealer.` · `Payment voucher {no} is already a payment to another dealer.` · `That payment is not on the statement.` · `A dealer sees only its own statement.` · `Only Finance and the dealer see this statement.` |

### PROPOSAL — PENDING CHEW · KPI allowance and the rebate's total (step 4a, 0665)

Chew and management ruled the KPI allowance and the rebate's rules (Finance MASTER §3.2, the final-check rules 7.2–7.4 and 8.1–8.4) and Chew the build (「可以，开始做第4步」, 2026-10-09); the words below are proposed with them.

| Where | Words |
|---|---|
| The switch | `By dealer` · `By order` · `Statement` · `Commission rates` · `Renovation quotas` · `KPI allowance` |
| By dealer | Columns `Guarantees this month` · `KPI allowance this month` (`Not set up` with no rule); `Quota left` reads `No limit yet` while the total is empty. Footer `{n} of {m} rows · Commission is earned only on money collected. The rebate and the KPI allowance are the dealer's whole, whatever showroom is picked.` |
| Renovation quotas | A rebate with no total reads `No limit yet`; the form's `Quota (RM)` hint `Leave it empty to fill in later. Until then there is no limit.` |
| KPI allowance | Columns `From` · `Per guarantee` · `Tier bonus` (`{n} guarantees RM {n}` joined by ` · `; `No tier bonus`) · `Count starts again` (`Each month` · `Each year`) · `Guarantee` (`Product not available`) · `Status` (`In use` · `Replaced` · `Starts later`) · `Memo` (`No memo`) · `Added`. Footer `{n} of {m} rows · Each guarantee counts on its order's day. The highest tier reached pays its bonus.` Toolbar `Add a KPI allowance` |
| The add window | Title `Add a KPI allowance`. Fields `Guarantee` (`Choose`) · `Per guarantee (RM)` · `Tier bonus: the highest tier reached pays its bonus. Tiers do not add up.` with `From guarantees` · `Bonus (RM)` · `Remove tier {n}` · `Add a tier` · `Count starts again` (`Each month` · `Each year`) · `Starts on` · `Memo` (hint `The rule it comes from, like the memo's name and date.`). `Guarantees sold from this day count under it. Each order counts on its own day; a cancelled order's do not count.` Save names its gap: `Save: pick the guarantee` · `Save: type the amount per guarantee` · `Save: complete each tier` · `Save: pick the day it starts` |
| A rule's window | Title `KPI allowance`, the guarantee under it. `Per guarantee:` · `Tier bonus:` · `Count starts again:` · `From:` · `Status:` · `Memo:` · `Added:` · `Removing it gives the months from {day} the allowance before it, if there is one.`; footer `Cancel` · `Remove` |
| Statement and the store's page | `KPI allowance {month}`; every line of the month in progress reads `… so far` (`Renovation rebate {month} so far` too) |
| Refusals (the database's) | `Only Finance changes the KPI allowance.` · `Only Finance sees the KPI allowance.` · `Choose the day it starts.` · `Choose the guarantee the allowance counts.` · `Type the amount per guarantee in ringgit and sen, like 10.00.` · `Choose whether the count starts again each month or each year.` · `Keep the memo to 200 characters.` · `The tiers are not readable.` · `A tier starts at a whole number of guarantees, 1 or more.` · `Type a tier's bonus in ringgit and sen, like 100.00.` · `Two tiers start at {n} guarantees.` · `There is already a KPI allowance from {day}. Remove it first.` · `That KPI allowance is not on the list.` |
| Refusals (the API's) | `Type the amount in ringgit and sen, like 10.00.` · `Choose the day it starts.` · `That KPI allowance is not on the list.` |

### PROPOSAL — PENDING CHEW · Closing a month (step 4b, 0666)

Chew and management ruled the month end (Finance MASTER §3.2, the final-check rules 2.7, 6.4, 9.1 and 9.2), Chew the accrual accounts (2026-10-06, 2026-10-09) and the draft with no bank (「到时我才manual set」, 2026-10-09); the words below are proposed with them.

| Where | Words |
|---|---|
| By dealer, a closed month | Footer `{n} of {m} rows · {Month YYYY} closed on {day}: these are the amounts charged. A later change lands in the month still open.` |
| Payment vouchers, a draft with no bank | `Paid From` and the voucher's `Paid from` read `Not chosen yet`. History `Raised by the month close`, with no name |
| The draft the month close raises | Payee: the dealer's name. Narration and history note `Dealer commission {Month YYYY}`. Lines `Commission {Month YYYY}` · `Renovation rebate {Month YYYY}` · `KPI allowance {Month YYYY}` |
| The ledger | Source `Dealer commission`, document `DC-{YYYY-MM}`, narration `Dealer commission {Month YYYY}`; each line `{Commission · Renovation rebate · KPI allowance} {Month YYYY} · {dealer}` |
| Refusals (the database's, met only by the daily run) | `Choose the month to close.` · `{Month YYYY} cannot close: close {Month YYYY} first.` · `{Month YYYY} cannot close: no month is due to close.` · `The figures to keep are not readable.` · `Only dealers earn dealer commission.` |

**SO compact file preview — owner approved 2026-10-04:** `Sales order PDF · {actual SO number}` · `Download` · accessible name/tooltip `Close PDF` for the file × and `Close order` for the dark order Header ×. File close returns to Info; order close returns to the Register.

### Receiving and shared Calendar — owner-approved target, 2026-10-04

These words are approved target copy, not deployment evidence. Purchasing MASTER §9.4 owns
Receiving placement; UI MASTER owns Calendar. No posting/permission change is implied.

| Surface | Approved words | Meaning |
|---|---|---|
| Receiving left-rail views | `GRN Records` · `Receiving Differences` | Formal receipts; source-linked discrepancy view, not a second Work queue |
| Shared list toolbar | `Search` · `Table` · `Cards` · `Page tools` · `Columns` | Reuse shared controls and existing action availability |
| Right Working Panel sections | `Receipt details` · `Items & quantities` · `Evidence` · `Related records` · `History` | Receiving-owned facts and permitted actions |
| Shared Calendar | `All modules` · `Filter by module` · `Filter by location` | Authorised implemented dated events; one owner/event/count; no duplicate Receiving arrival |

### Shared register export failure

`The list could not be exported. Try again.` — A failed full-population read or file render produces no partial export. Retry remains the same Export action. Technical error details never replace this operator sentence.

## Personal Appearance · owner instruction 11 Oct 2026 · v12

| Situation | Exact words | Source |
|---|---|---|
| Personal Settings destination | Personal · Appearance | 01 §9 |
| Section label | THEME | v12 Shell |
| Theme groups, in this order | Cool · Calm and crisp · Blue is the default · Brand · Carres orange · Warm · Soft and homely | v12 Shell |
| Theme choices | Cool Slate · Blue · Teal · Violet · Carres · Warm Honey · Olive · Rose · Latte; Blue carries the label `Default` | v12 Shell |
| Personal scope explanation | Choose how your portal looks. This changes only your profile. | Implementation explanatory copy |
| Fixed explanation under the card | Theme changes only the selection colour. | UI MASTER, Values and measurements §§9/3 (former 01); keyboard focus is fixed, never a theme preference |
| Save / result / failure | Save changes · Saved · Could not save. Try again. | Existing save/retry grammar |

## Settings → Personal → Lunch time · owner order 9 Oct 2026 (Settings List OFF-04 · WS-04; migration 0677) · BUILT ON BRANCH, NOT DEPLOYED

Each person's own lunch start; the activity check skips that lunch. Times print as `1:00 PM to 2:00 PM`; no dash.

| Situation | Exact words | Source |
|---|---|---|
| Settings row / page title | Personal · Lunch time | Owner order 9 Oct 2026 ("personal lunch setting") |
| Personal scope explanation | Choose when your one hour lunch starts. This changes only your profile. | Personal Appearance grammar |
| Rows | Lunch starts · Your lunch · Afternoon check | OFF-04 · WS-04 |
| Choices | `{time}` every quarter hour; the Office one reads `{time} · Office lunch` (choosing it follows the Office lunch) | OFF-04 default and shift |
| Range note | `You can start lunch from {earliest} to {latest}.` | OFF-04 actual start 12:00 to 14:00 at the defaults |
| Values | `{start} to {end}` · `{afternoon check time}` | the database's one window arithmetic |
| Lunch rule note | Your work stays with you during lunch. The afternoon check waits until after your lunch. | WS-04 "no task transfer solely for lunch" |
| Saved start no longer allowed | Your saved lunch time no longer fits the Office lunch. The Office lunch applies until you choose again. | Office change after a personal choice |
| Refusal / failure / read | `Choose a time from {earliest} to {latest}.` · Could not save. Try again. · Lunch time could not be loaded. · Try again | Existing save/retry grammar |
| Not a staff member | Only a staff member can set a lunch time. | Shared logins record no lunch |
| Staff & Duties check time bounds | `Morning check from {Office start} to {last minute before the Office lunch}. Afternoon check from {first minute after the Office lunch} to {last minute before Office end}. A person's afternoon check moves with their own lunch.` | WS-02 · WS-03 bounds follow Settings → Office (0677) |

## Settings → Address lists · Weisiang's decision (Mr Lim, WhatsApp 2026-10-22; Jess was not part of this decision) · migration 0722 · BUILT ON BRANCH, NOT APPLIED

Office staff add, rename or hide a State, City or Postcode on top of the national list, the Houzs SO Maintenance way. Names print joined by ` · `; no dash.

| Situation | Exact words | Source |
|---|---|---|
| Settings menu group / row and page title | Sales Orders · Address lists | Weisiang 2026-10-22 |
| List section | List changes (`Every address picker offers the national list with these changes on top. Orders already saved keep the names they recorded.`) · empty `No list changes yet. The pickers offer the national list.` | 0722 |
| One change | row name `{State} · {City} · {Postcode}` (missing parts left out) · value `Added` · `Renamed to {name}` · `Hidden` · button `Remove` | 0722 |
| Form section | Change a name (`Leave City and Postcode empty to change a State. Leave Postcode empty to change a City. Use the names as the pickers show them.`) · State · City (optional) · Postcode (optional) · Change: `Add` · `Rename` · `Hide` · New name · Save change | 0722 |
| Form gaps | `State is required` · `City is required for a postcode` · `A postcode is 5 digits` · `A postcode cannot be renamed. Hide it and add the new one` · `New name is required` | 0722 checks |
| Saved toast / change record | `Address lists saved` · change record title `Address lists`, fields State · City · Postcode · Renamed to · Hidden, values `Yes` · `No` | Shared Settings words |

## Settings → Company · Office · Settings editors · owner 9 Oct 2026 (Carres Settings List COM · OFF · TEAM-02) · DEPLOYED 10 Oct 2026 (#1996); confirmed Settings design (rows with one explanation, change record as a disclosure) DEPLOYED 12 Oct 2026 (#2013); signed-in reader walk done 12 Oct 2026, editor save walk owed

| Situation | Exact words | Source |
|---|---|---|
| Settings menu groups / rows | Company · Company · Office · Office · Team and access · Settings editors | Settings List display categories |
| Company sections | Legal company (`Every printed document reads these details.`) · Customer support (`The one contact customers see. Staff who act are still recorded by name.`) | COM-01 · COM-02 |
| Company rows, in order | Legal company name · Former company name · SSM registration number · Registered address line 1 · Registered address line 2 · Registered address line 3 · Postcode · City · Country · Company telephone · Company email · Printed address · Customer support name · Customer support telephone · Customer support WhatsApp · Customer support email | Settings List Company field breakdown |
| Office sections | Office working days and hours (`Every Office deadline counts these days. Saturday on-call is set in Staff & Duties and does not make Saturday an Office working day.`) · Office public holidays (`Office deadlines skip these days. Warehouse keeps its own holidays.`) | OFF-01..05 · Saturday on-call boundary |
| Office rows | Office working days · Office hours · Flexi allowance · Lunch · Lunch may move by · Holiday region · Year · List in force; editing: Office opens · Office closes · Flexi allowance (minutes) · Lunch starts · Lunch ends · Lunch may move by (minutes) · Date · Holiday name · Add holiday · Remove | OFF-01..05 |
| Office row explanations (one grey line under the setting's name, 01 §6 · 03 §7; shown in view and while editing) | Office hours / Office opens: `The normal office day, before flexi.` · Flexi allowance: `Staff may start and finish this much earlier or later.` · Lunch / Lunch starts: `Lunch is not leave. Work stays with the person.` · Lunch may move by: `Each person may start lunch this much earlier or later.` · Holiday region: `Office public holidays follow this region.` · Office working days has none: the section's own line already explains it | Settings List OFF-02 · OFF-03 · OFF-04 · OFF-05 purposes; owner instruction 12 Oct 2026 (implement the confirmed Settings design, starting with Office) |
| Office values | `Monday to Friday` · `9:00 AM to 6:00 PM` · `1 hour` · `None` · `Recorded in Settings` · `Built-in list. Not yet checked for Kuala Lumpur. Record this year to replace it.` · `No holidays recorded for this year.` | OFF-05: no Kuala Lumpur date invented |
| Office review notes | `Deadlines from now on count the new days. Dates already recorded do not move.` · `An empty list returns this year to the built-in list.` | 01 §6 timing changes never silently rewrite |
| Shared Settings words | Edit · Review changes · `Review changes: {gap}` · Save changes · Back · Cancel · Reason (optional) · Changes · `No changes recorded yet.` · `Not set` · `Staff identity not recorded`. `Changes` is a disclosure under the page: closed it shows the word and the number of changes recorded (no number when there is none); it opens on request | Existing Settings grammar; 01 §6 (history belongs in a disclosure) |
| Read-only / not installed | `You can read these settings. Only the owner and the people named in Settings editors can change them.` · `These settings are not saved in the system yet. The values below are the confirmed defaults.` · `These settings could not be loaded. Try again.` · `Someone else saved these settings. Reload to see them.` | TEAM-02 · GLOBAL OWNER LAW (no hard-coded person name) |
| Settings editors | Who may change each section (`The owner may change every section. A person named here may change that section's settings only. It gives no approval, no Duty and no money rights.`) · `{name} · owner` · Add person · Person · Remove · `named by {name} · {date}` · `removed by {name} on {date}` · `Name not recorded` · `You can read this page. Only the owner names Settings editors.` | TEAM-02 |
| Saved toasts | `Company settings saved` · `Office settings saved` · `Office public holidays {year} saved` · `{Section} editor added` · `{name} no longer edits {Section}` | Existing save grammar |

## Stored deadline settings words · 9 Oct 2026 (BUILT ON BRANCH `build/settings-completion`; 0672 · 0673 · 0678 not applied)

The words the screens print where a deadline now reads its stored setting (Settings List PAY-04 ·
DEL-04 · DEL-05 · OFF-01/05, owner confirmed 9 Oct 2026). No dash is used as a separator.

| Surface | Exact words | Meaning |
|---|---|---|
| Settings → Payments → Collection timing | sub-heading `Outstation delivery` · note `A delivery whose logistics company is not the Klang Valley default.` · the two existing lines `Start asking the customer to pay` · `Payment must be complete`, each `{n} working days before Scheduled delivery` (`1 working day before Scheduled delivery`) | PAY-04 outstation pair (deadline 3, ask 4 at the default) |
| Collection timing form fields | `Outstation: start asking (working days before Scheduled delivery)` · `Outstation: payment must be complete (working days before Scheduled delivery)`; review lines `Outstation start asking: {old} → {new} working days before` · `Outstation payment must be complete: {old} → {new} working days before`; gap `asking an outstation customer must start earlier than the outstation payment deadline` | the same Edit → Review changes → Save changes flow |
| Collection timing calendar note (replaces the retired `Operation does not work on Saturday`) | `Days are counted Monday to Saturday, skipping the public holidays set in Settings, Warehouse. These dates never move for the customer. If that day is not a working day of the person responsible, they act on their working day before it: their working days in People, else the Office working days in Settings, Office.` | Payment MASTER "Two calendars, one clock": the facts count on the Delivery calendar; the action follows the responsible person's working days (Office weekdays when none are recorded). Staff working days decide only when to chase the customer; they never change the customer's payment due date or ask day. |
| Delivery Settings → Delivery Rules | card and row `Assign logistics by` · value `{n} working days before Scheduled delivery` · note `Counts Monday to Saturday, skipping the public holidays set in Settings, Warehouse, Public Holidays (the built-in Selangor list until a calendar is imported there). Uses Requested delivery until the delivery is scheduled. Assign logistics opens on the day the PO is issued.` · refusal `Choose between 1 and 30 working days.` · `Reason` | DEL-04 (default 3, range 1–30); the holidays are THE Delivery calendar's (9 Oct 2026) |
| Delivery Settings → Delivery Rules (0678) | card and row `Courier dispatch within` · value `{n} working days after Warehouse confirms the goods can be packed` (`1 working day after …`) · note `Counts the dispatching Warehouse's working days, set in Settings, Warehouse. Starts when Warehouse confirms the goods are received, checked and can be packed. This is the Warehouse's dispatch target, not a customer delivery date.` · the same refusal and `Reason` | DEL-10 (default 3, range 1–30). The dispatch workflow itself is NOT BUILT |
| Orders list → `Assign logistics` queue tooltip | `No logistics company is picked yet. Assign one as soon as the route is known, whether or not the goods are in. Late after the Assign logistics by date set in Delivery Settings, Delivery Rules` | replaces `late once the customer's date is under 3 working days away`; the late count uses the one `assignLogisticsDueIso` (opening day included) |
| People → HR person drawer → Employment (0678) | row `Working days` · checkboxes `Mon` `Tue` `Wed` `Thu` `Fri` `Sat` `Sun` · when none is ticked `Not recorded. Office working days apply.` | the person's normal working week (People/HR owns it); it moves only when that person acts on a payment, never a customer date |
| Order Route LOGISTICS node, no company yet | `Logistics not assigned` over `Assign logistics by {date}` | the one assignment deadline; printed only when the stored lead was read |
| Work action, `Assign logistics` | line two `Choose the company that carries this delivery · due {date}` | the hard-coded `3 working days before · {date}` is retired |
| Logistics card, first check | `{n} working days before · {date}` with `n` = the stored Contact lead (`Contact lead days`, DEL-05); at the default it reads the ruled `3 working days before`. `2 working days before` and `1 working day before` stay fixed (Workspace §5.9) | the contact day follows its one setting |

## Sales Invoices list words · YH 30 Oct 2026, following Houzs

Source: `apps/web/src/pages/finance/SalesInvoices.tsx`.

| Where | Words |
|---|---|
| Side menu row and page title | `Sales Invoices` |
| Columns, in order | `SI No.` · `Date` · `SO No.` · `Customer` · `Ref No.` · `Status` · `Outstanding on SO` · `Total`; hidden until chosen: `Paid on SO` · `Phone` |
| Status | `Draft` · `Submitted` · `Partially paid` · `Paid` · `Cancelled` (Paid and Partially paid read the order's money) |
| Tabs and tiles | `All` · `Sent` · `Partial` · `Paid` · `Cancelled`; `Total Invoices` · `Billed` · `Outstanding` · `Paid` |
| Quick view | `Customer` · `Invoice info` · `Line items · {n}` · `Payments` · `Open on Monitor` |
| A draft's Invoice No | `Draft, no number yet` |
| Search, summary, empty, failed | `Search SI, customer, phone, ref…` · `{n} sales invoices` · `No sales invoices yet.` · `Sales Invoices could not be loaded. Try again.` |

## Finance lists, following Houzs · Weisiang, WhatsApp 1 Nov 2026

| Where | Words |
|---|---|
| Payment Vouchers tabs | `All` · `Draft` · `Prepared` · `Checked` · `Approved` · `Advance open` · `Cancelled` |
| Payment Vouchers notice | `{n} payment requests are waiting for Finance` · `Print {n} vouchers` |
| Payment Requests tabs | `All` · `Waiting for Finance` · `Processing` · `Paid` · `Returned / withdrawn` |
| Suppliers tabs and columns | `All` · `Trade` · `Other` · `Missing TIN`; `Owed` · `Advance` · `Open bills` |
| Page headings, the same words as the sidebar row | `AP Invoices` (`/finance/bills`) · `Merchant Recon` (`/finance/card-settlement`) · `Journal Entries` (`/finance/ledger`) · `AP · Payables` (`/finance/ap-outstanding`) |
| Sales Invoices columns | `From DO` · `Source PO` (both read from the order) |
| Not Yet Billed | `Over 12 months` · `Not billed` · `Partly billed` · `Oldest`; `All ages` · `Aged 31+` · `Over 90 days`; `Delivered value` · `Already billed`; `Every delivered order is billed.` |
| Corrections | `Payment actions` · `Done by`; `Done` · `Done By` · `Sales order` · `Receipt` · `What` · `First recorded by` · `Reason`; `Allocation changed: {before} → {after}` · `Payment voided: {amount}`; `No payment was corrected or voided in this month.` |
| Payment Vouchers batch | `{n} ticked` · `Prepare {n}` · `Check {n}` · `Approve {n}`; `{done} of {total} approved`; `These did not go through and stay ticked:` |
| Customer Credit Notes columns | `Number` · `Date` · `Party` · `Reference` · `SO` · `Reason` · `Total` · `Status`; hidden until chosen: `Void reason`; `Print {n} credit notes` |

## New Sales Invoice words · Weisiang's decision (Mr Lim, WhatsApp 2026-10-22) · BUILT ON BRANCH `feat/office-new-sales-invoice` (0712 not applied)

Office staff open a Sales Invoice by hand, part invoices allowed (Houzs way). Overturns Jess's
rules in payment/MASTER.md; Jess was not part of this decision. Source: `apps/web/src/pages/finance/NewSalesInvoiceDialog.tsx` `NSI_COPY`.

| Surface | Exact words | Meaning |
|---|---|---|
| Payment Monitor toolbar button and dialog title | `New Sales Invoice` | opens the office door |
| Dialog help line | `Pick a Sales Order or Delivery Order and the goods to invoice. You can invoice part now and the rest later.` | part invoices are allowed |
| Find field and button | `SO No or DO No` · `Find` | a DO ticks the goods it carries; an SO ticks every line |
| Not found | `No Sales Order or Delivery Order has that number.` | |
| Line | `{SKU} · {price} · {n} left to invoice` · qty field `Qty` | quantity still to invoice on that line. Found by SO: every live SO line shows; a line with `0 left to invoice` shows unticked and cannot be ticked (YH Q15 option C, 2026-10-26). Found by DO: only lines with something left |
| Refusals | `Everything on this Sales Order is already invoiced.` · `This Sales Order is already on Sales Invoice {INV No}.` · `This Sales Order is cancelled.` | the door offers nothing to create |
| Add-ons | `Delivery and other charges go on this invoice.` | add-ons ride on the order's first office invoice |
| Total and buttons | `Invoice total {RM amount}` · `Cancel` · `Create Sales Invoice` | |
| Toast | `{INV No} created` | |
| API refusals | `Pick the goods to invoice.` | 422 from `POST /api/finance/invoices/office` |
| Print Invoice, order on more than one live Sales Invoice (YH 2026-10-26; `DownloadInvoiceButton.tsx` `PRINT_INVOICE_COPY`) | label `Sales Invoice to print` · placeholder `Pick a Sales Invoice` · option `{INV No} · {qty} × {SKU}, …` (no lines: `{INV No}`) · toast `Invoice {INV No} opened` | one live invoice prints at once, as before |

## Service Cases, the Houzs way — Weisiang's decision (Mr Lim, WhatsApp 2026-10-22) · BUILT 0711

Weisiang ruled "just clear Carress rules and Implement Houzs inside". Jess was not part of this
decision. These words are admitted for the Service Cases page, the case window and Settings → Service.

| Meaning | Use exactly |
|---|---|
| Close button on an open case | `Close Case` (overturns the Service MASTER "Close case (as a button)" ban) |
| Stage column, field and card filter | `Stage` |
| Toolbar switch: my team's cases | `My cases` |
| Case owner column and field | `Owner` · `Case owner` · placeholder `No owner yet` |
| Field hint when the caller may not pick | `The sales order PIC picks the case owner` |
| Owner refused (not the PIC) | `Only the sales order PIC can pick who owns this case.` |
| Owner refused (not an office person) | `Pick an active office person to own this case.` |
| Priority field and options | `Priority` · `Urgent` · `Normal` · `Low` |
| Close refused | `Close failed: {reason}` |
| Settings page and link | `Service Settings` · group `Service` |
| Settings rows | `Default case owner` · `A new case goes to this person until the sales order PIC picks the case owner.` · `Stages` · `The stages staff pick on a case. A stage that closes the case cannot be added here.` · `Case types` · `The case types staff pick on a case.` · `In use` · `New stage` · `New case type` · `Add` |
| Last closing stage, `In use` locked (YH, chat 2026-10-26) | hint `Close Case needs this stage.` · refused `Keep one stage that closes the case in use. Close Case needs it.` |
| Stage clock (0745, Houzs stage history and stage targets) | list columns `Days in stage` (`{n} days` · `{n} / {target} days`) · `In stage since`; stage card pill `{n} past target`; case header `In stage {n} days` · `In stage {n} of {target} days`; Timeline row `Moved to {stage}` · `Moved to another stage` |
| Stage target in Service Settings (0745) | placeholder `Target days` · label `Target days for {stage}` · help `Target days: how long a case should stay in the stage; a case past it shows red. A new target counts for cases that enter the stage after the change.` · refused `Only a stage has target days.` |
| Pickup and delivery-back legs (0746, Houzs pickup tracking and Delivery by) | panels `Pickup / Return` · `Delivery Back`; labels `Pickup by` · `Pickup Status` · `Scheduled Pickup Date (ETA)` · `Logistics Confirmed Date` · `Actual Pickup Date` · `Pickup PIC` · `Current Item Location` · `Delivery by` · `Delivery Date`; options `Own team` · `Supplier` · `Pending` · `Scheduled` · `Completed` · `Customer` · `Warehouse`; notes `Logistics confirmed {date}.` · `Waiting for Logistics to confirm this date.` · `Set the date you want; Logistics confirms it.` · `The supplier delivers it back.`; refused `Use a date.` |
| Cost on a case (0763, Houzs 037 cost tracking; records only, nothing posts to the ledger) | panel `Cost`; fields `Customer Amount (RM)` · `Supplier Cost (RM)` · `Supplier Invoice Ref`; line `Gross margin` with `RM {n}` or, below zero, `Loss RM {n}` (no minus sign); refused `Use an amount.` · `Use an amount of 0 or more.` |
| Archive a case off the list (0762, Houzs assr.ts:1140) | list filter `Archived`; selection actions `Archive` · `Unarchive`; after `{n} archived.` · `{n} unarchived.` · `Not changed: {case nos}.`; empty `No archived cases.` (joins the filtered empty sentence) |
| Quality Overview: time in each stage and resolution method mix (0745 + 0761, Houzs assrQuality.ts and ServiceMetrics.tsx) | headings `Time in each stage` · `Resolution Method`; rows `{n} days` · `{n} past target` · `Not recorded` (no method picked); empty `No stage change recorded in this period.` · `No case in this period.` |
| Resolution methods (0761, Houzs 065_assr_lookups) | case page label and placeholder `Resolution Method`; list column `Resolution Method`; Service Settings heading `Resolution methods` · help `How a case is resolved. Staff pick one on the case.`; seeded `Replace Unit` · `Supplier Service` · `On Site Service (Own Team)` · `On Site Service (Supplier)` · `2nd Services` |
| Service Settings lists and SLA hours (0764, Houzs 065_assr_lookups and ServiceSettings.tsx) | Service Settings headings `Priorities` · `Issue categories` · `Product categories` · `Root causes`; helps `The priorities staff pick on a case. SLA hours: the case deadline counts from the case date. Blank: 14 working days.` · `The issue categories staff pick on a case.` · `The product categories staff pick on a case.` · `Why the problem happened. Staff pick one on the case.`; input placeholder `SLA hours`, aria `SLA hours for {priority}`; new item labels `New priority` · `New issue category` · `New product category` · `New root cause`; case page labels and placeholders `Priority` · `Issue Category` · `Product Category` · `Root Cause`; seeded priorities `Low` · `Normal` · `High` · `Urgent` (high is now `High`, `Urgent` is its own priority); seeded root causes `Material defect` · `Workmanship` · `Transit damage` · `Design` · `Installation` · `Customer misuse` · `Other`; high and urgent both show `tell manager` |
| Resolution route (Houzs stages.ts resolutionRoute, ServiceCases.tsx:4150-4190) | under the case page `Resolution Method`: chip `Supplier` · `Internal` · `No route yet`; lines `Supplier flow: assign a supplier.` · `Internal handling: own team, no supplier needed.` · `Pick a method. It decides the supplier or internal path.` |
| Return rate by supplier (Houzs assr-quality.ts supplier rate) | Numbers heading `Return rate by supplier`; line `Cases against goods received, {from} to {to}.`; per row `{n}%` or `No goods received`, second line `{n} case(s) · {qty} received · {YYYY-MM}: {cases} of {received}`; `{n} case names / cases name no supplier.`; empty `No case names a supplier in this period.` |
| Cost auto-fill (Houzs ServiceCases.tsx cost suggestion) | Cost panel button `Auto-fill`, busy `Looking up…`; labels `Suggested Customer`, `Suggested Supplier`; source line `{SO-n or PO no} · qty {q} × {price}`; none found `No Sales Order line found` / `No Purchase Order line found`; no product `The case names no product. Pick the product first.`; buttons `Apply both` (busy `Applying…`), `Customer only`, `Supplier only`, `Dismiss` |
| Satisfaction survey (Houzs survey link and SurveyPublic) | Case panel `Customer Satisfaction`, field `Survey Email`; closed case `No rating yet. Send the customer a survey link:`, button `Generate Survey Link` (busy `Generating…`), `Share this link with the customer`, `Survey link copied.` or `Copy the link from the box above.`; rating `{stars} {n}/5`. Public page: `Service case {no}`, `How was your experience, {first name}?`, `Anything to add? (optional)`, `Submit feedback`, `Thank you. Your feedback has been received.`, `This survey link has expired or does not exist.`, `We could not load this survey. Please try again.`, `Pick a rating from 1 to 5.`, `This survey was already answered. Thank you.`. Email subject `How was your experience with case {no}?` |
| Lead Time profiles (Houzs ServiceLeadTimePortal) | Service Settings heading `Lead Time`; help `Target days per stage. One profile is in use: a case entering a stage takes that profile's target, and a case past it shows red. A change needs a reason and also counts for open cases already in that stage.`; Select `Profile`, option `{name} (in use)`; button `Use this profile`; per stage `Target days`, `Reason, at least 10 characters`, `Save`; `New profile, starts as a copy of the one in use`, `Add profile`; history `Changes`, line `{date} · {profile} · {stage}: {before or no target} to {after} days · {reason}`; refusals `Give a reason of at least 10 characters.`, `A profile with this name already exists.`; Stages help ends `Target days per stage are set under Lead Time.`; seeds `Normal` (`Default operating conditions.`), `Peak` (`Hari Raya, CNY, year end, monsoon.`) |
| Service jobs on Delivery Planning (Houzs assr-board-scope) | Board row `SO No` cell `{case no} · Pickup` or `{case no} · Service`; status `Waiting for a date` or `Scheduled`; form title `Job date · {case no} · {Pickup or Service}`, field `Job date`, line `Service asked for {date}. The date you save shows on the case as Logistics Confirmed Date.`; refusal `Service case not found` |
| Pickup PIC dropdown (Houzs PickupTrackingFields) | Select `Pickup PIC`, placeholder `Pickup PIC`; options are the case supplier as `{name} (Supplier)`, then active drivers by name; a PIC typed earlier shows as typed |
| Sub-statuses inside a stage (0760, Houzs assr-sub-statuses) | case page label and placeholder `Sub-status`; Service Settings heading `Sub-statuses in {stage}` · help `A case entering this stage starts on the first sub-status in use; staff switch it on the case.` · field `New sub-status`; refused `Pick the stage this sub-status sits in.` · `This sub-status belongs to another stage.` |

### Report a problem to IT (removed)

Removed from the side menu bottom on 14 Nov 2026 (owner): it duplicated the `IT Support` row in the SYSTEM group, which opens Houzs's IT Support page. The help menu on Carres pages still links to IT Support.
