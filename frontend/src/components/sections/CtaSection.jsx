import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../ui/Button";

export default function CtaSection() {
  return (
    <section id="demo" className="px-4 py-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] px-6 py-16 shadow-glow md:px-12">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.36em] text-cyber-cyan">Secure the Agentic Future</p>
            <h2 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Your AI agents move fast. Their security should move faster.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Launch a command center that makes AI autonomy enterprise-safe without slowing your teams down.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/dashboard" className={buttonVariants({ size: "lg" })}>
                <span className="flex items-center gap-2">
                  Explore the Dashboard
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <a href="#problem" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Review the Threat Model
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
