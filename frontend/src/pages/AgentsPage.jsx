import { Bot } from "lucide-react";
import AgentsTable from "../components/dashboard/AgentsTable";
import StatCard from "../components/dashboard/StatCard";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";

export default function AgentsPage() {
  return (
    <PageShell
      eyebrow="Agents"
      title="Every agent with trust, permissions, and risk in one view"
      description="Track which AI agents are protected, what they can access, and how their trust posture evolves in real time."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 p-3 text-cyber-cyan">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Fleet Health</p>
            <p className="mt-1 text-lg text-white">312 agents protected</p>
          </div>
        </GlassPanel>
      }
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <StatCard title="Protected Agents" value={278} delta="+14 today" accent="cyan" />
        <StatCard title="Monitoring Only" value={24} delta="+3 today" accent="blue" />
        <StatCard title="Restricted" value={10} delta="-2 today" accent="red" />
      </div>
      <AgentsTable />
    </PageShell>
  );
}
