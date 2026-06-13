import { Check, X } from "lucide-react";
import { comparisonRows } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import SectionHeading from "../ui/SectionHeading";

export default function ComparisonSection() {
  return (
    <section className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Why AegisMind"
          title="Built for agentic risk, not just cloud-era security"
          copy="Traditional controls focus on users and SaaS apps. AegisMind was designed around autonomous decision making, tool invocation, AI memory, and machine-speed policy enforcement."
        />

        <GlassPanel className="mt-14 overflow-hidden p-0">
          <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-white/10 bg-white/[0.03] px-6 py-5 text-sm uppercase tracking-[0.28em] text-slate-400">
            <div>Capability</div>
            <div>Traditional Security</div>
            <div>AegisMind</div>
          </div>
          {comparisonRows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-4 border-b border-white/8 px-6 py-6 last:border-b-0 md:grid-cols-[1.2fr_1fr_1fr]"
            >
              <div className="font-medium text-white">{row.label}</div>
              <div className="flex gap-3 text-sm leading-7 text-slate-400">
                <X className="mt-1 h-4 w-4 shrink-0 text-signal-red" />
                <span>{row.legacy}</span>
              </div>
              <div className="flex gap-3 text-sm leading-7 text-slate-200">
                <Check className="mt-1 h-4 w-4 shrink-0 text-cyber-cyan" />
                <span>{row.aegis}</span>
              </div>
            </div>
          ))}
        </GlassPanel>
      </div>
    </section>
  );
}
