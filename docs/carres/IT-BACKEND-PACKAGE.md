# CARRES backend execution package for IT — PR #2416

Written 28 Dec 2026. This file is the one place IT reads to build and test the CARRES backend. The business rules come from
the CARRES Portal Master Blueprint ("Carres Blueprint · Houzs 整合版", parts 1 and 7–10) and `docs/delivery/MASTER.md` §0.9.
Short status per item is also kept in `docs/carry-forwards.md` › `carres-backend-register`.

Every item gives the same 8 facts: (1) page and action, (2) backend behaviour, (3) API and database, (4) TEST record and
steps, (5) expected result, (6) expected database change, (7) failure and rollback, (8) blocks go-live.

All tests use TEST records only (names start "TEST", order numbers CR-SO-26xx). The PR preview frontend talks to the
production backend, so never test on a real customer order.

Status words used below:
`FE done` frontend in PR #2416 · `BE in PR` backend code in PR #2416, not deployed · `BE needed` IT must build ·
`Int. pending` integration test waits for deploy.

## A. Deployment sequence (run in this order, each one checked before the next)

| Step | What | File | Check after |
|---|---|---|---|
| 1 | Carres DB fix: DO status cast in the crew-plan trigger | `engine/backend/scripts/carres-db/migrations/2030_carres_so_crew_plan_status_cast.sql` | D1 test passes |
| 2 | Operations PIC tables | `engine/backend/src/db/migrations-pg/20261222T1700_scm_operations_pic.sql` | `GET /api/scm/ops-pic/settings` 200 |
| 3 | Delivery & Payment settings + release table | `20261225T2000_scm_carres_delivery_settings.sql` | `GET /api/scm/carres-delivery/settings` 200 |
| 4 | Settings history | `20261228T1110_scm_carres_delivery_settings_history.sql` | `GET …/settings/history` 200 |
| 5 | Assign Logistic column + change log + trigger | `20261228T1100_scm_carres_logistic_company.sql` | board returns `logistic_company` |
| 6 | Service Case customer confirmation columns | `20261228T1300_assr_customer_confirmation.sql` | S1 test passes |
| 7 | COO release bound to its obligation | `20261228T1500_scm_carres_release_obligation.sql` | D9 test passes |
| 8 | Deploy the backend code of PR #2416 (worker) | `engine/backend/src/**` | all tests below |

Steps 2–7 are additive (new tables / columns only). Each file names its own rollback. Step 5 must run before step 8: the
board code selects `logistic_company`.

## B. Requirements

### D1 · DO cannot be created — BE in PR (step 1) · Int. pending · blocks go-live
1. Delivery Orders › Transfer from Sales Order › Save.
2. Saving a DO for an order must succeed; the crew-plan trigger must not compare an enum with an empty string.
3. DB function in migration 2030 casts `new.status::text`. No API change.
4. CR-SO-2612-002 (TEST, stock Ready) › Transfer to DO › Save.
5. DO number issued, status Draft, page opens.
6. One `scm.delivery_orders` row + its lines; crew-plan row written.
7. On error nothing is saved (one transaction). Rollback: restore the previous trigger body (kept in the migration header).
8. Yes.

### D2 · Stock leaves at the physical hand-over, once — BE needed · blocks go-live
1. Loading List › Scan to load / DO › Loaded.
2. Stock is deducted when the goods are handed to logistics (Loaded), not again at Delivered.
3. Move the stock-out from the DELIVERED transition to LOADED; idempotent per DO line.
4. TEST DO with 2 pieces › Loaded › Delivered.
5. Inventory drops by 2 at Loaded, unchanged at Delivered.
6. One stock movement per DO line, type `DO_OUT`, at Loaded.
7. Reversing Loaded (back to Draft) writes one return movement. Rollback: redeploy the previous worker.
8. Yes.

### D3 / D9 · Release check on every dispatch path — BE in PR (route, step 3/7) + BE needed (enforcement) · blocks go-live
1. DO › Confirm / Loaded; Loading List › Scan; bulk Status; auto DO; phone.
2. The server refuses Loaded/Dispatched when: goods balance + storage fee > 0 and no COO release for this obligation; payment
   not readable; stock not ready; no address or phone; delivery settings not saved.
3. `GET/POST /api/scm/carres-delivery/release/:soDocNo` (in PR). Release row stores `obligation_key`
   (`<SO>|goods:<sen>|cust:<date>|logistic:<date>`) and `balance_sen`. Enforcement: one shared check called by every
   DO status write.
4. TEST order with RM100 goods balance › try Loaded from DO page, bulk action and phone.
5. All three refused with "Balance not paid". After COO release for RM100 → allowed. Change the Cust. ETA → refused again.
6. Release row: so_doc_no, balance_sen, obligation_key, reason, released_by, released_at.
7. Refusal writes nothing. Rollback: remove the check call (feature flag).
8. Yes.

### D4 · Delivery & Payment settings — BE in PR (steps 3–4) · Int. pending · blocks go-live
1. Delivery Maintenance › Delivery & Payment › Edit › Save.
2. Save the settings (pay-before days, free storage days, waiver, storage rates per group, extend choices, release approver,
   urgent days, local areas, logistic providers); keep every change in history.
3. `GET/PUT /api/scm/carres-delivery/settings`, `GET …/settings/history` (zod schema in `carres-delivery.ts`).
4. Change Urgent days 10 → 12, save; reload.
5. Page shows 12 and no red "not live" note; history lists old 10, new 12, who, when.
6. One settings row updated, one history row added.
7. Invalid values refused (zod) with nothing saved. Rollback: drop the two new tables (files name it).
8. Yes.

### D5 · Assign Logistic separate from the lorry — BE in PR (step 5) · Int. pending · blocks go-live
1. Delivery Planning › Assign Logistic select.
2. Store the logistic company on the order; a change of an existing value needs a reason; keep a log.
3. `PATCH delivery-planning fields` with `logisticCompany`, `logisticChangeReason`; column `logistic_company`; table
   `scm.carres_logistic_log`; trigger refuses a change with no reason.
4. TEST order › set NETS › change to AL with reason "customer moved".
5. Board shows AL; log has NETS → AL with the reason.
6. Column updated, one log row.
7. No reason → 400, nothing saved. Rollback in migration header.
8. Yes.

### D6 · Shipped is not delivered — BE in PR · Int. pending · blocks go-live
1. Delivery Planning queues, Sales Orders status.
2. An order counts Delivered only when every DO is DELIVERED/SIGNED/INVOICED with POD, not when shipped.
3. `derivePlanningState` + `deliveredProof` (in PR).
4. TEST order with a DO at DISPATCHED.
5. Board shows In Transit, not Delivered.
6. None (derived).
7. n/a. Rollback: redeploy previous worker.
8. Yes.

### D7 · Delivery dates kept apart — BE needed · blocks go-live
1. Delivery Planning, DO.
2. Keep proposed Logistic ETA, confirmed Logistic ETA, pickup date and actual delivered date as separate fields with
   history (first and new Cust. ETA already separate).
3. New columns on the order/DO: `logistic_eta_proposed`, `logistic_eta_confirmed`, `pickup_date`; history table.
4. TEST order › propose 5 Jan › confirm 6 Jan › pickup 5 Jan › delivered 6 Jan.
5. Each value shown in its own column; history lists each change.
6. Four columns set, four history rows.
7. A confirmed date before the pickup date is refused. Rollback: drop the new columns.
8. Yes.

### D8 · Old records marked delivered without a DO — FE done (buttons + form) · BE needed · blocks go-live
1. Delivery Planning › "Old record · Check delivery" queue › Next Step cell › "Close with DO" / "Reopen to plan" (FE done:
   form with DO folder reference + reason, both required; until the endpoint exists the form shows "Not saved. This needs
   the IT backend item D8").
2. A reconcile action: close with the DO folder reference, or reopen to plan. Never automatic.
3. `POST /api/scm/delivery-planning/reconcile/:soDocNo` body `{action: "close"|"reopen", reference: string, reason: string}`
   (exact body the frontend sends); 200 → the frontend refetches the board; audit row.
4. One of the 18 TEST rows in the queue › close with "DO folder 2026-06".
5. Row leaves the queue, shows Delivery Completed with the reference.
6. Order state + one audit row.
7. Missing reference → 400. Rollback: reopen action.
8. Yes.

### P1 / P2 · POD and Operations check — FE done (button + form) · BE needed · blocks go-live
1. Phone POD › Confirm; Delivery Order detail › "Operations check: signed DO is correct" (FE done, shown once the DO is
   delivered; form: result OK / Problem + note; shows "Operations checked …" when `delivery_verified_at` is set).
2. The server accepts DELIVERED only with every line's delivered quantity and a signed DO photo or signature; Operations then
   sets `delivery_verified` (by, at). Only then Delivery Completed.
3. Status endpoint validates lines + proof; new columns `delivery_verified_by`, `delivery_verified_at`,
   `delivery_verified_result`, `delivery_verified_note`; endpoint `POST /api/scm/delivery-orders/:id/carres-verify`
   body `{result: "ok"|"problem", note: string}` (exact body the frontend sends); return the DO with the new columns.
4. TEST DO › Confirm with one line unticked; then with all lines and a photo; then Operations check.
5. First refused; second Delivered · To Check; third Delivery Completed.
6. DO status, POD files, verified columns.
7. Upload failure keeps the photos and refuses Confirm (P3). Rollback: drop verified columns.
8. Yes.

### M1 · Storage fee as one charge — FE done (Waive storage form, Settings approver) · BE needed · blocks go-live
1. Release card, Payment layout; Delivery Planning Next Step › "Waive storage" (FE done: amount + reason; Settings ›
   Delivery & Payment › "Only the <waiveApprover> can approve a storage fee waiver"; `waiveApprover` is in the settings
   schema in this PR). Endpoint: `POST /api/scm/carres-delivery/storage-waiver/:soDocNo` body `{waiveSen, reason}`.
2. One fee per group per Ref (Sofa; Mattress + Bed Frame together); Day 1 = first Cust. ETA; free days, rates and waiver from
   Settings; once charged it becomes a charge line and is not counted twice.
3. Charge line on the order (`charge_type = storage`), waiver record (who, reason).
4. TEST order, Sofa, Cust. ETA 1 Oct, delivered 25 Oct.
5. RM57.14 (matches the unit test in `deliveryRules.test.ts`).
6. One charge line.
7. Waiver needs the approver from Settings. Rollback: void the charge line.
8. Yes.

### M2 / M3 / M5 / M6 · Payment chase and verification — FE done (columns, chips, Record chase, Upload slip, Check payment with Verify/Reject) · BE needed · blocks Google Sheet replacement
1. Delivery Planning › Carres Payment Layout, "Payment Outstanding", "Payment · Check data", Next Step cell › "Record
   chase" (FE done; the chase columns read "Needs IT (M2)" until the fields arrive on the board row).
2. Per order: Last Chased (date, by), Customer Answer, Promised Pay Date, Next Action + date; per payment: slip file, status
   Pending check / Verified / Rejected (by, at, reason) by Finance with audit; deposit and verified totals; other charges.
   An uploaded slip is never treated as paid. Verified payment updates the balance used by the board, Sales Orders and
   release in the same request.
3. Columns on `mfg_sales_orders`: `last_chased_at`, `last_chased_by`, `customer_answer`, `promised_pay_date`,
   `next_action`, `next_action_date`; table `scm.payment_verifications`; endpoints
   `PATCH /api/scm/carres-delivery/payment-chase/:soDocNo` body `{customerAnswer, promisedPayDate (yyyy-mm-dd|null),
   nextAction, nextActionDate (yyyy-mm-dd|null)}` (exact body the frontend sends; server stamps last_chased_at/by), and
   the board row must return `last_chased_at`, `customer_answer`, `promised_pay_date`, `next_action`, and
   `payment_check_status` (latest slip: pending_check | verified | rejected) for the chips "Payment · Finance check" and
   "Payment · Slip rejected". Slips: `POST /api/scm/carres-delivery/payment-slips/:soDocNo` multipart
   `{amount, amountSen, paidOn, method, note, slip (file)}` (M5); `GET …/payment-slips/:soDocNo` → `{slips: [{id, paid_on,
   amount_sen, method, status, file_url, checked_by, checked_at, reject_reason}]}`; `POST …/payment-slips/:id/verify` `{}`
   and `POST …/payment-slips/:id/reject` `{reason}` (M3, Finance only); 
   `POST /payments/:id/verify|reject`.
4. TEST order RM500 balance › record chase › upload slip RM500 › Finance verify.
5. Queue Pending check → Verified; balance 0; order leaves Payment Outstanding; release allowed.
6. Chase columns, one verification row, payment linked.
7. Reject keeps the balance and shows "Rejected" with the reason. Rollback: un-verify (audit kept).
8. Yes.

### M4 · Other charges — FE done (Add charge form, Settings rates) · BE needed · blocks go-live
1. Delivery Planning Next Step › "Add charge" (FE done: Staircase / Disposal / Same-day cancel / Failed delivery (customer) /
   Other, amount, note). Settings › Delivery & Payment › Other charges (RM, 0 = not charged; `otherCharges` is in the settings
   schema in this PR). Endpoint: `POST /api/scm/carres-delivery/charges/:soDocNo` body `{chargeType, amountSen, note}`; the
   charge must join Total To Collect on the board row.
2. Staircase, disposal, same-day cancel and customer-caused failed delivery as Settings + charge lines.
3. Settings keys + `charge_type` values.
4. TEST order › add disposal charge.
5. Other charges and Total To Collect go up by the Setting value.
6. One charge line.
7. Charge needs a reason. Rollback: void line.
8. Yes.

### O3 / O5 · Operations PIC and its flow — BE in PR (step 2 + routes) · Int. pending · blocks go-live
1. Sales Orders, Delivery Planning ("My orders", "No PIC"), Service Cases, Payment layout.
2. Every order has one Operations PIC (from the new-order rule in Settings); a Service Case created with no owner takes the
   order's PIC (`createAssrCase`, in PR); a PIC change keeps history.
3. Migration 20261222T1700; `ops-pic` routes; `mfg_sales_orders.operations_pic_id`.
4. TEST order › PIC Alia › open a Service Case without choosing an owner.
5. Case owner Alia; board "My orders" for Alia lists it; "No PIC" lists orders without one.
6. PIC column, history row, case `assigned_to`.
7. Staff with no login (`user_id` null) leaves the case to the admin default and is listed in "No PIC". Rollback: routes off.
8. Yes.

### S1 · Service Case closed only after the customer confirms — BE in PR (step 6) · Int. pending · blocks go-live
1. Service Case › Complete (desktop and phone).
2. Completed refused without owner, customer confirmation (date, who, how) and what was done; a crew POD never closes the case.
3. `assrCloseProblems` + `assertCanCloseAssr` in `services/assr.ts`; 4 new columns.
4. TEST case › POD on delivery leg › try Complete without confirmation.
5. Case stays open after POD; Complete refused; with confirmation it closes.
6. Confirmation columns + stage.
7. Refusal saves nothing. Evidence case ASSR/2612-001 stays as found. Rollback: drop the 4 columns.
8. Yes.

### S2 / S6 / S7 · Service Trips are real movements — FE done · BE in PR (proof) + BE needed (fields, Failed) · blocks Google Sheet replacement
1. Delivery Planning › service leg "Delivered" (FE done: proof form), Service Case › supplier returns.
2. A leg is Delivered only with actual date (not after today), where the item is now, and the evidence; back to "—" clears
   the actual date. Opening a supplier return is a plan (timeline "Supplier return planned", FE done), not "Sent to
   Supplier"; "Sent to Supplier" is only the recorded pickup date. Each trip carries type, provider, items, charges,
   instructions, confirmation, failed reason, next action.
3. In PR: `assrLegProof` on the schedule endpoint, `writeAssrLegStatus` refuses without it. Needed: leg fields
   (`trip_type`, `provider`, `custody`, `failed_reason`, `next_action`), a custody history table, and
   `POST /api/scm/delivery-planning/assr-leg-failed` body `{caseId, leg, reason, custody, nextAction}` (exact body the
   frontend's "Failed · try again" form sends): the leg goes back to unscheduled with the reason and custody logged.
   Trip details (FE done, leg menu › "Trip details…"): `POST /api/scm/delivery-planning/assr-leg-details` body
   `{assrId, jobKind, tripType, provider, items, chargeSen, instructions, customerConfirmed}`; trip types: collect_customer,
   to_supplier, from_supplier, return_customer, inspection, repair, replacement, repeat_visit.
   Carres service steps are already Houzs sub-statuses (FE + shared list done, no DB change: sub_status has no CHECK):
   Pending Solution › Waiting for Customer / Waiting for Supplier; Pending Item Ready › Under Repair / Item Ready;
   Pending Delivery Service › Pending Service Scheduling / Waiting Customer Confirmation.
4. TEST case › pickup leg Scheduled › choose Delivered without proof (API call without `assrLegProof`).
5. 400 "Delivered needs the actual date…"; with proof → Delivered on that date, activity line names custody and proof.
6. `actual_*` column = given date; one activity row.
7. Reset to "—" sets `actual_*` null and logs "reopened". Rollback: redeploy previous worker.
8. Yes.

### S8 · Supplier returns appear as dependent trips — BE needed · blocks Google Sheet replacement
1. Delivery Planning Service Trip queues (FE done: earlier-trip gate by `assr_id` + leg order).
2. Each supplier return round (pickup from customer → to supplier → back from supplier → return to customer) is emitted as a
   board row with its order number; a later leg waits until the earlier one is Delivered.
3. Board source adds `job_kind` values `supplier_send`, `supplier_collect`, `customer_return` with `assr_id` and
   `round_no`; frontend `TRIP_ORDER` gets the same ranks.
4. ASSR/2612-002 (TEST) with SVC-RTN-2612-0003.
5. Board shows each round's legs; only the first open leg is "Need date / Scheduled", the rest "Waiting earlier trip".
6. None (read).
7. n/a.
8. Yes.

### S3 / T1 · PIC To Do from business events — BE needed · blocks Google Sheet replacement
1. Workspace › Tasks (My Task / Team Work).
2. One task per event, owned by the order's PIC (cover from Settings when on leave), closed by the event itself, never
   duplicated: Processing Date missing, PIC missing, PO to raise / supplier follow-up, Stock ETA missing or PO overdue, GRN
   pending or short, Ready Stock to book, payment to chase or verify, delivery to confirm, POD missing, service action due.
3. Work item source key `<event>:<record>`; generator on each owning write; nightly sweep for date events.
4. TEST order with no Processing Date › Team Work.
5. One task "Add Processing Date" for the PIC; adding the date closes it.
6. One Work row opened then closed.
7. Duplicate key upserts. Rollback: disable generator.
8. Yes.

### B1 / B3 / B4 · Ready Stock protection — BE needed · blocks go-live
1. Inventory › Reservations; auto-allocate.
2. Stock given to an order is never taken by another order; if the MRP run fails nothing is shown as Ready Stock;
   consignment, damaged, showroom and unchecked lots are never Ready Stock.
3. Allocator respects existing allocations; MRP failure flag on the response.
4. CR-SO-2612-002 holds 2 pieces; create a second TEST order for the same item with an earlier date › run allocate.
5. The 2 pieces stay with CR-SO-2612-002 (the new order waits or gets a swap suggestion for staff to confirm).
6. No allocation change on the first order.
7. Allocation errors leave allocations unchanged. Rollback: previous allocator.
8. Yes.

### L1 / O2 · Logistic partner workspaces — BE needed · blocks NETS sheet replacement
1. Delivery Planning filtered by Assign Logistic; partner login.
2. A partner sees only its own jobs and the facts needed (address, phone, items, date); every booking, date or provider
   change updates the order and keeps history.
3. Partner scope on board/trip endpoints by `logistic_company`; booking history table.
4. TEST partner login for NETS.
5. Sees only NETS rows; no prices or supplier.
6. None (read) / history on change.
7. Logins stay disabled until go-live (owner).
8. Yes.

### R1 / R6 · Roles — data change + accounts · blocks go-live
1. Team › Roles & Permissions › Matrix.
2. Page access set 28 Dec (Ops Exec, Ops Senior, Storekeeper, Finance, Managing Director, Sales Person). Still to correct by
   someone with "Manage roles": Driver and Logistic not configured; Sales Person POS = Edit; Ops Exec and Ops Senior
   Service Settings = None (settings are for the manager). Check member lists (every role shows "2 members"). Server
   permission checks must match the matrix.
3. Existing role/page-access tables; no code.
4. One TEST login per role (Sales, Operations PIC, PO Duty, GRN Duty, Warehouse, Finance, COO, partner).
5. Each login sees and can change only its pages; a forbidden API call returns 403.
6. Page-access rows per role.
7. n/a.
8. Yes.

### R3 / R4 / R5
1. R3 carrier rates and coverage from the logistic rate sheets (no invented rates) — BE needed, blocks NETS sheet.
2. R4 weekly Supplier Pickup plan per pickup day (Nice Future Pickup Plan) — BE needed, blocks the Nice Future sheet.
3. R5 Finance setup vs AutoCount — Finance owner (Chew), blocks leaving AutoCount only.

## C. Backend acceptance test matrix

| # | Scenario | Items | After deploy |
|---|---|---|---|
| 1 | SO → PO → GRN | — | PASS already |
| 2 | Full, partial, damaged receipt | B5 | BE needed |
| 3 | Ready Stock protection | B1 B3 B4 | BE needed |
| 4 | Payment chase + Finance verify | M2 M3 M6 | BE needed |
| 5 | Balance blocks dispatch | D3 D9 | Int. pending |
| 6 | COO release (obligation) | D4 D9 | Int. pending |
| 7 | Logistic booking + confirm | D5 D7 | Int. pending / BE needed |
| 8 | DO creation | D1 | Int. pending |
| 9 | Loading deducts stock once | D2 | BE needed |
| 10 | Partial + multi-leg delivery | O1 P1 | BE needed |
| 11 | POD + Operations check | P1 P2 | BE needed |
| 12 | Delivery Completed | P2 D6 | BE needed |
| 13 | Service Note → trips → return | S1 S2 S6 S8 | Int. pending / BE needed |
| 14 | Repeat visits, final closure | S1 S5 | Int. pending / BE needed |
| 15 | Leave cover, reassignment | O3 T1 | Int. pending / BE needed |
| 16 | Role permissions | R1 R6 | accounts needed |
| 17 | Settings change + history | D4 | Int. pending |
| 18 | Finance / AutoCount | R5 | Finance owner |

## D. Frontend contract rule (all items above)
Every Carres save button calls the endpoint named in its item. Until that endpoint is deployed the frontend shows
"Not saved. This needs the IT backend item <ID>" (404/405/501) and never shows success. When IT deploys an endpoint, no
frontend change is needed if the body and response match this package.

