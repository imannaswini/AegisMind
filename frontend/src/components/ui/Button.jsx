import { cn } from "../../lib/utils";

export function buttonVariants({ variant = "primary", size = "md", className } = {}) {
  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full border text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan/70";

  const variants = {
    primary:
      "border-cyber-cyan/40 bg-gradient-to-r from-electric-blue via-cyber-cyan to-neon-purple px-5 text-white shadow-cyan hover:-translate-y-0.5",
    secondary:
      "border-white/12 bg-white/6 px-5 text-white/90 backdrop-blur-xl hover:border-cyber-cyan/40 hover:bg-white/10",
    ghost:
      "border-transparent bg-transparent px-3 text-white/70 hover:text-white"
  };

  const sizes = {
    sm: "h-10 min-w-[120px]",
    md: "h-12 min-w-[152px]",
    lg: "h-14 min-w-[172px] text-base"
  };

  return cn(base, variants[variant], sizes[size], className);
}

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}) {
  return (
    <button className={buttonVariants({ variant, size, className })} {...props}>
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.38),transparent_45%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="absolute -left-12 top-0 h-full w-12 -skew-x-12 bg-white/20 blur-lg transition-transform duration-700 group-hover:translate-x-[280px]" />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
