// Code-shipped, team-wide column layouts for the Delivery Planning board.
//
// Unlike the per-user named layouts (mig 0239) and the single per-company
// default, these are read-only presets that ship in the build and show FIRST
// in every user's Columns > Layout picker, for both companies, with nothing to
// set up. They are the four working views the owner defined in his 2026-09-24
// column pass (one Excel tab per layout, his own column order):
//
//   Delivery Date     — admin confirms/reschedules the delivery date.
//   Delivery Details  — after scheduling: crew, lorry, times.
//   SG Order          — Singapore 3PL (adds Ship-out; no local crew).
//   EM Order          — East Malaysia 3PL (ESB sea leg + BS last mile).
//
// Each preset is a full column ORDER plus the HIDDEN set; a picked layout is
// COPIED into the user's live arrangement (DataGrid.applyGridPreset), so it is
// a starting point they can still adjust. `order` lists every board column so
// hidden ones keep their place in the drawer; keep both in sync with the board.

import type { LayoutSeed, StoredLayout } from "../../../lib/tableLayouts";

/** Full column order shared by Delivery Date / Delivery Details / SG Order —
 *  status -> who/what/worth -> dates + amend -> house/address -> remarks/docs ->
 *  send status, then the default-hidden crew / cross-border tail. EM Order pulls
 *  the shipping legs up next to the dates, so it carries its own order. */
const BASE_ORDER: readonly string[] = [
  "delivery_message_status", "row_type", "company_code", "so_doc_no", "do",
  "so_date", "so_ref", "branding", "debtor_name", "phone", "region",
  "salesperson", "total_amount", "balance_sen", "stock_remark",
  "processing_date", "customer_delivery_date", "delivery_substatus",
  "amended_delivery_date", "amend_date_from_customer", "amend_reason_from_customer", "amend_reason",
  "house_type", "replacement_disposal", "disposal_request", "po_nos",
  "address", "postcode", "dp_remark", "do_date", "delivered_at", "wa_message", "pod", "venue",
  "warehouse", "time_range", "time_confirmed", "departure_at", "arrival_at",
  "trip_no", "lorry", "driver", "driver_ic", "driver_contact", "driver_2",
  "helper_1", "helper_2", "shipout_date", "eta_arriving_port",
  "arrives_em_warehouse_date", "em_delivery_status", "consignment_no",
  "vessel_voyage", "etd_port_klang", "bs_delivery_date", "esb_remarks",
  "bs_remarks", "ctn",
  /* Carres columns (28 Dec 2026), hidden in the Houzs layouts. */
  "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark",
  "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
];

/** EM Order — the two 3PL legs (ESB sea freight, BS last mile) sit right after
 *  the delivery dates; amend/house/crew fall to the hidden tail. */
const EM_ORDER: readonly string[] = [
  "delivery_message_status", "row_type", "company_code", "so_doc_no", "do",
  "so_date", "so_ref", "branding", "debtor_name", "phone", "region",
  "salesperson", "total_amount", "balance_sen", "stock_remark",
  "processing_date", "customer_delivery_date", "delivery_substatus",
  "amended_delivery_date", "shipout_date", "em_delivery_status",
  "arrives_em_warehouse_date", "consignment_no", "vessel_voyage",
  "etd_port_klang", "eta_arriving_port", "bs_delivery_date", "esb_remarks",
  "bs_remarks", "ctn", "po_nos", "address", "postcode", "dp_remark", "do_date",
  "delivered_at", "wa_message", "pod", "amend_date_from_customer", "amend_reason_from_customer", "amend_reason", "house_type",
  "replacement_disposal", "disposal_request", "venue", "warehouse",
  "time_range", "time_confirmed", "departure_at", "arrival_at", "trip_no",
  "lorry", "driver", "driver_ic", "driver_contact", "driver_2", "helper_1",
  "helper_2",
  "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark", "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
];

const layout = (order: readonly string[], hidden: readonly string[]): StoredLayout => ({
  order: [...order],
  hidden: [...hidden],
  shown: [],
  widths: {},
  pinned: [],
  pinnedRight: [],
  groupBy: [],
});

/** Carres Layout (28 Dec 2026) — the Master sheet's Delivery tab, in its own column order:
 *  PIC · Next Step · DO · Date Out · Assign Logistic · Logistic Status · Logistic ETA · Logistic Remark ·
 *  Ref · Customer · Cust. ETA · Cust. New ETA · Delivery Location · Customer Request · Carres Remark ·
 *  Stock · Stock ETA · PO · POD · Balance · Pay By · Phone · Address. Everything else stays hidden. */
const CARRES_VISIBLE: readonly string[] = [
  "operations_pic", "carres_queue", "do", "shipout_date", "logistic_company", "delivery_message_status",
  "logistic_eta", "dp_remark", "so_ref", "so_doc_no", "debtor_name", "customer_delivery_date",
  "amend_date_from_customer", "region", "customer_request", "carres_remark", "stock_remark", "stock_eta",
  "po_nos", "pod", "goods_balance", "storage_fee", "to_collect", "payment_status", "pay_by", "phone", "address",
];
const CARRES_ORDER: readonly string[] = [...CARRES_VISIBLE, ...BASE_ORDER.filter((k) => !CARRES_VISIBLE.includes(k))];
/** The Carres Layout is also the pristine board for a user who has not saved a layout (28 Dec 2026). A
 *  user's own saved layout still wins. */
export const CARRES_DEFAULT_LAYOUT = { order: CARRES_ORDER, visible: new Set(CARRES_VISIBLE) } as const;

/** Carres Payment Layout (28 Dec 2026) — the Master sheet's Payment tab on the same order rows (no second
 *  ledger): who chases, stock and dates, and the money to collect. Use with the "Payment Outstanding" chip. */
const CARRES_PAY_VISIBLE: readonly string[] = [
  "operations_pic", "so_ref", "so_doc_no", "debtor_name", "phone", "stock_remark", "stock_eta", "logistic_company",
  "customer_delivery_date", "amend_date_from_customer", "logistic_eta", "total_amount", "goods_balance", "storage_fee",
  "to_collect", "payment_status", "pay_by", "last_chased", "customer_answer", "promised_pay_date", "next_action",
  /* Next Step carries the "Record chase" button (29 Dec 2026). */ "carres_queue", "pod",
  "carres_remark",
];
const CARRES_PAY_ORDER: readonly string[] = [...CARRES_PAY_VISIBLE, ...BASE_ORDER.filter((k) => !CARRES_PAY_VISIBLE.includes(k))];

export const DELIVERY_PLANNING_LAYOUT_PRESETS: LayoutSeed[] = [
  {
    id: "carres",
    label: "Carres Layout",
    layout: layout(CARRES_ORDER, CARRES_ORDER.filter((k) => !CARRES_VISIBLE.includes(k))),
  },
  {
    id: "carres-payment",
    label: "Carres Payment Layout",
    layout: layout(CARRES_PAY_ORDER, CARRES_PAY_ORDER.filter((k) => !CARRES_PAY_VISIBLE.includes(k))),
  },
  {
    id: "delivery-date",
    label: "Delivery Date",
    layout: layout(BASE_ORDER, [
      "company_code", "do_date", "delivered_at", "venue", "warehouse", "time_range",
      "time_confirmed", "departure_at", "arrival_at", "trip_no", "lorry",
      "driver", "driver_ic", "driver_contact", "driver_2", "helper_1",
      "helper_2", "shipout_date", "eta_arriving_port",
      "arrives_em_warehouse_date", "em_delivery_status", "consignment_no",
      "vessel_voyage", "etd_port_klang", "bs_delivery_date", "esb_remarks",
      "bs_remarks", "ctn",
      "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark", "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
    ]),
  },
  {
    id: "delivery-details",
    label: "Delivery Details",
    layout: layout(BASE_ORDER, [
      "company_code", "do_date", "delivered_at", "venue", "shipout_date", "eta_arriving_port",
      "arrives_em_warehouse_date", "em_delivery_status", "consignment_no",
      "vessel_voyage", "etd_port_klang", "bs_delivery_date", "esb_remarks",
      "bs_remarks", "ctn",
      "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark", "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
    ]),
  },
  {
    id: "sg-order",
    label: "SG Order",
    layout: layout(BASE_ORDER, [
      "company_code", "do_date", "delivered_at", "venue", "warehouse", "time_range",
      "time_confirmed", "departure_at", "arrival_at", "trip_no", "lorry",
      "driver", "driver_ic", "driver_contact", "driver_2", "helper_1",
      "helper_2", "eta_arriving_port", "arrives_em_warehouse_date",
      "em_delivery_status", "consignment_no", "vessel_voyage", "etd_port_klang",
      "bs_delivery_date", "esb_remarks", "bs_remarks", "ctn",
      "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark", "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
    ]),
  },
  {
    id: "em-order",
    label: "EM Order",
    layout: layout(EM_ORDER, [
      "company_code", "do_date", "delivered_at", "amend_date_from_customer", "amend_reason_from_customer", "amend_reason",
      "house_type", "replacement_disposal", "disposal_request", "venue",
      "warehouse", "time_range", "time_confirmed", "departure_at",
      "arrival_at", "trip_no", "lorry", "driver", "driver_ic",
      "driver_contact", "driver_2", "helper_1", "helper_2",
      "carres_queue", "operations_pic", "logistic_company", "logistic_eta", "stock_eta", "pay_by", "storage_fee", "to_collect", "customer_request", "carres_remark", "goods_balance", "payment_status", "last_chased", "customer_answer", "promised_pay_date", "next_action",
    ]),
  },
];

/** The region chip each 3PL layout belongs to (HC-0168): ops read "SG Order" as
 *  their SG Excel tab — SG orders only — so picking it also moves the board to
 *  that region. Applied only when the chip exists (SG is a Delivery Regions row
 *  the owner adds; until then the pick changes columns alone). */
export const LAYOUT_PRESET_REGION: Readonly<Record<string, string>> = {
  "sg-order": "SG",
  "em-order": "EM",
};
