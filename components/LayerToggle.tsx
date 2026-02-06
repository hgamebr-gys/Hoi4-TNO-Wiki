"use client";

import { motion } from "framer-motion";
import { useTnoStore } from "../lib/store";
import { cn } from "../lib/utils";

const layers = [
  { label: "None", value: "none" },
  { label: "Faction", value: "faction" },
  { label: "Ideology", value: "ideology" }
] as const;

export default function LayerToggle() {
  const activeLayer = useTnoStore((state) => state.activeLayer);
  const setActiveLayer = useTnoStore((state) => state.setActiveLayer);

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-700/80 p-1">
      {layers.map((layer) => (
        <button
          key={layer.value}
          type="button"
          onClick={() => setActiveLayer(layer.value)}
          className={cn(
            "relative rounded-full px-3 py-1 text-xs font-medium transition",
            activeLayer === layer.value
              ? "text-white"
              : "text-slate-400 hover:text-slate-200"
          )}
        >
          {activeLayer === layer.value && (
            <motion.span
              layoutId="layer-pill"
              className="absolute inset-0 rounded-full bg-accent/70"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative z-10">{layer.label}</span>
        </button>
      ))}
    </div>
  );
}
