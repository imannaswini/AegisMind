import { NavLink } from "react-router-dom";
import { Shield } from "lucide-react";
import { navLinks } from "../../data/mockData";
import { cn } from "../../lib/utils";

export default function SidebarNav({ mobile = false, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-blue via-cyber-cyan to-neon-purple shadow-glow">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold">AegisMind</p>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Security OS</p>
        </div>
      </div>
      <div className="space-y-2">
        {navLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all duration-300",
                isActive
                  ? "border-cyber-cyan/30 bg-cyber-cyan/10 text-white shadow-glow"
                  : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.06] hover:text-white",
                mobile && "py-4"
              )
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
      <div className="mt-auto rounded-[24px] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03] p-5">
        <p className="text-xs uppercase tracking-[0.26em] text-cyber-cyan">Runtime Protection</p>
        <p className="mt-3 font-display text-2xl text-white">99.2%</p>
        <p className="mt-2 text-sm text-slate-400">Threat detection rate across protected agents this week.</p>
      </div>
    </div>
  );
}
