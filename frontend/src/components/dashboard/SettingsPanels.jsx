import { settingsGroups } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";

export default function SettingsPanels() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      {settingsGroups.map((group) => (
        <GlassPanel key={group.title}>
          <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Configuration</p>
          <h3 className="mt-2 font-display text-2xl text-white">{group.title}</h3>
          <div className="mt-6 space-y-4">
            {group.items.map((item) => (
              <div key={item} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-300">{item}</p>
                  <span className="rounded-full border border-cyber-cyan/20 bg-cyber-cyan/10 px-3 py-1 text-xs uppercase tracking-[0.26em] text-cyber-cyan">
                    Enabled
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      ))}
    </div>
  );
}
