import { motion } from "framer-motion";

export default function PageShell({ eyebrow, title, description, children, aside }) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="space-y-6"
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cyber-cyan">{eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-white">{title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">{description}</p>
        </div>
        {aside}
      </div>
      {children}
    </motion.div>
  );
}
