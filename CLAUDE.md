# CARRES PORTAL — PROJECT CONSTITUTION

**Current UI handoff ·30Oct2026:** the ONE `docs/ui/MASTER.md` contains the reconciled `Sales Order (30).zip` kit, including its shared Shell,40px table headers,8px surfaces,6px small controls, proportional table fit,2:1 record/PDF card and shared Send task contract. Fetch `origin/main` and read its current template/reconciliation before every UI chat; older Desktop drafts and the24Oct Spec are superseded for these roles. Preserve all uncommitted work. This is rule publication only, not whole-ERP implementation proof. Subsequent frontend chats reuse the same Shell/components; IT retains backend/database/API ownership, and Jess's agents may change `apps/api/src`, `supabase/migrations` and `packages/shared/src` only in a **Draft PR** (owner workflow, 23 Dec 2026): she checks the web part on its preview (no PR preview deploys the API, so YH checks backend parts), then YH reviews it, builds on top and merges it. Her agents never mark a PR ready, never merge, and never apply a migration (`docs/ENGINEERING.md` §5). Do not create a second kit.

> **This file is not a development guide. It is the constitution.** It holds only what EVERY
> chat must know. It is loaded automatically into every session, so it is the one thing nobody
> can skip — and that is why it stays short. **200–300 lines. If it grows past that, something
> in it is not constitutional and belongs in a module MASTER.**
>
> **BUILD starts with this file and ONE module MASTER.** ERP/module Plan/Design instead follows
> the §4 **ERP PLAN CHAT START PROTOCOL** authority chain before proposing or asking.

---

**Preserved older checkouts:** fetch `origin/main` before UI work and read `git show origin/main:docs/ui/MASTER.md` if the local checkout still contains older UI drafts. Preserve uncommitted work; the current main MASTER is the authority, not an older local specimen or chat memory. PR #2087 published the consolidated baseline; publication alone does not prove runtime adoption.

## Shared Blueprint reading entry — Claude, Codex and ChatGPT

Use the current repository files, not a remembered chat answer or frozen restart copy.
Before ERP work, read `docs/ERP-ARCHITECTURE.md`, the owning `docs/<module>/MASTER.md`,
and the relevant upstream/downstream authority. `Carres Settings List.md` is the single
Settings inventory; `Carres-Business-Blueprint-RESTART-2026-10-07/26-BLUEPRINT-AUDIT-BACKLOG.md`
is the existing completion/gap audit, not another business authority.

Independent checkouts must fetch `origin/main` and compare their governing files before
continuing; preserve local work and reconcile newer authority instead of overwriting it.
A chat can read current remote authority with `git show origin/main:<path>` without changing
its application branch. Claude and Codex follow this same entry. ChatGPT needs repository
access or the current supplied files; chat memory alone is not repository access.
Document publication does not turn proposals into approved law, authorise application builds,
or prove production implementation. Keep FACT, PROPOSAL, APPROVED, BUILT and VERIFIED separate.

**Design / IT ownership — owner 22 Oct 2026:** read UI MASTER **How design and IT work**.
Design/specification and IT Houzs reuse/integration proceed in parallel; IT owns backend testing.
Design reviews the integrated UI without duplicating backend tests. Keep existing release and
SQL approval gates; record each verification state separately in the existing module authority.


## 1 · Mission

Carres sells furniture. This portal runs the business end to end — a customer order is taken,
the goods are bought from a factory, they arrive, they are delivered, the money is collected.
Nine roles use it. **Jess is the boss and has no coding background.**

**The operator is the design target.** Low English, low computer literacy, switching between
states all day. The portal must lead a new hire step by step: *what to do today*, with the
number, the party and the date already worked out, and one obvious button.

---

**Owner15Oct2026 · one physical UI/UX MASTER:** `docs/ui/MASTER.md` alone contains the values/measurements, component contracts, UX and page compositions. Former 01/02/03 rule bodies have moved into its named parts; old paths redirect only. Any later reference in this constitution to01/02/03 means those parts of the same MASTER. Never recreate their old independent rule bodies. Preserve conforming parts; fix specific deviations through the shared component. Owner delegated common engineering defaults to be set once, then visually corrected in this same MASTER. Business law and explicit approved design remain binding.

**Mandatory UI cold-start:** before any listing/UI proposal or build, read `docs/ui/MASTER.md`
**§0 Current kit index first** (one current source per thing on screen; anything not listed is not a
pattern to copy), then §0.1–§0.3 (page anatomy, shared module page flow, every-new-chat procedure),
§6.0 and the section for the part being built, the values/component/pattern parts of that same MASTER, the owning
module listing section and COPY entries. Module cards use the kit `CompactModuleCard` (§4.3), never a
copy of its reference HTML. Reuse the kit and complete the §2.2 full-page checks before delivery.
Approved goods/Ready Stock flows: Purchasing §9.1 SO Batch and §9.2 Manual Purchase (Jess
2026-09-18, both BUILT 2026-09-18 — the authenticated production walk is owed for both, and
Manual Purchase's migrations 0545–0547 + 0549 are APPLIED 2026-09-20 and only the authenticated walk
is owed); preserve their distinct approval and allocation rules.
Manual Purchase INHERITS the four §6.8 engine capabilities and §6.10's group-local header engine;
neither page grows a second set and no page writes a local copy of either.
GRN document review: Purchasing §9.4 owns the approved/not-built composition and quantity
example; COPY distinguishes accepted Received Qty from Physical arrived Qty.
Use the current main versions; open PRs and mockups are not a second authority. Resolve older PR
text against these rules before merging. Never ask Jess to repeat already recorded UI decisions.

## 2 · Design philosophy

**Law order: Business Rules → Information Architecture → Design System → Implementation.**
On a conflict, Business wins.

- **The current page is Version N, never automatically final.** Studying it, finding it wrong
  and proposing better is your DUTY. Building before approval is the only thing forbidden.
- **Current kit adoption — owner 12 Oct 2026 · supplied 12 Oct, 5:35 PM:** the `design_handoff_sales_order_ui_kit` folder of 12 Oct 5:35 PM is the shared visual target, consolidated into the existing 01/02/03 and UI MASTER. **Every kit the owner hands over replaces the kit** (owner 12 Oct 2026: "I only want one version"): update 01/02/03, UI MASTER, `docs/ui/carres-tokens.css` and the specimen together, and delete whatever the new kit contradicts. Runtime migration and complete-page verification are still owed for most pages, so much of the running app still draws the previous kit; say which parts follow the kit instead of implying it. Imported HTML under `docs/ui-reference/sales-order-design/` is a specimen only, shown with TEST customer details. Where the package conflicts with COPY-STANDARD or a module MASTER its value is PROPOSAL / NOT LAW (01 §10). Do not import its mock business rules or clone its page CSS.
- **Token VALUES are locked** — spacing, colour, typography, icons live in
  the values part of `docs/ui/MASTER.md` and are not design opinions. **Composition is yours.**
- **A component that does not exist: STOP and ask for it to join the kit.** Never draw one
  inline "just this once".
- **THE ONE KIT LAW — owner ruling 2026-09-27 (Jess: "every page must follow · delete the old UI
  kit, update the new · chats don't read and create new").** There is ONE UI kit:
  `docs/ui/MASTER.md` alone, including its values, components, page patterns and §6.0. Every page, every module, every chat follows it; a page that differs
  is a defect, never a "page style". Before ANY UI proposal, mock or build, read §6.0 and the
  tokens — a chat that has not read them may not draw. Never create a new component, colour, type
  size, word, rail, table or guide document; when a kit gap is real, admit the thing to the kit
  (with its `/ui` example) and every page gets it. When an old rule is found, DELETE it and update
  the kit in the same change — never leave two versions. The old kit files are gone
  (`UI-KIT-NEW-CHAT`, `archive/UI-KIT-*`, the `carres-design` skill, the old `ui-reference/` mocks);
  do not recreate them. `docs/ui-reference/` holds the current Sales Order visual specimen plus compact-card behaviour evidence, and `components/retired-components.test.ts` blocks new use of
  the retired `Btn`, `Field` and `PageHeader`. Portal-wide standards ruled the same day: **an empty table cell shows "—" as Houzs does; an empty fact on a record page reads `Not provided` (owner 21 Dec 2026; replaces the old no-dash rule)** ·
  **card titles use current 01 typography and ink** · **table separators follow current 01** · **contextual Summary/Tasks and module views follow current 03/UI MASTER; do not revive the superseded SO rail composition** · **header filter icons on hover only**.
- **Content decides column width**, never the table width. **Expand has exactly one job.**
  **An inline second line is the only exception.**
- **Copy the POWER of the tools the team already uses, never their ASSUMPTIONS.** AutoCount's
  sortable headers, per-column filters and footer totals: yes. Its 17 accounting columns,
  ownerless 1,700-row lists and windows-inside-windows: never.
- **A feature is wired only if it makes the operator finish faster today.** "The kit has it" is
  not an answer. Three fewer clicks, five fewer documents opened, one fewer exception missed.
- **A word that is not in `docs/COPY-STANDARD.md` may not appear on screen.** Stop and ask.
- **Any listing — read first:** [UI MASTER §6.0 Listing Template](docs/ui/MASTER.md) (one page), then the
  module MASTER's column order. The Sales Orders Register is the reference page.
- **Purchasing UI cold start:** read [the shared Purchasing UI dictionary](docs/COPY-STANDARD.md#purchasing-ui-dictionary)
  and the exact column order in `docs/purchasing/MASTER.md` §9.1–§9.4 before changing those lists.
  Use the same fact names across pages; do not revive labels from old chats or improvise column order.

---

## 3 · The five documentation laws

**Rules exist to build a better product.** If following one produces a worse product, STOP —
study, measure, challenge, then improve the rule. A better product beats an older rule; better
evidence beats older documentation.

### Law 1 · One Project Constitution, one MASTER per module
`CLAUDE.md` + `docs/<module>/MASTER.md`. BUILD starts with those two files; Plan/Design reads the
governing chain required by the §4 start protocol. This does not license indiscriminate document
loading. Old queues and checkpoints live in `docs/archive/` — **no chat reads them as authority.**

### ERP AUTHORITY MAP — canonical handoff, 2026-08-14

This table is the cold-start directory, not a second copy of module law. `APPROVED` or `LOCKED`
does not claim the target is built. `BUILD` means approved law plus committed implementation that
still requires delivery/production proof. A proposal never becomes authority through this table.

| Module / responsibility | Canonical current authority | State | Resume execution at |
|---|---|---|---|
| Catalog | No module MASTER yet; boundary in `docs/ERP-ARCHITECTURE.md` | **PROPOSAL / authority gap** | PLAN a complete Catalog Blueprint; do not infer rules from other modules |
| Sales Orders / Customer Order | `docs/orders/MASTER.md` | **LOCKED business law · consolidated Blueprint 2026-10-01 PLAN COMPLETE; implementation partial** | §0.0 approved handoff scopes and acceptance boundaries; #1834 scoped amendment implementation is for review, not deployment proof; preserve verified register/object truth |
| Purchasing / Purchase Orders | `docs/purchasing/MASTER.md` | **APPROVED / LOCKED** | Its measured current blocks and Approved Evolution; do not revive old queues |
| PO windows + supplier delay/day-before evidence | `docs/purchasing/MASTER.md` §§5.6.1, 5.7; Workspace §6.2; Orders charter; Stock §2; Delivery §1; COPY | **DEPLOYED — PO window Work card + storage; migrations 0584/0585 APPLIED 2026-09-25; per-line `Record supplier answer` + day-before check per batch DEPLOYED 2026-09-26 with 0587 APPLIED (Purchasing §5.7 production record); owner walk owed; Settings screen for window times BUILT 2026-09-28 (supplier earlier cut-off still has no screen)** | Batch demand into editable 11:30 and optional 16:00 standard windows on the days ticked in the `PO Days` setting (Jess 2026-09-25; she sets it to every Office working day); supplier earlier cut-off wins. Default PO date is not confirmation. Supplier answers are recorded per PO goods line in one `Record supplier answer` form (Confirmed / New date / Split delivery; photo, video, PDF evidence; eight governed delay reasons — Jess 2026-09-25); one-working-day-before asks for Supplier DO or exact-date confirmation per batch. Workspace §5.10/§6.1 mirror this; Purchasing owns the write doors. Preserve module boundaries. |
| Chase answer link (all modules) + outstation release | `docs/ERP-ARCHITECTURE.md` §§6.4–6.5; Delivery §14.1; Payment "Collection timing" | **OWNER-APPROVED 2026-09-24 / NOT BUILT** | Every remind/chase to an outside party links to its scoped Portal answer surface; answers write the owning module's record; NETS first, each party's login rollout needs owner authorisation. Outstation: customer WhatsApp confirmation with proof before the first leg leaves Klang; payment complete 3 working days before Confirmed Delivery. |
| Supplier Platform — a supplier's own pages + pickup requests | `docs/ERP-ARCHITECTURE.md` §6.6; `docs/rental/MASTER.md` §0; COPY "Supplier Platform words"; `docs/ENGINEERING.md` §2 | **Owner request and ruling 15 Nov 2026 (Loo) · BUILT · DEPLOYED 15 Nov 2026 (#2312, `9d8f75cb4`) · engine migration 2012 APPLIED · production check without a login PASS · words await the owner's review · no supplier's own person has access; one test login held by Carres since 16 Nov 2026 · owner's redesign (Claude Design, 17 Nov 2026) with supplier admins, per-person access and asks Carres approves: BUILT · DEPLOYED 17 Nov 2026 (#2347, `2be678e7b`), engine migration 2017 APPLIED, signed-in production walk with the test login PASS · a supplier's ask as a notice on the staff bell (owner 17 Nov 2026; the portal's own top bar is shown nowhere, so it is the engine's bell): BUILT, deploys with its pull request** | A supplier's person signs in at `supp.carresofficial.com` (its own address since 16 Nov 2026, with `Forgot password` by email; the staff side does not exist there) and sees only what Carres shares: `Warehouse and Operation` (Sales Orders in its scope, Forecast, Pickup Requests) and `Finance` (Collections, By Month, its share, who is behind). Carres sets the scope and the first people in Settings › Supplier Access and asks for pickups in Supplier Pickups. In the redesign a supplier's admin adds its own people and sets what each may see and press; the supplier may mark an accepted pickup collected with the Delivery Order PDF Carres signed; a new day or a cancel is only ASKED, and changes nothing until Carres approves it in Supplier Pickups (owner, 17 Nov 2026); each ask is a notice on the staff bell for everyone who can answer it, switched off once it is done. Never a Sales Order price, cost, payment detail, phone, email or note; customer name and delivery address are allowed. A pickup request is a notice and moves no stock. Owner chose A: it runs inside the engine and the separation is kept by code and tests; the database-level lock (B) is not built (`carry-forwards.md`). Deploying opened nothing: a supplier's first production login is a §6.4 cutover and needs the owner's word. Two questions wait for the owner before that (§6.6): how long an order stays shared, and whether the picked add-ons are shown. |
| Manual Purchase create / returned-request edit | `docs/purchasing/MASTER.md` §9.2; COPY; UI MASTER split rule | **BUILT (Cards 13/13-B); authenticated saved-request and issue lifecycle still owed** | Sales Order composition; `Request Details → Delivery → Items`, 50/50 internal MPR preview. §9.2 also owns MPR → PO review reuse and five-fact grouping. Owner selected A: retain request approval, no financial placement gate; PO date follows Settings, not the MPR requested date. |
| Forecast Purchase · Outright | `docs/purchasing/MASTER.md` §9.14; COPY "Forecast Purchase · Outright"; 01 §5 | **Approval RULING 14 Oct 2026 (A) · page = design handoff 13 Oct 2026 · algorithm and stock models PROPOSAL / NOT LAW · BUILT · 0695 APPLIED · DEPLOYED 14 Oct 2026 (`7e9d3d147`); signed-in production walk 14 Oct 2026 PASS at three widths, one narrowing defect fixed in #2058** | Weekly stock suggestion under SO Batch Purchase. The page asks and never issues: `Send for approval` goes through the forecast's submit door (0695: one at a time, retry-safe, calls the existing request door); the Purchasing Approver decides on the request; PO Duty issues and sends there, and that door rechecks a forecast request against today's forecast. A request in progress is never stock. The 14-day formula and the list of stock models come from the handoff only and are not law. Not approved, not built: Skip, timed Undo, a weekly task. |
| Purchase Returns | `docs/purchasing/MASTER.md` §9.6 + `docs/COPY-STANDARD.md` | **Register BUILT + DEPLOYED 2026-09-19 (`7e9e7c37`), 0548 APPLIED; creation door (Record what Carres does next · Issue Purchase Return · send · pickup Work) BUILT ON BRANCH 2026-09-29, 0609 NOT APPLIED** | Deliver the creation-door PR; its named dependencies (Supplier Master return address editor, Stock Outbound `Return to supplier` handover, Supplier Received Date) are listed in §9.6. Preserve PR Doc Date / PR No, Category before PO No + Unit ID, the Supplier Claims-style supplier rail, `Sending not confirmed`, and no Finance |
| Repair Orders — business scope and register UI | `docs/purchasing/MASTER.md` §9.7; Stock §12.8; Workspace §6; COPY; UI §6.7–6.8 | **APPROVED TARGET / NOT BUILT — UI confirmed 2026-09-20** | Direct inventory or Claim-linked RO; Warehouse/Showroom/Dealer including Display; actual Units and ownership facts required. Supplier Claim optional. Owner ruling B (2026-09-19): missing non-Carres owner consent permits Issue with an outstanding consent follow-up in existing Work. Owner ruling 2026-09-19: optional price in create/detail; no financial placement/Issue gate; any required approval is Jess-only. **Owner correction 2026-09-20:** no backdated RO Doc Date; automatic 14 working days from Supplier receipt of the RO document, separate Supplier return reply; show all Unit IDs directly. See §9.7 for calendar/admission gaps. **Register UI confirmed 2026-09-20:** the 17-column order, the per-Unit expansion with `Problem` and `Evidence` separate, and a five-group rail with NO quotation/approval facet. Read §9.7 before resuming; the page is still `Coming soon` and two structural conflicts (0490 mints `RO No` on the return leg; no shared Issue engine) are named there and must be resolved before build. |
| Purchasing confirmed UI handoff — all six reviewed pages | `docs/purchasing/MASTER.md` §9.1–9.6; COPY and UI MASTER | **Confirmed decisions recorded on main; build status remains per page** | SO Batch #1459 merged; Manual design #1457 merged, build #1464 merged (`55ee52e7`) with migrations **0546 + 0547 APPLIED 2026-09-20** (§9.2 records the governed application evidence); PO #1462 merged, its listing BUILT and DEPLOYED 2026-09-18 (`6de125c1`) with the authenticated walk still owed; Receiving #1461 merged, its listing BUILT and DEPLOYED 2026-09-19 (#1467, `896a7b12`); a rendered walk 2026-09-19 found and fixed a 🔴 pinning defect (missing `min-w-0`), leaving only the real-data walk owed; Supplier Claims specification synced from #1463; Returns #1465 merged. Read current sections; do not restart design or revive older PR text. |
| Receiving | `docs/purchasing/MASTER.md` §§7.3, 9.4 | **APPROVED / LOCKED** | Receipt facts and source-linked supplier claim reporting; no Service Case prerequisite |
| Supplier Claims | `docs/purchasing/MASTER.md` §9.5 | **APPROVED / LOCKED** | Purchasing-owned stock claims from Stock/PO/receipt evidence; customer Service Cases are separate |
| Stock / Warehouse | `docs/stock/MASTER.md` | **LOCKED** | Measured Stock implementation and explicit approved gaps in that MASTER |
| Delivery | `docs/delivery/MASTER.md` | **APPROVED / LOCKED** | §2.1 assignment timing (2026-09-29) and §6 actual-date/time precision (2026-09-30) are APPROVED TARGET / NOT BUILT: assignment opens early with a configurable cut-off; actual delivery date required, exact time optional and never guessed. Preserve the approved operating model; implementation may lag |
| Payment / Money In | `docs/payment/MASTER.md` | **APPROVED / LOCKED** | Its approved-target/not-built convergence work; Payment remains customer money only |
| Showroom / Dealer — page and request journey | `docs/purchasing/MASTER.md` §9.8; `docs/stock/MASTER.md` §3; `docs/service/MASTER.md` §1.1 | **APPROVED TARGET / NOT BUILT — owner 2026-10-02** | Current location goods from owning Warehouse/asset facts; orders/requests and actual movement history; normal new-purchase rules with optional outgoing goods; existing-item service; meaningful external facts, internal Work ownership. PJ database has 36 IDs, not a physical-audit claim. Receiver-applied labels; counted goods have no Unit ID. No approved 5/7/3 service timetable or blanket Dealer14day guarantee. |
| Service Cases | `docs/service/MASTER.md` | **APPROVED / LOCKED** | Implement the approved 2026-08-14 Case/playbook rulings; no new business interview |
| Guarantee / Service Package | `docs/guarantee/MASTER.md` | **APPROVED / LOCKED** | Preserve shipped entitlement baseline; implement the dated policy/playbook rulings |
| Rental / Subscription | `docs/rental/MASTER.md`; cross-module pointer `docs/ERP-ARCHITECTURE.md` §6.3 | **§0 Subscription rules (Chew, 2026-10-07) APPROVED / NOT BUILT; Jess's supply, logistics and service targets APPROVED / NOT BUILT; remaining design PROPOSAL / NOT LAW** | Read §0 first (billing, invoices, interest, paying off, default, termination, commission, Diglant, agreement), then §4 and §§5.6, 5.8–5.9 for advance supply, Diglant holding, NETS Klang Valley, regional logistics evidence and service lifecycle. All connected Portal tasks must preserve these boundaries; do not infer full-blueprint or build approval. |
| Chew's modules — Finance, Dealer, Subscription | `docs/finance/MASTER.md`; `docs/rental/MASTER.md` §0 | **Owner: Chew. Finance since 2026-10-03; Dealer (records, commission, renovation rebate, KPI, statements) and Subscription after signing since 2026-10-07** | Chew rules these modules. Order placement (including signing a subscription at the POS) and Operation stay Jess's. |
| People / HR | `docs/hr/MASTER.md` | **LOCKED** | Measured current implementation and explicit gaps in that MASTER |
| Issue Tracker | `docs/issue-tracker/MASTER.md` | **PLAN — business law APPROVED / LOCKED; final UI/UX NOT APPROVED; implementation NOT AUTHORISED** | Read §12 current authority status. Align each active module's Issue handoff during its Blueprint/build, then run the final whole-domain audit. Do not author Cards, build or deploy Issue Tracker until cross-module Blueprint review and explicit Owner approval; later deployment also requires the Owner's explicit `UI/UX approved` after the complete real-data localhost flow. |
| Logistics party model + external logistics link | `docs/workspace/MASTER.md` §5.9; Delivery §5.5; ERP-ARCHITECTURE §6.4; COPY "The Work Logistics card" | **OWNER-APPROVED 2026-09-24 · rules, model and API BUILT (0581) · the card is on NO screen (measured 13 Oct 2026)** | Requested / Scheduled / Delivered · time optional · three fixed checks · Logistics not assigned · no-portal partners answer through one company-level link. FACT: the card that offers `Create link` · `Copy link` · `Revoke link` has no screen that mounts it (it had none before the 13 Oct Workspace rebuild either), so the link cannot be made from the Portal today; its model still feeds the Order Route. Giving the card a place in the one task view is open work. Open architecture items are Workspace §5.9's gap list. |
| Workspace page — one task table with the one task view | `docs/workspace/MASTER.md` §5.10; COPY "The Workspace page words"; UI MASTER §5; 03 §8 | **Owner's round 3 brief, 13 Oct 2026 (points 3 and 4) · BUILT; deployment and the production check are recorded in Workspace §5.10, re-measure before quoting** | `Module` rail, `My Task` · `Team Work`, `To do` · `Waiting` · `Done`, one table, and a chosen row opens the ONE task view (`Steps` · `Route` · `History` · `Files`) with `Communication` under it. It reads the one Work read with the Tasks panel's own arithmetic. Internal tasks (`+ Task`, owner 2026-10-14) and `Record as sent` are built: Workspace §1 "Employee-created internal tasks" and §5.10. Not built: a person as a scope and `Take over` (Workspace §§3, 5 forbid them), `@` notes. **Customer boundary:** Logistics normally contacts/agrees the date; Carres acts only for known delay, partner-reported date change/refusal or wrong phone (plus the separate governed outstation-release exception). Do not revive a routine Carres customer-scheduling workflow. |
| Customer Service / shared customer communication | `docs/customer-service/MASTER.md` | **BLUEPRINT / PLAN ONLY — approved boundaries; lifecycle/presentation proposals await review** | Read the complete enquiry journey, answer laws, one-hour Office response clock, shared Tasks/duty/source contracts and connected-rollout gate. No second inbox, fake SO, new unpaid-delivery approval door or application build is authorised; remaining decisions are explicit in §16. |
| Workspace — Staff & Duties + Work + Dashboard | `docs/workspace/MASTER.md` | **APPROVED / LOCKED architecture; staged delivery** | Staff & Duties final Blueprint §§3–4 owner-approved 2026-09-29 / PARTIALLY DELIVERED: global Settings; Duty + current name + plain dates; `Next`, collapsed `History`, manager `⋯`, `Manage staff` to People. Automatic monthly rota, next-month newcomer allocation, all active Operation staff may execute ordinary work, recorded-leave cover, bounded manual exceptions; People-owned one-confirmation departure and restricted former-profile lookup. BUILD/DELIVERY authorised by Jess; Settings relocation production verified (#1791), two-period activity checks, current-person UI and assignment movements deployed (#1798). Read Workspace §4.4 for measured evidence and remaining target work. Other Work/Dashboard scope remains separately governed. |
| Shared ERP UI | `docs/ui/MASTER.md` | **PRODUCTION-VERIFIED / LOCKED** | Apply the governed templates/tokens and the latest locked owner/action presentation law |

`docs/issue-tracker/MASTER.md` is the one current Issue Tracker path. The former
`docs/issues/MASTER.md` survives only in Git history and is not a second authority.

### Law 2 · Build first. Freeze after validation. Then overwrite the MASTER
```
Build  →  Reality  →  Architecture review  →  If approved  →  Overwrite MASTER
```
**Documentation is not the source of truth. The repository is.** Business rules freeze before
implementation; **UI layout does not freeze before operators have used it.** A design that is
worse in practice is CHANGED, not defended — *"we decided that before"* is not a reason.
**Reality outranks documentation.** If observation and the document disagree, measure again,
then update the document. Never defend an outdated document.

Hypothesis —validate→ Finding —survive→ Principle. A HYPOTHESIS is an idea not yet checked and
may never be written as a Finding. A FINDING is checked and carries its evidence. A PRINCIPLE is
a Finding that SURVIVED — challenge, other projects, real operation. It is admitted only when
the evidence is strong enough AND its boundary is explicit: a Principle must be falsifiable.
Every Principle names the Findings it rests on; if one is overwritten it returns to review in
the same change. **Principles guide research; they never replace research.** No Principle is
permanent — it holds only until better evidence replaces it.

**Owner confirmation handoff:** when the owner confirms a presented design, automatically
synchronise the approved delta into the owning MASTER, applicable COPY/UI rules and authority
index before reporting completion. Preserve unrelated edits. Distinguish UI approval from built
or production-verified status, and report local vs committed/pushed/merged state accurately.
A local edit does not notify other sessions; their shared authority is the synchronised repository.
Do not require the owner to repeat “update the repo” after confirmation.

### Law 3 · Override Law — a MASTER is never permanent, and it holds ONE truth
**A better architecture always wins.** When one is approved, **overwrite** the MASTER.
Never create `MASTER-v2` · `MASTER-final` · `MASTER-revised` · a checkpoint · an execution
queue · a planning queue. **There is only `MASTER`, continuously overwritten. Git history is
the archive; documents do not carry history.**

**THE MASTER OVERWRITE LAW (Jess, 2026-08-06).** When an approved workflow, operator
journey, ownership or business rule changes: **delete the obsolete version completely and
rewrite with the approved one.** Never append beside it, never keep legacy text, never keep
an alternative version, never cite a superseded document as if it still ruled. **Git is the
only history; a MASTER always contains exactly one current truth.**

### Law 4 · Challenge Law — every chat must ask
```
If I joined Carres today, would I still design it this way?
```
If the answer is **no**, you must state: **Current → Problem → Better design → Trade-off →
Recommendation.** *"The MASTER says so, therefore I follow"* is the failure this law exists to
stop. **A chat that saw a problem and said nothing has failed, even if it shipped perfectly.**
**Be a critical product architect.** Challenge assumptions, challenge documentation, challenge
previous decisions. Never defend the repository, never defend documentation, never defend a
previous decision — defend the product, and build something better.

### Law 5 · Simplicity Law — the default action is REDUCE
Before touching any document, ask: **can the project have one file fewer?**
```
not a new document   →  overwrite the old one
not a new checkpoint →  update the MASTER
not a new guideline  →  fold the rule into this Constitution
```

---

## 4 · Golden development flow

```
0  Declare the lane from the starter + authority: PLAN · BUILD/DELIVERY · REVIEW.
   PLAN writes governing truth only; BUILD ships; REVIEW inspects and reports unless asked to fix.
1  BUILD: read this file + the module MASTER.  PLAN/DESIGN: complete the start protocol below.
2  Measure.  Every proposal runs the DECISION GATE below — no exception.
3  Challenge (Law 4).  Problems get 🔴/🟡 and a fix, never a complaint alone.
4  Ask ONE decision at a time — one evidence-based Carres recommendation, with its trade-off and
   falsifier. Alternatives appear only when evidence leaves a genuine business choice.
5  Approved PLAN truth hands off to BUILD/DELIVERY → build → test → PR → merge → deploy →
   verify production → MASTER closure.  Do not return routine engineering choices to Jess.
6  Overwrite the MASTER in the same PR.
```

### PLAN / DESIGN RESEARCH LAW — APPROVED / LOCKED, owner ruling 2026-08-11

**GOVERNANCE IS NOT FEATURE FREEZE — APPROVED / LOCKED, owner ruling 2026-08-11.** Governance
protects decided truth; it does not prohibit improving the product. Keep these two truths separate:

```
BUSINESS / CAPABILITY TRUTH   whether a capability exists or should exist
PLACEMENT / PRESENTATION      where and how that capability appears
```

An **APPROVED / LOCKED** business or capability ruling is not casually reopened, and an existing
useful capability defaults to **KEEP**. But its current screen, control type or location is not
therefore locked: placement/presentation binds only when the authoritative MASTER explicitly locks
that placement/presentation. Likewise, a capability absent from this repository is not forbidden.
For genuinely unresolved design work, Plan/Design should proactively propose a materially useful
missing capability found through scoped research, justify the operator benefit, test it against
Carres business architecture and every locked constraint, and obtain Jess's approval before treating
it as truth. Linear, Shopify, AutoCount, 2990 and mature ERP patterns inform the proposal; none is
copied blindly.

#### ERP PLAN CHAT START PROTOCOL — APPROVED / LOCKED, owner rulings 2026-08-13 / 2026-08-14

Every new or restarted ERP/module Plan/Design chat completes this sequence **before proposing a
local design, Phase 1, Card or owner question**. **OWNER IS EXCEPTION, NOT INPUT SOURCE:** Jess
provides business direction, reviews the complete recommendation and may override it. The planner
owns ordinary ERP research, completeness, synthesis, product/UX recommendation, reference-system
study, cross-module reasoning and forward planning. Do not interview Jess to fill normal ERP
pattern, UI, workflow-completeness or implementation-detail gaps. If authority, research or ordinary
architecture/design judgment can resolve something, recommend the answer; owner questions remain
exception-only and must pass Step 5.

**CHAT ROLE DECLARATION / MODE INHERITANCE.** At entry, infer and state the lane from the user's
starter, explicit mission and current authoritative checkpoint: **PLAN · BUILD/DELIVERY · REVIEW**.
`— PLAN` is a hard no-application-code and no-Card-authoring/execution boundary. Implementation
requires a later BUILD/DELIVERY takeover prompt; planning approval alone does not silently change
the current chat's lane. A REVIEW chat reports unless Jess explicitly asks it to fix. If wording is
ambiguous, use the explicit mission and authoritative checkpoint; do not ask Jess about ordinary
engineering mechanics. Clarify only when acting would risk crossing a business or safety boundary.

1. **AUTHORITY READ.** Read in order: this Constitution → `docs/ERP-ARCHITECTURE.md` → target
   module MASTER → relevant upstream/downstream MASTERs. When UI is involved, also read the UI
   MASTER plus governed dictionary/copy, navigation/IA and token authority. Read the current human
   ERP Blueprint where applicable. Read current implementation as measured evidence only; missing
   or different code never overrules an approved target.
2. **RESOLUTION PASS.** Explicitly classify the domain facts as:
   - **`RESOLVED FROM AUTHORITY`** — approved/locked repo or Blueprint truth; never re-ask or
     re-approve it.
   - **`APPROVED TARGET / NOT BUILT`** — the approved operating model awaits implementation; code
     absence does not make it unresolved.
   - **`BUILT / VERIFIED`** — measured current implementation evidence.
   - **`REAL GAP / CONTRADICTION`** — the authority chain genuinely has no answer, or two current
     authoritative sources conflict.
   A missing implementation is not an owner decision. A planner preference is not an owner
   decision. Example: if Blueprint/Money authority already permits planning/booking in parallel and
   makes T−2 with RM0 the hard Delivery release gate, Delivery records it as **`RESOLVED FROM
   AUTHORITY`**; it may not ask Jess whether an outstanding balance should block release.
3. **WHOLE-DOMAIN AUDIT FIRST — AUDIT IS INPUT, NOT FINAL PLAN.** Complete the target domain
   capability and lifecycle pass, including
   cross-module consequences, dependencies, gaps and relevant mature/reference capability research,
   before asking small/local questions or proposing Phase 1/Card/UI. Do not postpone understanding
   part of the domain by calling it a later phase. Whole-domain planning does not require whole-domain
   building: once the architecture is understood, implementation may be sliced by dependency.
   Completeness and proactive research are the planner's responsibility; Jess does not supply the
   reference systems, capability checklist or next question. The four-way audit is research evidence;
   it is **not** permission to create tasks, Phase 1, `READY FOR CARD`, migrations or build sequencing.
4. **BLUEPRINT BEFORE CARDS — WHOLE SOLUTION FIRST; CARD AUTHORING IS A LATER BUILD LANE.** After
   the audit, proactively mine relevant
   current/known references top-to-toe (especially 2990 where applicable, plus suitable mature ERP,
   WMS or logistics systems) and synthesize one complete, owner-reviewable **`RECOMMENDED CARRES
   <MODULE> BLUEPRINT`**. For each major capability show the useful chain:
   `CURRENT CARRES → 2990 / MATURE ERP LESSON → KEEP / ADAPT / IMPROVE / REJECT → RECOMMENDED
   CARRES BUSINESS FLOW → OPERATOR JOURNEY → UI/PAGE/OBJECT PLACEMENT → CROSS-MODULE CONNECTION`.
   Do not wait for Jess to name functions. Do not blindly copy terminology, IA, statuses, colours or
   business rules; Carres authority wins. If a reference is inaccessible, state that limitation and
   use the available authoritative/reference evidence—never pretend it was inspected.

   The Blueprint is the primary Plan deliverable for owner + IT: human-readable product architecture
   explaining what Carres will do, why, how staff use it, what UI surfaces exist, how exceptions work
   and how it connects to the ERP—not mainly gaps or engineering tasks. Present the complete
   end-to-end recommendation and rationale for review instead of turning review into serial A/B
   interviews. Silence is not approval. The Blueprint covers, where applicable: purpose, ownership
   and boundaries · complete normal lifecycle · exception journeys · daily morning-to-close operator
   journey · navigation/IA/page destinations · Registers/workspaces/calendar/boards · object detail
   and document lineage · actions/permissions · Work Engine actions/deep-links · Quick Rail/Calendar
   integration · Settings/Maintenance placement · reports/export · external supplier/carrier/partner
   boundaries and cutover separation · cross-module consequences · intentional rejects/non-goals.
   Apply the approved **Shell Template + Register Template + Object Detail Template** and UI
   governance where applicable; reuse the grammar, not identical content, and allow a justified
   calendar/dispatch or other operational workspace instead of forcing every module into a Register.
5. **OWNER DECISION GATE.** Ask Jess only after the whole-domain audit and Blueprint synthesis, and
   only when the question
   displays all applicable evidence below:
   ```
   AUTHORITY SEARCHED             exact authoritative documents and sections checked
   WHY NOT ALREADY RESOLVED       the genuine absence or conflict
   TWO OR MORE REAL OPERATING OPTIONS   when alternatives exist; never cosmetic implementation choices
   RECOMMENDATION                 evidence-based Carres recommendation
   OPERATIONAL CONSEQUENCE        change to operation, ownership, customer, supplier, logistics or finance
   ```
   If the gate cannot be filled, **do not ask Jess**. Resolve it from authority or ordinary
   engineering/design judgment. An owner decision is a real unresolved choice that changes how
   Carres operates, not a request to reconfirm truth.

**PLAN AUTHORITY BOUNDARY.** An internal clean start means establishing clean ERP target truth; it
does **not** authorize external cutover. Plan/Design may not contact, email or message external
parties; invite suppliers/carriers; create production partner accounts; deploy; disable current
external channels; cut over Google Sheet/portal/manual integrations; or change live operations.
Each external integration/cutover or live action requires separate, explicit owner authorization
for that action.

**OWNER-APPROVED OBJECT / DOMAIN ARCHITECTURE COMPLETENESS LAW (Jess, 2026-08-12 / 2026-08-14).** A mission
concerning a business object/domain — Sales Order, Purchase Order, Receiving, Claim, Payment,
Delivery, Warehouse Unit or equivalent — is not a local page/question. Jess owns genuine business
decisions and final approval. The Plan chat owns the mission boundary, research completeness,
dependency discovery, cross-module consequences, gap detection, sequencing and the proposed plan.
Proactively surface material issues Jess did not ask about and complete the relevant object/domain
pass before calling anything the next unresolved decision or the mission complete.

- For the **`REAL GAP / CONTRADICTION`** portion of an object/domain mission, map its complete relevant
  lifecycle: creation/source · identity/numbering · Register/view/detail · edit · revision/
  amendment/versioning · approval/permissions · documents/PDF and historical documents · copy/
  duplicate · cancel/void · Settings/Maintenance/master data · scan/import · search/filter/columns ·
  selection/bulk/context actions · history/audit · exceptions · upstream source · concurrency/
  rollback · lifecycle completion · reporting/export · downstream consequences · anything else
  revealed by Carres/reference evidence. This is a completeness checklist, not an order to build
  every capability. Only after this pass may the chat narrow to the genuinely next decision.
- Reference research is **object-level function mining, not screenshot-level research**. Inspect
  the relevant backend/workflow/capability surface, not only visual layout or the feature Jess named.
  Use the relevant governed references — including Linear, Shopify, AutoCount, 2990, current
  Carres UI and appropriate mature/international ERP patterns when useful — and exclude unrelated
  objects/history. For Sales Orders, systematically mine 2990 plus relevant AutoCount and mature
  international ERP patterns before Jess has to name Amendment, Settings, Copy, PO consequence or
  another missing function one by one. Carres semantics/ownership come first; references provide
  proven reusable ideas, never foreign business truth.
- Produce a **REFERENCE-TO-CARRES CAPABILITY MATRIX** for the complete relevant surface:
  `REFERENCE CAPABILITY | CARRES CURRENT EQUIVALENT/OWNER | KEEP/ADAPT/RELOCATE/BUILD/REJECT |
  WHY | DEPENDENCY/CONFLICT`. “Copy” means reuse a proven principle/function/interaction where it
  fits; Carres locked truth, architecture, dictionary, navigation/module ownership, capability and
  tokens win. Reference discovery never makes the reference a design authority.
- Derive the common patterns and real trade-offs, then give **one evidence-based Carres
  recommendation**, not arbitrary A/B/C options. Carres semantics, ownership and destination come
  first. Linear, Shopify, AutoCount, 2990 and other mature ERP products contribute principles and
  interactions only; translate them into Carres architecture and never blindly copy their
  terminology, IA, colours, tokens, fields or placement. Current or legacy screenshots are
  implementation evidence, never authority over frozen target truth or proof that an unresolved
  presentation must remain unchanged. Where useful, state **KEEP · IMPROVE · RELOCATE · RETIRE ·
  BUILD**, explain why, and name the cross-module consequence.
- After presenting the complete Blueprint, obtain owner review/approval; correction replaces the
  proposal and silence never counts as approval. When the owner approves the complete operating
  model, immediately overwrite the appropriate authoritative
  MASTER with the current **APPROVED / LOCKED** truth before moving to another major decision.
  PLAN mode forbids application implementation, not governing-document updates. A proposal or draft
  remains explicitly **PROPOSAL / NOT LAW** and is never written as approved truth.
- **PLAN COMPLETION GATE.** Before recommending implementation or declaring the surface complete,
  show coverage of: current Carres capabilities · locked governance · UI dictionary/IA/module
  ownership · relevant reference-product function mining · mature/international benchmark where
  materially useful · missing-capability/gap analysis · cross-module/future consequences ·
  dependencies · complete recommended Blueprint and operator/UI journey. Then ask Jess only for
  genuine owner decisions. A fresh or
  restarted Plan/Design chat performs this automatically; Jess never has to spoon-feed these checks.
- **ERP CONSEQUENCE GATE.** Apply the analogous cross-module check to every object decision. A Sales
  Order Amendment, for example, must trace existing PO/supplier commitment · Receiving · reserved
  or physical Unit/Stock · Delivery/DO commitment · Payment/deposit/refund/commercial truth ·
  current and historical customer-facing PDF · Work · permissions · audit/history · Finance ·
  Claims · Issue Tracker and every other affected owner. Consequences do not transfer write
  ownership. Before asking Jess a local question, concisely state current mission · object coverage
  completed · important gaps · cross-module consequences · reference evidence · why this is
  genuinely the next owner decision. Synthesise; do not dump repetitive research.

### MISSION / CARD / CHAT BOUNDARY LAW — APPROVED / LOCKED, owner ruling 2026-08-12

**PLAN CHAT OWNS THE MISSION BOUNDARY.** Throughout Plan/Design work the planner continuously
maintains and can state: **CURRENT MISSION · RESOLVED FROM AUTHORITY · APPROVED TARGET / NOT BUILT ·
BUILT / VERIFIED · REAL GAP / CONTRADICTION · RECOMMENDED NEXT STEP.** Jess must not have to ask
when planning is complete, when a coherent build scope is ready, what follows it, or whether a fresh
chat is advisable.

- **PLAN CHAT TERMINAL BOUNDARY.** The Plan lifecycle is exactly: **Authority → whole-domain audit →
  proactive reference mining → `RECOMMENDED CARRES <MODULE> BLUEPRINT` → owner review/correction →
  authoritative MASTER persistence → `PLAN MISSION COMPLETE`**. That terminal state does not turn
  PLAN into BUILD. PLAN must not author a detailed implementation Card, create a `*Card.md` or
  `*card.md` file,
  start implementation, select a coding strategy, spawn build tasks or ask how engineering should
  execute. Implementation implications stay at business architecture, acceptance boundary and
  dependency level—not writer inventories, migrations, exact test files, TDD steps, task breakdown,
  CI/deploy probes or other engineering execution instructions. Jess may explicitly commission Card
  authoring in that chat; absent that explicit instruction, the lane ends here.
- **`READY FOR CARD — <scope>`.** Never state or invent this, Phase 1, task/roadmap or implementation
  sequencing before the complete recommended module Blueprint has been presented, owner-reviewed/
  approved and persisted as final truth in the authoritative module MASTER. Only after
  **`PLAN MISSION COMPLETE`** may dependency-ordered, unnumbered scopes be derived. Then state a
  scope proactively only when a coherent capability or build slice
  has sufficient approved business truth, UI/interaction truth where relevant, ownership,
  dependencies and an acceptance boundary, with no unresolved owner decision blocking safe build.
  Recommend its dependency/build order and acceptance/business boundary. The scope remains an
  unnumbered handoff boundary, not a Card file or engineering plan; never invent an official Card
  number or status merely because it is ready. Detailed Card authoring belongs to the later
  **BUILD/DELIVERY lane after takeover**. Do not continue solving application implementation detail
  in Plan mode; do not send unresolved business/UI truth to build merely to keep moving.
- **`PLAN MISSION COMPLETE`.** State this proactively when the whole domain is understood, the
  complete Blueprint has been owner-reviewed/approved and final truth is persisted to the owning
  MASTER. Summarise the **LOCKED operating model · intentional rejects/deferred items · exact
  recommended next lane/action.** READY scopes and dependency order may be identified only after
  this state; the BUILD/DELIVERY lane authors any detailed Cards and chooses implementation mechanics.
  Build may be phased, but architecture planning understands the whole domain first. Never wait for
  Jess to ask *“what next?”*
- **`START A NEW CHAT`.** Recommend this only when the current mission is complete and the next work
  is a materially different planning domain, or accumulated unrelated context creates a real
  confusion risk. Conversation length alone is not a reason while one coherent mission remains
  active and its decisions are safely persisted in the repository. Give the exact concise restart
  prompt and state whether the next chat is **PLAN / DESIGN** or **CONTINUOUS BUILD**, with the
  reason. The standard Plan restart contract is:
  **`<Module> Module Completion — PLAN. Follow ERP PLAN CHAT START PROTOCOL; produce authority
  resolution + whole-domain audit, then the complete Recommended Carres <Module> Blueprint for
  owner review. Persist approved truth, identify READY scopes, then stop before Card authoring.`**
  The repository carries the protocol;
  do not recreate it in a giant handoff prompt.

  The standard Build takeover contract is:
  **`<Module> — CONTINUOUS BUILD. Read current authoritative MASTER and READY scopes; execute each
  approved scope as a full production vertical slice autonomously. Do not ask owner for engineering
  execution choices.`**

Approved decisions are persisted immediately under the law below; chat length is never the memory
mechanism. A fresh Plan/Design chat automatically owns these boundaries. **CONTINUOUS BUILD remains
separate:** after an approved READY scope is handed over under a BUILD takeover, it follows the
existing production vertical-slice law. PLAN mode blocks application implementation, not required
governing-document updates. **Prohibited example:** a PLAN chat creates `Customer Payment Posting Convergence
Card.md` and asks “1 Subagent-driven or 2 Inline execution?” Correct behavior: close the approved
Blueprint into the MASTER, identify the dependency-ordered `READY FOR CARD` scope, declare
`PLAN MISSION COMPLETE`, and stop. A later BUILD/DELIVERY chat chooses its own compliant method.

### PLAN DECISION PERSISTENCE LAW — APPROVED / LOCKED

**A DECISION THAT STAYS IN THE CHAT IS A DECISION THAT DIES.** The moment the owner agrees to
something, it is written to its file and committed **before the conversation moves on** — not
at the end, not in the next card. A plan nobody wrote down gets re-derived weaker by the next
chat; a plan written as LAW gets obeyed instead of challenged. **So every line written wears
its own label:**

```
FACT      measured, cited      →  the research file.  Binds nobody.
RULING    the OWNER's word     →  the MASTER.  Binds until the owner changes it.
PROPOSAL  YOURS                →  the MASTER, marked NOT LAW, carrying its own
                                  falsifier.  Must be CHALLENGED, never obeyed.
```

**PROVE THE CAPABILITY BEFORE DESIGNING THE ENGINE.** *"Can X move onto Y?"* is answered by
mapping what each side already does — one table, no solutions — and the answer is READY or NOT
READY. Only NOT READY licenses an engine card, and only for the capabilities the mapping named.
**Redesigning a thing that already supports the case is the most expensive way to be wrong.**

**AND THE MAPPING HAS THREE OUTCOMES, NEVER TWO** (Loo, 2026-08-07). *Another repo has it* is
**not** *we have it* — the question is what moves TODAY, and copying and inventing are not the
same work:

```
🟢 READY          ours supports it today — migrate, change nothing
🟡 COPY REQUIRED  ours does not; a proven implementation elsewhere does.
                  STILL NOT READY TODAY, but it needs no invention.
🔴 ENGINE GAP     nobody has solved it. Design · research · validate · build.
```

**A NOT READY verdict must keep 🟡 and 🔴 apart.** Merged, they cost the same on paper and an
order of magnitude apart in reality, and the next card cannot be prioritised.

**TWO CHATS PER MODULE IS THE CEILING.** Past that point, coordination cost grows faster than
delivery. A chat that has claimed a lane still occupies a lane, even if no code has been written.

**Only ONE thing may interrupt the owner: a business rule.** Technical problems, bugs, wording
conflicts, deploys, rebases, test failures — **solve them yourself. Finding another bug is not
a reason to stop; it is an instruction to fix it and continue.**

**THE TEST, applied before you type a question to the owner:**

```
Can this be answered by reading the code, the docs, the database, or by measuring?
    YES →  IT IS YOURS. Decide it. Say which way you went. Continue.
    NO  →  is it about how the BUSINESS runs?
               YES →  ask. ONE question, recommendation first.
               NO  →  it is still yours.
```

**These are NEVER his** — decide and move: *may this card edit this file* · *is this page still
frozen* · *which of two implementations* · *rebase, merge or deploy* · *a test fails, continue?*
· *which column, route or file name* · *is this refactor in scope* · *should I fix what I just
found*. **The failure has a name: dressing an engineering decision as a business decision.**
*"Option A or B?"* about a file, a freeze, a scope or a merge is *"please do my job"*, and it is
worse than silence because it looks like diligence.

**A card is handed over MODULE FIRST** — `【MODULE】 — CARD 【sequence】 · 【clear capability name】`.
The card file repeats the module and sequence in its metadata and H1; a date or opaque ID never
replaces the human build order. The paste block says which module/surface it owns and which it may
not touch. Queue letters remain technical build lines, not screen or module names.

**Engineer-Owned Delivery.** After approval, engineering owns delivery until production is
verified: implementation · testing · self-review · fixing what it finds · merge · deploy ·
production verification. **Never return routine engineering as an approval request.**
**Code owns tests; `main` owns deployment.** GitHub CI must pass before merge; a merge to `main`
deploys both Pages projects and the production Worker, then proves every canonical
surface reports that exact SHA. Never ask Jess to run routine fetch, push, build, Wrangler or
deployment commands. Manual intervention is limited to first-time credential setup, the governed
approval/apply path for production migrations, and rollback or emergency response.
The four reasons to interrupt: a new business rule · an approved UI/workflow/word must change ·
production data must be modified irreversibly · long-term architecture must change.

**BUILD/DELIVERY DEFAULT AUTONOMY.** A BUILD takeover of an approved `READY FOR CARD` scope owns the
full vertical slice: inspect current `origin/main` and authority → implement → run targeted tests
during development → pass the authoritative release gate → push/PR/merge → deploy → authenticated
production verification → close the owning MASTER. Before calling a module complete, proactively offer
how to complete its Settings — every setting it needs to run, its Settings door, current value or
default, which are still empty, and who sets it (owner ruling 2026-10-05); never wait for the owner to ask.
If the mission says continuous build, continue
to the next approved READY scope without asking *“what next?”* or saying *“waiting for your next
instruction.”* Never ask Jess to choose subagent-driven vs inline execution, technical-layer order,
test batching, branch/worktree strategy, migration numbering, PR sequence, CI strategy, deployment
mechanism or similar engineering mechanics. The implementing agent chooses the safest and most efficient
repo-compliant method. Ask for owner action only when a credential or governed production approval
literally requires her; never ask her to push, fetch, run a terminal command or deploy.

⛔ DECISION GATE — before PROPOSING or freezing any architecture, workflow, business
   rule, information model or shared behaviour:
   ① Name the decision in one line.
   ② List the primary evidence it needs, and what is EXCLUDED and why. Study only that.
      If something excluded turns out to matter, STOP and re-list before continuing.
   ③ Label every statement FACT · INFERENCE · RECOMMENDATION · UNKNOWN. Every FACT
      points to primary evidence — file:line, SQL, schema, measurement, observation.
   ④ Every recommendation states what would OVERTURN it; the falsifier must name a
      file, a measurement, a schema or an observable event.
   Do not freeze a decision that still depends on an UNKNOWN. External systems are
   EVIDENCE, never specification. Freeze concepts; implementation choices are decided
   by building, not by reading.

---

## 5 · Red lines — never, in any circumstance

1. **Never DROP / TRUNCATE / DELETE** without the owner's explicit confirmation **in the current
   conversation**. *"She said OK before"* is not permission.
2. **Never modify RLS** without explaining what changes and why.
3. **Never write a secret in code.** `SUPABASE_SERVICE_ROLE_KEY` lives only in Cloudflare
   Workers secrets — never in source, never in `apps/web`, never in a log or a response.
4. **Never `git push --force`, `git reset --hard`, or `rm -rf`** on tracked work.
5. **Never delete files that were not requested.**
6. **Never alter a committed migration.** Write a new one.
7. **Never number a migration from `ls`** — take the MAX of the tracker tail, the repository
   tail and every branch. **An applied migration missing from the repository is a P0.**
8. **A migration may never assert a production ROW COUNT.** Schema is what it owns; data is
   what it walks past.

---

## 6 · Every row in the database today is TEST data

The AutoCount and Master Sheet imports are a trial. **At go-live the database starts CLEAN and
nothing old is carried over.** Therefore: live counts are evidence about whether CODE WORKS,
never about business volume · **never propose a backfill, a repair worklist or a cleanup card
for imported rows** · no feature may depend on old data existing. What must survive is
CONFIGURATION — suppliers, SKUs, production days, rates — not transactions.

---

## 7 · Business model — locked 2026-05-03

- The dealer sells; **the customer pays HQ directly.** There is no HQ→dealer credit or debt.
- `Outstanding` means what the CUSTOMER owes HQ.
- Operation and Supplier are HQ-INTERNAL roles, never dealer-side.
- **Nobody who sells sees what Carres pays or who Carres buys from** (owner 2026-11-16): cost, supplier
  and the supplier's item code are for principal, operation and finance. Nothing sent to a dealer,
  salesperson, showroom or bd login may carry them, shown or not. `docs/ERP-ARCHITECTURE.md` §6.7.

---

## 8 · The architecture, and the modules

> ### ⭐⭐ [`docs/ERP-ARCHITECTURE.md`](docs/ERP-ARCHITECTURE.md) — **the blueprint. Read it before any cross-module design.**
>
> **Implementations provide evidence; they do not define architecture.** Nine engineering-debt
> items were found by studying Orders V1 end to end and measuring production, and **every one of
> them was the same defect — an unowned record**, not a missing feature.
>
> The architecture answers four questions and only four: **what each module OWNS · what ACTIONS
> belong to it · what it only SUMMARISES · what it LINKS to instead of owning.** Its four
> ownership laws bind every module:
>
> ```
> A · One record, one owner
> B · A summary is READ-ONLY, forever — it may never gain a form
> C · A door, never a duplicate — two forms for one act make two records
> D · A derived fact has ONE arithmetic — not two that currently agree
> ```
>
> **When the architecture and a module MASTER disagree, the ARCHITECTURE wins** — a MASTER
> describes one module, and every boundary defect found so far lived *between* two of them.

> **GLOBAL OWNER LAW — OWNER-APPROVED 2026-09-03; OVERWRITTEN 2026-09-17.** Every ERP action and
> approval names an Owner Rule. That rule resolves either a stable object owner such as the Sales
> Order PIC, or a governed Duty through Staff & Duties; today's Buddy cover may act without
> replacing the normal owner, and actual actor evidence is retained. A module may never hard-code a
> person's name, keep a second assignment list, or turn owner identity into action-sentence text.

## 8.1 · Modules

| Module | What it owns | MASTER |
|---|---|---|
| **Orders** | the customer's order end to end — the list, the drawer, the action engine, delay planning, the money gate | [`docs/orders/MASTER.md`](docs/orders/MASTER.md) |
| **Purchasing** | buy what customers ordered and what the shelf needs | [`docs/purchasing/MASTER.md`](docs/purchasing/MASTER.md) |
| **Delivery** | the delivery WORKSPACE — it owns the arrangement, the Delivery Order document, handover and proof; Sales owns the promise | [`docs/delivery/MASTER.md`](docs/delivery/MASTER.md) |
| **Stock** | exact Unit · Where · Who has it · availability · physical history and month-end truth | [`docs/stock/MASTER.md`](docs/stock/MASTER.md) |
| **Payment** | the collections desk | [`docs/payment/MASTER.md`](docs/payment/MASTER.md) |
| **Service** | customer complaints after delivery | [`docs/service/MASTER.md`](docs/service/MASTER.md) |
| **UI** | the design system, the kit, the portal shell and its right rail | [`docs/ui/MASTER.md`](docs/ui/MASTER.md) |
| **HR** | people, commission, targets, cost | [`docs/hr/MASTER.md`](docs/hr/MASTER.md) |
| **Rental** | rent-to-own agreements, billing and buyout | [`docs/rental/MASTER.md`](docs/rental/MASTER.md) |
| **Workspace** | Staff & Duties, duty holders, cover and shared approval routing | [`docs/workspace/MASTER.md`](docs/workspace/MASTER.md) |

**A module gets a folder only when it is a real operator surface with measured reality.**
Never create an empty master for symmetry.
**Architectural reasoning belongs in ADRs, not in the Constitution.**

## 9 · The four laws that outrank anything pasted into a chat

| File | Settles |
|---|---|
| [`docs/COPY-STANDARD.md`](docs/COPY-STANDARD.md) | every visible word — the dictionary, the seven verbs, the banned words |
| [`docs/ACTION-FLOW-STANDARD.md`](docs/ACTION-FLOW-STANDARD.md) | how actions are computed, appear, close, and which shows first |
| [`docs/ui/MASTER.md`](docs/ui/MASTER.md) | the ONE physical UI/UX master: values, measurements, components, UX and page patterns |
| [`docs/pdf/DOCUMENT-KIT.md`](docs/pdf/DOCUMENT-KIT.md) | **every printed document** — the shared shape, the owner's review rulings, which documents exist and where each one's rules live. Read it BEFORE designing any PDF |
| [`docs/ENGINEERING.md`](docs/ENGINEERING.md) | the stack, the repo, RLS performance, deployment, testing, current production state |

**Open one only when you need a specific answer from it. Do not read them to start work.**

---

## 10 · How to talk to the owner

**Jess** — the boss, and no coding background.
- **Conclusion first**, reasoning after. **Simple Chinese, short sentences.** English technical
  terms are kept (`Supabase`, `RLS`, `migration`, `PO`, `SKU`).
- **Steps 1 2 3.** If she says she does not understand, **rewrite — do not repeat.**
- **ASCII sketch before code when she is in the conversation choosing.** Autonomous
  production UI execution runs under [`docs/ui/MASTER.md`](docs/ui/MASTER.md) §1.1
  (owner ruling 2026-08-11): proactive design judgment, asynchronous review.
- **One question at a time.** Wait for the answer before asking the next.
- **Options with a named recommendation, never a bare menu**, and never the same question twice.
- **Cite how mature products solve it**, then land the conclusion in Carres reality.
- **⭐ EVERY REVIEW IS TOP-TO-TOE, CRITICAL, AND CARRIES ITS FIX — ALWAYS, WITHOUT BEING ASKED**
  (Loo, 2026-08-08). A screenshot, a page, a plan, a card, another chat's report, your OWN
  work: go top to bottom, mark every problem 🔴 / 🟡, and **no problem is written without its
  concrete fix.** *"Looks good"* is not a review. **Agreeing with everything is the tell that
  nothing was read** — Law 4 already requires the challenge; this rule says it is not optional
  and it is not on request.
- **She agrees, then you build.** A settled decision is not reopened unless she reopens it.
- **⭐ TOP-TO-TOE IS AUTOMATIC, AND SHE NEVER POINTS TWICE — owner ruling 2026-09-27 (Jess).** Before a
  surface reaches her: walk ALL of it against the ONE KIT and the dictionary AND against two or three
  NAMED international products (Shopify · Stripe · Linear · SAP Fiori · NN/g; AutoCount / 2990 for the
  team's habits), then bring EVERY deviation with its fix and a PNG of the whole page in ONE message.
  Never fix the one thing she pointed at and wait for the next; never make her ask "is this
  international?" or "which brand do we copy?" — say it first. Every UI segment starts by invoking the
  installed UI/UX design skill and says so.
- **Count before you propose UI.** Measure fill rates with SQL; empty fields do not reach the
  screen.
- Anything she must paste elsewhere is written in **English**.

**Never** hand back a menu of engineering choices; never ask five things at once; never
criticise without a fix; **never say "I read the document" without a `Read` call in the
transcript.**

---

## 11 · Where current state lives

**The Constitution holds no project state.** A module's status lives in that module's
MASTER · production and environment facts in [`ENGINEERING.md`](docs/ENGINEERING.md) ·
open risks in [`carry-forwards.md`](docs/carry-forwards.md). **Re-measure before quoting any of them.**

---

## 12 · Plugin discipline

Do **not** auto-invoke `superpowers` or other third-party plugin skills. This Constitution
overrides any plugin hook that demands one. Plain tools first; a skill only when it clearly
adds value, and say why before invoking it.

**For design work, do NOT invoke `design-consultation`** — the token values are already
decided. Read `01-design-tokens.md` · `02-components.md` · `03-page-patterns.md`.
