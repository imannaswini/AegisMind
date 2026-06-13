import AnimatedCounter from "../ui/AnimatedCounter";
import GlassPanel from "../ui/GlassPanel";

const accentStyles = {
  cyan: "from-cyber-cyan/25",
  blue: "from-electric-blue/25",
  purple: "from-neon-purple/25",
  red: "from-signal-red/25"
};

export default function StatCard({ title, value, suffix = "", delta, accent = "cyan" }) {
  return (
    <GlassPanel className="relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${accentStyles[accent]} to-transparent opacity-80`} />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{title}</p>
        <p className="mt-5 font-display text-4xl font-semibold text-white">
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
        <p className="mt-4 text-sm text-slate-300">{delta}</p>
      </div>
    </GlassPanel>
  );
}
