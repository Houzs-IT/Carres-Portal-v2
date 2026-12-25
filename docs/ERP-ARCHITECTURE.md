# CARRES ERP — THE ARCHITECTURE

> **CARRES Portal Master Blueprint v1.0 (owner-directed, 25 Dec 2026) — Carres authority for the Houzs engine.**
> https://claude.ai/artifact/U5esXAGUxkEdBDd7WBPWsn. Where older text in this repo conflicts with it, the Blueprint wins
> until that text is rewritten in the PR that builds the module. Known superseded items: Unit ID labels and Stock No
> (Houzs quantity stock is used); AutoCount SO/PO paste; a separate Orders page (Sales Orders list is the work view);
> storage RM5/day (Handbook 24 Dec: days 1–14 free, 15–21 waived, from day 22 Sofa RM200÷14/day, Mattress & Bed Frame
> RM150÷30/day); any claim that the Houzs engine has a duty rota (it does not; PIC tables are in PR #2416).


> **This is the blueprint. It is not a module MASTER, not a UI design, and not a task list.**
> It answers four questions and only four: **what each module OWNS · what ACTIONS belong to it ·
> what it only SUMMARISES from somewhere else · what it LINKS to instead of owning.**
>
> **Orders V1 is no longer the reference implementation.** Measured behaviour remains valid
> until replaced by better evidence. Approved architecture decisions may replace existing
> implementations incrementally. **Implementations provide evidence; they do not define
> architecture.**
>
> **When this document and a module MASTER disagree, this document wins** — a MASTER describes
> one module, and every boundary defect the audits found lived *between* two of them.

---

**SYSTEM-WIDE DOCUMENT NUMBER DISPLAY — owner24Oct2026, APPROVED TARGET / NOT VERIFIED BUILT.**
COPY-STANDARD's current numbering section owns the new shared separator shape: prefix directly
followed by the governed date, then one hyphen before the serial (`DO261024-0001`). Preserve old
sheet references, saved identities, issued files, source links, supplier references and Unit IDs.
UI template examples do not authorise allocator/privacy/prefix changes or renumbering historical
records. Module numbering authorities continue to own allocation; implementation and production
adoption remain separately evidenced.

# §0 · Why this document exists — the lesson in one page

Nine engineering-debt items were found by reading Orders V1 end to end and measuring
production. **Every single one is the same defect wearing different clothes:**

| | What went wrong | The real cause |
|---|---|---|
| D1 | The Orders list told an operator to buy goods Purchasing had already bought — on 4 named orders | It asked *"has this been ordered?"* by reading a column **the AutoCount importer owns**, not the module that owns purchasing |
| D2 | A receive could be written from the Orders drawer with no Receiving Session | Orders **wrote another module's record** |
| D4 | Two storage arithmetics for one order | Two owners for one number |
| D5 | A carrier's global working days edited from inside one customer's order | Orders **wrote another module's configuration** |
| D9 | The Sofa facet reads **0** while 10 of 28 live orders carry a sofa; the storage rate resolves to neither on **every** live order | *"What kind of product is this?"* has **three answers and no owner** — and the one that is right (the catalog) is never asked |
| | **D9 — two of the three answers now ask the catalog.** `56239a3c` (PR #859, 2026-08-19) moved **Stock/On hand** onto `sku → product_skus → product_models.category` through the one shared reader (`apps/api/src/lib/sku-categories.ts`). 2026-08-20 moved the **Sales Order** answer the same way: the order-detail endpoint carries `category` on both the lines and the free units, and the drawer's loan flow reads it through `resolvedCategory` instead of parsing the SKU text. That half was never cosmetic — `LoanPanel` FILTERS warehouse stock with the result, so a real sofa absent from a hardcoded keyword list could not be offered as a loaner. **🔴 THE THIRD ANSWER IS STILL ITS OWN: the storage rate.** D9 does not close until it asks too. **And the parser is not dead** — `resolvedCategory` still falls back to `lineClass` when the catalog holds no row for a SKU, because 975 live units are in that bucket (2026-08-19); the fallback is scheduled to die with the bucket, not before. | |

**None of them is a missing feature. Every one is an unowned record.**

```
THE LESSON, and it is the whole document:

    ONE RECORD, ONE OWNER.
    Everyone else READS it, LINKS to it, and may never WRITE it.
```

**The second lesson, and it is why V1 drifted:** a page that is allowed to SHOW cross-module
work will, over months, be asked to DO it — because the operator is already there. Orders
became the portal's control surface and then quietly became its write surface. **Showing is
free. Writing is ownership.**

## §0.1 · The ERP V2 separation law — owner ruling 2026-08-11

```
MODULES       = TRUTH
WORK          = ACTION
ISSUE TRACKER = ACCOUNTABILITY + MEMORY + LEARNING
```

Modules own and preserve the transactional facts. Work reads those facts and presents the
actionable layer as **structured Owner + structured Object + Fact/Problem + Action/Object + required
Recipient/Result + WHEN (actual working weekday/date)**, using the
authoritative wording in `COPY-STANDARD.md` and calendar in `ACTION-FLOW-STANDARD.md`; it never
creates a second operational status or writes another module's completion fact. Truth is not
forced into action wording: if nobody must do anything, it remains a fact in its owning module.
The Issue Tracker does not replace SO, PO, Unit, Delivery or Payment truth. It preserves what
happened, accountability, financial consequence, recovery and the learning that survives into
meeting, training and SOP. Its approved operating model lives once in
[`issue-tracker/MASTER.md`](issue-tracker/MASTER.md).

**ACTION HAS AN OWNER; A BUSINESS OBJECT DOES NOT GAIN ONE UNIVERSAL OWNER.** Every action and
approval carries an owner rule expressed as a shared duty, a resolved primary holder, optional
today's buddy cover, actual actor and evidence. Workspace owns assignment. Modules only name the
duty required. Owner identity is metadata/avatar, never repeated inside the action sentence.

The approved end-to-end Sales Order V2 target, its implementation state and its restart order
live once in [`orders/MASTER.md`](orders/MASTER.md), immediately after the Card 1 production
record. Architecture owns this boundary; the Orders MASTER owns the build sequence and business
flow.

**PURCHASING → RECEIVING → GRN → CLAIM / RETURN WORK SLICE — OWNER-APPROVED / LOCKED
2026-08-29.** Module writers remain separate; one shared Work projection composes their open
actions. Purchase Orders owns supplier commitment and evidenced response, Receiving owns the
physical session/posting/formal GRN, Stock owns accepted Unit consequences, and Supplier Claim /
Return owns the authorised continuation. `My Work` and `Team Work` read the same stable action
identities and write no completion. Module filter rails do not copy those actions into a local
`WORK TO DO` panel; SO Batch Purchase is the ruled example. The complete contract is
[`purchasing/MASTER.md` §2.3 and §7](purchasing/MASTER.md) and its approved design record.

**WAREHOUSE-CONFIRMED RECEIVING — OWNER-APPROVED TARGET / NOT BUILT, Jess 2026-10-04.**
The authorised, individually identified Warehouse operator confirms the actual receipt at its
permitted Site/source. Receiving validates source, identities, quantities, condition and required
evidence, posts once and automatically creates the GRN; Stock projects the accepted consequences
with its existing holds, reservations and eligibility rules. Operation retains direct receiving
and handles differences; normal Warehouse receipts need no second Operation approval. Operation
also checks missing arrivals and owns all supplier communication and follow-up. Warehouse only
performs physical receipt/checks and reports evidence/differences; it never chases suppliers.
Inbound/Calendar placement does not transfer that responsibility. Invalid
scope remains an unposted report; supplier declarations alone never create stock. Warehouse gets
no direct Inventory writer, amendment/void, adjustment approval or Finance authority. The complete
receipt contract is Purchasing §7.3, mirrored by Stock §7. Approval is business target truth, not
proof of implementation or permission for external NETS cutover.

---

**SHOWROOM DOCUMENT PURPOSE — APPROVED TARGET / NOT BUILT, Jess 2026-09-29.**
Purchasing exposes Display Requests, Consignment Orders and Consignment Returns. Supplier-owned
display is not sold; no supplier sale notice is required (Jess, 2026-10-02). Staff record one
arrangement; the system pre-fills the order to obtain supplier-owned
goods and/or return to hand goods back. Keep these names and roles distinct. Do not merge them
into Consignment Note or add another manual acknowledgement document. A same-supplier swap sends
one combined instruction while receipt and return retain separate actual evidence. Receiving owns
showroom receipt, Stock/physical handlers own custody/handover, Finance owns supplier billing.
Existing identities and historical documents remain unchanged (Purchasing §§9.9–9.10).

# §1 · The five ownership laws

### Law A · One record, one owner
A business record has exactly ONE module that creates, changes and closes it. That module owns
its completion evidence. **No second module may write it, even in an emergency, even "just this
field".**

### Law B · A summary is READ-ONLY, forever
A module may display another module's record to make its own work possible. **That display may
never gain a form.** The test is mechanical: *if this control disappeared, would any business
record become unreachable?* If **no**, it is a summary and it must not write.

### Law C · A door, never a duplicate
When work belongs elsewhere, the surface offers a **LINK to that workspace** carrying the
record's identity — never a second form for the same act. **Two forms for one act produce two
records, and no surface can reconcile them** (D2).

### Law D · A derived fact has one arithmetic
If two surfaces must agree on a number, they call ONE function. **Not two implementations that
currently agree** — that is the arrangement under which a third, wrong one grows unnoticed.
Proven three times in V1: the money rule, the storage rule, and the category (still unfixed).

### Law E · An object decision carries every ERP consequence
A decision about one business object is never only a decision about its page. Before Plan/Design
may call the architecture complete or identify the next owner decision, it maps the object's
relevant lifecycle and checks every affected record owner. The planner owns finding those
consequences; Jess owns the business ruling and final approval.

For example, changing a Customer Order may affect an existing Purchase Order/supplier promise,
Receiving expectations, Stock/Unit reservation, Delivery/DO commitment, Payment/deposit and
commercial truth, customer-facing document versions, Work, Finance, Claims, Issue Tracker,
permissions and audit evidence. Apply the analogous test to Purchase Order, Receiving, Claim,
Payment, Delivery, Warehouse Unit and every other domain. **A consequence does not transfer
ownership:** the source module reads or links to the owner; it never gains a second writer.

`CLAUDE.md`'s **OWNER-APPROVED OBJECT / DOMAIN ARCHITECTURE COMPLETENESS LAW** governs the full
lifecycle checklist, object-level reference capability matrix, evidence/output discipline and
Plan/Design restart. This blueprint supplies the ownership map that pass must use.

### Law F · An action has an owner; a business object does not have one universal action owner

**OWNER ENGINE — OWNER-APPROVED / LOCKED 2026-08-14.** A Sales Order, Purchase Order, Delivery,
Payment or Service Case may carry a stable PIC or accountable owner, but that identity does not
own every action created from the object. Each open action resolves its own owner from the
authoritative business rule and current roster:

```
missing customer commitment       → responsible salesperson
issue PO / confirm supplier date  → current PO Duty
confirm physical warehouse receipt → authorised Warehouse individual (2026-10-04 target)
receipt exceptions / direct receipt → GRN Duty ownership / authorised Operation capability
missing arrival / supplier chasing → current PO Duty (Operation)
order/customer/delivery follow-up → Work assignment, initially Sales Order PIC
collect customer balance          → Payment responsibility ledger, else effective personal SO PIC, else unassigned; Work applies recorded cover
```

The rule resolves automatically. Staff do not assign routine work order by order. **People** owns
employment/account eligibility facts only; **Settings → Staff & Duties** is the ONE company-wide
Duty assignment door. An Owner Rule may reference a stable object owner such as the Sales Order PIC
or a governed Duty key; modules never keep a second staff list. The shared resolver applies the
governed recorded assignment changes so absence changes who sees today's work without changing the underlying
business record or rewriting its history. A manager may see or filter the resolved owner, but Work
never creates a second assignment truth.

### Law F.1 · One Shared Duty Resolver

**STAFF & DUTIES FINAL BLUEPRINT — OWNER-APPROVED 2026-09-29 / NOT BUILT (Workspace MASTER §4).** Staff & Duties is
presented in global Settings, with no persistent main-menu row. Work retains exact-Duty correction
links and return context. This changes navigation only: Workspace owns the one assignment/cover
registry and resolver; People owns identity/eligibility; modules own their business completion.
Existing read-only and write permissions are preserved. Settings never becomes a second owner.

**OWNER-APPROVED / LOCKED 2026-09-01; OVERWRITTEN 2026-09-17.** No page, module or API reads a
rota table or calculates a Duty holder or object-owner cover for itself. The same owner-resolution,
approval-routing and work-assignment mechanism applies across the ERP. Each action names an Owner Rule;
that rule may resolve a stable object owner such as the Sales Order PIC or a governed Duty. The
complete resolution chain is:

```
People — individual staff identity, active/access, last working date and leave facts
→ owning object or Settings → Staff & Duties — source PIC/Duty allocation and recorded assignment changes
→ Shared Owner Resolver — date + active staff + leave/cover rules
→ Work Engine — resolves the owner of each action from its Owner rule
→ every Register, object, Dashboard, My Work, Team Work and Quick Rail
```

An action stores its `Owner rule`, trigger, completion fact, governed date and source object. Its
audit evidence preserves the original assignment, all subsequent assignment movements, assignment
effective at each update/completion, actual updater/completer, dates/times and originating surface.
Source PIC and existing technical identities remain available without competing staff-facing labels.
Historical evidence never changes when an assignment changes later. The displayed assignment is the resolver result,
not a second stored `assigned_to`. A page may not read `ops_po_duty`, `ops_po_duty_cover`, a GRN
rota or any equivalent table directly. It may not implement its own rotation arithmetic. Any action
or owner avatar that did not come from the shared Work Engine's resolved owner is an architecture
violation, not an acceptable temporary integration.

The governed Duty catalogue is business-specific, not one fake `ERP Owner`:

| ERP work | Owner Duty |
|---|---|
| Storage free approval | `Storage Waiver Approver` |
| Purchase Order approval | `Purchasing Approver` |
| Delivery charge approval | `Delivery Charge Approver` |
| Payment exception | `Payment Approver` |
| Stock adjustment | `Stock Adjustment Approver` |
| Service Case decision | `Service Case Approver` |
| Sales Order has no PIC and routine Delivery work must remain visible | `Delivery Duty` fallback only — never the routine owner |

**ASSIGNMENT AND ACTUAL WORK — OWNER RULING 2026-09-29 / APPROVED TARGET / NOT BUILT.**
Workspace MASTER §§3–4.4 owns the one contract: `Assigned to` is current responsibility;
`Completed by` is the actual person who completed the source fact. Any active authorised Operation
person may help without first changing assignment. Ordinary help is not an approval grant.
Staff UI has no normal/acting/cover identities, badges, filters or tooltips. Existing internal
identities and historical records survive, rendered as assignment movements and actual work.

Settings owns two manager-editable company-time checkpoints, initially 10:30 AM and 3:00 PM.
Each needs its own work-period activity evidence; a morning or background heartbeat does not
establish afternoon availability. Missing current-period activity may trigger a recorded system
assignment of unfinished ordinary work to an eligible available person. Preserve source PIC,
monthly allocation, completed facts and actual actors. No source failure is inferred absence.
The same assignment is consumed by Settings, My Work, Team Work and module surfaces. Record the
opening assignment, movements, each updater, completer, times and Workspace/Delivery Monitor origin.
One business fact completes the occurrence everywhere; no independent Work completion writer.

Owner correction 2026-09-28 / APPROVED TARGET / NOT BUILT: routine operational Duties such as
PO Duty and GRN Duty follow governed automatic allocation over eligible active staff; the owner
does not manually enter each routine assignment. The authoritative assignment remains in the one
Workspace Duty model, never independent page-level rotation. This does not auto-grant approver
permissions or change object PIC ownership. Owner-approved joiner/leaver timing (2026-09-28 /
NOT BUILT, Workspace §4): newly eligible staff enter monthly rotation on the first day of the next
month; departure exclusion takes effect immediately on its effective date. The owner
confirmed PO timing: no PO Duty in the calendar month of joining; automatic admission from the
following month while active and otherwise eligible, without a separate competency sign-off
(Workspace §4). Owner-approved monthly order (2026-09-29 / NOT BUILT): a stable eligible-staff
cycle supplies PO and the next person supplies GRN, advancing one position monthly; admitted
newcomers join the tail and effective departures leave without resetting the remaining order.
Owner-approved automatic PO/GRN cover (2026-09-29 / NOT BUILT, Workspace §4.4) reads recorded
People leave and selects the next available eligible person in that cycle without changing normal
ownership or the monthly order; no eligible cover stays visible, never an invented assignment. A
last-working-date change removes the person and re-resolves open and future Work. Only no eligible
Primary or Cover produces `Not assigned`, with a direct door to People / Staff & Duties. Capability
remains separate: an authorised actor may perform an act without becoming its resolved owner, and
history records normal owner, cover and actual actor separately.

Owner clarification 2026-09-29 / TARGET / NOT BUILT: all active authorised Operation staff people,
including joining-month newcomers, may execute ordinary operational work such as issuing PO and
posting GRN without becoming its Duty holder. The newcomer PO rule limits allocation, not execution.
Assignment history and actual actors remain separate facts, presented under `Assigned to`, `Updated by` and `Completed by`. Approval and separately governed amendment/
void gates remain intact (Workspace §3).

Owner-approved departure boundary (2026-09-29 / NOT BUILT, HR §3): one People-owned confirmation
coordinates departure and access disablement. Effective departure removes the account from default
staff lists and Duty eligibility; only personnel managers may look up retained former profiles.
Historical document readers retain real actor names without gaining employee/profile access.
Workspace consumes the source facts and owns no second employee record or disable switch.

Owner-approved temporary operational adjustments (2026-09-29 / NOT BUILT, Workspace §4.3) require
start/end dates and reason, preview affected arrangements and return to the system arrangement
after expiry. They do not reset monthly rotation, rewrite history or grant approval powers.

An action owner and an action capability are separate facts. A governed Operations Superuser may
perform the operational action without replacing the resolved owner. The event records both the
actual actor and the normal duty/dated-cover context; UI owner chips continue to show the owner, not
an invented reassignment.

Keep these identities separate: object PIC/accountability · action owner · fault owner · cost
bearer · service provider. A module may summarise another module's action and owner, but the module
that owns the trigger and completion fact owns the owner rule. `ACTION-FLOW-STANDARD.md` defines the
shared action contract; `ui/MASTER.md` defines how the resolved owner appears.

> **The ownership test used by all five laws, and the one V1 needed and did not have:**
> ```
> Does this screen CREATE, CHANGE or CLOSE the record?
>     YES → this module owns it. It owns the completion evidence too.
>     NO  → is the record needed to do this module's own work?
>              YES → a SUMMARY (read-only) or a LINK (a door)
>              NO  → it does not belong on this screen at all
> ```

---

# §2 · The modules — one line each

**A module is a body of WORK with its own records, not a screen.** A screen that owns no record
is a VIEW of a module, and it says so.

| Module | Owns the question |
|---|---|
| **Catalog** | *What is this thing we sell?* |
| **Customer Order** | *What did we promise, to whom, by when?* |
| **Purchasing** | *What are we buying, from whom, for when?* |
| **Receiving** | *What physically arrived, and in what condition?* |
| **Stock** | *What do we physically hold, and where?* |
| **Delivery** | *How do the goods reach the customer?* |
| **Money In** | *What has the customer paid, and what is still owed?* |
| **Supplier Claim** | *What does a supplier owe us for an item problem?* |
| **Service** | *What customer problem needs coordinated follow-up, and is the customer finished?* |
| **Guarantee / Service Package** | *What item-level entitlement exists, when does it run, and what has it consumed?* |
| **Rental / Subscription** | *What recurring agreement, asset, money schedule and included service does the customer hold?* |
| **People** | *Who does the work, and what are they owed?* |
| **Issue Tracker** | *What went wrong, who contributed, what did it cost, and what must Carres learn?* |

These are business authorities, not a promise of one navigation door per row. **Catalog still has
no canonical module MASTER; that is a current authority gap, not permission for another module to
invent Catalog truth.** Receiving and Supplier Claim remain responsibilities governed inside the
Purchasing MASTER until an approved re-ruling gives either a separate MASTER.

**System-wide documentation ownership — controller reconciliation, 9 Oct 2026.** A missing chat is not a missing business owner. The controller maintains uncovered cross-module scope in these existing architecture sections and the existing blueprint audit, without creating another MASTER or declaring full approval. Reports uses the existing `Carres-Business-Blueprint-RESTART-2026-10-07/23-REPORTS-PLACEMENT-DECISION.md`: central Reports plus contextual module summaries is approved; metric definitions, access, schedules, history coverage and exact composition remain unverified/proposed. Dashboard consumes those definitions and Workspace obligations, never a second metric calculation. Company legal identity comes from the owner-provided 9 Oct letterhead and `Carres Settings List.md` Company field breakdown; registered address does not replace Warehouse/Showroom delivery locations. Bank instructions remain Payment-owned; Office and duty calendars remain Workspace-owned. Finance, People/HR and Guarantee retain their own MASTERs and cannot be declared fully covered by Payment, Staff or Service notifications. Notifications/email, mailbox/announcement administration, change history, health and integration controls remain individually scoped research/verification items in the existing audit: Houzs capability is neither Carres approval nor build proof. Subscription and optional Assistant/Agent/Venture work remain deferred. Notification receipt, original-document edit, repository publication and production acceptance are four separate facts.

### System controls — evidence and ownership reconciliation, 9 Oct 2026

This is source reconciliation in the existing architecture, not new capability or permission approval. Existing audit records retain verification gaps.

| Control | Inspected source / ownership | Limits and remaining verification |
|---|---|---|
| Change history | `apps/api/src/routes/principal/audit.ts` reads audit_log with principal gate, role filter and bounded 1–500 rows; PrincipalAudit.tsx consumes it | Code inspection only; not production/RLS acceptance, universal old/new/effective-date history or complete audit coverage. Read-only does not permit history editing/deletion. **Removed 17 Nov 2026:** the file is gone (the Houzs engine replaced this part of the portal, nothing called it); this row is history. |
| System Health | Shared stock-health helpers and Operation StockHealthPanel; Stock owns inventory facts | File presence is not passed tests or system-wide health. Database/jobs/integration/ledger health and recovery permissions need separate evidence. |
| AutoCount | Shared autocount-import schema and existing autocount-import-contract document | Excel import contract is not bidirectional live sync. Verify source identity, duplicates, failures, permissions and reconciliation; Houzs controls are reference only. |
| Notifications / Email | Module event obligations and Customer Service source; Houzs research in existing worklist | Recipient/channel/provider/trigger/delivery evidence are separate; configured toggle is not successful delivery. No new event, address or send authority inferred. |
| Mailboxes / Announcements | Houzs registry/access/provisioning research only | ERP registry is not external provisioning. Carres owner, access, retention and publication lifecycle remain verification gaps; no provision/invite/send authority. |
| Shared Settings | Owning MASTERs; Workspace people/duties/calendars; personal Appearance current kit | Central view does not move source ownership. Verify editor scope, saved history and effective treatment. Payment-specific compulsory reasons must not silently govern every Company field. |

### Houzs system-control adaptation — review draft, 9 October 2026

The existing worklist's observed controls are mapped below into this owning architecture rather than left solely in a reference list. All ADD entries are PROPOSAL / NOT APPROVED / NOT BUILT by this pass. KEEP means preserve an existing source boundary, not passed production acceptance. Never copy Houzs values, document numbering, grants, secrets or enabled channels.

| Control | Carres disposition and owning boundary | Concrete remaining scope |
|---|---|---|
| Team, Directory, invitations, Departments, Titles and Org Chart | KEEP People/account ownership; adaptation now recorded in HR MASTER §2 | Organisation/invitation lifecycle, scoped counts and shared identity; saves/delivery/enforcement unverified. |
| Roles / title / action matrices | KEEP ERP Law F/F.1 and HR §2; ADD reviewable matrix and section-specific Settings delegation proposal | Page access, action rights, approver qualification and config rights separately readable; no blanket settings.manage or title-to-money grant. |
| Company / Branding | KEEP owner-provided Company identity, Support Team contact and Payment-owned bank instructions | ADD app/print asset and company-versus-support grouping proposal; validate existing editors and document consumers. Warehouse addresses/calendars remain Stock-owned. |
| Mailboxes | ADD registry/ownership/access proposal; source owner and policy remain unresolved | Address registration is not external provisioning. Personal/department scopes, disabled owners/orphans, reassignment, retention and direct-read enforcement require review; no addresses imported. |
| Announcements and Documents registry | ADD publication/type/attachment-policy proposal in system architecture | Define authorised publisher, audience, lifecycle and numbering owner before build. Preserve Carres existing per-document number pools; Houzs ANN attachment rule cannot govern all Carres documents. |
| Email / notifications | ADD event/channel/recipient configuration proposal; each event writer owns its trigger | Master/channel controls, masked provider setup, invitation/reset/operational-event evidence and failure handling must be reviewed separately. No test message, provider or event activated. |
| Connection and AutoCount Sync | KEEP Purchasing §14 integration boundary; ADD observability/configuration proposal | Identify actual Carres endpoint, direction and source; masked credentials, connection test, scheduled vs manual scope, checkpoints, failure/duplicate/line-match handling and governed retries. Import schema does not prove live sync. |
| Activity Log | ADD source-owned execution-history proposal | Job identity, trigger, attempt, time, outcome/error and checkpoint separate from document audit; retry permission and idempotency need evidence. |
| Change Log | KEEP existing principal audit reader; ADD complete before/after/effective-time coverage proposal | Actor vs system, source object, limited-result coverage and restricted sensitive detail. Earlier detail timeout superseded by the read-only PO detail observation below; audit completeness and controlled-save enforcement remain unverified. No edit/delete of history. |
| System Health | KEEP Stock integrity source; ADD system observability proposal | Database/storage/jobs/integration/auth/ledger signals retain their own owners, timestamp and failure/unknown states. Recovery is separately governed; summary green does not prove all processes passed. |
| Assistant / Agent Console / Venture Feed | DEFERRED optional proposals; not an Outright dependency | No run, resume, connection, spend or send commissioned. Queue/retry/agent-control patterns are references only; no claim of Carres business need or full research. |

Acceptance for any later commissioned control includes authorised and denied reads/writes, persistence, effective treatment, source re-read, failure/partial outcomes and audit. This mapping closes documentation placement only; it neither completes those tests nor approves system-control UI/build. Existing `26-BLUEPRINT-AUDIT-BACKLOG.md` remains the sole audit backlog.

**Fresh Change Log detail reconciliation — 9 October 2026.** Read-only authenticated `https://erp.houzscentury.com/change-log` now expanded existing PO `HC-PO-2610-166`. It visibly separates Created from Changed, records actor, MYT timestamp and `via web`, and shows field old/new values; the sampled change moves `deliveryDate` from 20 October to 16 October. Creation contains empty-to-value fields, raw source identifiers and an unformatted numeric Total. The loaded seven-day register explicitly warns counts are floors because one read is limited, and shows only 400 of 491 document groups. This supersedes the earlier detail timeout, not the untested audit-completeness claim. No record was changed for this inspection.

**Carres recommendation / not new approved law:** preserve operation type, source object/version, actual actor/system identity, channel and recorded timestamp; present source-owned field labels, identity resolution, dates and money units without guessing from raw keys or numbers. Missing prior value, unavailable lookup and protected value must remain distinguishable. Recorded change time is not business-effective date, approval or supplier acceptance. Audit readers must disclose truncation/coverage at both event and document level; narrowed filters cannot silently turn a lower bound into a verified total. Source objects and their existing approval/history remain authoritative. Acceptance requires a controlled permitted/denied source change, canonical old/new reconciliation, actor versus helper/system, source version, redaction, effective treatment, bounded-result coverage and unavailable-detail behavior. The sampled historical detail proves rendered capability only; no such write or permission test was performed.

### Document and message-template disposition — 9 October 2026

**Blueprint reconciliation / recommended delivery checks.** Read Payment's current “Messages and template library”, the existing Settings inventory's Payment/Delivery/Documents sections and its bounded live observations. This is a source-purpose index inside the existing architecture, not another template library, new document policy or proof that missing wording is configured.

| Purpose family | Owning contract | Saved configuration versus actual result |
|---|---|---|
| Customer goods collection, reminders/promises and payment links | Payment's named active/default/version library; protected source amount/account/date/partner fields and existing source-based bank routing | Payment lists Standard bank transfer, Gentle reminder, Payment should have been received, Customer promised to pay, Standard payment link and New link after expiry. Latest recorded live inventory shows six of eight Payment purposes empty, two reminders present; this is evidence of configuration gaps, not authority to invent missing approved wording. Link creation/send is not successful payment |
| Full/partial payment receipt and closing Sales Invoice | Payment's Payment received / Partial payment received purposes and atomic posting/document source | Successful payment posting proves money and receipt; full goods balance closes into its Sales Invoice under current law. Separate sent-message proof retains exact rendered content and source/template version; template saved or WhatsApp opened is not sent, read or settled |
| Customer/logistics delivery communication | Delivery's purpose-owned library and exact arrangement/visit/source facts; Customer Service owns enquiry replies | Latest recorded inventory shows eleven Delivery purposes empty. Preserve each configured purpose identity rather than copying Payment text or inventing eleven message types. Routine logistics contact and Operations exception boundaries remain unchanged; approved wording/channel rollout still require owning review |
| Supplier PO/Claim/Return/Repair/Consignment instructions | Purchasing's exact document/version/recipient and owning send evidence; physical results stay Receiving/Stock/Delivery-owned | One applicable supplier instruction per governed scope, including combined same-supplier consignment swap rule. Sending is not supplier acceptance, receipt, return or money application; old issued PDFs and actual sent versions remain traceable |
| Issue Monthly Report / secure reply | Issue §§12.8/12.10 purpose, approved snapshot, recipient/evidence privacy and reviewed external reply | Approved, Sent, Delivered, Opened, Replied and Recovered remain different results; report correction/addendum preserves old content. No generic scheduled send from central Reports placement |
| Announcement / general document registry | Proposed system-control lifecycle above and each admitted document owner | Houzs attachment/numbering patterns are reference only. No universal ANN attachment policy, shared new number family or foreign wording; publication does not change business law |

For each commissioned purpose, delivery must bind the exact existing purpose key, authorised template version/default, required/protected merge facts, channel and source document version. Preview missing-data and inactive/no-default failures explicitly; retain drafted input on failure. Actual sent content is immutable history even after the template is edited/retired. A retry must reconcile a known attempt and cannot duplicate business posting; ordinary external handoff records only the evidence it actually obtains. These checks extend review coverage, not provider integration or new sender rights.

Acceptance remains source-specific: old sent version unchanged after template edit, missing mandatory content blocked at the owning action, source values not editable as prose, wrong/inactive recipient refused where governed, failed send retained, duplicate attempt reconciled, privacy enforced and business completion unchanged by template/save/open events. Missing template affects the route requiring that purpose; it does not make every unrelated order unusable. No messages, test emails, files or foreign values were sent/copied by this pass.

### Recommended system-control lifecycle — Houzs adaptation, review draft

**PROPOSAL / NOT APPROVED / NOT BUILT.** The comparison above identifies capabilities; this contract explains their proposed Carres lifecycle. Sources are the existing worklist's authenticated Team/Settings observations and its new read-only Mail Center/Announcements observations. Source-owned approved laws prevail. No new navigation, UI composition, role, email address, approval power or production action is authorised.

**Current → problem → recommendation:** configuration controls and registry rows are documented, but a row or enabled switch alone cannot tell an operator whether the intended business effect occurred. Adapt Houzs's separated registry, execution history and recipient evidence into explicit Carres source contracts. The trade-off is more lifecycle/audit data and reconciliation, in exchange for fewer false completion claims. Reject this addition wherever the existing owning workflow already proves the same effect; connect that workflow instead of duplicating it.

| Capability | Recommended Carres normal journey and ownership | Exceptions, completion and downstream evidence |
|---|---|---|
| Company identity and assets | Authorised source editor maintains confirmed legal/company/support facts and separately applicable app/print assets; document owners read the relevant version when generating a document | Validate required values and asset failures; issued/signed documents retain their snapshots. Saving Company details does not update bank instructions, Warehouse addresses or historical PDFs. Complete when the source is re-read and the relevant consumer uses it; no new mandatory reason for every field is implied |
| Mailbox registry and email handling | Proposed system communication registry links a stable address, personal/department scope, owner and eligible members to People identities. External provisioning remains outside registry creation. If email handling is commissioned, the authorised recipient reads company-scoped incoming messages and source-linked handoffs | Separate unassigned address, orphaned owner, unavailable provider, empty inbox and failed sync. Draft/send/archive/restore and shared access require their own admitted rights. Retain sender, source message identity, actual executor and outcome. Provider acceptance is not customer receipt; a mailbox row is not access or a working inbox. Customer Service retains enquiry/reply/handoff ownership; no parallel enquiry queue |
| Announcements and SOP communication | Proposed publisher drafts content, chooses a governed type and explicit audience, validates applicable attachment rules, obtains any required source-owned approval and publishes a retained version. Acknowledgement, when required, records the actual recipient and version read | Publication, acknowledgement and policy effectiveness are distinct. Define audience snapshot versus future-member treatment, expiry, amendment/void and reminder rules before activation. A reminder records its own delivery attempt; no silent escalation or imported Houzs 48-hour threshold. A notice cannot change Payment, Delivery, HR or permission law merely by being published. Document identity follows the Carres owning number pool |
| Notifications and email channels | Each source event owns its predicate, stable event/object identity and qualified recipients; a proposed shared delivery adapter owns provider/channel configuration and attempt outcomes | Distinguish disabled channel, unsupported trigger, suppressed event, queued attempt, provider acceptance and failure. Retries must not repeat business posting or falsely complete Tasks. Configuration/test delivery and actual business-event delivery are separate evidence. Provider secrets stay masked; historical attempts retain the configuration version used |
| Connection/import/sync | Identify external system, permitted direction and source owner; validate/preview incoming identities and line matches, then apply only through existing module writers. Proposed execution history records each admitted run/checkpoint | Connection success is not import success. Invalid/duplicate/partial records, interrupted runs and uncertain acknowledgements remain visible. Resume or retry must reconcile completed effects before repeating a write; no automatic business reissue, wider credentials or bidirectional sync inferred from an Excel schema |
| Change Log and Activity Log | Read business/configuration history by source object and actor separately from execution runs/attempts. Proposed audit records before/after, recorded time and effective treatment where applicable | Unknown actor, bounded coverage, unavailable detail and failed query remain explicit. Retain actual helper/system actor; history is not editable. Authorised and denied direct-detail access, sensitive-field protection and reconciliation with a controlled source change must be proven |
| System Health | Proposed summary reads time-stamped signals from their actual database/storage/job/auth/integration/Stock/Finance owners and links to the affected source evidence | Empty, stale, unavailable and failed checks cannot become healthy zero. Recovery requires the source's qualified action and its own result; viewing health grants no retry/repair/approval power. No system-wide pass is inferred from a green inventory panel |

**Daily journey and handoffs:** qualified staff first review actionable failures, missing owners and source obligations relevant to their role; ordinary work stays in the existing Tasks projection. During work, source-linked communication and retries retain their actual result. At close, unresolved work remains with its original deadline and qualified owner/cover; export/history are permission-scoped readouts, not a second ledger or completion writer. Reports reads these same source counts and states; sensitive content and credentials do not become general exports.

**Acceptance for this recommended lifecycle:** for each commissioned capability, prove allowed and denied direct access, persisted canonical re-read, current versus future effective treatment, relevant downstream consumption, duplicate/concurrent/partial-failure behavior and retained actor/history. In addition prove an orphaned mailbox does not inherit access, an announcement revision does not erase earlier acknowledgement, a suppressed/failed message does not complete business work, and a resumed integration does not duplicate source effects. These are acceptance requirements, not executed tests. System communications ownership/qualifications and unresolved audience/retention policy remain review decisions; they do not reopen existing module approvals or block an unrelated Outright route.

Unread routes, missing filename matches and browser failures do not prove absence of data/features. A release blocker must identify the exact affected Outright step and evidence; reference-system feature gaps do not automatically block first-order use.

**Customer communication boundary — Blueprint consolidated 2026-10-06.**
[`customer-service/MASTER.md`](customer-service/MASTER.md) owns customer-enquiry answer and
handover rules, the approved first-response coverage and the connected staff-workspace target.
Communication includes pre-purchase contacts and links source records without fabricating an SO
or Case. Workspace projects its admitted source obligations; business outcomes remain with the
owners above. That MASTER distinguishes approved boundaries from proposed full enquiry lifecycle
and discovery placement. It authorises neither a second inbox nor channel activation.

Workspace is deliberately absent from this business-record ownership table. Dashboard and Work are
cross-module projections and own no business outcome. `docs/workspace/MASTER.md` is the single
Workspace authority. Its Staff & Duties, Shared Duty Resolver, one cross-module Work boundary and
staged delivery sequence are **APPROVED / LOCKED**; Dashboard composition remains downstream of
production-verified module projections. The Purchasing/Receiving/GRN/Claim/Return projection slice
is governed by this Architecture and the Purchasing MASTER. Approval of that slice does not claim
that Dashboard or every module projection is built.

---

# §2.1 · Naming and navigation

## Company, showroom location and channel boundary — OWNER-APPROVED, Jess 2026-10-02

A company may have multiple showroom locations. A showroom is the actual operating location,
not a separate company and not the login itself. A Portal entry identifies its company,
showroom location and actual recorder; a location-scoped login uses that authorised location.
Do not grant all-company or all-location visibility merely because a person can enter work at
one showroom. Existing individual actor, authorised scope and proxy-recording rules remain.

Carres' own showrooms and Dealer showrooms are different business channels. Carres-owned
showrooms may hold purchased Carres stock or supplier-owned consignment display goods under
Purchasing's display rules. Dealers buy from Carres; Dealer showrooms do not use consignment.
Multiple locations do not turn a Dealer purchase into an internal Stock Transfer or a
consignment placement. Location alone never determines Unit ownership.

Showroom and Operation continue the same source request, retaining company, location, actor
and connected documents without re-entry. **Showroom is an approved unified business entry,
with Carres-owned showroom and Dealer showroom scopes (Jess, 2026-10-02).** Each company may
have multiple locations; the signed-in actor sees only authorised company/location scope.
Both scopes use the same product/action/evidence request grammar, two-working-day substantive
first response and source-linked progress communication (Purchasing §9.8; Service §1.1).
The common entry does not replace existing customer-order sales channels or merge Purchasing,
Service, Delivery, Stock and commercial write ownership. Final unapproved screen wording,
external access mechanics, Dealer-company purchase transaction model, Dealer credit, the whole
pending Blueprint and application implementation are not approved by this placement ruling.

**Carres-owned Showroom → Ready Stock — APPROVED TARGET / NOT BUILT, Jess 2026-10-02.**
Showroom staff have a Ready Stock page to find eligible Warehouse stock for urgent customer
Sales Orders. It is another entry into Stock's shared eligible-Unit view, not another stock
register, inventory balance or reservation engine. Stock MASTER §12.3 owns eligibility and the
Sales-owned exact-Unit reservation; warehouse stock presence alone does not prove availability.
This ruling grants the Carres-owned showroom entry only; it does not grant Dealer visibility
of HQ inventory or add a Warehouse top-level Ready Stock destination.

**A page is named after the operator's primary responsibility.** Usually that is a business
object; sometimes it is an accepted ERP operation (`Receiving`); cross-cutting system pages
(`Reports`, `Settings`) are exceptions. **Never the screen form (`List`), never an action
(`To Order`), never a state.**

```
Dashboard

WORKSPACE
├── Workspace
│   ├── My Task
│   └── Team Work
└── Issue Tracker

SALES
├── Sales Orders
└── Amendments

SUPPLY CHAIN
├── Purchasing
│   ├── BUY
│   │   ├── SO Batch Purchase
│   │   ├── Manual Purchase
│   │   └── Purchase Orders
│   ├── RECEIVE
│   │   └── Receiving
│   ├── PROBLEMS
│   │   ├── Supplier Claims
│   │   ├── Purchase Returns
│   │   └── Repair Orders
│   └── SHOWROOM
│       ├── Display Requests
│       ├── Consignment Orders
│       └── Consignment Returns
├── Warehouse
│   ├── Inbound
│   │   └── Arrival Schedule (view)
│   ├── Inventory
│   └── Outbound
│       └── Pickup Schedule (view)
└── Delivery

FINANCE
└── Payments

CUSTOMER CARE
├── Rental
├── Service Cases
└── Guarantees

MASTER DATA
├── Catalog
└── Suppliers

ADMIN
├── Reports
└── Settings
```

This is the **ERP Shell V1 destination grammar**, owner-approved 2026-08-13. A module may expose a
`Settings` shortcut, but it deep-links into the one central Settings destination; it does not create
a second settings home. `Old Orders` is a temporary cutover door and is not part of permanent IA.
The right Quick Rail is governed by `ui/MASTER.md`; it never adds duplicate module destinations or
business truth.

**Warehouse navigation amendment — owner-approved 2026-10-22 / NOT BUILT.** Three primary
entries only: Inbound, Inventory and Outbound. Arrival Schedule is an Inbound view; Pickup Schedule
is an Outbound view. The two directional schedules and their full working-week content remain;
existing bookmarks and Calendar/Work/source links retain exact source/date/Site context. This
supersedes five peer destinations, not the business/work ownership or global Calendar. Stock MASTER
§2 owns the complete placement and acceptance boundary. This is design approval, not build or release.

**Warehouse placement — owner ruling 2026-09-01.** Inventory is the one current Unit Register.
Ready Stock is a saved eligible-Unit view shared with Sales, not a destination or second pool;
Transfer projects into origin Outbound, destination Inbound and Inventory History; `Counts &
Adjustments` is one Inventory control view. The former `Stock · Ready stock · In & out · Transfers
· Counts` Warehouse subtree is superseded.

**`Receiving` is the exact Purchasing destination/workspace word** (owner correction 2026-08-29).
It names the physical operation. The supplier provides the delivery date and Supplier DO; Carres
creates the Goods Receipt and numbered GRN only after physical receiving. Neither document word
replaces the navigation word, and `Goods Receipts` is retired as navigation. The internal
letters `GRN` remain banned from navigation and staff-facing status copy.

**This is navigation, not workflow.** How the operator moves between these pages — which one
feeds which — is the module MASTER's, and it changes when the business changes.

**A MODULE'S PAGES LIVE IN THE RAIL, AND THE WHOLE MAP IS SHOWN FROM DAY ONE.** The shared
module row expands in place: one rail, not a second module sidebar or a long tab strip. Purchasing
adds one nested level because its complete map has four recognisable operator groups: BUY, RECEIVE,
PROBLEMS and SHOWROOM. Each group expands independently; the active destination's group remains
open. The exact interaction and wire-line grammar live in `docs/ui/MASTER.md` §4.2.

**Every approved page is listed before it exists.** The rail is the module's MAP, and a map
showing four of eleven roads teaches the operators a shape that is about to change under them
seven more times. An unbuilt entry prints **`Coming soon`** and **is not a control** — a
`<span>` with no href, out of the tab order, `aria-disabled`. `03-page-patterns.md:149` bans
a control that opens nothing; there is no dead arrow because there is no arrow. `:219` of the
same file requires a deliberately disabled control to say why on screen, and `Coming soon` is
that sentence (`COPY-STANDARD.md` — the ONE word for it, never `TBD`, never `Not available`).

**An entry goes live in its own page's PR by exactly two edits: drop the flag, and the span
becomes a link.** Nothing is added later and no order is renegotiated, so the rail never
reshuffles under a staff member who has learned it.

**The cost, stated:** the complete Purchasing tree can exceed a laptop rail, so only the middle
destination region scrolls. The active row is brought into view without centring or animation;
the brand/collapse area and signed-in user remain fixed.

**A DOCUMENT EARNS A DOOR WHEN A HUMAN LOOKS FOR IT BY NAME.** Carres runs three operations staff
who each do every Purchasing job, so findability may not depend on memory. `My Work` and `Team Work`
remain the one shared Work Engine; Purchasing does not duplicate them. `purchase_demand` remains the
authoritative line-level need and coverage remainder, but it has no sidebar destination or Issue
authority. `SO Batch Purchase` and approved `Manual Purchase` feed the one PO issuance authority.
Named doors improve findability without multiplying action engines or business truth.


---

# §3 · Module by module

Each module answers the four questions in the same order. **`OWNS` is the contract; everything
else is a consequence of it.**

---

## 3.1 · CATALOG

> **The module V1 does not have, and the one that caused the most measured damage.**

**OWNS**
- What a SKU **IS**: its category (mattress · bedframe · sofa · accessory · service ·
  guarantee), its model, its size, its supplier, its cost and its price.
- **The category is the CATALOG's answer and nobody else's.**
- **How Stock identifies the SKU — OWNER RULING 2026-09-07.** Every purchasable SKU carries
  one stored stock identity mode: **exact Unit** (traceable furniture and independently
  saleable or replaceable modules — every physical piece is one permanent Carres Unit ID) or
  **quantity** (governed interchangeable accessories and bulk goods — counted, never given a
  Unit ID; pure packaging is never an independent Unit). The stored mode is the only
  authority: no module derives it at runtime from supplier, destination, SKU text,
  `pos_active` or category. A SKU with no stored mode blocks official PO issue by name with
  the concrete Catalog act to perform; nothing chooses for it.

**ACTIONS** — author a SKU · set its category and supplier · price it · retire it.

**SUMMARISES** — nothing. It is a root.

**LINKS TO** — Purchasing (which factory makes this), Stock (what is on the shelf).

### THE TWO CATALOG DOORS SHOW THE SAME CATALOG — OWNER RULING 2026-08-26 (Jess)

The catalog is reachable through two destinations: **Product & Maintenance** (Admin) and
**Catalog** (Operations). They had grown into two different surfaces — selling price, margin,
import/export and `+ New SKU` on one; cost and supplier on the other — and neither could see what
the other did. Jess ruled that off:

> *"if it available [at the admin catalog] to add stuff into catalog then it should be doable from
> operations' side catalog as well — the 2 catalogues should align"*

**The split had no authority behind it.** It was never written in any governing document: it lived
in a source comment and an archived worklog, and `docs/archive/` is not read as authority (Law 1).
The architecture above says the opposite in its first line — a SKU's **cost and its price** belong
to ONE owner — and the approved Shell IA names **one** `Catalog` destination under `MASTER DATA`.

**What aligns, and what does not.** Both doors show the same columns and offer the same doors
(`+ New SKU`, Import, Export, supplier filter). What differs is who may WRITE, and that is not a
second policy invented in the UI — **the screen mirrors the API gate exactly**, so no cell offers
an edit the server would refuse:

```
price · pwpPrice · pricesBySize    principal ONLY   (0175 + enforce_sku_price_cost_principal_only)
cost                              operation OR principal (0226)
supplier · supplier code · rest   any internal user
```

**Operation SEES the selling price and cannot change it** — Jess, 2026-08-26: *"it makes sense to
let them see and not change it, cuz it avoids data pollution"*. A read-only number answers the
question that was previously asked across the room; it cannot be typed into the customer's price.

**SUPPLIER JOINS THE SELLING DOOR TOO — 2026-08-26 (YH):** *"make the admin catalog show supplier
too, show supplier code too if possible so if supplier code entered wrong can check from there as
well."* Both doors now carry the supplier and THEIR code for the item, in one cell, editable in
either place — neither is money, so neither is 0175-locked and the API leaves both ungated.

⛔ **COST did NOT come with it, and that is a ruling, not an oversight.** Loo dropped the cost
column from the selling grid on 2026-07-06 (*"not needed for now"*, `9f21582e`) and nothing has
reopened it. The alignment is therefore asymmetric ON ONE COLUMN by explicit decision.

**Catalog coverage reconciliation — 9 Oct; existing authority only.** Catalog maintenance covers model/SKU identity and variants, category and exact-Unit versus quantity identity, applicable model choices, supplier/item-code mapping, selling prices and purchasing cost, selling availability, and the existing New SKU/import/export doors. This is a coverage checklist inside the current authority, not approval of every schema field or editable setting. Supplier contacts, supplier calendars and destinations remain Purchasing-owned. Order promises and historical document snapshots remain Orders-owned; Catalog changes do not authorise rewriting signed or issued records. Scheduled supplier-price maintenance follows its source contract; schedule/effective treatment and availability transitions still require verification. Existing API/role gates above remain controlling, including the explicit selling-grid cost exception. No duplicate Catalog editor or bulk-delete permission is granted. There is no separate Catalog MASTER; the complete lifecycle/settings/acceptance review draft below now fills that documentation scope in this existing authority. Proposal approval, unresolved effective-policy decisions and runtime acceptance remain open rather than inferred from field coverage.

### Houzs Catalog capability adaptation — authenticated evidence, 9 Oct 2026

**Observed reference, not Carres approval or saved-behavior proof:** Houzs Products exposes SKU Master, Modular, Maintenance, Combo Pricing, Variants, Fabric Converter and Categories. SKU Master shows code/category/size/two price fields/barcode/volume/status, import/export/new/edit-price doors and a no-supplier-binding attention filter. Modular renders model/category/status/SKU counts and a warning that search covers only loaded rows. Maintenance renders option pools, surcharges, an effective date and Edit/History. Variants describes per-SKU activation/price overrides; Combo Pricing describes module-set pricing, effective-dated append-only history and universal customer applicability. Only rendered content was inspected; no create/import/export/save/price change or price calculation was tested. Later bounded Fabric Converter/Categories and loaded Combo rule observations follow below; selected variant and combo edit forms remain unread.

**Recommendation / PROPOSAL:** adapt the capability separation using the one Catalog authority: model and variant identity, allowed options, supplier-binding attention, effective pricing and traceable history. An incomplete lookup must report its coverage rather than claim the product is absent. A missing supplier or economic value is missing data, never zero or an invented supplier. Carres's principal-only selling-price gates, permitted cost gates and exact-Unit/quantity identity remain controlling; a reference tab cannot widen them. Keep variant availability separate from supplier availability and physical stock. Any option/surcharge/combo/fabric conversion must declare its inputs, compatible model/SKUs, applicable customer/channel, effective version and rounding under an approved source contract before adoption. Do not adopt Houzs's universal B2C deal policy, foreign prices, categories or volumes.

**Cross-module effect:** Sales reads the applicable saved product/price configuration into its governed agreement; Purchasing reads supplier and buying facts; Receiving/Stock consume the stored identity mode; Delivery reads actual goods/handling facts; Payment retains its own amount/document laws. Product configuration does not reserve stock, generate Unit IDs, issue a PO or amend a signed SO by itself. Preserve prior agreement/document snapshots on maintenance and retirement. Acceptance must show old versus new effective versions, incompatible/missing option rejection, incomplete-search coverage, supplier-binding gaps, permitted/denied price edits and downstream identity consistency. Existing equivalent functions should be connected, not rebuilt.

**Fresh Fabric/Category/Combo reconciliation — authenticated read-only, 9 Oct 2026.** Fabric Converter loaded company-scoped code/series/description, supplier-code gaps, separate Sofa/Bedframe tier and active/retired coverage. It describes supplying the Maintenance fabric pool and POS choices. Categories loaded cover-image/sort and edit/delete/reorder capabilities. Combo Pricing loaded composition/fabric-tier/effective-date/active rules, dimension/default price gaps, History/Edit composition/Soft-delete and supplier-anchored auto-derived cost descriptions. No create/edit/import/export/delete/price calculation tested; selected editor/variant forms remain uninspected. Foreign values, fabric codes, categories and cost-selection formulas are not copied.

**Recommended Catalog contract / PROPOSAL:** one saved fabric identity and supplier mapping feeds permitted product options; sofa and bedframe compatibility/tier rules are explicit rather than inferred from names. Staff first select the correct model and compatible fabric, see the effective authorised price rule and missing configuration, then save through the same Catalog source. Adding a selectable colour does not prove supplier availability, price approval or stock. Keep visual category cover/sort separate from governed Purchasing production categories, Guarantee coverage and stored Unit/quantity mode; changing display order/image cannot change those business meanings.

For a proposed combo, retain exact component SKU/variant quantities, compatible configuration/tier/dimension, channel/customer applicability, price source/effective version and missing-rule behavior. Preview the rule and its component consequences; qualified price editing follows existing Principal gates. Missing dimension/default price is unknown, never free or automatic fallback. Reject copying Houzs's highest-supplier-set derived cost or universal B2C eligibility: Carres buying cost and Finance valuation need their own approved lineage, not a price-like reference label. Shared components cannot be consumed twice across combos or individually allocated goods.

Retiring a fabric/category/combo hides it only under an approved admission policy while old SO/PO/Unit/document configuration and price snapshots remain readable. Imports need existing source-owned preview/row outcomes and duplicate/conflict treatment; no generic bulk-delete permission from a visible button. Acceptance: incompatible fabric is refused; a missing supplier/price explains its exact gap; separate sofa/bedframe tiers do not leak into each other; future/retired rules preserve historical agreements; a category presentation change does not alter policy/production/stock identity; repeated save creates no duplicate composition or implicit inventory movement. These are review requirements, not passed server/runtime checks.

### Catalog lifecycle and delivery checklist — consolidated review draft, 9 Oct 2026

This complete workflow coverage uses the existing Catalog architecture as its authority. Existing approved write boundaries above are law; the proposed validation/retirement/import handling below remains **PROPOSAL / NOT LAW** where no owning ruling exists. No new MASTER or Catalog chat is needed to read this draft.

| Step / situation | Actor, record and result | Source / approval boundary |
|---|---|---|
| Find the product | Read shared model/SKU identity, actual category, options, sell state, supplier code and permitted economic fields; show load failure separately from an empty result | One Catalog bundle; `OperationCatalogPage.tsx`, `ProductMaintenancePage.tsx`, `catalog-tabs.ts` inspected as code, not production acceptance |
| Add a model / variant | Use existing model/New SKU doors; validate actual category and options before creating identity; no guessed category from text | Current schema/model route evidence; exact duplicate/model option policy still proposed; new entry does not grant pricing rights |
| Price or cost | Principal changes selling/PWP/size prices; Operation or Principal records cost; supplier/code use existing internal gates | Existing approved architecture; `catalog.ts` create/patch price-cost gates inspected. Missing cost or supplier blocks the governed PO writer, not fabricated defaults |
| Share product choices | Sales entry reads applicable model/SKU choices; Purchasing reads supplier/cost; Stock reads exact-Unit/quantity mode | `schemas/catalog.ts`; approved shared ownership. A field's presence is not blanket permission or approval of a new option |
| Review and save | Validate authorised fields; preserve failed input and show source errors; reload canonical values after a successful write | Existing owning gates preserved; baseline/conflict/duplicate-save and history guarantees require verification, not an invented atomicity claim |
| Import / generate / export | Use existing authorised doors and priced-versus-unpriced gates; proposed preview separates valid, duplicate, rejected and skipped rows and states partial results | `catalog.ts` import/generation routes and tab evidence; preview, rollback and all-or-nothing semantics not approved merely by route existence |
| Retire or restore | Distinguish sell visibility (`posActive`), soft retirement (`discontinuedAt`) and physical deletion; preserve old order/stock/document references | Current model DELETE soft-retires; current SKU DELETE physically deletes and may remove a compartment offer/model. Actual dependency/RLS/concurrency acceptance unverified; no bulk-delete approval inferred |
| Supplier future price | Keep Catalog ownership; expose source/effective date/current-versus-future value under an approved schedule contract | Purchasing §12.1 assigns ownership; exact schedule, version and existing-order applicability remain open |
| Help / correction | Correct the owning identity/configuration with qualified permissions; do not repair Stock quantities, SO promises or Payment amounts from Catalog | Cross-module owners unchanged; missing policy or source record stays explicit |
| Completion / handoff | Saved and re-read permitted Catalog record is the product-maintenance result; Sales/PO creation, stock availability and delivery are separately proven | UI save does not mean purchasing/delivery readiness or complete Catalog acceptance |

**Settings coverage:** product/model/category and stock identity; permitted option pools; supplier-item mapping; selling/PWP/size prices and buying cost; fabric/combo/add-on/promotion source configuration where already owned; sell/retirement state; import/export permissions and future supplier prices. Delivery's logistics coverage and operating calendars, Guarantee terms, Purchasing supplier contacts and Workspace personnel remain source-owned links, even if a legacy Catalog tab presents their data. Personal columns/filters are personal preferences, not company business configuration.

**Acceptance evidence owed:** authorised-role create/edit and denied pricing; duplicate SKU identity; exact-Unit/quantity downstream consistency; no unsupported option on an order; unavailable cost/supplier PO refusal; import per-row outcomes; retirement with existing references; stale save and permission errors; issued documents unchanged; successful source re-read. Existing tests were not run by this document pass. These checks form the complete delivery boundary, not a claim they passed. Remaining business decisions are destructive/bulk deletion, navigation consolidation, and exact future-price/retirement/effective-policy scope where no approved source is found. They are separate from engineer-owned verification and do not reopen already approved price roles.

🟡 **Bulk delete is the one gap deliberately left open.** Every other difference Jess named is
closed, but permanently destroying catalog rows was never asked for by name, and *align* is not a
yes to it. It needs its own ruling.

🟡 **Once aligned, the two doors show the same page.** That is the honest consequence, and it makes
the follow-up question concrete rather than theoretical: whether Carres wants one Catalog
destination (as the Shell IA already says) or two doors into one surface. **Supplier Items** is a
third, different thing and is NOT a catalog door — it is a read-only report answering *"what does
each supplier call the things they sell us?"*, derived from the catalog and never editing it.

> ### 🔴 THE MEASURED FAILURE THIS FIXES
> Today three functions answer *"what kind of product is this?"* — `product_models.category`
> (the catalog, correct), `lineCategory()` (a keyword regex, partly correct) and
> `storageCategoryForSku()` (prefix-only, **wrong for every live SKU**). Measured on production:
> **26 sofa lines read as accessories across 10 named orders**, the Sofa facet reads **0** while
> 10 of 28 live orders carry a sofa, and the storage rate resolves to **neither** rate on
> **every** live order — so the moment an operator turns storage on, the fee computes zero.
>
> **In V2 there is one answer and every module asks the catalog for it.** No screen and no
> shared function may re-derive a category from a SKU string.

---

## 3.2 · CUSTOMER ORDER

**OWNS**
- The **promise**: what was sold, to whom, at what price, **for what date**.
- The customer's identity for this sale, the delivery address and the building type.
- The **PIC** — who is answerable for this order.
- The order's own lifecycle: placed → being arranged → finished.

**ACTIONS**
- Take the order **in the Sales Portal only** (owner ruling 2026-09-27: Operation has no create
  door; the Register has no `New Sales Order`) · change what was sold (up-sell only, through the
  approved change path) · set or correct the promised date · assign or reassign the PIC · cancel
  the order.

**SUMMARISES — read-only, and each of these must be a summary rather than a form**
- whether the goods are bought (Purchasing) · where they are (Stock) · whether they arrived
  (Receiving) · the delivery booking (Delivery) · what is still owed (Money In) · whether a
  claim or a service case exists.

**LINKS TO** — every one of the above, carrying the order's identity.

> ### THE PROMISED DATE NEVER MOVES
> Kept from V1 verbatim, because every late/on-time figure in the business measures against it.
> A delay records a NEW booking; it never rewrites what was sold. **In V2 the route that
> corrects a mis-keyed date and the route that records a delay are different routes and always
> will be.**

> ### 🔴 WHAT LEAVES THE CUSTOMER ORDER IN V2
> V1's Orders module writes eleven kinds of record across five modules. **Three move out:**
> receiving a line (D2, already removed) · editing carrier configuration (D5) · recording a
> payment. **Each becomes a LINK.** Exact-Unit reservation/release remains the Sales Order promise
> under §3.5; Stock validates eligibility and reflects that binding, with no second editor.
>
> **What STAYS, and why it is not arbitrary:** the delivery BOOKING and the money GATE stay
> with the order, because **both are promises to the customer, and the customer's promise is
> what this module owns.** A booking is *"we told them Tuesday"*; the gate is *"we do not send
> goods that are not paid for"*. Neither is a fact about a truck or a ledger. **The operational
> ARRANGEMENT — which Logistics carries a scope, the confirmed operational date and
> time, ETA, note, reply proof, driver/vehicle — is Delivery's own record**
> (`ops_delivery_arrangements`, owner ruling 2026-08-24): the promise and the arrangement are
> two facts with two owners, and neither module writes the other's.

---

## 3.3 · PURCHASING

**OWNS**
- The **purchase order** — what we asked a factory for, when we asked, what they promised.
- The approved `purchase_demand` remainder, whether its source is a Sales Order or Manual Purchase.
- `Deliver To`, supplier-facing versions and proof that the current PDF was actually sent.
- **The birth of every Carres Unit ID — OWNER RULING 2026-09-07.** An official PO issue
  creates the PO number, the PO lines (each snapshotting its Catalog stock identity mode)
  and, for every exact-unit line, exactly one permanent Unit ID per ordered piece — in ONE
  transaction, bound to the line's immutable id, for every governed destination. A quantity
  line is born with none. If classification, allocation, line binding or the ledger check
  fails, nothing is born: no PO, no consumed number, no partial line, no demand movement, no
  orphan Unit. A revision that grows an exact-unit line allocates only the additional Units;
  a reduction or cancellation retires the affected Units and never deletes or reuses an ID.
  The Unit-ID allocator is reachable only by this authority, never by a browser.
- The supplier conversation and every promise on it (append-only; a promise is never
  overwritten).
- The engine numbers: production days, order-by buffer, PO days, supplier work week.
- **Whether a demand is still to buy** — and that is a GENERATED remainder, never a second
  stored number.

**ACTIONS**
- Issue/revise a purchase order · ask the supplier for an actual date · ask about a dated late
  delivery or balance · govern supplier claims/returns/repairs · issue consignment orders/returns · cancel an outstanding demand · set the engine numbers.

**SUMMARISES** — the customer's promised date and the customer's name (to know what is urgent
and who is waiting) · free stock (to suggest, never to consume).

**LINKS TO** — the customer order · Receiving · Stock · Delivery required-arrival dates · Service
Case outcomes · Finance/AP read-only continuation.

> **The rule V1 proved by breaking it (D1): a customer order asking *"has this been bought?"*
> must ask PURCHASING, through the purchase order.** Never through a column an importer writes.

---

## 3.4 · RECEIVING

**OWNS**
- The **Receiving Session / Goods Receipt** — ONE physical delivery, one session, from a PO or CO.
- The supplier's DO reference/evidence and Carres's numbered GRN. The supplier provides its DO;
  Carres creates the GRN only after physical receiving — one cannot substitute for the other.
- The three times (goods received at · submitted at · posted at) and the append-only event
  ledger. **Amend and Void are its acts; history is never edited in place.**
- **`purchase_order_lines.received_qty` moves only through this module.**

**ACTIONS** — start from the exact PO/CO · count Order/Received/Pending quantities · record damaged,
wrong and extra separately · attach Supplier DO/evidence · post it ·
amend it · void it · return a count for a re-check.

**SUMMARISES** — the purchase order it is receiving against · the customer orders waiting on it.

**LINKS TO** — Purchasing (the PO) · Stock (where the units landed) · Supplier Claim (what the
count opened).

**UNIT RECONCILIATION — OWNER RULINGS 2026-09-01 / 2026-09-07.** Receiving never maintains a
second stock quantity, and **it verifies the identities Purchasing created — it never creates,
replaces or renumbers one.** It starts from the exact Source Document line and answers by that
line's snapshotted stock identity mode: an **exact-unit line** records one physical result for
each expected Unit ID — `Received` · `Received with issue` · `Not received` — and refuses a
quantity-only count, a foreign, duplicated, wrong-line or already-received Unit; a **quantity
line** reconciles by count and refuses any Unit ID named against it. Posting the numbered GRN
publishes those authoritative events. Stock derives the current Unit consequences; Purchasing
reads the missing remainder. The control is derived, never re-keyed:

```
Expected Units = Received Units + Not received Units
```

A received Unit with an issue is physically present but controlled and unavailable. A Unit not
received remains expected against the same source; neither result may be converted into Ready
Stock by a manual tally.

Supplier-consignment receipt preserves supplier ownership and creates no payable. Receiving
is the one receipt engine; a separate Consignment Receipt page would duplicate the physical act.

> **ONE DOOR. This is the boundary D2 restored**, and it is the sharpest example of Law C in the
> whole system: a second receive form did not create a second door onto one act — **it created a
> second RECORD of it**, which no surface could reconcile.

---

## 3.5 · STOCK

**OWNS**
- The **per-unit register** — every physical Unit, its permanent Carres Unit ID, current
  **Where**, current **Who has it**, ownership, condition, calculated availability and
  append-only physical history.
- Site-to-Site transfer and physical-count records, Unit-level differences and evidence-backed
  corrections/adjustments.
- The Month-end Stock Confirmation: the physical cut-off, reconciliation and frozen versions.

**ACTIONS** — record physical handovers through the owning Receiving/Delivery door · transfer
Units between Sites · count and count again · inspect returned/problem Units · correct a physical
record · propose an adjustment · submit month-end physical truth.

**SUMMARISES** — the Sales Order reservation and customer promise · the PO/Consignment Order and
supplier reason · Receiving session · Delivery journey · Finance valuation.

**LINKS TO** — Sales Order for choose/reserve/release · Purchasing and Supplier Claim · Receiving ·
Delivery · Service Case · Finance.

> **The register is the authority; a rollup is not.** Two base tables with no trigger between
> them was V1's trap: a rollup does not fall when a draw happens, so the same units get offered
> again tomorrow. **Anything deciding availability reads the REGISTER.**
>
> **Reservation is the Sales Order's exact-Unit promise.** Stock validates eligibility and
> reflects the binding; it does not expose a second reservation/release editor. Problems protect
> the Unit through observed facts and governed actions, never a generic operator-facing
> quarantine status.

### 3.5.1 · CROSS-MODULE UNIT RECONCILIATION — OWNER-APPROVED / LOCKED 2026-09-01

One authoritative physical event is written once and projected wherever it is needed; modules
never copy quantities into parallel ledgers.

Receiving, Stock/Warehouse and Delivery do not tally by retyping quantities into three modules.
They reconcile through the same source-document scope, permanent Carres Unit IDs for traceable
goods, quantity lines for governed interchangeable goods, and append-only physical events.

```
Receiving proves what physically arrived
→ Stock states where each received Unit is and who has it
→ Delivery states which exact Units the customer journey requires
→ Warehouse Outbound proves which exact Units were handed over
```

The shared reconciliation equations are projections, never stored replacement totals:

```
PO/Consignment scope: expected = cumulatively received + not yet received
DO/Outbound scope:     required = handed over + not handed over
Open Delivery leg:     collected = arrived + still with the recorded journey holder
                       + explicitly returned/exception-routed
Stock Count:           Portal Units versus physically scanned Units produces Difference
```

Every result drills to exact Unit IDs where Unit identity is governed. A partial event changes only
the affected Units. A scheduled collection, expected arrival or whole-document status never moves
physical authority. The owning event does: Receiving posts arrival; Warehouse records physical
handover; Logistics records its receipt and arrival; Stock derives current `Who has it` from those
facts. If two parties record different quantities, both original facts remain and the difference
creates `Needs checking`; neither side overwrites the other to make the totals match.

The lineage is always clickable: `SO → DO → Outbound handover → Unit IDs → Logistics receipt →
customer arrival proof`, and `PO/Consignment Order → Receiving Session/GRN → Unit IDs → Inventory`.
Each module may show the shared reconciliation block read-only, but only the owning door may create
or correct its event.

---

## 3.6 · DELIVERY

**OWNS**
- The **carrier**: who they are, their working days, closed dates, capacity, notice period,
  geography, staging rules and **their own pickup/delivery weekday calendars** (owner ruling
  2026-09-01 — TEOW's and TT's KL pickup days are Partner Settings facts, never staff memory).
- The **arrangement** (`ops_delivery_arrangements`, owner ruling 2026-08-24): which Logistics
  Partner carries a scope or Journey leg, the confirmed operational date and time, ETA, note,
  the partner's actual reply proof and driver/vehicle.
- The **Delivery Order document** and its lifecycle — issued by the SYSTEM through the one
  governed path when the gate is met; no Issue/Release/Approve control exists anywhere.
- The **Journey derivation**: the trip is **not a record; it is a derived view** (§6.2, frozen):
  confirmed bookings grouped by **carrier + delivery date**, including a split across trips.
  Delivery owns the ONE derivation rule (Law D), and for multi-leg journeys the ONE backward
  calculation `customer date → latest partner-warehouse arrival → KL pickup day → latest Carres
  Warehouse ready date`, which Warehouse and Purchasing consume through dated Work.
- The **proof**: the delivery photo, the signed document and the proof review (`Proof Accepted` ·
  `More Proof Required` · `Proof Rejected`).
- The **customer contact record** for a delivery: purpose, channel, person, time, result and
  reply evidence (owner ruling 2026-09-13). Silence is never a result.

**ACTIONS** — assign or change a Logistics Partner · record the arrangement inside the Monitor
row's expanded panels · record a customer contact · record the delivery result · upload and
review the proof · maintain the partner's rules in central Delivery Settings. (The SYSTEM issues
the delivery order; `Request Delivery Order` is the one governed manual door.) Every routine act
resolves to the linked Sales Order's PIC and the current recorded Work assignment. Only an order with no
PIC falls back to `Delivery Duty`, where the unresolved work remains visible with the Staff &
Duties correction door. The Loan offer and decision stay with the Customer Order.

**SUMMARISES** — the customer's promised date and confirmed booking · what the order contains ·
whether money holds it — and when it does, every party reads the same `Hold delivery` with the
reason line its role may see, from Payment's record (owner ruling 2026-09-25,
`delivery/MASTER.md` §3; Payment §3, Stock §8, Workspace §5.9 carry their sides).

**LINKS TO** — the customer order.

> ### THE ONE BOUNDARY THAT CHANGES FROM V1, AND IT IS SMALL
> **The BOOKING (a promise to a customer) stays with the Customer Order. The TRIP QUESTION and
> the CARRIER move here** — and the trip itself is a derived view, never a record (§6.2).
> V1 blurred them: a customer's confirmed date and a carrier's capacity
> lived in the same drawer, which is why a global carrier rule ended up editable from one
> customer's order (D5).
>
> **Test:** *if this customer cancelled, would the fact still be true?* The booking dies with
> them; the carrier's Saturday hours do not.

---

## 3.7 · MONEY IN

**OWNS**
- The **payment record** — what came in, when, by what method, against what.
- The receipt and the invoice.
- **`orders.paid` and the payment ledger must become ONE store owned here.** V1 has two, and
  the shared money rule is forbidden to read one of them because the other double-writes it.

**ACTIONS** — record a payment · void a payment · issue a receipt · issue an invoice · chase a
customer for money.

**SUMMARISES** — what the order is worth · whether the goods are ready (**催钱前先看货** — you
do not chase payment for goods you cannot deliver).

**LINKS TO** — the customer order.

> ### THE GATE STAYS WITH THE ORDER, THE MONEY MOVES HERE
> **The arithmetic of "what is still owed" is ONE function** (Law D) and Money In owns it.
> **Whether that number stops a delivery is the Customer Order's rule**, because it is a
> decision about the promise, not about the ledger. V1 proved they are different: a manager may
> RELEASE a delivery without FORGIVING the money, and the two answers part company on exactly
> that order.

> ### STORAGE — FROZEN (§6.1, Decision ①)
> **Money In owns the FEE** — the rate table, the one arithmetic, the charge, the collection
> and the waiver. The Customer Order owns the TRIGGER and the HOLD. The clock starts only when
> Carres can complete the agreed delivery scope AND the customer delays/refuses it; the later
> authoritative witness is Storage Start. Supplier/Carres delay and goods-not-ready days never
> charge. Stock/Warehouse supplies readiness, location, condition and photo evidence.
> The rate asks the CATALOG for the category, which closes D9's storage half by ownership.

---

## 3.8 · SUPPLIER CLAIM

**OWNS**
- The **stock/product Supplier Claim** — owned by Purchasing and opened from the affected
  Stock Unit, PO line or receipt evidence, bound to its supplier and item/source. It does not
  originate from Service Case and has no mandatory Service Case parent (owner ruling 2026-09-14).
- What we asked, what the supplier answered, **Carres' authorised supplier/stock-claim outcome**,
  and the item's outcome. Customer collection/replacement order is owned by Service Case;
  supplier execution follows Purchasing §9.5. Delivery/Stock prove physical movements.
- The supplier recovery obligation and its outstanding evidence. Finance owns credit/debit-note,
  settlement and payment facts; the Claim reads/links that external evidence, never a second
  financial ledger or a completion tick-box.

**ACTIONS** — ask the supplier · record their answer · authorise the stock-claim resolution · decide
the item outcome · split a claim · close it.

**SUMMARISES** — a related customer Service Case, if any · the purchase order · the receiving or downstream
event that found the problem · the customer order waiting on the goods, when applicable.

**LINKS TO** — Service Case · Receiving · Purchasing · Stock · the customer order.

> **A claim has no independent create button.** Staff report the problem where they discover it;
> stock/supplier problems open a source-linked Purchasing Claim directly. Service Case handles
> customer complaints separately and is not a Claim creation or approval route. `Supplier Claims`
> is the stock-claim Register; related customer context is a read-only link.

---

## 3.9 · SERVICE

**OWNS**
- The **case** — the customer complaint/service-request record, reported by the customer or
  recorded by staff on the customer's behalf. It owns the customer remedy and communication.
  A receiving/stock supplier problem belongs to Purchasing Claim; merely affecting a customer
  order does not turn it into a Service Case (owner clarification 2026-09-14).
- The shared evidence, affected item/order/document links, parties, Work, decisions, deadlines,
  history and completion evidence.

**ACTIONS** — report a problem in context · route Work to the responsible teams · drive its
steps · generate required execution documents · explain a delay · close only when every
required party/outcome is complete.

**SUMMARISES** — every linked source and execution document; it does not become the accounting,
stock, purchasing or delivery authority for those transactions.

**LINKS TO** — Customer/Sales Order · Delivery Order/event · Warehouse/Stock · PO/Receiving ·
Supplier Claim · Payment/Refund · Guarantee, as applicable.

> **ONE INTAKE RULE:** normal work stays in its owning module. When something abnormal needs
> evidence, another owner, later follow-up, investigation, hold, remedy or recovery, staff press
> `Report Problem` on the record already in front of them. The system decides whether the facts
> require a Service Case, an Operational Issue, an owning-module exception, or linked records;
> staff do not choose a module or document type first. A stock/receiving supplier-goods problem
> is reported from its Stock Unit, PO line or Goods Receipt as a source-linked Purchasing Supplier
> Claim; it never needs a Service Case.
>
> **A customer-facing case is finished when the CUSTOMER is, and all required internal or
> external outcomes are complete** — never merely when a dropdown changes.

---

## 3.10 · PEOPLE

**OWNS** — who works here, what they are owed, what they are aiming at, what the team costs, and
**which duties they hold**.

**ACTIONS** — hire · assign a duty · close a commission month · set a target · disable a login.

**SUMMARISES** — sales attributed to a person.

**LINKS TO** — the customer order (as its PIC).

> **Duty or a governed capability — never a runtime email check — decides permission.** Duty stays
> the normal owner; an Operations Superuser capability permits action without changing ownership.
> **And the PIC on an order is a POINTER to a person, never a copy of them.**

### GLOBAL DUTY AND APPROVAL ROUTING — OWNER-APPROVED 2026-09-03

Workspace owns one Staff & Duties registry for governed Duties and assignment changes. Approval and
specialist work maps to its own Duty (for example Storage Waiver Approver or Purchasing Approver);
routine order, Delivery and collection work maps to the Sales Order PIC. Delivery Duty is only the
no-PIC fallback. There is no universal ERP Manager owner. Resolution retains normal owner, today's
cover and actual actor, so absence changes today's work without rewriting history. Reassignment is
one governed owner change and never a module-local staff list.

---

# §4 · What belongs to NO screen

These are engines. They have no page, they own no record, and every module calls them.
**A second implementation of any of these is a defect, not a variation** (Law D).

| Engine | The one question it answers |
|---|---|
| **The action engine** | *What is open on this record, which one leads, and what closes it?* |
| **The word dictionary** | *What is this act called?* — one word per act, portal-wide |
| **The money rule** | *What is still owed?* |
| **The category rule** | *What kind of product is this?* — **and in V2 it just asks the Catalog** |
| **The working-day calendar** | *When is this due?* — office week and warehouse week are different, and an action that does not name its calendar is not finished |
| **The document numbering** | *What is this paper called?* — a reprint matches the signed original |

> ### THE ACTION ENGINE IS V1'S BEST IDEA AND IT SURVIVES WHOLE
> Independent tracks · one action per track · a separate decision about which one leads ·
> a broken commitment outranking everything · **and every action carrying its own trigger,
> checklist, completion evidence, due date and owner.**
>
> **In V2 it is not the Orders module's engine. It is the ERP's**, and every module raises
> actions into it. That is the difference between *"Orders shows all the work"* and *"Orders
> does all the work"* — the drift V1 measured.

---

# §5 · The boundaries V1 got wrong, and where they land

| V1 reality | V2 |
|---|---|
| Orders writes a receive | **Receiving.** Orders links. *(Already true — D2)* |
| Orders reads "is it bought?" from an importer's column | **Purchasing**, through the purchase order. *(Already true — D1)* |
| Orders reserves and releases stock units | **Sales Order** owns the exact-Unit promise; Stock validates eligibility and reflects the binding (§3.5) |
| Orders edits carrier configuration | **Delivery.** Orders links |
| Orders records a payment into a ledger nothing reads | **Money In**, and the two stores become one |
| Three functions answer "what category?" | **Catalog.** One answer, everyone asks |
| Storage arithmetic in two places | **One owner — and §6 asks WHICH** |
| A page that shows work grows forms | **Law B: a summary may never gain a form** |

**Nothing above is a new feature.** Every line is a record moving to the module that already
owns its meaning.

---

# §6 · Cross-module decisions and resolved rulings

This section records the authority decisions that fix cross-module seams. A row explicitly marked
resolved is not an Owner Decision and may not be reopened merely because a later build needs detail.

**① Where does STORAGE live? — FROZEN 2026-08-06. See §6.1, and it is the
reference pattern for every future cross-module ownership question.**

## §6.1 · DECISION ① — STORAGE, frozen 2026-08-06, and it is the REFERENCE PATTERN

> **One business concern, three modules, and the split is by RECORD, not by feature.**
> Verified against the V1 implementation before freezing — two of the three lines were already
> true in code, and the third was corrected by measurement rather than accepted as proposed.

```
CUSTOMER ORDER   owns the TRIGGER and the HOLD
                   the clock starts from the PROMISE — the delivery deadline plus the
                   grace week — because the customer owes for not collecting, never for
                   our goods sitting in our own supply chain. And whether an uncollected
                   fee stops the delivery is a decision about the promise.

MONEY IN         owns the FEE
                   the rate table and the arithmetic (ONE function — Law D), the charge,
                   the collection (a `storage` payment with a receipt), and the WAIVER —
                   writing off a receivable is a money decision, manager-gated.

STOCK            owns the WITNESS
                   the warehouse facts: when a unit physically arrived (`date_in`,
                   135/135 units carry it), where it sits, what condition. Stock
                   TESTIFIES; it does not own the clock and it does not price anything.
```

**Why the clock is the ORDER's and not Stock's — measured, then reasoned.** The V1
implementation reads ZERO warehouse facts (grepped across all three storage files:
`ops_stock_items` never appears), and that is not an accident: Jess's own rule anchors the
clock on *the next same weekday after the delivery deadline*. **The business meaning is "you
did not collect", not "your goods are here"** — goods arriving three weeks early are our
supply-chain timing and may never bill the customer. A supplier-late stretch already moves the
anchor rather than billing it, which is the same principle applied from the other side.

**The one V1 defect this ruling fixes when built:** the fee's RATE depends on the catalog
category, and V1 resolves it with the prefix-only `storageCategoryForSku` — **wrong for every
live SKU** (D9). Under this ruling Money In's arithmetic asks the CATALOG, closing that hole as
a side effect of correct ownership.

**The RELEASE discipline survives verbatim (C9):** a manager may lift the HOLD without
forgiving the FEE. The hold is the order's; the fee is Money In's; releasing one never touches
the other — that is the three-way split working, and it was proven in V1 before it was named
here.

### The reference pattern, for every future cross-module question

```
1  Find the RECORDS inside the feature — a "feature" that needs three owners is
   three records wearing one name.
2  Give each record to the module whose QUESTION it answers
      trigger/hold → the module that owns the promise
      money        → the module that owns money
      physical     → the module that owns the physical world
3  The test for each line:  "if the customer cancelled, is it still true?"
      dies with the customer  → the order's
      still true              → it was never the order's
4  One arithmetic, owned by ONE of them, called by the rest (Law D).
5  A module that merely KNOWS something relevant is a WITNESS — it testifies
   (read-only), it does not own the clock.
```

**② Does the delivery TRIP become a first-class record? — FROZEN 2026-08-06: NO.
See §6.2 — the trip is a DERIVED VIEW over confirmed bookings.**

## §6.2 · DECISION ② — THE DELIVERY TRIP, frozen 2026-08-06

> **The trip is NOT a first-class business record. It is a DERIVED VIEW.**
> Ruled by the §6.1 reference pattern, and verified against production before freezing.

```
TRIP  =  a VIEW over confirmed bookings, grouped by  CARRIER + DELIVERY DATE

  DELIVERY        owns the ONE derivation rule (Law D)
  CUSTOMER ORDER  keeps the BOOKING — the promise to the customer (§3.2)
  NOBODY          writes a trip. A derived view has no writer; to change it
                  you change its source, the booking, through the order's door.
```

**The business owns BOOKINGS. A trip is simply one way of VIEWING those bookings, not a
separate business entity** (Loo, 2026-08-06).

**Why a view and not a record — measured, then reasoned.** Production: 65 orders,
0 confirmed bookings, 0 rows in any trip store, 8 carriers — **all external** — and 1
registered vehicle. **The van is the carrier's, not Carres'**: driver, plate and route are
another company's morning decision, and the portal records only what it OBSERVED. A trip
table would be a record whose distinguishing fields Carres can never fill.

**Every question a trip answers, the view answers:** capacity = count of confirmed bookings
per carrier + day against `daily_capacity` (the calendar already computes exactly this) ·
piggyback-vs-paid-urgent = whether another booking already holds that carrier + day · the
WhatsApp manifest sent to the carrier = generated from the view. Multi-leg journeys need no
trip RECORD either, but the legs are **Delivery Journey legs, not stock movements** (owner
ruling 2026-09-01, overwriting the 2026-08-06 "a warehouse-to-warehouse leg is a stock
movement" half): a Singapore SO's KL → JB-partner-warehouse leg and its JB → customer leg each
carry their own Logistics, DO/scope, dates, handover and exact-Unit reconciliation
(`delivery/MASTER.md` §1.1, §8; `stock/MASTER.md` §5). Stock still owns each Unit's
current `Where`/`Who has it` along the way; an internal reposition that serves no customer
Journey remains Stock's Transfer.

**The upgrade clause:** the day a fact must attach to the VAN itself and to no order — a
per-trip carrier cost, an own-fleet dispatch, a signed loading manifest — the trip becomes a
first-class record THEN, owned by Delivery, and the migration is a grouping of the bookings
that already exist. Until that fact exists, a trip table is an unowned record — V1's disease.

> *Naming note: `ops_order_control.delivery_trips` (0282) is unaffected — it is the
> append-only history of bookings a later confirmation replaced, not a trip store.*

**③ Purchasing / customer-order seam — RESOLVED FROM AUTHORITY 2026-08-22.**
The customer order owns the reason and promise. Purchasing owns the generated `purchase_demand`
remainder, supplier commitment and `Deliver To`; Receiving owns the physical receipt; Stock
then owns Unit custody/location. The Sales Order reads risk and connected documents but cannot mark
goods ordered or received.

**④ Supplier Claim entrance — OWNER-APPROVED 2026-09-14.**
Purchasing controls stock/product supplier claims. Stock Unit, PO line and receiving evidence
provide the source; a Service Case is neither the origin nor a prerequisite. Customer complaints
and remedies stay in Service. Related records may link without transferring authority.

**⑤ Is Orders V1 migrated, or replaced?**
This document is the blueprint either way. **Which one it is changes nothing above and
everything about sequencing** — and it is the first thing a build plan needs.

---

## §6.3 · Diglant Subscription cross-module boundary — owner-confirmed 2026-09-22/23

**APPROVED TARGET / NOT BUILT.** The only Rental/Subscription authority is
[`rental/MASTER.md`](rental/MASTER.md), especially §4 (owner rulings), §5.6 (advance PO and later
customer SO), §5.8 (factory holding and logistics evidence), and §5.9 (service lifecycle).
Its other sections explicitly marked PROPOSAL / NOT LAW remain proposals; neither this pointer
nor circulation to other tasks approves the entire blueprint or starts implementation.

- Purchasing may issue an approved advance PO before a customer SO exists. Later SO demand
  checks eligible stock and evidenced PO supply first, buying only the verified uncovered balance.
  A date risk or missing evidence must not become a duplicate purchase. Unit/PO coverage is counted once.
- Initial completed stock remains at Diglant Klang. Carres arranges pickup; NETS is the short-term
  Klang Valley choice, not a nationwide appointment. Other regions need actual partners and rates.
  Factory holding does not prove Carres warehouse receipt, ownership transfer or Ready Stock status.
- Subscription owns contract/service facts; Sales Orders owns customer fulfilment commitments;
  Purchasing, Receiving, Stock and Delivery retain their existing writers and evidence. Customer
  receipt with accepted proof precedes service activation; pickup/intermediate arrival does not.
  Visit completion, upgrade recovery/new delivery and termination/physical recovery remain distinct.
- Actual regional volume, pickup frequency, complete delivery cost and delivery performance inform
  partner decisions. 100/200/500 are scenarios; the approximately 3–6 month review is not a lease,
  guaranteed volume or automatic warehouse move. No expansion of existing Finance/Rental billing law.

**All Portal planning/build tasks:** read these scoped owner rulings before changing a connected
boundary. Keep legacy business rules in their original scope. Do not reintroduce per-customer
procurement as the primary Diglant supply model, assign legacy nationwide partners by inference,
copy old rent-to-own terms, or promote unfinished proposals because another task mentioned them.
Use current shared repository authority; pending branch-only changes must be identified as such.

## §6.4 · The chase carries the answer door — owner ruling 2026-09-24 (APPROVED TARGET / NOT BUILT)

One rule for every module that reminds or chases an outside party — Logistics Partner, supplier,
and later the customer. The prepared remind/chase message carries one link to that party's own
scoped Portal surface, opened at exactly the rows the message names. The party's personal login
answers there, and the answer is written to the **owning module's existing record**:

```
Logistics Partner  →  Delivery arrangement (contacted, confirmed date/time, ETA, Cannot Deliver)
Supplier           →  Purchasing PO promise / delay evidence (Purchasing §§5.6.1, 5.7)
Customer (later)   →  Delivery customer contact / Payment promise, per their MASTERs
```

Work (Workspace) raises the remind/chase and closes it only from that owning record. No module
keeps a second chase or acknowledgement ledger (Law A, Law C). The WhatsApp group or chat stays
the channel; an answer given only there still needs the recorded answer plus its uploaded proof.
Sending the link is not an answer; silence leaves the row unconfirmed and chaseable.

**No-portal logistics companies — owner ruling 2026-09-24, BUILT (0581, Delivery §5.5).** A
logistics company WITHOUT a portal login (AL, TT, TEOW, EU, SSY, HOUZS …) answers through ONE
external link per delivery instead: no OTP, no PIN, no name; the actor is the COMPANY (`{company}
via external link`); one active link at a time, revoked and re-created explicitly; a save through a
valid link is that company's own record and needs no screenshot. NETS keeps its individual login. Each party's
rollout — issuing production logins and telling that party to use them — is an external cutover
needing its own owner authorisation. **NETS is first**; suppliers follow on the same rule.

## §6.5 · Outstation release — owner rulings 2026-09-24 (APPROVED TARGET / NOT BUILT)

Why: once goods leave Carres Klang for an outstation leg, a customer delay creates partner storage
charges and return cost. An **outstation order** is one whose delivery has a first leg out of
Carres Klang to another partner or warehouse (Singapore, Johor/Melaka via JB, AL/HOUZS, East
Malaysia) or whose Logistics Partner is not the Klang Valley default.

```
1. Customer confirms first   Operation sends the prepared WhatsApp and stores the customer's
                             reply proof BEFORE the first leg leaves Carres Klang. No
                             confirmation → the first leg is not handed over.
                             The message states the delivery date, the balance, the payment
                             link, and that a delay asked after the goods leave carries a
                             storage charge.
2. Money earlier             Payment must be complete 3 working days before Scheduled delivery
                             (the customer's delivery date — owner chose this anchor), not
                             Klang Valley's 2.
```

Owners: Delivery owns the confirmation contact and the first-leg handover refusal (Delivery
§14.1); Payment owns the one collection clock and its outstation timing row (Payment "Collection
timing"); Sales Orders' DO gate reads that one clock unchanged. **PROPOSAL / NOT LAW:** no COD
approval for outstation orders. Falsifier: the owner approves an outstation COD case.

## §6.6 · Supplier Platform — a supplier's own pages (owner request 2026-11-15 · BUILT · DEPLOYED 2026-11-15 · redesign and supplier-side acts 2026-11-17 · BUILT · DEPLOYED 2026-11-17 · supplier asks on the staff bell 2026-11-17 · BUILT, deploys with its pull request)

**RULING (Loo, 2026-11-15).** A supplier signs in to pages of its own and sees only what Carres
shares with it. Carres collects goods at the supplier's warehouse, so the supplier's warehouse must
see the orders coming and the pickups Carres asks for; its finance people must see the subscription
money the supplier has a share in. The first supplier is Diglant.

**The security rule, in the owner's words (2026-11-15):** the supplier's login must not be a way to
look at Carres's database or its private and confidential data, and nothing, payment included, may
be followed from those pages into Carres's system. The customer's name and delivery address may be
shown (same day).

**Two departments, a supplier's person in one or both, and each person's own access (RULING, Loo,
2026-11-17, with the owner's design "Supplier Portal v2"):**

```
Warehouse and Operation   Sales Orders · Forecast · Pickup Requests
Finance                   Collections · By Month (each subscription order's term, what the customer
                          paid, what is still to come, overdue, bad debt, and the supplier's share)
```

Within a department a person holds only what their supplier's admin gives them (Settings › Users and
access): the pages they see; on Finance, whether they see customer names, the share amounts, and
overdue and bad debt; the buttons they may use (accept pickups; mark collected with the Delivery
Order; ask for another pickup day; ask to cancel; Export; Statement PDF); and Manage users. The
server checks the same permission on every request and cuts what a person may not see before it
leaves; a hidden button is never the only lock. Carres still adds a supplier's first people in
Settings › Supplier Access (they hold every permission of their departments). From then on the
supplier's own admins add, change and remove the people of their own department: by invite email
(the person chooses a password from the one-time link), or with a password set now, which can be
required to be changed at the first sign-in (the server then opens nothing else until it is). Nobody
can take away their own Manage users, and an email that already has an account anywhere is refused
without saying where.

**What a supplier sees, the whole list.** An order is shared when it is past Draft and has at least
one line that matches the supplier's scope: a product category, a product model, a single item, or
the items bound to that supplier. Of that order the supplier sees: SO No, SO Date, stage, sale type,
Processing Date, Delivery Date, the customer's name and delivery address, its OWN lines (item,
specification, unit, quantity), when each stage was reached, and its own pickup requests. Of a
subscription order it has a share in: agreement and SO number, customer name, item, term, monthly
instalment, share rate, each instalment's due day, whether and when it was received, the amount,
and the share. **Never:** a price, cost or margin of a Sales Order, a payment method or reference,
a Stripe id, a commission, a phone number, an email, a remark or note, a staff name, another
supplier's lines or requests.

**The SO number of a subscription is the engine's (Loo, 2026-11-19: "suppose is link").** The
agreement names the Sales Order it was sold on (`rental_agreements.so_doc_no`, 0781), the same number
as on the supplier's Sales Orders page. An agreement that names none shows the portal order it was
sold through (`SO-<n>`), or `Not linked`. Nothing writes that link yet: a subscription Sales Order
made in the engine and an agreement signed in the portal are two paths that do not meet
(carry-forward `subscription-so-link-writer`).

**The specification is what the goods are, and stops there.** A line's second description ends with
`SPECIAL: …` (the add-ons, with the salesperson's free-text note among them) and `FREE · …` (the
line cost the customer nothing). The note is free text and `FREE` is a price signal, so the supplier
reads the text only up to the first of the two: size, colour, heights. The add-ons the customer
picked are cut with the note, because the two share one text. The Purchase Order is still where a
supplier is told what to make.

**Ownership (Laws A–D).** Everything a supplier reads is a SUMMARY and has no form:

```
Sales Order facts          owned by Sales Orders (the engine)      read through two database functions
Subscription money         owned by Rental / Finance (the portal)  worked out there, once (Law D):
                                                                   packages/shared supplier-finance.ts
                                                                   reads the stored share of a paid
                                                                   month, never works it out again
Pickup request             owned HERE, the one record this surface adds
```

**The pickup request.** Carres ticks the Sales Order lines it will come for and names the day
(`REQUESTED`); the supplier accepts (`ACCEPTED`), one request or many at once after reviewing the
products and units. When Carres's lorry has the goods the supplier marks the request collected and
attaches the Delivery Order Carres signed, as a PDF (one DO for several requests, or one each)
(`COLLECTED`); Carres staff may still record a collection themselves. Carres may cancel with a reason
until collection (`CANCELLED`).

**A supplier that cannot keep the day ASKS; Carres decides (RULING, Loo, 2026-11-17: "cancel or
change date is submit request, need approve by carres").** On an accepted request the supplier asks
for another day, or asks Carres to cancel. Nothing changes until Carres approves in Supplier
Pickups, because Carres has already planned the lorry; Carres may decline with a reason, and the
supplier may take an ask back while it waits. An approved day replaces the old one (the old day is
kept and shown as `Date changed`); an approved cancel frees the lines, so their Sales Orders read
`Not requested` again and wait for a new request. One ask is open at a time.

**Carres sees a waiting ask without opening Supplier Pickups (RULING, Loo, 2026-11-17: "need show up in
portal notification").** An ask nobody reads runs out: the lorry still goes on the old day, and once the
asked-for day has passed the ask can only be declined. So every ask is posted to the bell at the top
right of every staff screen. That bell is the engine's: the portal opens straight into the engine's
screens, and its own top bar is shown nowhere (measured 17 Nov 2026, which is why a first version on
the portal's top bar was taken out). It is a private notice under the bell's System tab, never a
pop-up, for every active person who can answer it in Supplier Pickups (Purchase Orders page at edit),
the Owner role included: an ask is rare and tied to a lorry already booked, and today only the Owner
role can act there. Once the ask is answered, taken back or overtaken (the pickup collected or
cancelled), its notice is switched off for everyone. The engine owns the ask, its answer and the
notice. No email, WhatsApp or Workspace task is made for an ask.

A line sits on one live request at a time. **It is a notice and its answer. It moves no stock** and
is not evidence of receipt, ownership or a Unit's handover: goods still enter Carres's books through
the Purchase Order and its goods receipt, and the Unit handover facts of Rental §5.8 and Stock stay
with their owners (§6.3). The Delivery Order PDF is the supplier's proof of the handover it saw, kept
with the request; it is not the goods receipt. Carres staff with Purchase Orders access send, collect,
cancel and answer asks; the supplier accepts, marks collected and asks, for its own requests only.

**How it is kept apart (FACT, built).**

1. A supplier's person is not staff and not a portal account. Its sign-in, session and password
   live in tables of their own; a supplier token is refused by every staff route and a staff token
   by the supplier routes.
2. The supplier is taken from the session only, never from the address or the request.
3. The columns that may leave are named in two database functions (engine migration 2012) that no
   outside caller of the database may run; the supplier routes read orders through them and nowhere
   else. A pickup request is answered field by named field. Tests plant a marker in every field
   that must stay inside and fail if one appears in an answer.
4. Subscription figures come from the portal over a signed server-to-server call; the supplier's
   browser never calls the portal.
5. Nothing is shared until Settings › Supplier Access turns a supplier on. Turning it off, or
   disabling a person, ends their sessions on the next request.
6. The supplier pages have an address of their own, `supp.carresofficial.com` (RULING, Loo,
   2026-11-16). A small Worker stands at that address and hands out the supplier pages and the
   supplier API and nothing else: the staff sign-in and the staff API do not exist there. The old
   address, `/supplier` on the engine site, sends a visitor on to it.
7. A Delivery Order PDF is kept in the engine's private file store under a path of its own and is
   handed out only through the supplier API, to people of the supplier it belongs to, and through
   the staff API. The PDFs a supplier downloads of its own orders (a Sales Order with its items only,
   a Pickup Request, a subscription order's statement) are drawn in its browser from what its page
   already shows, so a PDF cannot carry more than the page may.

**Screens (owner's design, Claude Design "Supplier Portal v2", 2026-11-17).** One header with the
pages a person's access opens, figure cards over each list, the list table whose rows open in place
(no side panel), each order's own full page, a review over the list for ticked pickup requests, and
Settings (My account, Users and access). The words are in COPY-STANDARD "Supplier Platform words".

**Forgot password (RULING, Loo, 2026-11-16: the sign-in page had none; "please add on"). BUILT.**
A person who forgot their password asks for a link on the sign-in page and is emailed one. It is
the same one-time link Carres makes in Settings, with ONE HOUR to live instead of three days,
because it travels by email. Using it ends every session the person had, and it lets a person
locked by wrong passwords back in without asking Carres.

```
Says nothing        The page and the server answer the same words for every email, and the answer
                    leaves before anything is looked up. Neither the words nor the time they take say
                    whether an email signs in here.
Who is emailed      Only a person who may sign in: active, and their supplier's access is on. For
                    anyone else nothing is sent and nothing is written.
How many            Three links an hour for one email, counted per email as wrong passwords are.
                    It stops a stranger who knows an email from filling that inbox.
Where the link is   In the email, and nowhere in the database but as its SHA-256. The message is
                    handed straight to the mail provider. It does NOT go through the engine's own
                    sender, which keeps a copy of every message it sends.
What Carres sees    Latest activity says a link was asked for and emailed, or not emailed and why.
                    Carres still makes a link by hand (`New password link`) when email cannot reach
                    the person. The switch is the engine's own: Settings › Email ›
                    `Supplier portal invites`, under the master switch.
```

**RULING (Loo, 2026-11-15): the in-engine design is accepted (choice A).** The supplier pages and
their API run inside the engine (site and Worker), with the engine's own database account. The
separation above is kept by code and its tests. **Of what was offered the same day and not taken,
one part is now built (16 Nov 2026): the web address of its own (point 6). Still PROPOSAL / NOT
BUILT:** (B) a database account for the supplier API that may run only the two functions, so the
database itself refuses anything else; (C) a separate small server and site. The Worker at the new
address is a second lock in front, not that database lock: it holds no secret and reads no
database, and what a supplier may read is still decided by the engine. Falsifier for staying on A:
a second supplier with a different scope goes live, an outside security review is required, or a
Houzs resync breaks a guard test.

**Rollout.** Deploying the code opens nothing. Giving a supplier its first production login (turning
its access on, adding a person, sending the one-time link) is the external cutover of §6.4 and needs
the owner's word for that supplier. **State (2026-11-17):** deployed with #2312 (15 Nov 2026); the
owner's redesign, supplier admins and asks with #2347 (17 Nov 2026, engine step 2017 applied). No
supplier's own person has a login. One TEST login exists, opened on 16 Nov 2026 at the owner's request so he can read
the pages as a supplier does: Carres holds it, on one supplier, with that supplier's own items and the
subscription share. It is turned off before the first real supplier is turned on (one supplier holds
the subscription share at a time; `carry-forwards.md` `supplier-test-login-is-on`). The production
evidence and what is still owed are in `ENGINEERING.md` §2; re-measure before quoting.

**PROPOSAL / NOT LAW (2026-11-15), two questions for the owner before the first supplier signs in.**
Neither blocks the build; both are about how much is shared.

```
1. How long an order stays shared   Today a supplier reads EVERY shared order past Draft, the delivered,
                                    closed and cancelled ones included, each with the customer's name and
                                    address, for as long as its access is on. One stolen password is that
                                    whole list. Recommendation: stop sharing an order 90 days after it is
                                    delivered, closed or cancelled. Falsifier: the supplier must look up
                                    an older order for a claim or a return.
2. The add-ons the customer picked  Cut today together with the free-text note (above). Recommendation:
                                    leave it so, the Purchase Order carries them. Falsifier: the supplier's
                                    warehouse prepares goods from these pages and needs the add-ons there;
                                    then they are shown as their own list, without the note.
```

**Gaps (FACT, 2026-11-15).** Subscription plans do not name their supplier yet (Rental §0), so one
supplier at a time is marked as the one paid the subscription share. Subscription billing is not
built in the engine: the Finance pages read the portal's rental agreements, and production refuses
a new agreement there while the old order book is off (`apps/api/src/lib/old-order-flows.ts`), so
the pages show real figures only once signing has a home. Engineering detail and how to run it:
`ENGINEERING.md` §2. Words: COPY-STANDARD "Supplier Platform words".

### §6.6.1 · A 3PL company on the Supplier Platform — owner ruling 2026-11-19 · BUILT, deploys with its pull request

RULING (owner, 19 Nov 2026): a 3PL company gets its own login and "can only see its own orders, not Sales Orders";
it sets the delivery date, sees Last Mile and keeps Last Mile's information up to date.

- **One platform, not two.** A 3PL company (`scm.threepl_companies`) names the supplier it bills Carres through
  (`supplier_id`). People of THAT supplier sign in to the Supplier Platform as any supplier does (same address, same
  invite and Forgot password, same per-person keys). A supplier a 3PL company bills through is a *logistics*
  supplier: its Warehouse and Operation people see **only** `Deliveries`, never Sales Orders, Forecast or Pickup
  Requests.
- **What it sees** (`v_deliveries`): the jobs Carres gave the 3PL's own lorries, drivers or helpers — a Delivery
  Order whose crew is theirs, or a Sales Order not yet on a Delivery Order whose planned crew is theirs. Per job:
  customer name, address, phone, goods and quantities, the customer's date, the planned date, lorry, driver, helpers,
  and Last Mile (left, arrived, delivered, proof received). Owner, 20 Nov 2026: also the Sales Exemption Expiry date
  (the Sales Order list's rule: its own date, else the customer's date), so the 3PL plans the day against it; the
  **Stock** of each line as the Sales Order list shows it (In stock / Part / Not in stock) and, for goods not in, the
  earliest date of the Purchase Orders bought for that line (`Goods due <date>`), so the 3PL knows when a job can go;
  goods grouped by category with each line's variant; and the **Balance** the customer still owes (the live figure
  of the Sales Order list), for collecting on delivery. Never a price, cost, margin, payment detail, salesperson,
  supplier or another 3PL's job.
- **What it does** (`a_deldate`): sets the planned delivery date of an open job. It writes the Sales Order's planned
  date through the engine's own header writer and history (`advanceSoGeneration`, `recordSoAudit`, source
  `carres-3pl`), the same door as Delivery Planning; the customer's original date never changes. Recorded in
  `carres_supplier_events` as `delivery_date_set`.
- **Last Mile updates** are recorded by the driver on the driver's phone page (`Last Mile Delivery (Driver)`, staff
  code and PIN) exactly as before: one door for proof of delivery, stock and the Sales Order. The 3PL's page shows
  what was recorded. NOT BUILT: the 3PL's office changing a job's lorry, driver or helper, or recording a delivery
  itself; each needs its own door reused from Delivery Planning, not a second one.
- **Tabs, Incoming PO, Delivery Order and region lorry (owner, 11 Dec 2026) · BUILT, deploys with its pull request:**
  the tabs follow Delivery Planning: `To deliver` = Pending Schedule, `Pending delivery`, `Overdue` (owner chose its
  own tab), `Delivered`, `All`. Each job carries the board's own state (`derivePlanningState` over the stored stock
  status, catalog category and the stored override), so the two pages agree. An `Incoming PO` column names each
  not-in-stock line's own POs with their ETA, the Sales Order list's rule (`soLineBoundPoNumbers`: POs bought for the
  line, cancelled left out, ETA = latest revised PO-line date else the header's, none once received). A job with a
  Delivery Order has `Download Delivery Order`: a PDF drawn in the browser from what the page already shows (no price,
  no salesperson), because the staff DO kit reads the letterhead through the staff sign-in.
  Delivery Regions has a `Default lorry` per region code (engine migration 2027). Saving it writes the lorry, with the
  lorry's usual driver and helper, onto every live order of that region (its primary region, as on the board) that has
  no delivery order and no crew yet; the 15-minute schedule does the same for new orders. Each order is filled once
  (`scm.carres_so_lorry_defaulted`), so a lorry staff change or clear is never put back; changing the default moves
  only orders still carrying the old default untouched.
- **The Delivery Order opens by itself (owner, 11 Dec 2026) — BUILT, PR pending:** two days before the delivery date
  the board shows (amended, else the customer's), dated on that delivery date; a date saved or confirmed inside those two
  days (Delivery Planning board, or the 3PL's own page) opens it at once, otherwise the 15-minute schedule does.
  Delivery `§3.2` holds the rules: it goes through the same door a person uses, as the SYSTEM staff row, never
  waives "not ready" or "short stock", and leaves orders with a Delivery Order already, a past date, and a Delivery
  Order a person cancelled for the same date to people (`carres/auto-do.ts`, engine migration 2028).
- **Giving a 3PL a login (owner, 19 Nov 2026: "create the 3PL, then open his account here"):** on 3PL Companies,
  open the company (double-click), choose its Supplier and save, then `Invite person` in `Login for this 3PL`: name
  and email (the company's contact person and email are offered). One press switches that supplier's access on (a 3PL
  needs no Sales Order scope), adds the person under Warehouse and Operation, and **emails** the set-password link,
  which works once for **three days**; it is also shown once to copy for WhatsApp. Forgot password links stay one
  hour. Each person there also has `New link` (emailed, three days) and `Disable` / `Enable` (owner, 20 Nov 2026);
  turning off the whole company stays in Settings › Supplier Access, where a 3PL's supplier carries a `3PL` mark.
  Staff-added people in Settings › Supplier Access are emailed their link the same way. Turning on a real 3PL is a
  §6.4 cutover and needs the owner's word, as for any supplier.
- **Its own name, not the supplier's** (owner, 19 Nov 2026: "what they see should not be the supplier's"): a 3PL's
  people see the 3PL company's name in the header, their department reads `Logistics`, the first page after choosing a
  password is already Deliveries (sign-in, the link and /auth/me answer alike), their own Users and access offers only
  Deliveries keys, and every invite email says "delivery pages for <3PL>".
- **Its own address** (owner, 20 Nov 2026: "the link still says supplier"): a 3PL signs in at
  `https://3pl.carresofficial.com/logistics`; every link a 3PL person is sent (invite, new link, Forgot password) is on
  that address. The same Worker serves it (`LOGISTICS_HOST`), with `/logistics` in place of `/supplier`; the
  supplier address is unchanged.
- **The list** shows each job's goods and quantity, the Sales Exemption Expiry date, and the delivery date is set
  right in its column (a date picker, as on Delivery Planning).
- **Not mixed with goods suppliers.** One login system, separate data: each supplier sees only its own rows; a
  supplier a 3PL bills through sees only Deliveries; a goods supplier never sees Deliveries.

## §6.7 · What Carres pays and who Carres buys from — owner ruling 2026-11-16 (BUILT · DEPLOYED 2026-11-16)

**RULING (Loo, 2026-11-16).** A dealer and a salesperson must not be able to see the cost of an item
or who Carres buys it from. Asked the same day whether bd should: "Bd also don't need to view."
Whoever sells sees every selling price and nothing of what Carres pays.

**Who does see them.** Three roles: principal, operation, finance. Nobody who sells does: not a store
login (dealer, salesperson, showroom), not bd, and not any role added later until it is named
(`COST_ROLES`, `packages/shared/src/cost-visibility.ts`).

**What counts.** A cost in any form (a SKU's cost, a sofa combination's cost by height, a special
add-on's cost, a fabric's cost and stock figures), the supplier of an item, the supplier's own item
code, and the supplier's share of a rental. The price a customer pays for a reward line (the PWP
price) is a selling price and is not one of them.

**What this means for every module (Law A, Law B).** Cost and supplier are Purchasing's and Catalog's
facts. A surface for someone who sells may summarise a product; it may never carry these facts along,
shown or not shown: what reaches their browser is what they can read. A new route, page, document or
export for a store or for bd is checked against this before it ships.

**The buying side is closed to them as a whole.** Suppliers, purchase requests and orders, receiving,
supplier claims, purchase returns, repair orders, what Carres owes and pays its suppliers, stock units
(each names its supplier) and the supplier's share of a rental: a role that does not see cost reads
none of it. bd remains an internal role for everything else it does (stores, accounts, orders).

**How it is enforced** is engineering and lives in `ENGINEERING.md` §3: the API leaves the fields out
of what it sends, the database answers on the product tables only through the API, and on the buying
side not at all.

---

# §7 · What Orders V1 leaves behind

**The evidence base.** It is the only place in the business where the whole customer journey
has been built end to end, and its measured record is what everything above rests on.
**Measured behaviour is the evidence base for architectural decisions; it is not a template.**

**Kept as law, not as code:**

```
one record, one owner            three independent tracks, none hiding another
a summary never gains a form     the promised date never moves
a door, never a duplicate        the customer is the last to know
one arithmetic, many readers     a waiting state is not an action
the portal records only          an action with no measurable completion
what it OBSERVED                 is not an action
```

**Not fixed inside V1, and deliberately:** D3 · D4 · D5 · D8 · D9. **Each one is a question
about where a responsibility belongs**, and this document is where that is answered.
**Some of them will disappear because the responsibility moves.**

**A redesign changes only the responsibility being redesigned.** Unrelated responsibilities
remain unchanged until they have their own approved decision. D1 and D2 were fixed in place
because each was a production-critical defect; **the rest are architecture, and architecture is
decided here first.**
