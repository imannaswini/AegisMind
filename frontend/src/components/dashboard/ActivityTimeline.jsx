import { activities } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";

export default function ActivityTimeline() {
  return (
    <GlassPanel>
      <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Activity Timeline</p>
      <h3 className="mt-2 font-display text-3xl text-white">Human-readable runtime history</h3>
      <div className="mt-8 space-y-6">
        {activities.map((item, index) => (
          <div key={item.time} className="grid gap-4 md:grid-cols-[100px_minmax(0,1fr)]">
            <div className="flex items-start gap-3">
              <span className="mt-2 h-3 w-3 rounded-full bg-cyber-cyan shadow-[0_0_24px_rgba(34,211,238,0.9)]" />
              <span className="font-mono text-sm text-slate-400">{item.time}</span>
            </div>
            <div className="relative rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
              {index < activities.length - 1 ? (
                <span className="absolute -left-[53px] top-8 hidden h-20 w-px bg-gradient-to-b from-cyber-cyan/80 to-transparent md:block" />
              ) : null}
              <p className="text-base font-medium text-white">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
