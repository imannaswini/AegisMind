import { motion } from "framer-motion";
import { solutionModules } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const accents = {
  cyan: "from-cyber-cyan/25 via-cyber-cyan/0",
  blue: "from-electric-blue/25 via-electric-blue/0",
  purple: "from-neon-purple/25 via-neon-purple/0"
};

export default function SolutionSection() {
  return (
    <section id="solution" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Platform Modules"
          title="AegisMind turns agent autonomy into a controlled, observable system"
          copy="Every module is designed to intercept risk at a different layer of the runtime: intent, identity, data access, website trust, execution policy, and post-action telemetry."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {solutionModules.map((module, index) => (
            <Reveal key={module.name} delay={index * 0.06}>
              <motion.div
                whileHover={{ y: -10, rotateX: 4, rotateY: -5 }}
                style={{ transformStyle: "preserve-3d", perspective: 1200 }}
                className="h-full"
              >
                <GlassPanel className="group relative h-full overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${accents[module.accent]} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">{module.signal}</p>
                    <h3 className="mt-5 font-display text-3xl font-semibold text-white">{module.name}</h3>
                    <p className="mt-5 text-sm leading-7 text-slate-300">{module.description}</p>
                  </div>
                </GlassPanel>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
