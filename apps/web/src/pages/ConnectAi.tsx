/**
 * /connect-ai?request=… — the "Allow?" screen an AI app (Claude, ChatGPT) sends a person to when they add the
 * Carres ERP connector (engine/backend/src/carres/mcp/routes.ts GET /api/mcp/oauth/authorize). Behind RequireAuth:
 * a person who is not signed in signs in first and comes back here. The engine decides everything
 * (apps/api/src/routes/operation/scm-engine.ts POST /mcp-consent); this page only shows it and sends the click.
 */
import { useMutation, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import Button from "@/components/kit/Button";
import Icon from "@/components/kit/Icon";
import Loading from "@/components/kit/Loading";
import { apiFetch } from "@/lib/api";
import { qk } from "@/lib/queries";

type Consent = { app: string; clientName: string; redirectHost: string; user: { name: string; email: string }; allowed: boolean; refusal: string | null };

const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));
const ask = <T,>(request: string, decision: "describe" | "allow" | "deny") =>
  apiFetch<T>("/api/operation/scm-engine/mcp-consent", { method: "POST", body: JSON.stringify({ request, decision }) });

export default function ConnectAi() {
  const [params] = useSearchParams();
  const id = params.get("request") ?? "";

  const consent = useQuery({ queryKey: qk.connectAiRequest(id), queryFn: () => ask<Consent>(id, "describe"), enabled: id !== "", retry: false });
  const decide = useMutation({
    mutationFn: (decision: "allow" | "deny") => ask<{ redirect: string }>(id, decision),
    onSuccess: (r) => window.location.assign(r.redirect),
  });

  const error = !id ? "This link is incomplete. Start again from the AI app." : consent.isError ? errText(consent.error) : decide.isError ? errText(decide.error) : null;
  const data = consent.data;

  return (
    <main className="flex min-h-screen items-start justify-center bg-c-ground px-4 py-12">
      <div className="w-full max-w-md rounded-lg border border-c-card-border bg-c-card p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-c-main text-white" aria-hidden="true">
            <Icon name="lock" size={18} />
          </span>
          <div className="text-strong text-c-ink">Carres ERP · AI Connector</div>
        </div>

        {error ? (
          <p role="alert" className="mb-4 rounded-md bg-c-err-bg px-3 py-2 text-body text-c-err-fg">
            {error}
          </p>
        ) : null}

        {id && consent.isLoading ? <Loading variant="skeleton" lines={3} label="Loading" /> : null}

        {data && !data.allowed ? (
          <div className="flex flex-col gap-4">
            <h1 className="text-title text-c-ink">This account cannot connect an AI app</h1>
            <p className="text-body text-c-secondary">
              Signed in as <span className="font-medium text-c-ink">{data.user.name}</span>. {data.refusal}
            </p>
            <Button size="touch" disabled={decide.isPending} onClick={() => decide.mutate("deny")}>
              Back to the AI app
            </Button>
          </div>
        ) : null}

        {data?.allowed ? (
          <div className="flex flex-col gap-4">
            <h1 className="text-title text-c-ink">{data.app} wants to read Carres ERP as you</h1>
            <p className="text-body text-c-secondary">
              Signed in as <span className="font-medium text-c-ink">{data.user.name}</span>
            </p>
            <ul className="flex flex-col gap-3 text-body text-c-body">
              <li className="flex gap-2">
                <span className="text-c-ok-fg"><Icon name="ready" size={16} /></span>
                <span><span className="font-medium text-c-ink">Read only.</span> It can look things up; it cannot create, change or delete anything.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-c-ok-fg"><Icon name="ready" size={16} /></span>
                <span><span className="font-medium text-c-ink">Only what you can see.</span> The same records, files and figures your own login shows you in Supply Chain, nothing more.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-c-ok-fg"><Icon name="ready" size={16} /></span>
                <span><span className="font-medium text-c-ink">Recorded.</span> Every lookup is logged with your name.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-c-secondary"><Icon name="help" size={16} /></span>
                <span>What it reads is passed to {data.app} to answer you. Remove the connector in {data.app} to stop it.</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="touch" loading={decide.isPending && decide.variables === "allow"} disabled={decide.isPending} onClick={() => decide.mutate("allow")}>
                Allow
              </Button>
              <Button size="touch" disabled={decide.isPending} onClick={() => decide.mutate("deny")}>
                Cancel
              </Button>
            </div>
            {data.redirectHost ? <p className="text-meta text-c-muted">You will return to {data.redirectHost}.</p> : null}
          </div>
        ) : null}
      </div>
    </main>
  );
}
