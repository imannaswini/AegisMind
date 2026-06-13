import { motion } from "framer-motion";
import { ArrowRight, Play, ShieldCheck, Sparkles } from "lucide-react";
import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { heroMetricBase } from "../../data/mockData";
import { buttonVariants } from "../ui/Button";
import AnimatedCounter from "../ui/AnimatedCounter";
import GlassPanel from "../ui/GlassPanel";
import { SkeletonBlock } from "../ui/Skeleton";

const HeroScene = lazy(() => import("../three/HeroScene"));

const threatStreams = [
  "Prompt injection neutralized",
  "Untrusted domain quarantined",
  "Policy approval requested",
  "Memory exfiltration prevented"
];

export default function HeroSection({ metrics = heroMetricBase }) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-16 md:px-6 md:pb-24 md:pt-20">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyber-cyan"
          >
            <ShieldCheck className="h-4 w-4" />
            Security Operating System for Autonomous AI Agents
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 }}
            className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl"
          >
            Trust Every Agent Action
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl"
          >
            AegisMind protects agentic workflows from prompt injection, malicious tools, unsafe websites,
            identity spoofing, and silent data leakage before any autonomous step executes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link to="/dashboard" className={buttonVariants({ size: "lg" })}>
              <span className="flex items-center gap-2">
                Launch Dashboard
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <a href="#demo" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              <span className="flex items-center gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </span>
            </a>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + index * 0.06 }}
              >
                <GlassPanel className="min-h-[140px]">
                  <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{metric.label}</p>
                  <p className="mt-4 font-display text-4xl font-semibold text-white">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </p>
                  <p className="mt-4 text-sm text-slate-400">Realtime telemetry synchronized across the runtime mesh.</p>
                </GlassPanel>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Suspense fallback={<SkeletonBlock className="h-[420px] w-full rounded-[30px]" />}>
            <HeroScene />
          </Suspense>
          <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
            <GlassPanel className="min-h-[208px]">
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyber-cyan">
                <Sparkles className="h-4 w-4" />
                Threat Streams
              </div>
              <div className="mt-6 space-y-4">
                {threatStreams.map((stream, index) => (
                  <motion.div
                    key={stream}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.32 + index * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-cyan/70" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-cyber-cyan" />
                    </span>
                    <span className="text-sm text-slate-300">{stream}</span>
                  </motion.div>
                ))}
              </div>
            </GlassPanel>
            <GlassPanel className="relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Response Layer</p>
              <p className="mt-4 font-display text-4xl font-semibold">Allow. Warn. Block.</p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Inline guardrails score every action across prompts, websites, tools, memory, and outputs.
              </p>
              <div className="mt-6 flex gap-3 text-xs uppercase tracking-[0.26em] text-slate-400">
                <span className="rounded-full border border-signal-green/20 bg-signal-green/10 px-3 py-2 text-signal-green">
                  74% allow
                </span>
                <span className="rounded-full border border-signal-amber/20 bg-signal-amber/10 px-3 py-2 text-signal-amber">
                  19% warn
                </span>
                <span className="rounded-full border border-signal-red/20 bg-signal-red/10 px-3 py-2 text-signal-red">
                  7% block
                </span>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
