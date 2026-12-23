import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

// Default handler list. Each test file (or test) adds handlers via
// server.use(http.get(url, ...)) for the requests it cares about.
// The one default: the audit trail's event writer (0783, lib/audit-trail.ts) answers "recorded", so a route that
// records a sign-in or a PIN is tested for its own behaviour. A test about the event itself overrides it.
export const server = setupServer(
  http.post("*/rest/v1/rpc/audit_record_event", () => new HttpResponse(null, { status: 204 })),
);
