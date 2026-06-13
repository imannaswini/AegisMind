import { useEffect, useState } from "react";
import { agents } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import { SkeletonBlock } from "../ui/Skeleton";
import StatusPill from "../ui/StatusPill";

export default function AgentsTable() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <GlassPanel className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Protected Agents</p>
          <h3 className="mt-2 font-display text-3xl text-white">Agent registry</h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.26em] text-slate-300">
          Live inventory
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-left text-xs uppercase tracking-[0.28em] text-slate-500">
              {["Agent", "Status", "Trust Score", "Permissions", "Risk"].map((heading) => (
                <th key={heading} className="px-6 py-4 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <tr key={index} className="border-t border-white/8">
                    <td className="px-6 py-5">
                      <SkeletonBlock className="h-5 w-40" />
                    </td>
                    <td className="px-6 py-5">
                      <SkeletonBlock className="h-8 w-28" />
                    </td>
                    <td className="px-6 py-5">
                      <SkeletonBlock className="h-5 w-16" />
                    </td>
                    <td className="px-6 py-5">
                      <SkeletonBlock className="h-5 w-48" />
                    </td>
                    <td className="px-6 py-5">
                      <SkeletonBlock className="h-8 w-20" />
                    </td>
                  </tr>
                ))
              : agents.map((agent) => (
                  <tr key={agent.name} className="border-t border-white/8 text-sm text-slate-300">
                    <td className="px-6 py-5 font-medium text-white">{agent.name}</td>
                    <td className="px-6 py-5">
                      <StatusPill value={agent.status} />
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 rounded-full bg-white/8">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-electric-blue to-cyber-cyan"
                            style={{ width: `${agent.trust}%` }}
                          />
                        </div>
                        <span>{agent.trust}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-400">{agent.permissions}</td>
                    <td className="px-6 py-5">
                      <StatusPill value={agent.risk} />
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </GlassPanel>
  );
}
