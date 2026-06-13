import AnimatedCounter from "./AnimatedCounter";
import GlassPanel from "./GlassPanel";

export default function MetricChip({ label, value, suffix, change }) {
  return (
    <GlassPanel className="relative overflow-hidden p-4">
      <div className="absolute right-0 top-0 h-16 w-16 rounded-full bg-cyber-cyan/20 blur-3xl" />
      <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-3xl font-semibold text-white">
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
        {change ? <span className="text-sm text-cyber-cyan">{change}</span> : null}
      </div>
    </GlassPanel>
  );
}
