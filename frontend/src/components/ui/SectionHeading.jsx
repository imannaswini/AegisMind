import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export default function SectionHeading({ eyebrow, title, copy, align = "left", className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyber-cyan">
        <span className="h-2 w-2 rounded-full bg-cyber-cyan shadow-[0_0_24px_rgba(34,211,238,0.9)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">{copy}</p>
    </motion.div>
  );
}
