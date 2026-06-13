import { useState } from "react";
import { policies } from "../../data/mockData";
import GlassPanel from "../ui/GlassPanel";

function PolicyToggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-8 w-14 rounded-full transition-colors duration-300 ${
        enabled ? "bg-cyber-cyan/40" : "bg-white/10"
      }`}
    >
      <span
        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-lg transition-transform duration-300 ${
          enabled ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function PolicyGrid() {
  const [items, setItems] = useState(policies);

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {items.map((policy, index) => (
        <GlassPanel key={policy.name} className="relative overflow-hidden">
          <div className={`absolute inset-y-0 left-0 w-1 ${policy.enabled ? "bg-cyber-cyan" : "bg-white/10"}`} />
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-cyber-cyan">Policy {index + 1}</p>
              <h3 className="mt-2 font-display text-2xl text-white">{policy.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{policy.description}</p>
            </div>
            <PolicyToggle
              enabled={policy.enabled}
              onChange={() =>
                setItems((current) =>
                  current.map((item) =>
                    item.name === policy.name ? { ...item, enabled: !item.enabled } : item
                  )
                )
              }
            />
          </div>
        </GlassPanel>
      ))}
    </div>
  );
}
