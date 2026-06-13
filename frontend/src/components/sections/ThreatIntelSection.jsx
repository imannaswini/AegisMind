import { riskSurfaceBase } from "../../data/mockData";
import SignalAreaChart from "../charts/SignalAreaChart";
import ThreatPulseChart from "../charts/ThreatPulseChart";
import RiskRadarChart from "../charts/RiskRadarChart";
import GlassPanel from "../ui/GlassPanel";
import MetricChip from "../ui/MetricChip";
import SectionHeading from "../ui/SectionHeading";

export default function ThreatIntelSection({ metrics, series, pulseFeed }) {
  return (
    <section id="intelligence" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Live Threat Intelligence"
          title="A security control room built for living, moving agent systems"
          copy="This command view models what AegisMind sees in real time: blocked prompt injection attempts, trust posture changes, policy warnings, and runtime drift across active agents."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricChip
              key={metric.label}
              label={metric.label}
              value={metric.value}
              change={metric.change}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <GlassPanel className="p-4 md:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-cyber-cyan">Threat Pulse</p>
                <h3 className="mt-2 font-display text-3xl text-white">Blocked vs warning events</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.26em] text-slate-300">
                Autoupdating
              </div>
            </div>
            <ThreatPulseChart data={series} />
          </GlassPanel>

          <GlassPanel className="p-4 md:p-6">
            <p className="text-xs uppercase tracking-[0.26em] text-cyber-cyan">Risk Surface</p>
            <h3 className="mt-2 font-display text-3xl text-white">Control coverage by signal</h3>
            <RiskRadarChart data={riskSurfaceBase} />
          </GlassPanel>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassPanel className="p-4 md:p-6">
            <p className="text-xs uppercase tracking-[0.26em] text-cyber-cyan">Trust Trend</p>
            <h3 className="mt-2 font-display text-3xl text-white">Agent trust remains resilient under pressure</h3>
            <SignalAreaChart data={series} />
          </GlassPanel>

          <GlassPanel className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-cyber-cyan">Live Feed</p>
                <h3 className="mt-2 font-display text-3xl text-white">Incoming runtime events</h3>
              </div>
              <span className="rounded-full border border-cyber-cyan/20 bg-cyber-cyan/10 px-3 py-2 text-xs uppercase tracking-[0.26em] text-cyber-cyan">
                Streaming
              </span>
            </div>
            <div className="mt-8 space-y-4">
              {pulseFeed.map((event) => (
                <div
                  key={`${event.source}-${event.title}`}
                  className="flex items-start gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-4"
                >
                  <span className="relative mt-1 flex h-3 w-3">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full ${
                        event.pulse ? "animate-ping bg-cyber-cyan/80" : "bg-neon-purple/80"
                      }`}
                    />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-cyber-cyan" />
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <p className="text-sm font-medium text-white">{event.title}</p>
                      <span className="text-xs uppercase tracking-[0.24em] text-slate-400">{event.action}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{event.source}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
