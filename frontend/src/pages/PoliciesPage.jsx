import { ShieldCheck } from "lucide-react";
import PolicyGrid from "../components/dashboard/PolicyGrid";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";

export default function PoliciesPage() {
  return (
    <PageShell
      eyebrow="Policies"
      title="Permission controls that map to real autonomous risk"
      description="Adjust guardrails for browsing, tool invocation, data export, memory writes, and human approval workflows."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 p-3 text-cyber-cyan">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Policy Health</p>
            <p className="mt-1 text-lg text-white">3 enforced, 1 staged</p>
          </div>
        </GlassPanel>
      }
    >
      <PolicyGrid />
    </PageShell>
  );
}
