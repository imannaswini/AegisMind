import { motion } from "framer-motion";
import { problemCards } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function ProblemSection() {
  return (
    <section id="problem" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="The New Attack Surface"
          title="AI agents fail in places traditional security never sees"
          copy="Autonomous systems turn prompts, tools, browser sessions, and memory into a live attack surface. AegisMind brings runtime defense to every one of those layers."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {problemCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <Reveal key={card.title} delay={index * 0.08}>
                <motion.div whileHover={{ y: -8, scale: 1.02 }} className="h-full">
                  <GlassPanel className="group relative h-full overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                    <div className="relative">
                      <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 group-hover:border-cyber-cyan/30 group-hover:bg-cyber-cyan/10">
                        <Icon className="h-6 w-6 text-cyber-cyan transition-transform duration-300 group-hover:scale-110 group-hover:text-white" />
                      </div>
                      <h3 className="mt-6 font-display text-2xl font-semibold text-white">{card.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-slate-300">{card.copy}</p>
                    </div>
                  </GlassPanel>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
