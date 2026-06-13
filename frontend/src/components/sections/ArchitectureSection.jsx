import { motion } from "framer-motion";
import { architectureFlow } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";
import SectionHeading from "../ui/SectionHeading";

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Decision Architecture"
          title="Every request flows through one clear decision fabric"
          copy="AegisMind sits between user intent and autonomous execution, measuring trust, enforcing policy, and deciding whether the next action should proceed, pause, or be blocked."
          align="center"
        />

        <GlassPanel className="mt-14 overflow-hidden p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {architectureFlow.map((node, index) => (
              <div key={node.title} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative rounded-[28px] border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="mb-6 h-3 w-3 rounded-full bg-cyber-cyan shadow-[0_0_30px_rgba(34,211,238,1)]" />
                  <h3 className="font-display text-2xl text-white">{node.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{node.subtitle}</p>
                </motion.div>
                {index < architectureFlow.length - 1 ? (
                  <div className="pointer-events-none absolute left-1/2 top-full hidden h-12 w-px -translate-x-1/2 bg-gradient-to-b from-cyber-cyan to-transparent lg:left-auto lg:right-[-14px] lg:top-1/2 lg:block lg:h-px lg:w-8 lg:-translate-y-1/2 lg:translate-x-0 lg:bg-gradient-to-r" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Allow safe autonomy", "Warn on ambiguous intent", "Block malicious or risky execution"].map((copy, index) => (
              <motion.div
                key={copy}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.35 + index * 0.08 }}
                className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.03] p-5 text-sm text-slate-300"
              >
                {copy}
              </motion.div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
