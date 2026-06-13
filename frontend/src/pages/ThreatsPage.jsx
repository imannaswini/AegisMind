import { ShieldAlert } from "lucide-react";
import OverviewCharts from "../components/dashboard/OverviewCharts";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";
import { useLiveMetrics } from "../hooks/useLiveMetrics";

export default function ThreatsPage() {
  const { threatSeries, pulseFeed } = useLiveMetrics();

  return (
    <PageShell
      eyebrow="Threat Center"
      title="Prompt injection, malicious sites, and blocked requests"
      description="View the highest-risk incidents, where they originated, and how AegisMind responded across your runtime."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-signal-red/20 bg-signal-red/10 p-3 text-signal-red">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Critical Threats</p>
            <p className="mt-1 text-lg text-white">6 active investigations</p>
          </div>
        </GlassPanel>
      }
    >
      <OverviewCharts series={threatSeries} />
      <ThreatFeed items={pulseFeed} title="Threat feed" subtitle="Streaming runtime events" />
    </PageShell>
  );
}
