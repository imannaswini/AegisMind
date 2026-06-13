import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, Shield } from "lucide-react";
import { buttonVariants } from "../ui/Button";

const links = [
  { href: "#problem", label: "Threats" },
  { href: "#solution", label: "Platform" },
  { href: "#intelligence", label: "Intelligence" },
  { href: "#architecture", label: "Architecture" }
];

export default function SiteHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="sticky top-0 z-40 mx-auto w-full max-w-[1440px] px-4 pt-4 md:px-6"
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-slate-950/45 px-4 py-3 shadow-glow backdrop-blur-2xl md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-blue via-cyber-cyan to-neon-purple shadow-glow">
            <Shield className="h-5 w-5 text-white" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold tracking-wide text-white">AegisMind</p>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Agent Security OS</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#demo" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            Watch Demo
          </a>
          <Link to="/dashboard" className={buttonVariants({ size: "sm" })}>
            Launch Dashboard
          </Link>
        </div>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white md:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </motion.header>
  );
}
