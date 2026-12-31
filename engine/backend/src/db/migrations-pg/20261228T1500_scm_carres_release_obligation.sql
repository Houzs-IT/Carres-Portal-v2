-- 20261228T1500_scm_carres_release_obligation.sql
-- SAFE TO RUN AGAINST PRODUCTION: additive only.
-- A COO delivery release is for one obligation: the order, its goods balance and its agreed dates
-- (frontend obligationKeyOf). A payment, charge or date change makes a new key, so an older release no
-- longer covers it, even for the same amount. Releases saved before this column read as not covering.
-- Rollback: ALTER TABLE scm.carres_delivery_release DROP COLUMN obligation_key;
ALTER TABLE scm.carres_delivery_release ADD COLUMN IF NOT EXISTS obligation_key text;
