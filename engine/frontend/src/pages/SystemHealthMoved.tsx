import { ArrowUpRight, History } from "lucide-react";
import { Link } from "react-router-dom";
import { useCapability } from "../auth/capabilities";
import { PageHeader } from "../components/Layout";

/** The Carres tab of System health in the Houzs IT Hub. */
export const HUB_HEALTH_URL = "https://support.houzscentury.com/health?tab=CARRES";

const LINK = "inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 text-[13px] font-semibold";

/** What the old System Health address shows, for bookmarks and links in old messages.
 *  `onOpenHistory`: how the phone app opens Change History, which it does without an address; null = the link. */
export function SystemHealthMoved({ onOpenHistory }: { onOpenHistory: (() => void) | null }) {
  // Anyone signed in may read this page; Change History is for IT, so the others are not sent to a closed door.
  const maySeeHistory = useCapability("it.pages.view");
  return (
    <div className="space-y-5">
      <PageHeader eyebrow="IT" title="System Health moved to IT Support" />
      <div className="max-w-xl space-y-4 rounded-lg border border-border bg-surface px-5 py-5 text-[13px] leading-relaxed text-ink-secondary shadow-stone">
        <p>IT now looks after the health of every system in one place. You need an IT Support account to open it.</p>
        {maySeeHistory && <p>Who changed what stays in Carres, in Change History.</p>}
        <div className="flex flex-wrap gap-2">
          {/* A new tab: Carres shows this page inside its own frame, and IT Support does not open in one. */}
          <a href={HUB_HEALTH_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} bg-primary text-white`}>
            Open IT Support <ArrowUpRight size={15} aria-hidden />
          </a>
          {maySeeHistory && (
            <Link to="/change-history" onClick={onOpenHistory ? (e) => { e.preventDefault(); onOpenHistory(); } : undefined} className={`${LINK} border border-border text-ink`}>
              <History size={15} aria-hidden /> Change History
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
