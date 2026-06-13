import { riskSurfaceBase } from "../../data/mockData";
import RiskRadarChart from "../charts/RiskRadarChart";
import SignalAreaChart from "../charts/SignalAreaChart";
import ThreatPulseChart from "../charts/ThreatPulseChart";
import GlassPanel from "../ui/GlassPanel";

export default function OverviewCharts({ series }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
      <GlassPanel className="p-4 md:p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Detection Flow</p>
        <h3 className="mt-2 font-display text-3xl text-white">Blocked, warned, and approved actions</h3>
        <ThreatPulseChart data={series} />
      </GlassPanel>
      <div className="grid gap-6">
        <GlassPanel className="p-4 md:p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Trust Signal</p>
          <h3 className="mt-2 font-display text-3xl text-white">Runtime trust score</h3>
          <SignalAreaChart data={series} />
        </GlassPanel>
        <GlassPanel className="p-4 md:p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Coverage Surface</p>
          <h3 className="mt-2 font-display text-3xl text-white">Control saturation</h3>
          <RiskRadarChart data={riskSurfaceBase} />
        </GlassPanel>
      </div>
    </div>
  );
}
