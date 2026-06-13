import { BarChart3 } from "lucide-react";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";
import OverviewCharts from "../components/dashboard/OverviewCharts";
import StatCard from "../components/dashboard/StatCard";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";
import { overviewStats } from "../data/mockData";
import { useLiveMetrics } from "../hooks/useLiveMetrics";

export default function DashboardOverviewPage() {
  const { threatSeries } = useLiveMetrics();

  return (
    <PageShell
      eyebrow="Overview"
      title="Realtime overview of agent posture"
      description="Track protected agents, blocked requests, trust drift, and approval pressure from one security command center."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 p-3 text-cyber-cyan">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Protection Status</p>
            <p className="mt-1 text-lg text-white">All regions synchronized</p>
          </div>
        </GlassPanel>
      }
    >
      <div className="grid gap-6 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
      <OverviewCharts series={threatSeries} />
      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <ThreatFeed />
        <ActivityTimeline />
      </div>
    </PageShell>
  );
}
