import type { Role } from "@carres/shared/domain";

export type Bindings = {
  DEPLOY_SHA?: string;
  RESEND_API_KEY?: string;
  PO_EMAIL_FROM?: string;
  PO_EMAIL_ENABLED?: string;
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  SUPABASE_JWT_SECRET: string;
  // 0233 staff PIN login — HS256 secret the Hono routes sign/verify the
  // short-lived staff session token with. Worker secret (`wrangler secret put`);
  // never reaches the browser bundle.
  STAFF_SESSION_SECRET: string;
  // Stripe online collection (0223). Secrets — undefined until
  // `wrangler secret put` runs; routes answer 503 stripe_not_configured.
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  // Where Checkout lands after paying (wrangler.toml [vars]).
  PUBLIC_WEB_URL?: string;
  // 0724 Radius Velocity lorry positions (YH 2026-10-26). Secrets, set with
  // `wrangler secret put`; either unset => the 5-minute poll does nothing.
  VELOCITY_REFRESH_TOKEN?: string;
  VELOCITY_CUSTOMER_ID?: string;
  // Supply Chain engine (routes/operation/scm-engine.ts): its API and site, and the sign-on secret it shares
  // with this Worker. Worker secrets; any unset => the route answers 501.
  SCM_ENGINE_API?: string;
  /** "off": new orders into the old supply chain are refused (lib/old-order-flows.ts). */
  OLD_ORDER_FLOWS?: string;
  SCM_ENGINE_SITE?: string;
  SCM_ENGINE_SSO_SECRET?: string;
  /** The staff portal origin a Team invite link lands on (routes/engine-staff-accounts.ts); unset => https://erp.carresofficial.com. */
  STAFF_WEB_URL?: string;
  /** The engine Worker itself (service binding, production); unset => SCM_ENGINE_API over the internet. */
  SCM_ENGINE?: Fetcher;
  /** The maintenance switch (src/system-upgrade/). CODE: this system's name in the IT Hub (wrangler.toml; unset => it
   *  never closes). FORCE_OPEN_UNTIL: a time within 24 hours, for emergencies; open until then whatever the hub says. */
  SYSTEM_UPGRADE_CODE?: string;
  SYSTEM_UPGRADE_FORCE_OPEN_UNTIL?: string;
  /** The engine's file store (bucket carres-scm), used here only for the saved switch and the timers it skipped. */
  POD_BUCKET?: R2Bucket;
  // The Houzs IT Hub this API reports its health to (lib/health-hub.ts). Worker secrets; either unset => nothing is sent.
  IT_HUB_URL?: string;
  IT_HUB_API_KEY?: string;
  /** NOT a Worker secret and never configured: middleware/api-door.ts puts it on ONE request's copy of `env`
   *  when the API door is open for that caller on that route, and `userClient` sends it to the database. */
  CARRES_API_SECRET?: string;
};

export type AuthContext = {
  id: string;
  email: string;
  role: Role;
  dealerId: string | null;
  supplierId: string | null;
  partnerId: string | null;
  outletId: string | null;
  /** R6 (0302) — which warehouse a `warehouse` login belongs to. Null for
   *  every other role: the auth hook strips the claim when it is absent, and
   *  `app_users` CHECKs that the id and the role imply each other. */
  warehouseId: string | null;
  jwt: string;
};

export type Variables = {
  auth: AuthContext;
  /**
   * HR-P2 (0260) — the caller's duty keys from `my_org_duties()`, memoised for
   * the life of ONE request by `lib/duties.ts`. Deliberately NOT populated by
   * the auth middleware: duties cost a DB round-trip and only a handful of
   * routes gate on them, so the read is lazy rather than on every request.
   */
  duties?: readonly string[];
};

export type AppEnv = { Bindings: Bindings; Variables: Variables };
