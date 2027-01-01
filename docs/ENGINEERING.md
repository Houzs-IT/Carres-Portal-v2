# ENGINEERING — the stack, the repo, and how work reaches production

> **Open this when you need a specific answer. Do not read it to start work** — that is
> `CLAUDE.md` plus your module's MASTER.
>
> Everything here is mechanics. **Rules live in the Constitution; business lives in a MASTER.**

**Local notes stay on your own computer.** Never commit a daily handoff, a session diary or a
path from your own computer (`C:/Users/…`, `/Users/…`, `.codex/…`) to any file in this repo.
This applies to every person and every chat. Keep these notes in a folder outside the repo.
A PR that adds them is sent back.

---

## 1 · Stack — do not deviate without asking

| Layer | Technology |
|---|---|
| Web | Vite + React 18 + TypeScript + React Router 7 + Tailwind 3 + TanStack Query 5 + Zustand 5 |
| Web UI | **Radix primitives** (behaviour) + the Carres kit (appearance) + `lucide-react` + `sonner` + `react-day-picker`. **NOT shadcn/ui** |
| API | Hono v4 on Cloudflare Workers (Wrangler) |
| Shared | zod schemas + db-types + domain types + adapters in `packages/shared` |
| DB | Supabase Postgres + RLS + RPCs + Auth + Storage — project `kfprgpjpaffedghytstl` |
| Deploy | Cloudflare Pages (web) + Cloudflare Workers (api) |
| Packages | pnpm v9 + workspaces + Turborepo |

**Never introduce** Next.js, Vercel, Express, Prisma, Drizzle, NextAuth, MUI, Chakra,
Bootstrap, styled-components, redux, or any ORM other than supabase-js. **Ask first.**

```
apps/web/         Vite SPA      → Cloudflare Pages
apps/api/         Hono          → Cloudflare Workers
packages/shared/  db-types · domain · adapters · zod schemas
supabase/         migrations + seed
```

---

## 2 · Architecture

```
Browser (Vite SPA)
  ↓ Authorization: Bearer <Supabase JWT>
Hono on CF Workers   — verify JWT, validate with zod, apply business rules
  ↓ user JWT (RLS)  |  service_role (admin/cron only)
Supabase (Postgres + RLS + RPCs)
```

**Auth is the one exception:** `signInWithPassword` / `signUp` / `resetPassword` go straight
from the browser to Supabase Auth. Everything after login goes through Hono with the JWT.

| Boundary | Rule |
|---|---|
| Browser → Hono | Hono trusts nothing. Always `jose` JWT verify + zod payload validate |
| Hono → Supabase (user op) | Forward the user JWT. **RLS is the security boundary** |
| Hono → Supabase (admin/cron) | `service_role`, restricted to specific routes |

**`SUPABASE_SERVICE_ROLE_KEY` — red line.** Cloudflare Workers secrets only. Never in source,
never in a committed `.env`, never referenced from `apps/web`, never logged, never in a
response. **Grep `apps/web/dist` for `SERVICE_ROLE` before every commit; it must be 0.**

### The engine — Houzs's Service Cases, Projects and Supply Chain, unchanged

`engine/` is Houzs-ERP's own code (frontend, backend, scripts), currently Houzs **`c780a870b`**, run as its
own Pages site (`carres-scm`), Worker (`carres-scm-engine`) and Supabase project. The portal shows it in a
frame (`SupplyChainEngine.tsx`), signs the person in, and draws the menu (the only menu). On those pages the
one top row is Houzs's own top bar inside the frame (workspace tabs, search, Refresh, presence, bell; no company
switcher or profile menu), and the Carres header and Tasks card stand down (owner, 11 Nov 2026). The menu: every Service Cases, Projects
and Supply Chain row maps to an engine page in `portal-nav.ts` `ENGINE_PAGES`, in Houzs's order and words.
Rule: the engine's screens match Houzs except the theme; Carres edits live only in `engine/frontend/src/carres/`,
the files the commits below name, and the Carres config files.

**What the frame hands the engine (16 Nov 2026).** A framed site of another origin gets a browser feature only
when the frame hands it over. The frame hands over ONE: writing to the clipboard (`SupplyChainEngine.tsx`
`FRAME_ALLOW`, the frame's `allow`). Without it Chrome and Edge refuse every Copy button in the engine; it was
found on Settings › Supplier Access (`Could not copy`). Measured in Chrome 157 on a two-site model that sends the
portal's own `Permissions-Policy`: with no `allow` the page answers `NotAllowedError … blocked because of a
permissions policy`, with it the text is copied. Reading the clipboard, the camera, location and the phone's
share sheet are not handed over; the engine pages that would use them are listed in `carry-forwards.md`
`engine-frame-has-no-camera-location-or-share`. `SupplyChainEngine.test.tsx` pins the list, so it is widened on
purpose and never by accident. DEPLOYED 16 Nov 2026 (#2322, `d222f847b`): the three sites and the Worker report
that commit, and the live bundle carries the frame's `allow`. **Owed:** a signed-in press of `Copy`.

**The old Carres pages of these three areas are removed** (owner, 11 Nov 2026). `OperationApp.tsx` mounts only
the engine frame (`/operation/sc/<row>`) and Carres's own pages (Workspace, Leave, Subscription); every old address (`/operation/orders…`, `/operation/procurement…`, old `?tab=`
values) redirects to the nearest engine row (`portal-nav.ts` `retiredRedirect`). Some old operation code is still
in the tree because Finance (old) and the print pages import
it; no menu row or address opens it. Code nothing reachable used any more (unused `lib/queries.ts` hooks, the
Delivery Monitor/Delivery Orders register helpers, the case wizard, `ReportProblemModal`, the `/api/it-support`
route) was removed on 12 Nov 2026. Also on 12 Nov the Workspace task feed stopped carrying supply-chain work
(Workspace MASTER banner) and the five API routers that only it and the removed pages read were deleted:
`/api/operation/purchasing/requests` (Manual Purchase), `/api/operation/stock`, `/api/operation/purchase-returns`,
`/api/operation/repair-orders` and `/api/ops/issues`. With the PO, supplier-answer and delivery task panels gone,
the old Carres Sales Order workspace (`SalesOrderWorkspace`, `OrderDetailDrawer`, `so-detail/*`, `so-batch/*` and
the order components they mount, about 70 files) is no longer reachable from any page; it is left for a separate
removal PR. The dealer POS does not import it. Old Carres tables
and API routes stay: Finance, POS, Rental and the Workspace still read them, and the server still refuses new
orders in the old order book (`OLD_ORDER_FLOWS`).

**Outside-party portals, prints, survey and Staff & Duties (owner, 12 Nov 2026).** Replaced by Houzs engine
pages. Removed from the web: the supplier (`/supplier/*`), warehouse (`/warehouse/*`) and delivery partner
(`/delivery-partner/*`) apps, the run sheet, service case, service note and pickup-event print pages
(`/print/run-sheet`, `/print/service-case/:id`, `/print/service-note/:id`, `/print/pickup-event/:id`; the last was
opened only from the supplier app) and `/survey/:token` (Houzs's engine serves its own survey). A `supplier`,
`warehouse` or `partner` login now lands on the `This portal moved` card (`components/WrongPortal.tsx`
`PortalMoved`, the same signpost card as the wrong-domain one); their old addresses fall to it too. Removed from the
API (no remaining caller, proven by grep of `apps/web/src` and `engine/`): `/api/partner/*` (dashboard, fleet,
orders, deliveries, pickups, pickups batch, pod), `/api/supplier/*` (activity, me, pos, products, threads),
`/api/warehouse/*`, `/api/pickup-events`, `/api/storage/dos`, `/api/ops/service-notes`, `/api/ops/service-cases`,
`/public/service-survey` (and its Resend sender, the `SURVEY_EMAIL_FROM` binding, now unused), `/api/operation/fleet`,
and the partner/thread doors under `/api/operation/pos` (`lp-accept-inbound`, `lp-reject-inbound`,
`relocate-inbound`, `:poId/threads`, `:poId/receive-threads`). The daily PO / GRN rota cron (`cron/duty-rota.ts`,
0671) is removed: PO and GRN Duty went with Carres Supply Chain. Kept because something still calls them:
`/api/operation/workspace-duties` and `/api/operation/staff` (Finance (old) collection owner, backdate requests and
payment records), `/api/operation/leave` (Workspace → Leave), `/api/operation/work-activity` (the activity check),
`/api/operation/partners` and `/api/principal/partners` (the principal's logistics companies),
`/public/delivery-link` (the external logistics link). **Staff & Duties goes to Houzs Team:** every door that opened
it (the collection owner's `Nobody assigned to this order` line, the Purchasing Approver refusal, `?tab=staff-duties`,
`/operation/settings/staff-duties`) opens Houzs's Team › Departments (`/operation/sc/team-departments`;
`TEAM_DEPARTMENTS_DOOR` / `TEAM_DEPARTMENTS_HREF` in `packages/shared/src/payment-collection-owner.ts`) and says
Houzs's words, `Team › Departments`. No table or function is dropped; those now unused by any Carres code are
listed in the pull request that removed them (branch `chore/remove-partner-pages-staff-duties`) and stay until a governed migration retires them.

**System rows, Settings and IT (owner, 11 Nov 2026; completed 12 Nov 2026).** The menu's SYSTEM group is Houzs's
Team (Directory · Org Chart · Departments · Mailboxes · Roles & Permissions; its row opens `/team?tab=hub`), Mail
Center, Announcements, the IT module (Change History · AI Usage; its row only opens and shuts, as Houzs's IT group
has no page), Change Log, Assistant, Agent Console (`/agents`), IT Support and OCR, each an engine row in Houzs's
order, words and icons. Every top-level entry in the engine's `navOnly.ts` KEEP list now has a portal place
(`portal-nav.system.test.ts` reads KEEP and fails on a missing one); Houzs's own gates (`it.pages.view`, `*`,
`scm.changelog.read`, `org.assistant.use`) stay inside the engine, so a row the person may not use opens Houzs's
refusal. Houzs draws Mail Center and Announcements in its Operations section; the portal keeps them in SYSTEM where
the owner put Mail Center on 11 Nov. Not rows, as in Houzs: Sales Entries (`/sales`, commented out of Houzs's menu)
and the DO / SI / DR detail listings (`/scm/reports/*-detail-listing`; no Houzs menu entry or page links them). The Settings gear opens Houzs's `/settings` (`/operation/sc/settings`) and `Report a problem
to IT` opens Houzs's IT Support row (the portal's own `/api/it-support` route and its `IT_HUB_URL` /
`IT_HUB_API_KEY` Worker secrets are no longer used; the secrets can be deleted). A Sales Order's `Report a problem`
opens Houzs's Service Cases row. Removed: the Carres HR area (`/hr*` → Team hub), the Carres Settings
workspace (`/operation/settings/*` → Houzs Settings), the Issue Tracker and Sales invoice lines (→ Sales Orders)
and the Operations Payments rows (Finance keeps Monitor and Payment Records). `hr` logins enter `/operation` for
the System rows only; the engine opens for them only once its `ENGINE_ROLES` (engine/backend/src/carres/sso.ts)
admits `hr`.

**Meetings (owner, 22 Nov 2026).** The meeting rooms Houzs, Hookka, Theconts and Carres share live in the Houzs IT
Hub (`/api/v1/sys/meetings`); the engine has Houzs's Meetings page (Houzs-ERP #5927 and #5928: `routes/meetings.ts`,
`services/meetingsDirectory.ts`, `pages/Meetings/*`, `pages/MeetingBook.tsx`, `mobile/MobileMeetings.tsx`) and the
portal draws it as the System row `Meetings` before IT Support (`portal-nav.ts`, `navOnly.ts` KEEP). It uses IT
Support's two settings, `IT_HUB_URL` and `IT_HUB_API_KEY_<company code>`, and is hidden with IT Support where they are
unset. Booking needs no permission; adding and changing rooms and the change log need Houzs's `meetings.manage_rooms`
(Team › Roles & Permissions). Carres differences, each marked `// Carres`: every Carres person is sent to the hub as
company `Carres` (`carres/meetings.ts`, backend), and a guest booking link carries `https://erp.carresofficial.com/book/…`
(`carres/meetings.ts`, frontend), which the portal sends on to the engine site's no-login booking page
(`apps/web/public/_redirects`). Since 12 Dec 2026 the page files in `pages/Meetings/` (calendar, dialogs, admin tabs and
the guest booking page; `pages/MeetingBook.tsx` only re-exports it) and `lib/meetings.ts` are copies of the Houzs IT Hub's
(`frontend/src/pages/meetings`, 11 Dec 2026); `pages/Meetings/kit.tsx` is the one adapter to this app and its header lists
every other difference. A meeting file opens in the browser only as png, jpeg or pdf (`OPENS_INLINE`, and
`SAFE_FILE_TYPES` in `routes/meetings.ts`). The staff list goes to the hub once an hour from the engine's 5-minute cron. Meeting
emails are written by the hub and sent from here: `services/meetingMail.ts` collects Carres's with its hub key, sends
them through `sendEmail` (this engine's Resend and carresofficial.com) and reports each result; it runs after a booking,
change or cancel and from the 5-minute cron (reminders). WhatsApp reminders wait for the Meta setup.

**Houzs Finance (owner, 11 Nov 2026).** The engine's Finance module is on (`navOnly.ts` KEEP has `Finance`;
only `/scm/hr` stays hidden, since Carres keeps people in Team). The menu draws Houzs's Finance group as one
row after Supply Chain: To do · Money today · Money in ▸ · Money out ▸ · Bank & cards ▸ · Books ▸ · Reports ·
Setup ▸, 32 engine rows (`fin-*` in `ENGINE_PAGES`), Houzs's words, order, icons and addresses; the row opens
To do (`/scm/finance`). Reports opens the first report (P&L) and every report lights it
(`ENGINE_ROW_ALIASES`). To do and Payment requests carry Houzs's counts (`finance-todo`,
`payment-requests-waiting`, via `carres:badges`). `finance` logins see that group in `/operation` (and nothing
else there) and may open the engine (`ENGINE_ROLES` in the portal API and the engine); like every non-principal
account they start on the engine's "New member" role until the owner picks a role on Team > Roles &
Permissions. The old Carres Finance (`/finance/*`) is kept, moved to the very bottom of the menu as
**Finance (old)**. No migration was needed: every table and RPC the Finance code reads is in the engine
migrations (`apply_customer_credit_to_si` and `entity_audit_writable` are absent in Houzs too; the code falls back).

**Finance: Carres rulings (Chew, 16 Nov 2026).** Finance MASTER §0.0. Behaviour that differs from Houzs runs only
while the Worker variable `CARRES_FINANCE_RULES = "on"` (`engine/backend/wrangler.toml`; `src/carres/finance-rules.ts`), so
Houzs's tests run unchanged: the voucher preparer may not check it (`carres/pv-preparer.ts`, hook in
`payment-vouchers.ts`), and sold-line cost comes from the PO (`carres/po-line-cost.ts`, hooks in
`accounting-performance.ts`, `accounting-product-profit.ts`, `accounting-dashboard.ts`). A card payment needs its approval code
(`carres/card-approval-code.ts`, hooks in `mfg-sales-orders.ts` and `sales-invoices.ts`; a trigger in migration 2014 for every
other door), and a live invoice refunds up to its credit notes (`carres/credited-refund.ts`, hook in `scm/lib/pv-refund.ts`). The new `BANK_CHARGES` role
(`acc/rules.ts`, default Houzs's `900-B001`) and migration `2013_carres_finance_rules.sql` set Carres's accounts and
rights. Chew's chart itself is data in the engine database, never a committed file (it names people). The engine's
own pure-logic suite fails 46 tests on main already (Carres numbering and names); a change must add no new failure.

**Sales Orders list header (owner, 19 Nov 2026).** The owner kept Houzs's table unchanged (one value per cell,
dates, columns) and changed only the top of `pages/scm-v2/MfgSalesOrdersListV2.tsx`, each spot marked `// Carres`:
the title alone (no eyebrow or description), the four cards folded into a closed `Summary`, `More filters` in the
table's own toolbar (`toolbarExtra`; in Cards view it stays beside the status pills), so Table / Cards sits on the
right. The quick-actions button (`components/QuickActionsFAB.tsx`) is Carres orange on every page. The
`SO-Round1-Carres.patch` that also restyled the table and rewrote `components/DataTable.tsx` was not taken: it
would make every Houzs resync conflict.

**Sales Orders list look (owner, 23 Nov 2026).** From the SO-Round1 design the owner took, besides the header: the
table's look on the Sales Orders page only (40px header, 52px rows, 8px corners, light blue under the pointer and when
ticked, soft status badges), all in `engine/frontend/src/carres/so-list.css` with theme tokens (dark mode follows); the
page body carries the class `carres-so-list`, and `components/Badge.tsx` gains one `data-badge-tone` attribute. Empty
cells are blank, never "—" (Constitution): `components/DataTableRowCells.tsx` showDash returns nothing (every list),
and the Sales Orders columns that write their own dash are wrapped by `carres/blank-dashes.ts`. Export is unchanged:
it exports the columns on screen. The two-line cells and the DataTable rewrite stay out (Houzs resyncs).

**Sales Order: Carres rulings (owner, 12 Nov 2026).** Four places where the engine's SO (desktop New SO and
edit, phone form, scan-to-SO, backend checks) differs from Houzs, each marked `// Carres:`:
1. *Deposit before Proceed / Processing Date is 50%*: `processingDateThresholdFor` (backend
   `scm/shared/order-rules.ts`) gives the HOUZS row 2990's 50%. It BLOCKS (owner, 12 Nov 2026; Houzs dropped
   its money gate on 20 Aug 2026 and other companies keep that): a Processing Date or a move into the proceed stage
   is refused while the collected deposit is below 50% of the order total, with "Deposit RM x of RM y needed (50%)
   …". Applied on create (counting the payments the form records right after, `pendingDepositSen`), header edit of
   a new or changed date, `/status` (Proceed, and Draft → Confirmed with a date), amendment approval, and told
   before saving by `POST /validate`. Rule: backend `scm/lib/carres-deposit-gate.ts`.
2. *No fairs: Showroom, or Project instead.* The Fair picker, "Earlier fair? Order date" and "No fair" give way to
   a Showroom pick with a Project group (`engine/frontend/src/carres/SalePlacePicker.tsx`, rules in
   `carres/salePlace.ts`). A new order starts with the salesperson's own showroom (Team › member › Sales venue ›
   Showroom) and follows the Salesperson until someone picks; none set means pick before saving. Stored in the
   existing columns (backend `scm/lib/carres-sale-place.ts`): a showroom is the order's `venue` with `fair_match`
   NO_FAIR, a project is `project_id` with the project's name as `venue`. The keyer-fair rule is off
   (`KEYER_FAIR_COMPANY_CODES` empty); a confirmed create, the /validate check and Draft → Confirmed require a
   showroom or a project. Options: `GET /mfg-sales-orders/sale-places`.
3. *Sale type: Outright or Subscription* (default Outright) on `scm.mfg_sales_orders.sale_type`, migration
   `2006_so_sale_type.sql` (also re-creates the list view with the column). On the SO form, detail, quick view,
   list (column + server funnel), phone and PDF. Subscription billing is not built.
4. *Two address lines (owner, 14 Nov 2026, reversing PR #2301).* The SO and the DO both use Address Line 1
   and 2, the same as Houzs. The SO form (desktop `components/SoAddressLines.tsx`, phone `MobileNewSO`), the
   phone detail, the print (`soStreetTail` in `vendor/scm/lib/order-address.ts`) and Copy as new
   (`lib/soCopyLines.ts`) show or carry lines 1 and 2 only, and line 2 no longer spills into line 3, so nothing
   typed on an order is lost on SO -> DO -> SI. `mfg_sales_orders.address3/address4` stay; old rows keep their
   values. Migration `2011_four_address_lines_on_documents.sql` (applied to the engine database before the
   reversal) added `address3`/`address4` to `delivery_orders`, `sales_invoices`, `delivery_returns`,
   `consignment_delivery_orders` and `consignment_delivery_returns`; those columns exist but nothing reads or
   writes them, by owner decision. Do not drop them without a new migration and the owner's word.

**3PL Deliveries on the Supplier Platform (owner, 19 Nov 2026; rules in ERP-ARCHITECTURE §6.6.1).** Backend
`engine/backend/src/carres/supplier/deliveries.ts` (jobs on the 3PL's own fleet, read with named columns only; the
date through `advanceSoGeneration` + `recordSoAudit`), routes `GET /deliveries` and `POST /deliveries/date` in
`routes.ts`, keys `v_deliveries` / `a_deldate` in `perms.ts`, `supplier.logistics` on `/auth/me`. Frontend
`carres/supplier/DeliveriesPage.tsx`; `Shell.tsx` gives a logistics supplier only that tab. No migration and no Houzs
file touched. Tests: `frontend/src/carres/supplier/deliveries.test.ts`; the statement guard in
`tests/carresSupplierPlatformGuards.test.ts` admits the three fleet constants. Opening a 3PL's login from its own form: backend `carres/supplier/threepl-login.ts`, staff routes
`GET/POST /api/carres/supplier-access/threepl/:threeplId[/invite]`; staff-made links (invite, Add person, New link) are
emailed through `invite.ts` (`supplier_invite` channel); frontend `carres/supplier-staff/ThreeplLoginPanel.tsx`,
mounted with one `// Carres` line in Houzs's `pages/scm-v2/ThreePLCompanies.tsx` (its test mocks the panel). A 3PL's own address `3pl.carresofficial.com`: a second custom domain on `carres-supplier-site`
(`LOGISTICS_HOST`, pages under `/logistics`); frontend `carres/supplier/host.ts` `BASE`; backend
`carres/supplier/address.ts` `pagesUrl` picks the address for every link; `deploy-engine.yml` checks it after deploy.

**Supplier Platform (owner, 15 Nov 2026; rules in ERP-ARCHITECTURE §6.6; BUILT · DEPLOYED 15 Nov 2026; the owner's
redesign DEPLOYED 17 Nov 2026).** A
supplier's own pages inside the engine, a Carres addition, each Houzs file it touches marked `// Carres:`.
- *Supplier side.* Site `/supplier/*` (`engine/frontend/src/carres/supplier/`): a surface of its own in
  `routing/appSurface.ts`, mounted in `main.tsx` outside `AuthProvider` and `AuthGate`, with no staff client and no
  staff install prompt. API `/api/carres-supplier/*` (`engine/backend/src/carres/supplier/routes.ts`), mounted in
  `index.ts` BEFORE the staff gate and gated by its own session (`carres_supplier_sessions`). Sign-in address:
  `https://supp.carresofficial.com` (its own address, below). The first address,
  `https://carres-scm.pages.dev/supplier`, sends a visitor on to it.
- *The look (owner's redesign, 17 Nov 2026: Claude Design "Supplier Portal v2"; #2347).* The supplier pages draw
  their own parts and no longer the staff list's: `Shell.tsx` (the header with the tabs a person's access opens, the
  grey page bar, the stepper), `ListTable.tsx` (search, row and column counts, Export to xlsx of the rows and columns
  showing, Wrap, Columns with widths kept in this browser only, ticking, totals, the open row, the cards),
  `ui.tsx` (badges, figure cards, toasts, the motion), `Calendar.tsx` (the new-day picker), `data.ts` (one shared
  reading per list; Sales Orders reads every page, 200 at a time), `docs.ts` (the PDFs drawn in the browser with
  jspdf: an order's own items, a pickup, a subscription statement), `supplier.css`, and `SettingsPage.tsx`
  (My account, and Users and access for a supplier's admin). Nothing of the staff table, its saved layouts or the
  staff client is imported, and only `api.ts` calls `fetch`: `supplierSurface.test.tsx` fails on either, and signs
  a supplier in and clicks through every page, failing on any request outside `/api/carres-supplier/*` and
  `/api/track/company`. At `supp.carresofficial.com` the staff API answers 404 anyway, and that address holds no
  staff token. Carres's own staff parts of the old file moved to `carres/supplier-staff/parts.tsx`.
- *Who may see and press what (owner, 16 Nov 2026).* `perms.ts` is the list of keys per department; every supplier
  route checks its key on the server (`routes.ts` `need`), so a hidden button is also refused. `people.ts`: a
  supplier person holding Manage users in a department adds, changes and removes that department's people of their
  own company only, never their own Manage users or themselves; an email of another company, or a Carres staff
  email, is refused with one sentence that names no company. An email the company already has: a person its own
  admin removed comes back as if added fresh (the name, password and access given now, the other department not
  restored); a colleague in the other department gets this one too and signs in as before (no password set, no
  link); a person Carres turned off stays off until Carres turns them on (the last status change recorded in
  `carres_supplier_events` decides who turned them off). `invite.ts` mails the invite (Resend
  directly, as Forgot password does, with the same switch); a person given a password with
  `must_change_password` reaches only who-am-I, sign out and Change password until they choose their own
  (`routes.ts` `ownPasswordFirst`). A person Carres adds holds every key of their department.
- *Pickups the supplier marks collected, and asks.* `POST /pickups/collect` takes the Delivery Order PDFs
  (checked as PDFs, at most 10 MB each), stores them in the `POD_BUCKET` store under `carres-supplier-do/`, then
  moves the requests all or none, and takes the files back if they could not move. `POST /pickups/:id/ask`
  (`date` or `cancel`) and `/ask/withdraw`; Carres answers in Supplier Pickups (`POST /:id/ask/approve`,
  `/:id/ask/decline`) and reads the PDF (`GET /:id/do`).
- *The ask on the staff bell (owner, 17 Nov 2026).* `carres/supplier/ask-notice.ts`: after a supplier's ask is
  saved, `routes.ts` posts it (after the answer leaves) through the engine's one machine-notice path,
  `services/personalNotice.ts` `postPersonalNotice`, source `supplier_ask`: a private announcement under the bell's
  System tab. The people are every active staff member whose page access, resolved with sign-in's own
  `resolveMemberPageAccess`, reaches `scm.procurement.po` at edit (Supplier Pickups' gate), wildcard roles
  included (unlike `permissionHolders.ts`; ERP-ARCHITECTURE §6.6 says why). The title starts with the request
  number; every act that ends the ask (approve, decline, take back, collected by either side, cancelled) switches
  that notice off (`takeDownAskNotice`) and refreshes its people's cached banners. Supplier Pickups opens on
  `?tab=` and `?open=` from its address. Measured 17 Nov 2026: the portal opens every staff address into the
  engine's screens and shows its own top bar (`GlobalTopBar.tsx`) nowhere, so a first version that put the asks
  there (#2349) was taken out.
- *Carres side.* Settings › Supplier Access (`carres/supplier-staff/SupplierAccessTab.tsx`, API
  `/api/carres/supplier-access`, needs Settings at full) and Supply Chain › Procurement › Supplier Pickups
  (`/scm/supplier-pickups`, API `/api/carres/supplier-pickups`, the Purchase Orders page access: view to read, edit
  to act; portal row `supplier-pickups` in `portal-nav.ts`).
- *Database.* Engine migration `2012_supplier_platform.sql`: nine `carres_*` tables (row level security on, no
  policy, no `anon` / `authenticated` grant) and the two functions that name every column a supplier may read
  (`carres_supplier_scope_items`, `carres_supplier_scope_orders`). The engine deploy applies it on merge.
  Migration `2017_supplier_pickup_asks_and_people.sql`: `carres_supplier_users.perms` (the keys a person holds per
  department) and `must_change_password`; on `carres_pickup_requests` the supplier's ask and Carres's answer, the
  day an approved move came from, the supplier person who marked it collected and the Delivery Order's file key,
  with checks that an ask lives only on an accepted request and a Delivery Order only on a collected one.
- *Finance.* The engine asks the portal: `POST /engine/supplier-finance`
  (`apps/api/src/routes/engine-supplier-finance.ts`), signed with the secret the two Workers already share
  (`CARRES_SSO_SECRET` on the engine, `SCM_ENGINE_SSO_SECRET` on the portal) under its own purpose word, over the
  `CARRES_PORTAL` binding. Arithmetic: `packages/shared/src/supplier-finance.ts`. No new secret, binding or
  portal migration.
- *Sign-in limits.* Five wrong passwords lock an EMAIL for 15 minutes, counted in the database
  (`session.ts` `takeTry`). Each try is written before it is counted, so tries sent at the same moment cannot
  all slip under the limit. Signing in and the current password on `Change password` share the ONE count; when
  the email is locked by tries made on `Change password`, every session of the person ends, and when it is
  locked by tries at the sign-in page the person who is signed in stays in. Only a set-password link starts the
  count again, and the link signs the person in, so Carres can let a locked person back in even while the wrong
  tries go on. A good sign-in forgives nothing (it would tell a real email from an unknown one). A session is
  opened by one statement that checks the password is still the stored one, so an old password cannot leave a
  session behind a reset. Nothing is counted per address: behind the site's `/api` proxy every browser arrives
  as Cloudflare's one Worker address, which is not written down either (`credentials.ts` `callerAddress`; open
  risk in `carry-forwards.md`). A session lasts 12 hours; a set-password link 72 hours, once.
- *What else guards it.* A supplier page is never drawn inside a frame: the site sends it with
  `frame-ancestors 'none'` and `X-Frame-Options: DENY` (`functions/_middleware.ts`), and because the staff page
  at `/` may be framed and can move to `/supplier` without a new document, the app also draws nothing for a
  supplier page when it is framed (`main.tsx`). The staff pages stay frameable by the portal. The supplier API
  answers carry no `Server-Timing`. The two scope functions cannot be run by `PUBLIC`, `anon` or
  `authenticated`: the engine's role and the server's service key can. The supplier pages read the company's
  public name from the public `GET /api/track/company` and everything else from `/api/carres-supplier`.
- *Forgot password (owner, 16 Nov 2026; rules in ERP-ARCHITECTURE §6.6).* `POST /api/carres-supplier/auth/forgot`
  (`routes.ts`) answers `{ ok: true }` for every body and hands the work to after the response
  (`lib/after-response.ts`), so the answer and its timing say nothing. The work is `reset.ts` `sendResetLink`:
  `session.ts` `requestReset` finds a person who may sign in (active, access on), writes the ask BEFORE counting it
  (`MAX_RESET_MAILS_PER_EMAIL` = 3 in `RESET_WINDOW_MINUTES` = 60, per email, as `takeTry` does for wrong
  passwords) and makes the link with `issueLink({ forgot: true })`, which lives `RESET_LINK_HOURS` = 1.
  `mail.ts` hands the message to Resend directly with `RESEND_API_KEY` and `EMAIL_FROM`. It does NOT call
  `services/email.ts` `sendEmail`: that sender writes the whole message into `email_outbox`, and the message
  holds the link, which is kept nowhere but as its SHA-256 (a guard test pins it). A send that fails is not
  retried. The ask's own row in `carres_supplier_events` ends as `reset_mailed` or `reset_not_mailed` with a fixed
  sentence in `detail.reason`, which Settings › Supplier Access shows under Latest activity
  (`access.ts` `recentActivity` `note`). The engine's switch is honoured (`isChannelEnabled("supplier_invite")`:
  Settings › Email › `Supplier portal invites` and the master switch; neither has ever been set, so on). Screens:
  `SupplierApp.tsx` `ForgotPage` at `/supplier/forgot`, `Forgot password?` on the sign-in page, `Ask for a new
  link` on a link that cannot be used. Tests: nine in `tests-pg/carresSupplierPlatform.pg.test.ts` (real
  Postgres), the email and the guards in `supplier.test.ts` and `carresSupplierPlatformGuards.test.ts`, three in
  `supplierSurface.test.tsx`.
- *The supplier's own address (owner, 16 Nov 2026: `supp.carresofficial.com`).* A Worker of its own,
  `carres-supplier-site` (`engine/backend/src/carres/supplier-site/worker.ts`, `wrangler.supplier-site.toml`),
  stands in front of the supplier pages and the supplier API and serves nothing else of the engine.
  `/api/carres-supplier/*` and `/api/track/company` go to the engine Worker over a service binding; every other
  `/api/*` answers 404, so the staff API does not exist at that address; a file comes from the engine site; a
  page under `/supplier` is the site's one page; any other page is sent to `/supplier`. It holds no secret and no
  database, and it answers at that one host: a request for any other host, its own `workers.dev` address
  included, gets 404 before anything else is decided. (`workers_dev` is `true` in its config because with it
  `false` wrangler lists the zone's routes first, which the deploy token may not read: the first deploy failed
  there on 16 Nov 2026. `carres-portal-v2-api` deploys its custom domain the same way.) The address is a Worker
  custom domain, made by the LAST step of the
  engine deploy (`deploy-engine.yml`), which then checks it: the page answers, the supplier API answers 401, two
  staff routes answer 404, and the page carries `frame-ancestors 'none'`. On the screen side the app is the
  supplier pages and nothing else at that address (`carres/supplier/host.ts`, `routing/appSurface.ts`). The
  address Carres shows and builds links on is `supplierPublicUrl` (`carres/supplier/address.ts`):
  `SUPPLIER_PUBLIC_URL` (set in `wrangler.toml` to `https://supp.carresofficial.com`), the engine site when it is
  not set. The first address moved: the engine site's `functions/_middleware.ts` (`supplierMoveTo`) answers a
  supplier page opened at `carres-scm.pages.dev` with a 302 to the same path at the new address. Only that exact
  host, so a preview and a local run keep showing `/supplier`; only a page being read; and never in a circle,
  because the Worker at the new address asks the site for its one page at `/` and for files by their own paths.
  Tests: `tests/carresSupplierSite.test.ts`, `functions/supplierFrame.test.ts`.
  **Never give the engine Worker's own `wrangler.toml` a `routes` line:** that switches its `workers.dev` address
  off, and the engine site and the portal reach the Worker there (the test pins it).
- *Houzs files touched* (re-apply on a resync): backend `src/index.ts` (three mounts), `src/types.ts`
  (`SUPPLIER_PUBLIC_URL`), `scripts/data/date-format-allowlist.json` (the pickup calendar's month heading),
  `src/middleware/requestLog.ts` (no `Server-Timing` on the supplier API); frontend `src/main.tsx`,
  `routing/appSurface.ts`, `routing/routeManifest.ts` (Houzs's count plus one, as `routeManifestDrift.test.ts`
  says), `App.tsx`, `pages/Settings.tsx`, `lib/routeLabels.ts`, `lib/browserStorageRegistry.ts`,
  `functions/_middleware.ts` (the frame rule, and the move of `/supplier` to its own address); and three shared
  parts, for every page that uses them: `components/ResizableDetailDrawer.tsx` (`inert` while closed, so the Tab
  key cannot reach a panel that has slid out of view), `components/ColumnsDrawer.tsx` (its subtitle names custom
  fields only on a table that has them), `components/SearchScopeHint.tsx` (`1 record`, `1 match`).
- *Tests.* Backend `src/carres/supplier/supplier.test.ts`, `tests/carresSupplierPlatformGuards.test.ts` (where the
  routes sit; every statement parameterised) and `tests-pg/carresSupplierPlatform.pg.test.ts` (real Postgres,
  `TEST_DATABASE_URL`, skipped without it; it re-runs steps 2012 and 2017 first, so it tests the files as they
  are); frontend
  `src/carres/supplier/supplierSurface.test.tsx`, `functions/supplierFrame.test.ts`; portal
  `apps/api/src/routes/engine-supplier-finance.test.ts`, `packages/shared/src/supplier-finance.test.ts`. The
  engine's own suites are not part of `ci.yml`: run them by hand before merging an engine change.
- *Giving a supplier access.* Settings › Supplier Access: choose the supplier, tick what it sees, tick
  `may sign in`, Save, Add person, send the one-time link. Nothing is shared before that.
- *Production, measured 15 Nov 2026 (re-measure before quoting).* #2312 merged as `9d8f75cb4`; both deploy
  runs passed. Step 2012 applied 12:11 UTC: nine tables, row level security on, no policy, none readable by
  `anon` or `authenticated`, all owned by `scm_engine`; the two functions not executable by `PUBLIC`, `anon` or
  `authenticated`. Zero rows of access, people, sessions and pickup requests. Without a login: the supplier
  API answers 401 with no token and with a made-up one, on the Worker and through the site; the two Carres
  routes answer 401 without a staff sign-in; `/supplier` pages come with `frame-ancestors 'none'` and
  `X-Frame-Options: DENY` and staff pages do not; a wrong sign-in with a made-up address answered 401 twice
  and left two `signin_failed` rows (`deploy-check@example.invalid`, no address recorded); the portal's
  `/engine/supplier-finance` answers 401 unsigned; the portal bundle carries the `Supplier Pickups` row.
  **Owed:** the signed-in walk of Settings › Supplier Access and Supplier Pickups by the owner, and the first
  supplier's own sign-in, which is a cutover that needs the owner's word. The engine's `/health` reports no
  commit, so the deployed commit is known from the deploy run, not from the server.
- *16 Nov 2026: one test login, for the owner (re-measure before quoting).* Opened at the owner's request so
  he can read the supplier pages. The rows were written straight to the engine database, the way Settings ›
  Supplier Access writes them: access on with the supplier's own items and the subscription share, one person
  with both roles, one set-password link of which only the SHA-256 is stored. Its three
  `carres_supplier_events` rows carry `via: database` and no staff member, so they are told apart from a
  change made on the page. Measured the same day: the scope function shares one order with it, and the live
  `POST /api/carres-supplier/auth/link` answered 200 for its link and 404 for a made-up one, using neither.
  Which supplier and which email are not written here: this repository is public. **Owed:** the owner's
  signed-in walk of the supplier pages, now possible, and turning the test login off before a real supplier is
  turned on (`carry-forwards.md` `supplier-test-login-is-on`).
- *Production, measured 17 Nov 2026 (re-measure before quoting).* #2347 (the owner's redesign, supplier admins,
  collecting with the Delivery Order, asks) merged as `2be678e7b`; both deploy runs passed, and the engine deploy
  printed `applying: 2017_supplier_pickup_asks_and_people.sql` at 17:22 UTC on 16 Nov (01:22 on 17 Nov in
  Kuala Lumpur), then checked the supplier address. A signed-in walk with the test login at
  `supp.carresofficial.com`, reading only: the five tabs (the test person holds both departments, every key, from
  the step's backfill), Sales Orders with its open row, Forecast, Pickup Requests, Collections with the portal's
  month schedules, By Month, Settings and Sign out, with no request answered 4xx or 5xx. The browser console showed
  only Cloudflare's own analytics script failing its integrity check, which this code does not load.
  Its `tests-pg` suite is not run by CI; it passed 59 of 59 on PostgreSQL 16 by hand, building all 215 engine steps
  from empty, and again re-running 2012 and 2017 on the built database.

**What the engine leaves out of Houzs, and what it needs to run** (checked 12 Nov 2026 against Houzs `efa70b116`,
after normalising the recolour; carried unchanged to `c780a870b`, where the Carres edits and Houzs's 16 commits
met in only `mail-center.ts` and `fair-binding.ts`, both merged cleanly): the only non-colour differences are the Carres integration (`src/carres/*`, the
frame/top-bar branches in `Layout.tsx`/`TopNavbar.tsx`/`App.tsx`/`main.tsx`, `backend/src/carres/sso.ts`), the brand
name and blank Branding defaults, `CR-` document numbers, the Carres hosts and dev fallbacks, showroom venues in
`fair-binding.ts`, and the supplier-code check in `ProductModels.tsx`. Every loading feature is Houzs's unchanged
(lazy routes, boot preload, react-query, service worker, `_headers`, vite build). Left out on purpose: HR, AutoCount
Sync, POS Admin and Venture Portal Feed (`navOnly.ts`). Not wired yet: the scan queue (`SCAN_QUEUE`, Houzs
`houzs-scan-ocr`; without it scans run in `waitUntil`), the metrics dataset (`ERP_METRICS`, optional). Features that
wait for a secret answer that they are not set up and the rest of the page works: `ANTHROPIC_API_KEY` (GRN/SO/PI/
payment/credit-note/stock-take/lorry-invoice scans, bill and PV reading, 3PL bills, assistant, floorplans,
announcement translation), `vars.ENGINE_GOOGLE_MAPS_API_KEY` at build plus Worker `GOOGLE_MAPS_API_KEY` (maps,
geocoding, routes), `RESEND_API_KEY` (mail), `CONNECT_WEBHOOK_URL`/`_KEY` (chat), `SENTRY_DSN`, `APNS_*` (iPhone push), `VELOCITY_*`, `ONEMAP_*`.
`TOTP_ENCRYPTION_KEY` is different: without it two-step codes still work but their secrets are stored unsealed.

**Resync from a newer Houzs main** (last done 17 Nov 2026, `d9607372d` → `24f0c5e35`, 15 commits, migrations 1195–1198, three-way merge with no conflict;
earlier 17 Nov 2026, `27ebfce6a` → `d9607372d`, 4 commits, migration 1194;
16 Nov 2026, `b14535068` → `27ebfce6a`, 17 commits, migrations 1190–1193;
before that 14 Nov 2026, `c780a870b` → `b14535068`; migrations 1188–1189
copied verbatim and built on PGlite (201 applied, 0 failed); the engine deploy applies them on merge
(`deploy-engine.yml`, `apply.mjs --ci`, only when `ENGINE_DATABASE_URL` is set; check that run before
calling them applied):
1. Replace `engine/{frontend,backend,scripts}` with `git archive <houzs-sha>` of the same folders; commit unchanged.
2. `node engine/scripts/carres-recolor.mjs engine/frontend/src engine/frontend/index.html engine/frontend/tailwind.config.js`; commit.
   Since Houzs's dark mode (#5636) the palette lives in `engine/frontend/src/theme.css` as `--hz-*` channels:
   keep the Carres light, print and dark values there (the recolour script does not touch channel triplets).
3. Re-apply the Carres edits: `git diff <recoloured old import> origin/main -- engine/` with `git apply --3way`
   (equivalently: a throwaway repo with the recoloured old Houzs as base, `engine/` as one branch and the
   recoloured new Houzs as the other, `git merge`, then apply `git diff engine..merge` to `engine/`).
   The first import (`f6e9ca924`) itself changed 16 files (Carres wrangler settings, dev fallbacks to
   localhost); check they survived. **Check both `wrangler.toml` files name the Carres account, buckets and
   URLs, never Houzs's** — a conflict there once reverted to Houzs's production settings.
4. Copy Houzs `backend/src/db/migrations-pg/*.sql` newer than the last copied one into
   `engine/backend/scripts/carres-db/migrations/` as the next `11xx_<original name>`, verbatim.
   Build a throwaway database from that folder (PGlite) before merging; the owner applies them to the
   engine database with `engine/backend/scripts/carres-db/apply.mjs`.

**Carres master data in the engine** (`engine/backend/scripts/carres-db/load-carres-master-data.mjs`, owner decision
13 Nov 2026). ONE command, run by the owner from `engine/backend` on the machine that holds Houzs's masked local
database (`houzs_local`): `node scripts/carres-db/load-carres-master-data.mjs` (optional `--suppliers <xlsx>`,
`--skus <restructure workbook>`, `--dry-run`, `--no-skus`). It asks once for the engine connection string (hidden,
like `apply.mjs`; refuses the portal's project), shows a rolled-back dry-run summary, then applies after the project
ref is typed back, all in one transaction: D removes the hand-made test rows (supplier 400-T001 while it is not the
AutoCount THE CONTS row, SKU/model TEST-PILLOW, warehouse TKL; stops if anything else uses them) · A copies from Houzs
only categories, Products › Maintenance and SO Maintenance (all of Houzs's main-company entries) · C writes Carres's
three warehouses (KLG-WH01 default, PJ-HQ showroom, KLG-SVC service) and maps Selangor, Kuala Lumpur and Putrajaya to KLG-WH01 · B
upserts the 40 AutoCount suppliers by code · E loads the owner-reviewed restructure workbook (83 models, 322 SKUs,
supplier bindings, sofa combos, and the maintenance entries Houzs lacks). Re-runs change nothing. No Houzs suppliers,
SKUs, warehouses, customers, staff, Finance, delivery rates or venues; no selling prices; no stock balances. Known gap:
the engine's Houzs venue alias (`scm.canonicalize_venue`, `canonical-venue.ts`) stores the showroom name
"PJ Showroom" as "2990s PJ" on warehouses and orders until that alias is removed.
`seed-from-houzs.mjs` is the Houzs copy on its own: by default the same three groups, `--only=<groups>`, or the old
whole-catalogue test copy behind `--full` (never for the real engine database); `--classify` lists every Houzs table.
Before go-live, transactions start clean (CLAUDE.md §6); this master data is configuration.
**The same load as a migration, no paste:** the hidden-prompt paste kept failing, so `--emit-sql <file>` writes the
identical load as one idempotent SQL file (`engine/backend/scripts/carres-db/emit-sql.mjs`) and touches no engine
database: upserts by code, parents found by code in subselects, every `company_id` = the company with code HOUZS, the
test-row clean-up as a guarded DO block that stops if anything else uses those rows. It builds a throwaway local engine
schema (on the houzs_local server, dropped afterwards) only to read columns. The result is migration
`2008_carres_master_data.sql`, which the engine deploy applies with `ENGINE_DATABASE_URL` (`apply.mjs --ci`). It is
generated: to change the data, regenerate into the NEXT number, never edit an applied file. Stock balances are not in
it; the owner loads them later.
**Team in the engine** (migration `2010_carres_team.sql`, owner decisions 13 Nov 2026): Houzs's roles and titles
(copied from `houzs_local`, no people; Houzs's "HR" and "New Member (no access)" roles are NOT copied because
`carres/sso.ts` makes its own starting roles by those names), the four departments Management · Operation · Warehouse ·
Business Development, the titles COO · Administration Assistant · Business Development (Owner is Houzs's), the real
staff pre-created by lower-case email so their first portal visit links to that row (sso.ts finds by email), and the
Kelana Jaya showroom KJ-SR (street blank for the owner). New members start on their department's role: Management →
the full-access Owner role · Operation → Ops Exec · Warehouse → Storekeeper · Business Development → BD Exec; an
existing account keeps its role unless it is still on "New member". A person reaches the engine only when their
portal role is in `ENGINE_ROLES` (operation, principal, hr, finance).

**AI Connector** (owner, 12 Dec 2026, option B: the full MCP connector, like Houzs ERP's). A member of staff adds
`https://carres-scm.pages.dev/api/mcp` to Claude or ChatGPT as a custom connector and signs in with their own Carres
login. Code: `engine/backend/src/carres/mcp/` (the read-only part of Houzs's `routes/mcp.ts` and `services/mcp-*.ts`,
renamed `crmcp_` / `crmcpr_` tokens), tables in engine migration `2029_carres_ai_connector.sql`.
- *Sign-in.* OAuth 2.1 with dynamic client registration and PKCE S256. `GET /api/mcp/oauth/authorize` sends the
  person to the portal's `/connect-ai` (`CARRES_PORTAL_SITE`, default `https://erp.carresofficial.com`); that page
  asks `POST /api/operation/scm-engine/mcp-consent`, which signs the same HMAC statement as sign-on
  (`SCM_ENGINE_SSO_SECRET` / `CARRES_SSO_SECRET`) with `purpose: "mcp-consent"` and the request id, and the engine
  (`POST /api/mcp/oauth/consent`) issues the code. A statement with a purpose never signs anyone in (`carres/sso.ts`).
  Who may connect: a portal role in `ENGINE_ROLES` with an active engine account (found by email, as sign-on does).
  Discovery `/.well-known/oauth-*` is on the Worker and forwarded by the site (`functions/.well-known/[[path]].ts`).
- *As the person, read only.* Every tool call re-enters the engine in-process as a GET with the person's token
  and a per-isolate header (`carres/mcp/inner.ts`); `middleware/auth.ts` accepts a `crmcp_` token only that way and
  only for GET/HEAD, then every route runs with the person's own role, page access and company scope. The token
  is re-checked on every call (account turned off = refused at once). Credentials are always stripped; cost and
  margin are stripped unless the person is a finance / product-cost viewer (`services/pmsAccess.ts`). Sign-in,
  mail, sync, the sign-on door and the supplier API are never readable (`carres/mcp/access.ts`).
- *Tools.* whoami · search · fetch · list_modules · list_endpoints · erp_get (`page`/`limit` or `offset`/`limit`;
  `all_pages` up to 2,000 rows / 40 pages, says where to continue; the engine has no cursor-paged list) ·
  get_document {number} (exact match only; key data, page link, the LIST of files with fileIds, never bytes) ·
  get_file {id, part} (re-opens the owning record as the person, serves only a file on its list). Trading-document
  PDFs are drawn in the browser in this engine, so get_document answers with the page link; service cases and
  (finance) project debriefs come back as the server's HTML printout itself (`text/html` resource; over 10 MB,
  get_document {number, part}).
- *Files* (owner 13 Dec 2026, all Houzs-group systems; `carres/mcp/file-parts.ts`, ported from Houzs PRs #6513 and
  #6514): every file is in the reply itself, never a link; nothing is stored for it and there is no download route.
  PNG / JPEG / GIF / WebP -> `image`; anything else -> `resource {uri: carres-file://<kind>/<id>/<name>, mimeType,
  blob}` (a name, not an address). At most 10 MiB raw per reply; bigger takes `part` (1..N) and the reply says
  `{fileName, mimeType, size, parts, part, next}`. A PDF is cut by pages (pdf-lib) into whole PDFs
  `<stem>-pages-<a>-<b>-of-<N>.pdf`; an unreadable PDF and anything else go as byte ranges `<name>.part<k>of<N>`
  (`application/octet-stream`, join in order with `copy /b`). Over 100 MiB the reply names the file and its size
  and sends nothing. Names and uri segments use only letters, digits, `-` `_` `.` (`safeSegment` / `safeFileName`,
  extension lower-cased, never percent-encoded: the iPhone Claude app cannot download a name with `%20`). Each call
  reads the whole file once through the page's route as the person (no Range reads), so a file near the Worker's
  memory limit can fail.
- *Record and limits.* One `mcp_calls` row per call (who, app, tool, target, status); 60 calls a minute and 3,000
  a day per person, counted from that log. Not built yet: a screen listing connections and the call log, and a
  disconnect button (today: remove the connector in the AI app; an account turned off in the engine stops at once).
- *Houzs files touched* (re-apply on a resync): backend `src/index.ts` (mounts `/api/mcp`, `/.well-known`,
  `setMcpApp`), `src/middleware/auth.ts` (the `crmcp_` branch). Tests: `tests/carresMcpConnector.test.ts` (real
  engine: connect flow, a role without the page refused through the connector and logged, token refused directly
  and for writes), `tests/carresMcpUnits.test.ts`, `tests/carresMcpFileParts.test.ts`; portal `apps/api/src/routes/operation/scm-engine.mcp-consent.test.ts`.

---

## 3 · RLS performance — three rules that are not optional

The old HV Portal has 130 policies and a lagging dashboard. Do not repeat it.

1. **Custom JWT claims.** A Supabase Auth Hook injects `role`, `dealer_id`, `supplier_id`,
   `partner_id` into `app_metadata` at login. Policies read `auth.jwt()`, **never a function
   that queries `app_users` per row.**
2. **InitPlan wrapping.** `( select auth.app_dealer_id() )`, never the bare call. PG14+ runs the
   wrapped form ONCE per query; the unwrapped form runs per row.
3. **`stable` marker.** Every helper in the `auth` schema is
   `language sql stable security definer`. Missing `stable` defeats the planner's caching.

Baseline, passed and still enforced: dealer 50 active orders < 100ms · principal dashboard
summary < 500ms · operation 4-column kanban < 200ms.

### Who a policy and a function answer — measured and repaired 15 Nov 2026 (0776 · 0777)

Everything in `public` is reachable by name through the data API with nothing but a signed-in token: a
table through its policies, a function if the role may execute it, and a new function is executable by
every signed-in account unless a migration says otherwise. **A signed-in account is not yet a Carres
account.** It may be an outside party's login, a disabled login whose token has not run out, or an
account with no row in `app_users`. Thirty-one policies and thirty-eight functions gave such an account
the same answer as a member of staff; the first policy was written in `0002` and the rest were copied
from it, because nothing failed.

- **A policy says who.** `(select public.is_carres_or_seller())` for what Carres and the stores both use
  (an ACTIVE principal, operation, finance, bd, hr, dealer, salesperson or showroom account);
  `(select public.is_internal())` for Carres only; or a rule that names the row's owner. Never
  `auth.uid() is not null`, `true`, or `auth.role() = 'authenticated'`: `pnpm ci:migrations` refuses a
  new one (`scripts/migration-open-policy.mjs`). These helpers read `app_users`, wrapped in a
  sub-select so they run once per query (rule 2). Rule 1's token claims scope rows; they do not decide
  whether an account is one of ours, because a role in a token outlives the row that granted it.
- **A function that runs as its owner asks who is calling, or a person cannot call it.** A helper that
  only other functions call: `revoke all on function … from public, anon, authenticated` (functions
  that run as their owner still reach it, and so does the service key). One the server also runs asks
  `is_internal() or is_server_call()`.
- **A view that runs as its owner asks in its `WHERE`** (`rental_plans_pos`, `fin_order_departments`,
  `gl_line_departments`).
- **`scripts/check-open-access.sql`** asks these three questions of the live database (and two more
  about cost, below), read-only; each of its five blocks should return nothing. Run it after a migration that adds `SECURITY DEFINER` functions and
  before any release that gives an outside party a login. CI cannot read a function's privileges
  (carry-forward `a-new-function-is-callable-by-every-signed-in-account`).

Who was measured reading the 28 tables `0776` narrowed (`apps/api` routes and their guards, 15 Nov
2026): the POS catalogue bundle (`GET /api/catalog`) and the order-edit recomputes read 23 of them for
dealer, salesperson, showroom, bd and the internal roles; `company_profile` is read for every session
and the page falls back to built-in values without it; `address_list_overrides` by the POS address
fields; `catalog_config_history` and `product_sku_identity_history` by Catalog Maintenance only;
`warehouses` and `delivery_partners` by internal routes. Supplier, partner and warehouse logins have
had no app here since 12 Nov 2026 and read none of them. `GET /api/catalog` has no role guard of its
own and answers 500, not 403, to a role that cannot read `floor_config`; no page of such a role calls it.

### What Carres pays and who Carres buys from — owner, 16 Nov 2026 (0778 · 0779 · 0780)

**The rule.** A cost, a supplier and a supplier's own item code are for three roles: principal,
operation, finance (`COST_ROLES` in `packages/shared/src/cost-visibility.ts`; the database's twin is
`sees_cost()`). Nobody who sells receives them: not a store login (dealer, salesperson, showroom) and
not bd, which is one of Carres's own roles but whose work is selling and looking after the stores.
A role added later receives none until it is named in both places.

**Why more than one layer.** Everyone who sells needs the product tables, and the same rows hold the
cost. Row-level security chooses rows, never columns. So:

1. **The API leaves the fields out.** `GET /api/catalog` sends a role that does not see cost
   `catalogWithoutCost(...)`: `cost`, `supplierId`, `supplierCode` on a SKU, `costByHeight` on a sofa
   combo, `cost` on a special add-on, `cost` / `supplierCode` / `stock` on a fabric, all `null`. The
   rental sign-up answer drops the supplier's share, and the three rental reads that return it
   (`/rental/config`, `GET /rental/agreements`, `/rental/agreements/:id/collections`) are for the roles
   that see cost. `cost-visibility.test.ts` walks the catalogue's shape for every key that names a cost
   or a supplier: adding one fails until it is hidden.
2. **The buying side answers such a role not at all.** Eighty tables carry one more policy, the same on
   each and RESTRICTIVE, `cost_and_supplier_are_internal`:
   `sees_cost() or not is_carres_or_seller()`. It is ANDed with whatever the table already allows, so
   no existing policy was rewritten and a later permissive policy cannot undo it. In words: an active
   Carres or store account reads or writes the table only if it sees cost; any other kind of account
   (a supplier's, a partner's, a warehouse's) is left to the table's own policies. The tables: suppliers
   and their offers and settings; purchase requests, demands and purchase orders with everything hung
   on them; receiving; supplier claims, purchase returns and repair orders; what Carres owes and pays
   its suppliers; `order_line_costs`, `fin_opening_stock`, `catalog_config_history`, `service_cases`;
   stock units (`ops_stock_items` names each unit's supplier, and the stock views read it as their
   caller); and the four rental tables that hold the supplier's share. The list is in `0780` and again
   in block 4 of `scripts/check-open-access.sql`; a test keeps the two equal.
3. **The six tables needed in order to sell answer such a role only through the API.** `product_skus`,
   `catalog_fabrics`, `sofa_combo_pricing`, `special_addons`, `purchasing_settings` and
   `order_supplier_threads` carry the same restrictive policy with one more way through:
   `or is_through_carres_api()`. That is true when the request carries, in `x-carres-api`, the one value
   in `private.carres_api_secret` (a schema the data API does not serve). Only the service key can read
   that value (`carres_api_secret()`), and only the API Worker holds the service key. A direct read of
   those tables by a store or by bd finds no rows, whatever the tables' other policies say.

**The door opens per route, never per account** (`apps/api/src/lib/api-door.ts`, `DOOR_ROUTES`;
`middleware/api-door.ts` puts the value on that one request's copy of `env`, which every route already
hands to `userClient`). Open: `GET /api/catalog`, `/api/orders/*`, `/api/pwp-codes/*`. These are the
routes a store and bd sell through that read the product tables (measured 16 Nov 2026: the catalogue,
and the price, lead-time, delivery-fee and promotion checks an order runs), and what they send back
carries no cost. On every other route such a role's read of those tables finds nothing, so a route
written for the office cannot hand over a cost by accident. A role that sees cost never needs the
door; its requests are not touched.

- **A new route that must read a product table for someone who sells** joins `DOOR_ROUTES`, after
  checking what it sends back. Until then its read is empty for them: the safe way to be wrong.
- **A new table that names a cost or a supplier** gets the restrictive policy and joins block 4 of
  `scripts/check-open-access.sql`. Block 5 finds one that was forgotten, by the names of its columns and
  what it points at; a table it reports that is not buying-side joins block 5's short reviewed list with
  the reason. If someone who sells must read part of such a table, give them a function that runs as
  its owner and returns only that part, or put the table behind the API door. Never a column filter in
  the page.
- **A later migration that rewrites one of the six `_read` policies must keep the condition**
  (`pnpm ci:migrations`, `REBUILT_POLICIES`). The restrictive policies are written by a loop and have
  no statement of their own to pin: block 4 reads them live.
- **A function that runs as its owner and returns a cost or a supplier asks `sees_cost()`**, not
  `is_internal()`, which answers bd. Two did not: `catalog_fabrics_set_cost` (now `sees_cost()`, pinned
  in `REBUILT_GUARDS`) and `create_rental_agreement`, which handed the supplier's share back to whoever
  signed the customer up (it now does so only for an account that sees cost).
- **If the Worker cannot read the value**, a request on a door route from a role that does not see cost
  is answered `503 server_not_ready` and retried, never run against tables that answer "nothing" (an
  order would be priced wrong). A role that sees cost is never refused. `GET /health/api-door` says
  whether the header reaches the database and matches; it is asked with the service key and says
  nothing about an account.
- **Replacing the value** (`update private.carres_api_secret set token = replace(gen_random_uuid()::text
  || gen_random_uuid()::text, '-', ''), set_at = now()`): each Worker isolate re-reads within five
  minutes. Until it does, door routes read nothing for a store and for bd, so do it outside selling
  hours and read `/health/api-door` after.

**What bd still does, unchanged** (measured 16 Nov 2026): its pages call the same routes a store's do,
plus its own for stores and accounts. Every order function they call runs as its owner, so placing and
changing an order never depended on what bd itself could read. What bd lost is direct reading of the
buying side, the stock views, and the three rental reads above; none of its pages used them. bd cannot
sign on to the engine (`routes/operation/scm-engine.ts`).

Measured the same day, by calling them as each account: of 34 functions that run as their owner and
mention a cost or a supplier, 33 refuse a dealer, a showroom and a bd login (`42501`) and the other
(`pickup_event_render_payload`) fails before it answers anyone, on a table that no longer exists. No
view and no other policy reads the five product tables. The web app reads no table directly.

The engine database is closed the other way round. `engine/backend/scripts/carres-db/engine-owns-all.sql`
runs after every apply: row-level security on for every table in `public`, no privilege on any for the
two public roles, and the next table the admin makes is not granted to them. The engine reads `public`
as the tables' owner and `scm` with the service key, so it is not affected. Twenty-one tables that
Houzs steps had created were readable and writable with the project's public key until then (all
empty). Test: `engine/backend/tests-pg/carresPublicKeysReachNothing.pg.test.ts`.

---

## 4 · Code conventions

- **Database** `snake_case` · **`db-types.ts`** `snake_case` matching rows · **`domain.ts`**
  `camelCase` for UI. **Conversion happens only in `packages/shared/src/adapters.ts`.**
- Components `PascalCase.tsx`, one default export. Utilities `kebab-case.ts`.
  **Never barrel-export from `apps/*`** — only `packages/shared`.
- Import order: external → `@carres/shared/*` → `@/*` → relative.
- **No magic strings.** Table names → `packages/shared/src/tables.ts`. RPC names →
  `rpcs.ts`. API routes → the typed Hono client.
- **zod everywhere.** One schema, two consumers — the route and the form. Never duplicated.
- **React Query keys are centralised** in `apps/web/src/lib/queries.ts` (`qk`). Never an inline
  `queryKey` anywhere else.

---

## 5 · Migrations

**Applied tail · 19 Oct 2026, PO lane (PR2099; application release still pending).** Jess explicitly approved exact PUR16 SHA256`80cbcbfc38941a4683a6721885296c0928153df92f8da453ce8cd289232a4052` and cancellation-only SHA256`48ed5514dba784d687f3a4e59c41a7e2f6a509bfa36a39b4a2060772037784e7`, including activation while Finance remains not_connected. Fresh tracker/main/all2143refs (1395commits/325migration trees) MAX0701 allocated0702/0703. Committed files are byte-identical. Governed atomic production probe `probe_0702_0703_rolled_back_do_not_track` returned intentional PROBE_ROLLBACK/PASS: exact5bodies/ACL/readiness/unauthenticated guards and old-writer/closed-gate negative controls; no business fixtures/writes; counts unchanged and no probe tracker row. Canonical functional positive/refusal evidence is owned-local, not a production business transaction. Exact files then applied through apply_migration:0702 tracker20261019043029/fileMD5`96144137c0ec09930bb1559d81ee8950`;0703 tracker20261019043035/fileMD5`0239fefaa1f74ff7d79b251d50a5bc79`. All5live function bodies reconcile to committed SQL; PUR16 required/available true, cancellation true, requestFlow/serviceExecution unchanged. PO66/send10/cancellation0 and CasePICcolumns0 unchanged. No CasePIC combined draft applied; no supplier message/Finance ACK/settlement. Next number must be freshly remeasured beyond0703.

```
Draft  →  review business impact  →  commit the exact file  →  merge-ready verification
       →  apply  →  deploy dependent code  →  verify production
```

- **Draft SQL never lands in `supabase/migrations/` before Jess approves.** Drafts go in chat.
- **Number from the MAX of: the tracker tail · the repository tail · every branch.** Never from
  `ls`. Migrations applied by hand through the SQL editor are absent from the tracker while
  their objects are live — that has caused two collisions.
- **Verify BEFORE merging**: run the assertions in a rolled-back transaction on production, run
  a NEGATIVE CONTROL that proves the guard fires, then reconcile `md5(prosrc)` of every applied
  function against `git show HEAD:<file>` — not against the working copy.
- **Never retype a migration during apply.** Execute the exact reviewed repository file.
- **An applied migration missing from the repository is a P0**, not a tidy-up. Push first,
  review second.
- **Apply only through `apply_migration`, named exactly as the file's basename.** It writes the
  tracker row (`statements[1]` = the file text, so `md5(statements[1])` = `md5` of the file). The
  MCP `execute_sql` connection is READ-ONLY and cannot apply anything. A migration pasted into the
  SQL editor or run with `psql` writes no tracker row. Its giveaway: this repository is checked out
  with `core.autocrlf=true`, so a working-copy apply leaves `\r\n` in `prosrc`. Compare bodies
  with `md5(replace(prosrc, chr(13), ''))`.
- **A rolled-back probe on production is ONE `do` statement sent through `apply_migration`:**
  `execute $f$<exact file>$f$`, then the assertions and negative controls, then
  `raise exception 'PROBE_ROLLBACK %', <results>`. One statement is atomic, so the exception
  undoes everything and no tracker row is written. Name it `probe_<nnnn>_rolled_back_do_not_track`.
  Afterwards, re-read to prove nothing persisted.
- **Backfilling the tracker for a migration that is live but untracked.** Never re-run the file
  (a later migration may have replaced its bodies, and `create table` fails on a second run).
  1. **Prove every effect live:** each function's CR-normalised `md5(prosrc)` equals the file's
     body, or a LATER file's body when that file replaces it. Tables, columns, indexes, triggers,
     policies, constraints and grants must exist, or be absent where the file drops them. A
     guarded rewrite (0500/0503 style) counts as applied when no function is still on its source
     hash.
  2. **Anything not proven is NOT APPLIED.** Probe it, then apply the exact file.
  3. **Insert the rows in ONE `apply_migration`** named
     `tracker_backfill_rows_for_applied_untracked_<first>_to_<last>`. It only inserts into
     `supabase_migrations.schema_migrations`, `where not exists` by name. Each row:
     - `version` is a 14-digit value that no real apply can produce (e.g. `YYYYMMDD0000NN`, in
       file order).
     - `name` is the file basename.
     - `created_by` is `'tracker_backfill'`.
     - `statements` is ONE marker line, never SQL: `-- TRACKER BACKFILL <date> — applied outside
       the tracker; effects reconciled live. No SQL ran under this row. file=<path> md5=<md5>
       git_blob=<sha>`.
  4. **Record the evidence** in the PR that lands the next change. First done 2026-09-17 for 36
     files (`0461`–`0524`).

---

## 6 · Deployment

**Authoritative automation (2026-08-13):** `.github/workflows/ci.yml` owns PR checks. Since 11 Nov 2026
its checks run side by side on separate machines (it took 25 minutes in one job): `checks` (migration law,
guards, types, build, bundle-secret grep), `web-tests` in 4 Vitest shards, `server-tests` (api in 2
shards, plus shared), `kit` (Playwright browser cached). **`verify` is the one check to wait for**: it
passes only when every check the PR needs passed. `scope` decides what a PR needs (engine-only,
api-only, or all); it must never pipe into `grep -q` — under the runner's `pipefail` that SIGPIPEd on
large PRs and skipped their web tests while CI stayed green.
The deploy workflow has a manual `diagnose_schedule` mode for read-only verification: it reads the
registered schedules and observes scheduled outcomes/exceptions for 95 seconds, without deploying.
It uses its own concurrency group so diagnostics do not block production delivery. HTTP request
payloads and credentials are not printed or uploaded. No observed event means execution remains
unverified; an unsuccessful scheduled event fails the diagnostic. Run during the trigger's hours.

`.github/workflows/deploy-production.yml` owns the post-merge proof. Its gate on the merged SHA is the fast set (migration law, design guards, type checks, build); the unit and integration tests run on the PR head in `ci.yml` and are not repeated after merge (5 Nov 2026: they made each deploy take about 19 minutes). `carres-portal` and
`carres-pos` are direct-upload Pages projects, so GitHub Actions builds the exact `main` SHA once
and uploads that same artifact to both. The web build writes `/__carres_deploy.json` from
`GITHUB_SHA`. The same workflow deploys the Worker with `DEPLOY_SHA`, then polls both Pages
projects, both custom web domains and `/health` until all report the exact merged SHA.
No convergence means a visible failed production workflow.
A Pages publish Cloudflare refuses (12 Oct 2026: `carres-pos`, "Unknown internal error", three runs in a
row while the same files published to `carres-portal`, so the Worker never deployed) is tried up to
three times, and after each refusal the project is asked what it serves, because a publish can land
although wrangler reports an error. The proof step is unchanged: every surface must still report the SHA.

**Database check:** `GET /health/db` on the API and on the supply chain engine is public and asks the database one
real question (the engine both over Hyperdrive and over Supabase REST). It answers only `{ok, db_ms}`: 200, or 503
when it fails or gives no answer in 8 seconds. The IT Hub reads it.

**Explicit merge gate:** verify successful CI for the exact current PR head before invoking merge.
`gh pr merge --auto` does not guarantee waiting when required checks are not enforced; measured
2026-10-04 on #1872. The post-merge production gate remains required and is not a substitute for
passing PR CI before merge. Do not change live branch protection as part of ordinary delivery.

**One-time owner setup (never paste values into chat or commit them):**

1. In Cloudflare, create a scoped API token for account `e2494242a0fd563cacee5a301cf95dd3`
   with Workers Scripts edit permission (and Workers Routes edit only if Cloudflare requires it
   for the existing custom domain). Do not use the Global API Key.
2. In GitHub → repository Settings → Environments, create `production`. Add environment secrets
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (the account id above). The token also needs
   Cloudflare Pages edit permission because the projects are direct-upload projects. An environment
   reviewer is optional for ordinary deploys; credentials must not require browser OAuth.
3. In Cloudflare Pages, verify **both** direct-upload projects retain their existing custom domains.
   GitHub Actions supplies the already-built `apps/web/dist` artifact; no Cloudflare build command
   or duplicate Pages deployment workflow should exist.
4. In GitHub branch protection for `main`, require the `CI / verify` status and at least one PR
   review; prohibit direct pushes. The first pipeline PR proves the status name before making it
   required.

Worker runtime secrets remain in Cloudflare and are not copied to GitHub; Wrangler preserves them
when publishing a new version. The GitHub token only publishes code/configuration.

```
merge to main  →  build from the MAIN TIP  →  deploy BOTH Pages projects
               →  poll all four canonical URLs until they converge  →  verify
```

- **Never deploy production from a feature branch.**
- **Never ask Jess for routine terminal delivery.** Engineering pushes the branch/PR; CI tests it;
  merge deploys it. Jess intervenes only for initial credentials, unsafe migration approval, or
  rollback/emergency.
- **An api diff is measured against the LIVE WORKER'S SOURCE COMMIT**, read from
  `wrangler deployments list` — **never from a document.** A card that changes no `apps/api`
  file can still owe a Worker deploy because another lane's api half merged meanwhile.
- **A `packages/shared` change reaches the Worker only if `apps/api` imports the thing that
  changed** — and when that is unclear, settle it by BUILDING both:
  `wrangler deploy --env production --dry-run` and compare the bundle md5.
  **A different bundle is a deploy owed, whatever the changed-file list suggests.**
- **Deploy the Worker with `--env production`, never bare.** Bare overwrites production with
  localhost bindings and drops the custom domain.
- **Prove a web deploy on the DOWNLOADED bundle, in both directions** — a string that should
  appear greps 0 → 1, one that should go greps 1 → 0, and a CONTROL string greps the same in
  both, proving the predecessor was really read. Fetch the predecessor from **its own
  deployment URL**: a superseded asset 404s at the apex, and a 1.7 kB SPA fallback greps as a
  clean 0 for everything.
- `grep -c` on a minified bundle counts LINES, not occurrences. Use `grep -o … | wc -l`.

### Maintenance switch — one switch in the IT Hub for the portal, the POS and the engine

The group's IT Hub (support.houzscentury.com, Maintenance) has one switch per system; Carres is `CARRES`, one switch
for both servers and every site. **Off by default.** In normal use nothing changes: each server remembers the hub's
answer for 15 seconds and asks again behind the request, so a page never waits for it. A save waits (1.5 seconds at
most) only when the last answer is older than 90 seconds. When the hub cannot be reached the last answer counts, from
memory or from the one copy both servers keep in the engine's `carres-scm` bucket (`system-upgrade/CARRES/`); with
neither, Carres is open.

What people see: a line days ahead (office pages only, never on the POS, a supplier's page or a customer's link), a
strip 15 minutes before, then one page over every screen, with what was typed still under it. 90 seconds later both
servers refuse everything with 503 and `code: "SYSTEM_UPGRADE"`. When the switch goes off the pages open by
themselves. A tester with the hub's code gets through, and signs in as usual.

| Part | Where |
|---|---|
| Portal API | `apps/api/src/system-upgrade/`, called from the default export of `src/index.ts` |
| Engine Worker | `engine/backend/src/carres/upgrade/`, called from the default export of `src/index.ts` |
| Screens | `apps/web/src/systemUpgrade/` and `engine/frontend/src/carres/systemUpgrade/`, started in each `main.tsx` |

The copies of one file stay equal (`apps/web/src/systemUpgrade/copies.test.ts`). In the portal's frame the engine draws
nothing of its own: it waits behind the portal's page, says there when a request was refused, and gets the tester code
from it. Each side listens only to the other's own address. The supplier and 3PL addresses
(`engine/backend/src/carres/supplier-site/worker.ts`) pass `/api/system-upgrade` on to the engine: without it their pages
would not hear that the system is open again.

**Always open:** `/health`, `/health/db`, `/health/api-door`, `/api/system-upgrade`, the two servers' own signed calls
(`/api/carres-sso`, `/engine/staff-accounts`, `/engine/supplier-finance`), and the release's unsigned
`/api/carres-supplier/auth/me` (401 as always).

**What still comes in:**

| From | While closed | After the opening |
|---|---|---|
| Customer answers `/api/chat-callback`, service forms `/api/assr-form-intake`, visit dates `/api/assr-form-intake/delivery-dates`, delivery sheet `/api/delivery-sheet/updates` and `/po-dates` | Kept encrypted in the bucket with the time they came, when they carry the right key | Put in through their own route, in order. What that route refuses is listed on Delivery Planning (computer and phone), to try again or settle |
| Stripe | Refused with 503 | Stripe sends it again by itself. Keeping it would break its signature, which is good for 5 minutes |
| Mail Center (`engine/mail-sync/sync.mjs`) | Refused | Looks back 3 days at every run; a longer maintenance would leave a gap |
| 2990 mirrors `/api/sync/*`, the AI connector `/api/mcp` | Refused | Not kept. No Carres sender of the first is known; the AI connector's user asks again |
| Lorry positions | Not fetched | Go on with the next position; the time in between stays empty |
| Timers | Skipped | The ones that run once a day are written down and run once after the opening |

The engine's health report to the IT Hub pauses with the timers; the hub raises nothing for `CARRES` while it is closed.
The portal's report has its own hub row (`CPOS`), which the switch does not quiet, so the portal keeps sending it with
every part "Not measured" and reads no database (`apps/api/src/lib/health-hub.ts`).

A customer, supplier or dealer who has a page open sees the same page and can press again after the opening. A photo
sent by the service form's own script is not kept; the form's text and its links are.

**Settings.** `SYSTEM_UPGRADE_CODE` in both `wrangler.toml` files (missing = never closes). `SYSTEM_UPGRADE_HOLD_KEYS`,
an engine Worker secret: `1:` and 32 random bytes in base64. `deploy-engine.yml` makes it when there is none. Without it outside items are refused instead of kept, and
the hub shows Carres as not ready. Keep an old key until nothing waits; a new one follows it as `2:...`, after a comma.
`SYSTEM_UPGRADE_FORCE_OPEN_UNTIL`, emergencies only, on both Workers: a time within 24 hours; Carres is open until then
whatever the hub says. `GET /api/system-upgrade?detail=1` on each server says what is missing and how much waits.

```
node -e 'process.stdout.write("1:"+require("crypto").randomBytes(32).toString("base64"))' | npx wrangler secret put SYSTEM_UPGRADE_HOLD_KEYS
```

A new route needs nothing. A new outside sender that does not send again after a 503 is added to `DOORS` in
`engine/backend/src/carres/upgrade/kept.ts`; a new timer that runs once a day, to `onceADay` or `timerPaused`.

### Cloudflare specifics

```
wrangler secret put SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY / SUPABASE_JWT_SECRET
```
Local dev reads `.dev.vars` (gitignored). Cron is scheduled in UTC — 09:00 MYT = `0 1 * * *`,
17:00 MYT = `0 9 * * *`; **every cron carries a comment with its MYT time.**
SPA fallback lives in `apps/web/public/_redirects`: `/*  /index.html  200`.

### Supabase production gate

CI validates migration filenames and rejects edits/deletes of any committed migration. It never
links to Supabase and never applies SQL. The governed migration flow in §5 remains authoritative:
owner approval before the file lands, production assertions plus a negative control in a rolled-
back transaction, exact-file apply, tracker/source reconciliation, then dependent-code deploy.
Destructive or uncertain SQL therefore cannot ride an ordinary merge-to-main deployment.

### SCM engine review preview

The existing `preview` job publishes `apps/web` to the outer Portal preview. It does not build the embedded `engine/frontend`. The `engine-preview` job in the same workflow independently builds that frontend and publishes `engine-pr-<PR number>.carres-scm.pages.dev`. It verifies the served commit before posting the review link on the PR. Reviewers enter through `https://pr-<PR number>.carres-portal.pages.dev/operation/sc/orders` using their normal Portal account. On that exact preview hostname, `engine-session.ts` routes the existing staff sign-in hand-over to the matching engine build. Cached sessions receive the same mapping. Production, localhost, and custom engine destinations retain their existing destination. Same-repository PRs only receive deployment credentials. No production branch is published by this job.

Direct engine login is a different authentication entry. The first direct `#engine-login` review link displayed an incorrect-credentials message for the Portal user's attempt. It must not be presented as the normal Portal login route. The replacement Portal review link preserves the established sign-in hand-over.

The engine preview uses its existing same-origin Pages API proxy, whose default destination is the Carres production engine. Review is read only. This workflow does not create an isolated test backend. Authenticated sign-in and the rendered module must be checked on the published preview before reporting it usable.

---

## 7 · Testing

- **Unit (vitest)** — every adapter, zod schema and utility, 100%.
- **Integration (vitest + msw)** — every Hono route, Supabase mocked.
- **E2E (Playwright)** — each role's happy path. **This gate is MANUAL, not CI.** `ci.yml` has
  no Playwright job and no Supabase secrets, so `e2e/phase-5-*` (AR aging buckets, dealer
  top-up approve, invoice-issue-after-delivered) never run on a PR. Before merging a change to
  the Finance surface, run them locally against a seeded dev stack:
  `pnpm seed:test-users && pnpm seed:e2e-fixtures && pnpm test:e2e e2e/phase-5-`.
  A green CI on a finance PR says nothing about the e2e suite.
- **A negative control is required.** A test that passes when you break the thing it guards is
  measuring nothing. Verify on disk that the control edit actually applied — CRLF files have
  silently swallowed `perl -0pi` edits at least seven times on this repo.
- **Measure the baseline on a detached worktree at `origin/main` before quoting a delta.** The
  documented number is a starting point, not a substitute for running it.

### Known pre-existing failures — the WEB baseline is now ZERO

```
api 3   supplier/pos ×2 · partner/pickups ×1        ← still open
web 0   234 files · 2,731 tests · 0 failures        ← 2026-08-11 on fbb1bfed
        (was 231 · 2,707 — Orders S2.0, 2026-08-08)
```

**Quote the commit with the number or the number is worthless.** This row was measured twice in
one afternoon and the two runs disagreed — `237 · 2,794` on `3547ad91`, then `234 · 2,731` after
pulling five commits that DELETED four components and their tests (`OperationOrders` ·
`CreatePOModal` · `CogsLineEditor` · `PoDocumentPreview`). A rising count is not the only way
this row moves, and a card that measures before a pull will "regress" the baseline by doing
nothing wrong.

**"ZERO" was true on CI and NOT true on a Windows checkout, and nobody noticed for three days.**
Re-measured 2026-08-11: two failures in `OperationPurchaseOrders.test.tsx` — the "one supplier
date, one door" block walks `apps/web/src` with `join`, which yields `\` on Windows, and asserts
against `/lib/queries.ts` string literals. Deterministic, not a flake, and invisible to CI
because CI is Linux. **The number above is only honest because a `rel()` helper now normalises
the separator before the comparison** — the assertion still counts the doors, which is what it
exists to do. Whoever next quotes a baseline: run it on the machine you actually work on, not
only the one that reports.

**The 16 web failures this section used to list are FIXED** (`OperationOrders` ×7 ·
`OrderCustomerCard` ×4 · `OhanaSofaTab` ×4 · `NiceFutureMattressTab` ×1). Every one was a stale
TEST asserting UI a ruling had removed — no component changed. `OperationPurchaseOrders` ×1 was
already gone by then. **Orders MASTER §3 records which ruling killed which assertion**, which is
the part worth keeping: nine of the sixteen died to one ruling (Jess 2026-07-11, actions move
into each panel's ⋮), and one file in that same suite had already followed the move a card
earlier while its siblings did not.

**AND THE SAME TRAP HAS A SECOND DOOR: THE TIMEZONE** (2026-08-21, Stock Register). Two date
tests passed on the Malaysian laptop that wrote them and failed on CI, which runs UTC. The code was
correct — `changedWithin` compares an event against **local** midnight, because the operator's
"today" is the browser's — but the fixtures were written as fixed `+08:00` instants, and a fixed
instant lands on a different side of a local boundary in a different zone. `Tests 2 failed` on a
branch whose author had just watched 2,530 pass.

**Build a date fixture FROM the `now` you pass in, in local terms** (`d.setDate(d.getDate() - 1);
d.setHours(23, 30, 0, 0)`), never as a fixed offset string. Then the test asserts the RULE — "since
local midnight", "since local Monday" — in whatever zone runs it. Proof is cheap and worth taking:
`TZ=UTC`, `TZ=Pacific/Kiritimati` (UTC+14) and `TZ=Pacific/Midway` (UTC−11) in a loop, plus the
negative control under `TZ=UTC` so the rewrite is not merely passing everywhere by testing nothing.
**This is the path-separator lesson again — green on the machine that reports, red on the machine
that runs.**

**A green web baseline is the point, not the tidiness.** While it was red, no card could tell
its own failures from the inherited ones — S2.0 was only able to prove it had broken nothing by
re-running the same 16 on a detached checkout of `origin/main` and matching the set exactly.

**The load-flake finding still stands and still binds.** Measured 2026-08-06 (T5): the same five
files run together gave **16 failed / 151 passed**, while the SAME tree under full-suite load
gave **26 failed / 2,638 passed** — ten extra failures that were concurrency, not code, and
`OperationPurchaseOrders.test.tsx` passed **123/123** alone. **A full-suite number is not a
baseline; compare the same files at the same concurrency, or you will chase somebody else's
timeout.** Run twice before calling anything a regression.

---

## 8 · Git

- Default branch `main`, always deployable. Feature branches, **no direct commits to main
  during phase work.** Conventional Commits.
- **After a rebase or merge, check you did not silently eat somebody else's record:**
  ```bash
  git diff origin/main -- docs/ | grep '^-' | grep -v '^---'
  ```
  Any removed line that is not yours means you ate it. Recover it from `origin/main`.
  **No conflict does not mean no loss.**
- **First thing after editing: `git diff --name-only`.** If it is empty you edited the wrong
  checkout — a green `tsc` on unmodified code proves nothing.
- **One worktree per workstream.** Two chats must never share a checkout.

---

## 9 · Current production state

> **Re-measure before quoting any of this.** `wrangler deployments list` is the authority for
> what is live — this table has been stale three times, and each time a card nearly shipped the
> wrong deploy decision.

| | |
|---|---|
| Web | `https://carres-portal.pages.dev` · `pos.carresofficial.com` (dealer/showroom/bd) · `erp.carresofficial.com` (internal). **TWO Pages projects, ONE build** |
| API | `https://carres-portal-v2-api.wwch.workers.dev` + `api.carresofficial.com` |
| DB | Supabase `kfprgpjpaffedghytstl` — staging IS production |
| Migration tail (2026-11-19, a subscription names its Sales Order) | **`0781_a_subscription_names_its_sales_order`** (tracker `20261118162727`, file md5 `f16066c8fffbf0ed627e1b47d2d2fc29`): one column, `rental_agreements.so_doc_no` (text, NULL, no default) with the shape check `rental_agreements_so_doc_no_shape`; no row, policy, grant or function changed. Owner approved the SQL in chat before it landed. Numbered from the MAX across the tracker (0780), the repository (0780) and every local and remote branch (0780). **Rolled-back production probe** (`probe_0781_rolled_back_do_not_track`, the exact file in one `do` statement): column and check present, 108 of 108 rows untouched and NULL; a value that is not a Sales Order number refused by that check (negative control), `CR-SO-2611-001` kept; afterwards no column, check or tracker row. **APPLIED** as the exact file through `apply_migration`; tracker md5 equals the committed blob. **Order:** `0781` → API #2355 deployed (the Finance answer selects the column, so the column comes first). Then only the 96 test subscriptions behind the Supplier Platform test login were filled from their notes; nothing writes the column for a real agreement (carry-forward `subscription-so-link-writer`). **Next free number: `0782`**: re-measure across the tracker, the repository and every branch first. |
| Migration tail (2026-11-16, bd does not see cost) | **`0780_an_account_that_does_not_see_cost_reads_no_buying_side_table`** (tracker `20261115175627`, file md5 `ace3c83c0c2b3671e9ed77785d909a94`). Run whole, twice, inside one rolled-back `do` block on production first, then applied as the exact file through `apply_migration`; tracker md5 equals the committed blob. **Order:** API `3914764c6` deployed (#2320), which treats bd as a role that does not see cost and sends its catalogue and order requests through the API door → `GET /health/api-door` `{"ok":true}` on both hosts → `0780`. **The probe read every table and view in `public` as each account before and after:** for bd, 28 changed, all to 0 rows and all on the buying side or the stock views that read it (`suppliers` 11, `purchase_orders` 67, `purchase_order_lines` 113, `ops_stock_items` 480, `sku_supplier_offers` 55, `rental_billings` 312 and the rest); for principal, operation, finance, a dealer, a showroom and a warehouse account, nothing changed. **Measured after applying:** 86 tables carry `cost_and_supplier_are_internal`, six of them open through the API; bd reads the five product tables in full through the API and none directly, reads nothing of the buying side either way, and still reads its orders (117), order lines (240), stores (4) and customers (13); bd inserting a supplier is refused (`42501`) and its update of `purchase_orders` touches 0 rows; `catalog_fabrics_set_cost` refuses bd and still answers finance; 34 of the 35 owner-run functions that mention a cost or a supplier refuse bd and the other fails before answering anyone; bd's own `dealers_with_stats_list` still answers. All five blocks of `scripts/check-open-access.sql` return nothing. **Not measured: bd signed in through its pages.** Engineering has no bd sign-in; the reasoning is that its pages call the routes a store's do, and every order function behind them runs as its owner. What this changes and why is §3. `0781` followed on 2026-11-19 (the row above). |
| Migration tail (2026-11-16, cost and supplier) | **`0778_the_database_can_tell_a_request_that_came_through_the_carres_api`** (tracker `20261115164936`, file md5 `2fbfc909daf5bc6c59c8e678553570aa`) and **`0779_a_store_reads_the_product_tables_only_through_the_carres_api`** (tracker `20261115170534`, md5 `a7717b76b2f1e6818dd56830daeb832f`). Each was run whole inside one rolled-back `do` block on production first, then applied as the exact file through `apply_migration`; tracker md5 equals the committed blob for both. **Order:** `0778` (the mechanism, no policy) → API `a556e489b` deployed (#2318) → `GET /health/api-door` answered `{"ok":true}` on both API hosts → `0779` (six policies). **Measured after `0779`, as each account, with no header, a wrong value and the API's value:** a dealer and a showroom account read 0 rows of all five product tables directly and with a wrong value, and every row with the API's value; principal, operation, finance and bd read every row in every case; a warehouse account, a disabled account and an account with no `app_users` row read 0 in every case; the public key is refused all three new functions and `private` is not served by the data API. All four blocks of `scripts/check-open-access.sql` return nothing. **Not measured: a store signed in through the POS.** Engineering has no store sign-in, so the owner opens the POS once; until then "a store still sells exactly as before" rests on the tests and on the measurements above. What these change and why is §3. `0780` followed the same day (the row above). |
| Migration tail (2026-11-15, access repair) | **`0776_only_carres_and_seller_logins_read_the_catalogue_and_settings`** (tracker `20261115143257`, file md5 `eaef5a3748e6220afe40ce0d9671a4d8`) and **`0777_history_rows_and_internal_functions_ask_who_is_calling`** (tracker `20261115145016`, md5 `9939f7a5c10fdaff0de97fc18a0cf647`). Each was run whole inside one rolled-back `do` block on production first, read as every role (and for 0777 as the service key and as a direct session) with a control proving the door was open before, then applied as the exact file through `apply_migration`; tracker md5 equals the committed blob for both. What they change and why is §3. **Measured the same day: the tracker's highest numbered row before these was `0705`, while objects of `0750` and `0766` are live.** Later files have been applied outside the tracker, so the tracker tail is not the applied tail: number from the repository and every branch as well (these took 0776 and 0777 because a branch holds a 0775). |
| Migration tail (2026-10-14, Forecast Purchase #2052, merged `7e9d3d147`, deployed) | **`0695_a_forecast_purchase_is_asked_once_through_the_request_door`** — additive only: table `forecast_purchase_requests` (row security on, no policy, no direct grant), one index, and five functions (`purchasing_submit_forecast_requests`, `purchasing_forecast_requests_in_progress`, `purchasing_forecast_request_marks`, `purchasing_forecast_submission`, internal `_purchasing_forecast_in_progress_rows`). No existing object changed. Numbered from the MAX across tracker (0693), main (0693) and every branch: `0694` is held by `build/internal-tasks` (not applied, not merged), so this file took `0695`. The file is plain ASCII so the applied text can be compared byte for byte. **Proven on a full-chain replay** with the real doors (first ask, retry with the same key, stale ask, another person's key, no sign-in, a refusal from the existing door taking the whole submission, and six simultaneous submissions of which exactly one went through; control without the door: six). **Rolled-back production probe 2026-10-14** (`probe_0695_rolled_back_do_not_track`, one `do` statement; the embedded text's md5 equalled the file's): as a real Operation person, one request through the existing door with approval required and not approved, the retry answered with the same request, the stale ask refused `forecast_in_progress_changed`, no sign-in refused `42501`; afterwards the table, the functions, the probe's request and any tracker row were absent. **APPLIED 2026-10-14** through `apply_migration`: tracker `20261014024103`, `md5(statements[1])` = `md5(git show HEAD:<file>)` = `636014f49f5eb42ed84b0c0b0219fb38`; all five function bodies equal the replay's by CR-normalised `md5(prosrc)`; callable by `authenticated`, not by `anon` (the internal one by neither); table not readable by either; zero rows. **Recovery:** nothing calls these names until #2052 is deployed; if the page is reverted the objects stay unused. **Next free number: `0696`** (`0694` is the internal tasks row below, merged in #2055) — re-measure across every branch before writing. |
| Migration tail (2026-10-14, internal tasks) | **`0694_a_person_adds_an_internal_task_for_a_colleague`**: `internal_tasks` + `internal_task_events`, read for Operation and Principal, no client write, doors `internal_task_add` · `internal_task_mark_done` · `internal_tasks_open` · `internal_task_read`. No existing table, function or policy is touched. Numbered from the MAX across tracker (0693), main (0693) and every branch; Purchasing then took 0695. **APPLIED 2026-10-14** through the governed path (rolled-back production probe, then the exact file): `md5(statements[1])` = file md5 `87602bb5feda62d9c6222686d8baeaf7`, five function bodies reconciled. The file holds neither `drop` nor `delete`, and `apply_migration` accepted it. Evidence: Workspace MASTER §1 "Employee-created internal tasks". |
| Migration tail (2026-10-10, Settings completion #1996) | **`0669`–`0674` · `0677`–`0680`** (Company, Office calendar, leave + colleague recording, monthly PO/GRN rota, Saturday on-call, outstation collection pair, Delivery Rules leads, one Settings editor gate, activity windows, stored Office working day in SQL, Issue Tracker settings record). Numbered from the MAX across tracker (0676), main and every branch; Finance then took 0681/0682. ⚠️ **The Supabase MCP `apply_migration` returned `declined` for every file containing `drop`/`delete`** in the Claude desktop app, in Auto, Bypass and Manual modes alike (its destructive-statement confirmation is never shown there; a non-destructive rolled-back probe ran normally). Never wrap a file in `do`/`execute` to slip past that confirmation. **APPLIED 2026-10-10 by the owner in the Supabase SQL editor**: the exact committed files, concatenated in order, pasted from a UTF-8 clipboard (`LC_ALL=en_US.UTF-8 pbcopy`; without it the clipboard turns `—`/`→` into Mac Roman mojibake). Then ONE `tracker_backfill_rows_for_applied_untracked_0669_to_0680` (versions `20261010000001`–`…10`, marker statements with each file md5). All 60 function bodies equal the full-chain replay (aggregate `md5` `5f46bd82c8f0f242a240fe093b3addde`); tables, columns, 14 policies, trigger and private bucket present. Rolled-back synthetic acceptance on production passed (Settings save/refusal, colleague leave without approval or proof, history, today's PO cover, recorder cannot cancel). #1996 squash message carried an old `[skip ci]` line, so the push deploy did not start; it was deployed with `workflow_dispatch` `expected_sha=b437c2293…` and production converged (later `b21f32683`). |
| Migration tail (2026-09-29, Supplier addresses) | **`0611_a_supplier_address_and_return_address_are_settings`** — `purchasing_set_supplier_address(supplier, kind, text)`: one door for `suppliers.address` (0383) and `suppliers.return_address` (0609), one field per call, trimmed, blank = NULL, ≤500, gate `purchasing_settings_gate()`, history via `purchasing_record_change` (a cleared value is recorded as empty text: `new_value` is NOT NULL). Numbered from the MAX across tracker (0610), main (0610) and every branch. Rolled-back production probe 2026-09-29: set, set the other, clear, history rows, four refusals. **APPLIED 2026-09-29** (owner-approved apply of the exact file): tracker `20260929103208`, `md5(statements[1])` = file md5 `60806517415ff2ace97568ae5c7e82a6`; callable by `authenticated`, not by `anon`; no supplier row touched. **Next free number: `0612`** — re-measure across every branch before writing. |
| Migration tail (2026-09-29, Change Deliver To) | **`0610_goods_on_a_sent_po_can_move_to_another_deliver_to`** — Purchasing §5.4. Replaces the 0076 line guard with one line per (PO, SKU, attrs, Deliver To); lets an `incoming` Unit rebind to another line of the SAME PO only while `carres.po_line_move` is set; adds `purchasing_change_po_deliver_to` (+ internal `_po_line_source_move`); revokes 0311's `purchasing_split_line_destination`. Numbered from the MAX across tracker (0607), main (0607) and every branch (0608 heading branch; 0609 taken by the Purchase Returns branch while this was built, so this file moved from 0609 to 0610). Rolled-back production probe 2026-09-29: split 2 of 3, merge 1 back, all refusals, the guard still refuses outside the door. **APPLIED 2026-09-29** through the governed path (owner-approved apply of the exact file): tracker `20260929092056`, `md5(statements[1])` = file md5 `9f96c040be790c344836a47dc6a494ec`; old index gone, new index present, door callable by `authenticated`, retired split door and internal helper not callable. **Next free number: `0611`** — re-measure across every branch before writing. |
| Migration tail (2026-09-29, Supplier Claims reply timing) | **`0606_supplier_claim_reply_timing_is_a_purchasing_setting`** — two `purchasing_settings` columns (default 2, CHECK 1..30) and `purchasing_set_number` re-created from 0603 with both keys. Numbered from the MAX across tracker (0603), main (0604) and every branch (0605 on the Payment branch). **APPLIED 2026-09-29** through the governed path (rolled-back production probe, then the exact file): tracker `20260929055621`, `md5(statements[1])` = file md5 `44513d98796a68fa617317698f777d79`; one overload; values 2 and 2. **Next free number: `0607`** — re-measure across every branch before writing. |
| Migration tail (2026-09-29, Repair return target) | **`0603_the_repair_return_target_is_a_purchasing_setting`** — re-creates `purchasing_set_number(text, int)` exactly as production held it (measured 2026-09-29) with the fifth key `repair_return_working_days` (0602's column, CHECK 1..90). Numbered from the MAX across the tracker, main and every local and remote branch (0602); the Repair Orders lane was told to number from `0604`. **APPLIED 2026-09-29** through the governed path (full-body rolled-back production probe, then the exact file): tracker `20260929030612`, `md5(statements[1])` = file md5 `094dbea02fe3522d81e364a66326a405`; one overload, names the key; current value 14. **Next free number: `0604`** — re-measure across every branch before writing. |
| Migration tail (2026-09-26, Manual Purchase line configuration) | **`0591_a_manual_purchase_line_is_configured_like_a_sales_line`** — PR #1672. **APPLIED 2026-09-28** through the governed path (full-file rolled-back probe, then the exact file; tracker `20260928041419`, `md5(statements[1])` = file md5 `7e161e96e157fe09463408342e382272`; both door bodies reconciled against the replayed full-chain database). It landed after `0592` in the tracker; the two touch unrelated objects. Numbered from the MAX across every branch: `0588`–`0590` exist on other branches, so this file took `0591`. Adds `purchase_demands.attrs jsonb` and re-creates the ONE create door and the ONE resubmit door with the per-line configuration (signatures unchanged); the issue route copies it into `purchase_order_lines.attrs`, which the PO PDF already prints. Replayed on the kept full-chain database. `0592` has since landed on main (Sales Orders Scope B), so **next free number: `0593`** — re-measure across every branch before writing. |
| Migration tail (2026-09-26, Purchasing per-line supplier answer) | **`0587_a_supplier_answer_is_recorded_per_goods_line`** — APPLIED 2026-09-26 through the governed `apply_migration` path after a rolled-back production probe (`probe_0587_rolled_back_do_not_track`, no tracker row). Tracker row `20260926084721`, `md5(statements[1])` = file md5 `1f7ef2f3e8050b819a0482f358b517ad`; all seven redefined function bodies reconciled against the replayed full-chain database (Purchasing MASTER §5.7 production record). Tracker tail and repository tail now agree at `0587`; **next free number: `0588`** — re-measure across every branch before writing. ⚠️ Auto-mode denies `apply_migration` as a protected production write; the apply went through only after the session was switched to manual (`default`) mode so the owner received the prompt. |
| Migration tail (2026-09-13, Payment/Delivery ownership seam) | **`0499_one_responsible_operation_person_per_order_the_contact_carries_four_identities`** — APPLIED to production by its own lane after a rolled-back probe (tracker row `20260913150119`, PR #1283). A second lane wrote a colliding `0499` (`…_a_contact_names_its_responsible_person_its_acting_person_and_its_recorder`, PR #1284) for the same seam; it was CLOSED unmerged and never applied — the probe it ran on production rolled back cleanly. The applied 0499 replayed on the full chain (497 of 502, the five known failures only) and its ownership chain is proven by `apps/api/src/test/collection-owner-responsibility.integration.test.ts` (7 cases; skips without `CARRES_TEST_DATABASE_URL`). **Next free number: `0500`** — re-measure before writing. |
| Migration tail | **`0472_the_reservation_door_is_one_door_again`** — measured 2026-09-10. **The three numbers DISAGREE and that is the headline.** Repository tail on `main` = **0469**, MAX across every branch = **0472**, tracker tail (numeric prefix) = **0458**. ⚠️ **`0461`–`0469` ARE MERGED TO `main` AND ABSENT FROM `supabase_migrations.schema_migrations`** (the Finance ledger set plus `0469_a_reversal_and_its_contra_are_both_counted`, measured 2026-09-10 alongside the long-known `0454` scar). Nothing in this session depended on them — `0442`/`0443`/`0444`/`0453` are all present, which is what `0471` stands on — and NOTHING here fixed them: they are reported, not touched, because Finance is another lane's work. ⚠️ **`0469` WAS A LIVE COLLISION, CAUGHT BY CI:** `0469_a_reversal_and_its_contra_are_both_counted` reached `main` in PR #1208 while this branch already held `0469_a_reserved_unit_names_the_sales_order_line`. This branch renumbered to **`0471`/`0472`** — the one that had NOT reached main moved — and its four tracker rows were renamed to match the file, exactly as the `0454`/`0455` pair was handled the day before. **`0455`, `0459`, `0460` and `0470` are gap numbers nothing claims.** ⚠️ **Seventeen numbers are claimed by TWO files each** — `0038 0039 0055 0165 0166 0204 0206 0232 0233 0239 0241 0242 0255 0267 0398 0417 0424` — so `ls | tail` is meaningless. **DO NOT TAKE A NUMBER FROM THIS ROW — re-measure at the moment you write the file, and again right before you push**, taking the MAX of the tracker, the repository AND EVERY BRANCH: `git branch -a --format='%(refname)' | while read r; do git ls-tree --name-only "$r" supabase/migrations/; done`. Query the tracker's **`name`** column; its `version` is a timestamp that cannot be compared to a file number. `pnpm ci:migrations` catches a same-number collision in CI, but only after the file is committed — as it did here. See `docs/carry-forwards.md` → `0454-issue-action-merged-to-main-but-absent-from-the-tracker`. |
| Migration tail, current work | **`0474`** (the Purchasing Approver duty; measured 2026-09-11 immediately before the push: `0473_the_refusal_names_the_unit_that_stopped_it` reached `main` mid-build, so this file moved from `0473` to `0474` — the one that had NOT landed is the one that moves). It creates `purchasing_approver_gate()` — which resolves `purchasing_approver` through `workspace_resolve_duty`, the Shared Duty Resolver Staff & Duties actually writes — and re-creates `purchasing_decide_request` on it. **The first draft gated on `org_position_duties` and was wrong:** that is the HR POSITION duty table, which Staff & Duties never writes, so an assignment could never have reached the door. **The re-created body was diffed line by line against the live `prosrc` before commit: the ONLY difference is the gate call on line 2** — the check that catches a hand-retyped apply. It changes no RLS policy, adds no write policy, writes no row at all and assigns the duty to nobody: the `ops_manager` rung keeps deciding while `workspace_resolve_duty('purchasing_approver')` answers `not_assigned`, so applying it changes no behaviour on the day it lands. |
| Migration tail, previous | **`0473`** (SO Batch Purchase Ready Stock). **`0471` applied 2026-09-10** via the governed MCP path in four parts (tracker rows `0471_a_reserved_unit_names_the_sales_order_line_part1`…`part4`): `ops_stock_items.reserved_order_line_id`, the SQL `stock_match_key` twin, `so_line_remaining_requirement`, the line-validating `ops_stock_pool_draw`, the atomic `so_batch_reserve_ready_units`, and the binding exposed on both register views. All six function bodies reconciled `md5(prosrc)` against the committed file. No RLS policy changed and no write policy was added; the backfill bound only what could not be wrong and left ambiguous rows NULL. **`0472` applied 2026-09-10 (tracker `20260910105452`), AFTER all three production surfaces reported the merge SHA `dd7b6a0b`** — it dropped `0471`'s deliberate 7-argument `ops_stock_pool_draw` delegator, and `pg_proc` now carries exactly ONE `ops_stock_pool_draw`, the 8-argument door naming `p_order_line_id` (measured 2026-09-11). **`0473` redefines `so_batch_reserve_ready_units` only**, so every refusal re-raises with the failing Unit in DETAIL as `unit_id=<uuid>`, keeping the original SQLSTATE and refusal word. It is **safe in either apply order**: a bundle that does not parse the detail prints the sentence it printed before, and a bundle that does, reading a pre-0473 refusal, simply names no Unit. No delegator, no deploy window. |
| Migration tail, previous | **`0456` · `0457`** (Warehouse Settings, applied 2026-09-09 via the governed MCP path, tracker `20260909090755` / `20260909091008`). Ten `SECURITY DEFINER` doors, no write policy on any settings table. **`0458` is the production walk's correction and changes no data**: the authenticated read showed `Operated by` would accept any of the 15 active operating parties — twelve of them `delivery_operator` — and the key contact would accept four active role mailboxes that are not people. Both are now refused in SQL (`not_a_warehouse_operator`, `key_contact_not_a_person`, `not_a_person`), with a real-individual test that uses the ERP's own People definition, the CRnnn staff code. **All thirteen function bodies across the three files reconcile `md5(prosrc)` against the committed files** — the check that catches a hand-retyped apply. Both migrations were proven before merge as the real users inside rolled-back transactions (`set_config('request.jwt.claims', …, true)` + the door, then a deliberate final `raise` to roll back): Yu Jun refused at `42501`, Jess still admitted, Khor Yee refused a grant, a past Special Date, a reasonless Special Date, `closes <= opens`, an invented organisation and a sourceless calendar import all refused by detail code — and the happy path wrote its audit rows. |
| Live web bundle | **`main` tip `1c8cd56c`** (Delivery Orders — the submission names its own trip, #1238), served by `erp.carresofficial.com`, `pos.carresofficial.com`, `carres-portal.pages.dev` and `carres-pos.pages.dev`, with the Worker on the same SHA — all five canonical surfaces read 2026-09-11. Asset `index-8z1zsJvf.js`, 6,485,292 bytes. **Proved in BOTH DIRECTIONS against its own predecessor** `index-rFH559OB.js` (6,474,604 bytes, `e280f3f7`), downloaded from the apex before the deploy: `Driver submission` 0→1 · `Showing only:` 0→1 · `Videos` 0→3 · `signed-document` 0→2 · `Proof Status` 1→0 · `Delivery photo saved` 1→0, and the CONTROL `Delivery Orders` 6→6 — the control is what proves the predecessor was really read rather than a 1.7 kB SPA fallback. **AUTHENTICATED walk, not a public probe:** signed in as an Operation account, `/operation/delivery-orders` served the eleven approved headings in order, both live documents measured exactly 38px, `WORK TO DO` counted 1/0/0 and `DOCUMENT STATUS` read `All (2)` — matching the database exactly (2 delivery orders, 0 recorded results, 0 ledger entries, 0 signed DO files). |
| Live web bundle, previous | **`main` tip `64a16a9e`** (Manual Purchase settled register, #1217), served by `erp.carresofficial.com`, `pos.carresofficial.com` and `carres-portal.pages.dev` — read 2026-09-11. Its predecessor **`2aff9964`** (SO Batch Purchase Ready Stock — the act names its Units and a stale tick is dropped, #1215) was walked on the same day at `index-k6XPVHZ0.js`, 6,322,071 bytes: **AUTHENTICATED, not a public probe** (`feedback_verify_with_an_authenticated_read`) — signed in, the computed body font came back `Inter, "DM Sans", system-ui` so the stylesheet had applied, SO Batch Purchase drew 26 Sales Orders and an expanded row drew the `Ready Stock` section stating `No stock on the shelf matches this order.` **Measured the same round: of those 26 proceeded Sales Orders, 25 are offered no Unit at all and one (SO-1209) is offered three, every one `No item line needs it`** — today's shelf answers nothing the Register still has to buy. That is a fact about the data, not the code, and it is why the RESERVE journey cannot be walked on a live Register row without inventing an order. |
| Live Worker | **source commit `64a16a9e`**, reported by `GET https://api.carresofficial.com/health` → `{"ok":true,"commit":"64a16a9e…"}`. **Read the commit from `/health`, not from this row and not from a document.** Both Ready Stock doors were exercised AUTHENTICATED against this exact Worker and again against its predecessor `2aff9964`: the read answered 200 with real arithmetic for SO-1322 (`JAGER-SS qty 1 · Ready Stock 1` — Unit `id-vyf051985` — `To purchase 0`, its three other available JAGER-SS Units correctly `No item line needs it`), and a deliberately mismatched pick answered **422 `{code: "unit_does_not_match_line", itemId: "426067bf-…"}`** — the governed word AND the Unit it is about, which is `0473` reaching the browser. The refusal wrote nothing: the Unit is still `free` and `ops_stock_pool_usage` gained no row. ⚠️ A Supabase access token expires mid-walk; reload the page and re-read the session before calling a 401 a regression. |


> **⚠️ `0318` and `0319` are IN THE REPOSITORY AND ABSENT FROM THE TRACKER**, measured
> 2026-08-06 — `supabase_migrations.schema_migrations` jumps `0317 → 0320`, while
> `purchase_demands` (0319's table) is live. So they were applied by hand through the SQL
> editor, which §5 already names as the thing that has caused two collisions. **Not a P0**
> (the red line is an applied migration missing from the REPOSITORY, and both files are
> present), but it means `0323` was NOT the tracker's tail by name and a chat numbering from
> the tracker alone would have been misled. **Number from the MAX of all three sources, as the
> Constitution says.** Reconciling the two rows is somebody's follow-up.

**Full deployment history** → [`ENGINEERING.md`](ENGINEERING.md) and
[`ENGINEERING.md`](ENGINEERING.md). **Open carry-forwards** →
[`carry-forwards.md`](carry-forwards.md).

### Known risks, signed off by Loo

- **`principal@carres.com` password is `111`**, and **9 alpha users are also on `111`.**
  Rotate before the portal is shared with anyone outside the team.
- The demo product catalog was not wiped at cutover; if it is proven fictional, `scripts/
  phase-9-cleanup.sql` layer 6 removes it.

---

## 10 · Reference material

`reference/` at repo root (gitignored — readable, never committed or built).

| Path | Use |
|---|---|
| `reference/proto/*.jsx` | **source of truth for BEHAVIOUR** — which buttons, modals, columns and transitions exist. **Never a source for anything visual** |
| `reference/production/src/lib/{queries,adapters,db-types,domain}.ts` | the data contract |
| `reference/MIGRATION_SPEC.md` | 1,047-line spec — search by section number |
| `reference/CLAUDE.md` | **DO NOT FOLLOW.** It describes the prototype's no-build conventions |

**`reference/production/src/` is not a starting codebase.** It talks to Supabase directly with
no Hono layer. Pages in `apps/web/src/pages/` are written from scratch by reading
`reference/proto/*.jsx` — never copy-pasted from `production/`.

---

## 11 · Measuring the real product

**The browser WORKS. At least five cards wrongly concluded it did not and skipped verification.**
Symptoms — `screenshot` times out, viewport reads `0×0`, *"No preview is open"* — mean the
window is not open or has no size, **not that it is broken.**

```
1  preview_start   { url: "https://erp.carresofficial.com/..." }   open the window
2  resize_window   { width: 1440, height: 900 }                    ALWAYS give a size
3  screenshot / javascript_tool                                    only now is it real
```

**Before `resize_window` every layout number is 0; after it every number is real.**

**Measuring and photographing are two different capabilities, and only one is reliable:**

| | Needs | Reliable |
|---|---|---|
| **measuring width / colour / text with JS** | `preview_start` + `resize_window` | ✅ always — this is the main tool |
| **a screenshot** | the pane must also be really displayed | ⚠️ times out when it is not |

**So *"I could not measure"* is never an acceptable conclusion.** *"I could not photograph"*
sometimes is — write *"widths measured, photograph owed"* rather than skipping the measurement.
A logged-in production session is usually still open; routes are query params
(`/operation?tab=purchase`).

> ⚠️ **An UNSTYLED page reports a perfect grid and reports it as a PASS.** A real reading once
> returned zero clips, 25px rows and a wider table — because the stylesheet had not applied and
> nothing could truncate. **Refuse to report unless the computed font is the app's own.**

> ⚠️ **A clip scan on a kit grid must include nested elements** (`td, th, td *, th *`). Scanning
> `td, th` alone returns 0 while three clips sit on nested `truncate` spans. That trap has been
> paid for twice.

## 12 · Studying before proposing

Four sources, and none may be skipped:

1. **Our own flow** — the module MASTER, and the whole chain around the tab you are touching.
   Answer both directions: *does what upstream sends still get in, and can downstream catch it?*
2. **2990s** — the owner's other system. `apps/backend/src/components/DataGrid.tsx` there is a
   complete AutoCount-style grid reference.
3. **AutoCount** — the team's muscle memory. **Copy its POWER, never its ASSUMPTIONS.**
4. **International references, chosen by PROBLEM, never waiting to be told a name** —
   navigation and reading pane → GitHub · density and interaction → Linear · ERP workspace →
   SAP Fiori / Dynamics · large tables → Excel / AutoCount · communication → Gmail · forms and
   settings → Shopify Polaris · plain actions and accessibility → GOV.UK / NN/g.

**Every challenge states five things:** current problem → operator impact → who does it better
→ the Carres adaptation → the cost. **"Only different" is rejected; if there is no material
improvement, say KEEP and say why.**
