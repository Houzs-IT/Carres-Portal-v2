import { ArrowUpRight, History } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/Layout";

/** The Carres tab of System health in the Houzs IT Hub. */
export const HUB_HEALTH_URL = "https://support.houzscentury.com/health?tab=CARRES";

const LINK = "inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 text-[13px] font-semibold";

/** What the old System Health address shows, for bookmarks and links in old messages. */
export function SystemHealthMoved() {
  return (
    <div className="space-y-5">
      <PageHeader eyebrow="IT" title="System Health moved to IT Support" />
      <div className="max-w-xl space-y-4 rounded-lg border border-border bg-surface px-5 py-5 text-[13px] leading-relaxed text-ink-secondary shadow-stone">
        <p>IT now looks after the health of every system in one place. You need an IT Support account to open it.</p>
        <p>Who changed what stays in Carres, in Change History.</p>
        <div className="flex flex-wrap gap-2">
          {/* A new tab: Carres shows this page inside its own frame, and IT Support does not open in one. */}
          <a href={HUB_HEALTH_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} bg-primary text-white`}>
            Open IT Support <ArrowUpRight size={15} aria-hidden />
          </a>
          <Link to="/change-history" className={`${LINK} border border-border text-ink`}>
            <History size={15} aria-hidden /> Change History
          </Link>
        </div>
      </div>
    </div>
  );
}
