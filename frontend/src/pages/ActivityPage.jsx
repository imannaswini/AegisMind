import { Activity } from "lucide-react";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";

export default function ActivityPage() {
  return (
    <PageShell
      eyebrow="Activity"
      title="A timeline built for analysts and operators"
      description="See what your agents attempted, what AegisMind decided, and where human approvals or policy escalations were triggered."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-neon-purple/20 bg-neon-purple/10 p-3 text-neon-purple">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Audit Window</p>
            <p className="mt-1 text-lg text-white">Last 4 hours visible</p>
          </div>
        </GlassPanel>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <ActivityTimeline />
        <ThreatFeed title="Correlated incidents" subtitle="Context around recent actions" />
      </div>
    </PageShell>
  );
}
