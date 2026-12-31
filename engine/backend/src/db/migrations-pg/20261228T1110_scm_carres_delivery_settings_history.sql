-- 20261228T1110_scm_carres_delivery_settings_history.sql
--
-- WHAT THIS ADDS (Carres, 28 Dec 2026): every save of Settings › Delivery & Payment is kept —
-- the whole settings value, who saved it and when — so management can see what changed.
-- Written by PUT /carres-delivery/settings (routes/carres-delivery.ts).
--
-- SAFE TO RUN AGAINST PRODUCTION: additive. One table.
--
-- REVERSAL: DROP TABLE scm.carres_delivery_settings_history;

SET search_path = scm, public;

CREATE TABLE IF NOT EXISTS scm.carres_delivery_settings_history (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_id bigint NOT NULL REFERENCES public.companies(id),
  settings jsonb NOT NULL,
  saved_by uuid,
  saved_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_carres_delivery_settings_history ON scm.carres_delivery_settings_history (company_id, saved_at DESC);
