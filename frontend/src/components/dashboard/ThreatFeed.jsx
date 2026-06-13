import { threatFeed } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import StatusPill from "../ui/StatusPill";

export default function ThreatFeed({ items = threatFeed, title = "Threat feed", subtitle = "Latest incidents" }) {
  return (
    <GlassPanel>
      <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">{subtitle}</p>
      <h3 className="mt-2 font-display text-3xl text-white">{title}</h3>
      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-base font-medium text-white">{item.title}</p>
                <p className="mt-3 text-sm text-slate-400">{item.source}</p>
              </div>
              <div className="flex gap-2">
                <StatusPill value={item.severity} />
                <StatusPill value={item.action} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
