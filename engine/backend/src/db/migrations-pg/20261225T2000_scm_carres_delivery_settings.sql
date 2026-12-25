-- 20261225T2000_scm_carres_delivery_settings.sql
--
-- WHAT THIS ADDS (CARRES Portal Master Blueprint v1.0 M8 + M9; Operations Handbook 24 Dec 2026):
--   · scm.carres_delivery_settings — one row per company with the Delivery & Payment settings:
--     pay-before days, storage free / waiver days, storage rate per product group, extend
--     choices, the release approver and partner pickup days (JSON, defaults in the route).
--   · scm.carres_delivery_release — the COO's release of a Sales Order for delivery while a
--     balance is unpaid: who, when, why and the balance at that moment. Shown on the Delivery
--     Order and the Sales Order. A release is never edited; a new row replaces the old one.
--
-- SAFE TO RUN AGAINST PRODUCTION: additive only. Two new tables. No row is changed.
--
-- REVERSAL:
--   DROP TABLE scm.carres_delivery_release, scm.carres_delivery_settings;

SET search_path = scm, public;

CREATE TABLE IF NOT EXISTS scm.carres_delivery_settings (
  company_id bigint PRIMARY KEY REFERENCES public.companies(id),
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);

CREATE TABLE IF NOT EXISTS scm.carres_delivery_release (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_id bigint NOT NULL REFERENCES public.companies(id),
  so_doc_no text NOT NULL,
  balance_sen bigint NOT NULL,
  reason text NOT NULL CHECK (length(trim(reason)) > 0),
  released_by uuid,
  released_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_carres_delivery_release_so
  ON scm.carres_delivery_release (company_id, so_doc_no, released_at DESC);
