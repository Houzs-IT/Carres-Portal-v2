-- 20261222T1700_scm_operations_pic.sql
--
-- WHAT THIS ADDS (owner Jess, 21-22 Dec 2026; CARRES Operations Handbook 24 Dec 2026):
-- Every Sales Order has ONE Operations PIC: the Operation person who follows it from
-- order entry to delivery and after-sales. It is a different person from the
-- Salesperson (who sold it, `salesperson_id`) and from whoever keyed it in (the audit
-- actor). The Portal shares new orders the way the Settings tab in Carres Master does:
--   · each person's share of every 100 new orders            -> scm.ops_pic_share
--   · "urgent" = Cust. ETA within N days (shared the same way) -> scm.ops_pic_settings
--   · leave days by name and date (no new orders that day)    -> scm.ops_pic_leave
--   · PO Duty and SO Entry & GRN by month                     -> scm.ops_duty_month
-- Every change of an order's PIC is written to scm.ops_pic_history (who, when, why).
--
-- SAFE TO RUN AGAINST PRODUCTION: additive only. One nullable column on
-- scm.mfg_sales_orders, five new tables. No row is changed, nothing is dropped.
-- Existing orders keep operations_pic_id NULL ("Not assigned") until a person is set.
--
-- REVERSAL:
--   DROP TABLE scm.ops_pic_history, scm.ops_duty_month, scm.ops_pic_leave,
--              scm.ops_pic_share, scm.ops_pic_settings;
--   ALTER TABLE scm.mfg_sales_orders DROP COLUMN operations_pic_id;

SET search_path = scm, public;

ALTER TABLE scm.mfg_sales_orders
  ADD COLUMN IF NOT EXISTS operations_pic_id uuid REFERENCES scm.staff(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_mfg_so_operations_pic ON scm.mfg_sales_orders (operations_pic_id)
  WHERE operations_pic_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS scm.ops_pic_settings (
  company_id bigint PRIMARY KEY REFERENCES public.companies(id),
  urgent_days integer NOT NULL DEFAULT 10 CHECK (urgent_days BETWEEN 0 AND 90),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);

CREATE TABLE IF NOT EXISTS scm.ops_pic_share (
  company_id bigint NOT NULL REFERENCES public.companies(id),
  staff_id uuid NOT NULL REFERENCES scm.staff(id) ON DELETE CASCADE,
  share integer NOT NULL DEFAULT 0 CHECK (share BETWEEN 0 AND 100),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid,
  PRIMARY KEY (company_id, staff_id)
);

CREATE TABLE IF NOT EXISTS scm.ops_pic_leave (
  id bigserial PRIMARY KEY,
  company_id bigint NOT NULL REFERENCES public.companies(id),
  staff_id uuid NOT NULL REFERENCES scm.staff(id) ON DELETE CASCADE,
  leave_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid,
  UNIQUE (company_id, staff_id, leave_date)
);

CREATE TABLE IF NOT EXISTS scm.ops_duty_month (
  company_id bigint NOT NULL REFERENCES public.companies(id),
  month date NOT NULL CHECK (extract(day FROM month) = 1),
  po_duty_staff_id uuid REFERENCES scm.staff(id) ON DELETE SET NULL,
  grn_duty_staff_id uuid REFERENCES scm.staff(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid,
  PRIMARY KEY (company_id, month)
);

CREATE TABLE IF NOT EXISTS scm.ops_pic_history (
  id bigserial PRIMARY KEY,
  company_id bigint,
  doc_no text NOT NULL,
  from_staff_id uuid,
  to_staff_id uuid,
  how text NOT NULL CHECK (how IN ('auto', 'new_order', 'change', 'handover')),
  reason text,
  changed_by uuid,
  changed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ops_pic_history_doc ON scm.ops_pic_history (doc_no, changed_at DESC);
