import { cn } from "../../lib/utils";

const variants = {
  Protected: "border-signal-green/30 bg-signal-green/15 text-signal-green",
  Monitoring: "border-signal-amber/30 bg-signal-amber/15 text-signal-amber",
  Restricted: "border-signal-red/30 bg-signal-red/15 text-signal-red",
  Blocked: "border-signal-red/30 bg-signal-red/15 text-signal-red",
  Warned: "border-signal-amber/30 bg-signal-amber/15 text-signal-amber",
  "Allowed with review": "border-cyber-cyan/30 bg-cyber-cyan/15 text-cyber-cyan",
  Critical: "border-signal-red/30 bg-signal-red/15 text-signal-red",
  High: "border-neon-purple/30 bg-neon-purple/15 text-neon-purple",
  Medium: "border-electric-blue/30 bg-electric-blue/15 text-electric-blue",
  Low: "border-cyber-cyan/30 bg-cyber-cyan/15 text-cyber-cyan"
};

export default function StatusPill({ value }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        variants[value] || "border-white/15 bg-white/5 text-white/80"
      )}
    >
      {value}
    </span>
  );
}
