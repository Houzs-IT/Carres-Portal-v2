-- 20261228T1100_scm_carres_logistic_company.sql
--
-- WHAT THIS ADDS (Carres, 28 Dec 2026 — ChatGPT review of PR #2416 §4):
--   The logistics company is assigned to a Sales Order on its own (NETS, AL, TEOW, TT, Houzs PNG,
--   Houzs SEL, EU …), before a lorry or driver is known. Until now the board derived the
--   company from the lorry plate, which does not fit outside logistics.
--   · scm.mfg_sales_orders.logistic_company        — the company booked (free text from the
--     provider list in Settings › Delivery & Payment).
--   · scm.mfg_sales_orders.logistic_change_reason  — why it was changed (needed when one is set).
--   · scm.carres_logistic_log — every assign / change: from, to, reason, who, when. Written by a
--     trigger, so the board's own field save (PATCH delivery-planning fields) records it.
--
-- RULES IT ENFORCES:
--   · Changing an already-assigned company needs a reason (CHECK in the trigger).
--   · One company per order at a time (it is one column), so a second booking cannot be made
--     beside the first; a change replaces it and is logged.
--
-- SAFE TO RUN AGAINST PRODUCTION: additive. Two columns (null), one table, one trigger.
--
-- REVERSAL:
--   DROP TRIGGER trg_carres_logistic_log ON scm.mfg_sales_orders;
--   DROP FUNCTION scm.carres_logistic_log_fn();
--   DROP TABLE scm.carres_logistic_log;
--   ALTER TABLE scm.mfg_sales_orders DROP COLUMN logistic_company, DROP COLUMN logistic_change_reason;

SET search_path = scm, public;

ALTER TABLE scm.mfg_sales_orders
  ADD COLUMN IF NOT EXISTS logistic_company text,
  ADD COLUMN IF NOT EXISTS logistic_change_reason text;

CREATE TABLE IF NOT EXISTS scm.carres_logistic_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_id bigint,
  so_doc_no text NOT NULL,
  from_company text,
  to_company text,
  reason text,
  changed_by uuid,
  changed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_carres_logistic_log_so ON scm.carres_logistic_log (so_doc_no, changed_at DESC);

CREATE OR REPLACE FUNCTION scm.carres_logistic_log_fn() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.logistic_company IS DISTINCT FROM OLD.logistic_company THEN
    IF OLD.logistic_company IS NOT NULL AND NEW.logistic_company IS NOT NULL
       AND coalesce(trim(NEW.logistic_change_reason), '') = '' THEN
      RAISE EXCEPTION 'Changing the logistic company needs a reason';
    END IF;
    INSERT INTO scm.carres_logistic_log (company_id, so_doc_no, from_company, to_company, reason, changed_by)
    VALUES (NEW.company_id, NEW.doc_no, OLD.logistic_company, NEW.logistic_company,
            NEW.logistic_change_reason, nullif(current_setting('request.jwt.claim.sub', true), '')::uuid);
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_carres_logistic_log ON scm.mfg_sales_orders;
CREATE TRIGGER trg_carres_logistic_log BEFORE UPDATE OF logistic_company ON scm.mfg_sales_orders
  FOR EACH ROW EXECUTE FUNCTION scm.carres_logistic_log_fn();
