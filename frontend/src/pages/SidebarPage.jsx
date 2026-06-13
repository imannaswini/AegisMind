import { Command, LayoutPanelLeft } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import PageShell from "../components/layout/PageShell";

const cards = [
  {
    title: "Rapid navigation",
    copy: "Jump between overview, threat center, policies, activity, and settings without losing situational context."
  },
  {
    title: "Pinned posture",
    copy: "Keep your trust score, detection rate, and region sync health visible while navigating the console."
  },
  {
    title: "Analyst-first flow",
    copy: "Every rail item is structured for high-pressure response with clear hierarchy and low visual noise."
  }
];

export default function SidebarPage() {
  return (
    <PageShell
      eyebrow="Command Rail"
      title="A sidebar designed like an operations surface"
      description="This route showcases the navigation system that anchors the dashboard experience. The rail stays persistent, high-signal, and ready for analyst workflows."
      aside={
        <GlassPanel className="flex items-center gap-4">
          <div className="rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/10 p-3 text-cyber-cyan">
            <LayoutPanelLeft className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Navigation Mode</p>
            <p className="mt-1 text-lg text-white">Command center persistent</p>
          </div>
        </GlassPanel>
      }
    >
      <div className="grid gap-6 xl:grid-cols-3">
        {cards.map((card) => (
          <GlassPanel key={card.title}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyber-cyan">
              <Command className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-2xl text-white">{card.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">{card.copy}</p>
          </GlassPanel>
        ))}
      </div>
    </PageShell>
  );
}
