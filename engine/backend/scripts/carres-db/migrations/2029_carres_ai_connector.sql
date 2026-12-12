-- Carres engine database: the AI Connector (owner, 12 Dec 2026: "做完整版 MCP，和其他系统一样（查询、翻页、按单号取单、
-- 附件可以拿到、照员工权限）").
--
-- WHY. A member of staff adds Carres ERP to Claude or ChatGPT and signs in with their own Carres login. The AI app
-- then reads the engine AS THAT PERSON: every tool call re-enters the engine as a GET with the person's own
-- permissions, page access and company scope (src/carres/mcp/). These tables hold only what the sign-in needs and
-- the record of every lookup:
--
--   mcp_oauth_clients   one row per AI app that registered itself (OAuth dynamic client registration).
--   mcp_auth_requests   an open "Allow?" screen (10 minutes), between the AI app's authorize call and the person's
--                       answer on the Carres portal.
--   mcp_oauth_codes     one-time authorization codes (PKCE S256), 10 minutes; only the SHA-256 of a code is kept.
--   mcp_tokens          access (24 h) and refresh (90 days, rotating) tokens; only their SHA-256 is kept.
--   mcp_calls           one row per tool call: who, which app, which tool, what it looked at, the result.
--
-- The table names and columns are Houzs ERP's own (Houzs migration 20261125T2200_mcp_connector.sql), so a later
-- resync that copies that step changes nothing here. Houzs's approval tables (mcp_access, mcp_access_requests) are
-- not made: on Carres who may connect is who may open the engine (src/carres/sso.ts ENGINE_ROLES), and what they
-- read is what their engine role shows.
--
-- Closed to the data API like every Carres table (2012): row level security on, no policy, no grant to PUBLIC,
-- anon or authenticated. The engine reads them as their owner (scm_engine, scripts/carres-db/engine-owns-all.sql).
--
-- RE-RUN: safe (CREATE ... IF NOT EXISTS only; the grants block repeats harmlessly). Additive; no data.
-- REVERSAL: DROP TABLE IF EXISTS public.mcp_calls, public.mcp_tokens, public.mcp_oauth_codes,
--             public.mcp_auth_requests, public.mcp_oauth_clients;
--           Revert the code first (src/carres/mcp/ reads every table). No grant to restore.

CREATE TABLE IF NOT EXISTS public.mcp_oauth_clients (
  client_id     text        PRIMARY KEY,
  client_name   text,
  redirect_uris text        NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.mcp_auth_requests (
  id             text        PRIMARY KEY,
  client_id      text        NOT NULL,
  redirect_uri   text        NOT NULL,
  state          text,
  code_challenge text        NOT NULL,
  expires_at     timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS public.mcp_oauth_codes (
  code_hash      text        PRIMARY KEY,
  client_id      text        NOT NULL,
  user_id        bigint      NOT NULL,
  redirect_uri   text        NOT NULL,
  code_challenge text        NOT NULL,
  expires_at     timestamptz NOT NULL,
  used           integer     NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.mcp_tokens (
  id                 text        PRIMARY KEY,
  user_id            bigint      NOT NULL,
  client_id          text        NOT NULL,
  access_hash        text        NOT NULL,
  access_expires_at  timestamptz NOT NULL,
  refresh_hash       text        NOT NULL,
  refresh_expires_at timestamptz NOT NULL,
  created_at         timestamptz NOT NULL DEFAULT now(),
  last_used_at       timestamptz,
  revoked_at         timestamptz
);
CREATE INDEX IF NOT EXISTS mcp_tokens_access_idx ON public.mcp_tokens (access_hash);
CREATE INDEX IF NOT EXISTS mcp_tokens_refresh_idx ON public.mcp_tokens (refresh_hash);
CREATE INDEX IF NOT EXISTS mcp_tokens_user_idx ON public.mcp_tokens (user_id);

CREATE TABLE IF NOT EXISTS public.mcp_calls (
  id         text        PRIMARY KEY,
  token_id   text,
  user_id    bigint      NOT NULL,
  client_id  text,
  tool       text        NOT NULL,
  target     text,
  status     integer,
  ok         integer     NOT NULL,
  note       text,
  ms         integer,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS mcp_calls_user_idx ON public.mcp_calls (user_id, created_at);
CREATE INDEX IF NOT EXISTS mcp_calls_created_idx ON public.mcp_calls (created_at);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['mcp_oauth_clients', 'mcp_auth_requests', 'mcp_oauth_codes', 'mcp_tokens', 'mcp_calls'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC', t);
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
      EXECUTE format('REVOKE ALL ON public.%I FROM anon', t);
    END IF;
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
      EXECUTE format('REVOKE ALL ON public.%I FROM authenticated', t);
    END IF;
  END LOOP;
END $$;
