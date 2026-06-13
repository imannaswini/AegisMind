import { Settings } from "lucide-react";
import SettingsPanels from "../components/dashboard/SettingsPanels";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";

export default function SettingsPage() {
  return (
    <PageShell
      eyebrow="Settings"
      title="Enterprise-grade controls for the AegisMind control plane"
      description="Configure workspace security posture, response routing, identity requirements, data boundaries, and runtime hardening defaults."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 p-3 text-cyber-cyan">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Tenant Mode</p>
            <p className="mt-1 text-lg text-white">Enterprise hardened</p>
          </div>
        </GlassPanel>
      }
    >
      <SettingsPanels />
    </PageShell>
  );
}
