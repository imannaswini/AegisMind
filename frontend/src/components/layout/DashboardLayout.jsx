import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SidebarNav from "./SidebarNav";

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1600px] gap-6 px-4 py-4 md:grid-cols-[300px_minmax(0,1fr)] md:px-6 md:py-6">
        <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] rounded-[32px] border border-white/10 bg-slate-950/55 p-6 shadow-glow backdrop-blur-2xl md:block">
          <SidebarNav />
        </aside>
        <div className="min-w-0">
          <div className="mb-6 flex items-center justify-between rounded-[28px] border border-white/10 bg-slate-950/55 px-4 py-4 shadow-glow backdrop-blur-2xl md:px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyber-cyan">Enterprise Agent Security</p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-white">
                {location.pathname === "/dashboard" ? "Security Command Center" : "AegisMind Console"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-400 lg:flex">
                <Search className="h-4 w-4" />
                Search agents, incidents, policies
              </div>
              <button
                onClick={() => setOpen(true)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
          <Outlet />
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-abyss/80 p-4 backdrop-blur-xl md:hidden"
          >
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              className="h-full rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow"
            >
              <div className="mb-5 flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SidebarNav mobile onNavigate={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
