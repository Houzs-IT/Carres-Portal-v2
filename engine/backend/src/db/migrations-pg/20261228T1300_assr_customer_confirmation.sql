-- 20261228T1300_assr_customer_confirmation.sql
-- Carres (28 Dec 2026, live UAT ASSR/2612-001): a Service Case may be closed only when the customer has
-- confirmed the issue is resolved. These record that confirmation: when, who got it, how (WhatsApp, call,
-- in person, other) and what was done. transitionStage(…, 'completed') refuses without them and without an
-- owner (services/assr.ts). A customer satisfaction rating stays optional feedback, not proof.
-- Additive, nullable. REVERSAL:
--   ALTER TABLE assr_cases DROP COLUMN IF EXISTS customer_confirmed_at, DROP COLUMN IF EXISTS customer_confirmed_by,
--     DROP COLUMN IF EXISTS customer_confirm_method, DROP COLUMN IF EXISTS resolution_note;
ALTER TABLE assr_cases ADD COLUMN IF NOT EXISTS customer_confirmed_at TEXT;
ALTER TABLE assr_cases ADD COLUMN IF NOT EXISTS customer_confirmed_by TEXT;
ALTER TABLE assr_cases ADD COLUMN IF NOT EXISTS customer_confirm_method TEXT;
ALTER TABLE assr_cases ADD COLUMN IF NOT EXISTS resolution_note TEXT;
