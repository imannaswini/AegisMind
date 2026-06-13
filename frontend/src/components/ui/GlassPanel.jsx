import { cn } from "../../lib/utils";

export default function GlassPanel({ className, children }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur-2xl",
        className
      )}
    >
      {children}
    </div>
  );
}
