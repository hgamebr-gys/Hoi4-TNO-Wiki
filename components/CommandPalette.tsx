"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Fuse from "fuse.js";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import searchIndex from "../data/map/search-index.json";
import { useTnoStore } from "../lib/store";
import { cn } from "../lib/utils";

const fuse = new Fuse(searchIndex, {
  keys: ["title", "keywords", "type"],
  includeScore: true,
  threshold: 0.35
});

export default function CommandPalette() {
  const isOpen = useTnoStore((state) => state.isCommandOpen);
  const openCommand = useTnoStore((state) => state.openCommand);
  const closeCommand = useTnoStore((state) => state.closeCommand);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) {
          closeCommand();
        } else {
          openCommand();
        }
      }
      if (event.key === "Escape" && isOpen) {
        closeCommand();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeCommand, isOpen, openCommand]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  const results = useMemo(() => {
    if (!query) {
      return searchIndex;
    }
    return fuse.search(query).map((result) => result.item);
  }, [query]);

  const handleSelect = (slug: string) => {
    router.push(`/wiki/${slug}`);
    closeCommand();
  };

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="card w-full max-w-xl overflow-hidden"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <div className="border-b border-white/10 px-4 py-3">
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar países, líderes, eventos..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                aria-label="Buscar"
              />
            </div>
            <div className="max-h-72 overflow-y-auto">
              {results.length === 0 && (
                <div className="px-4 py-6 text-sm text-slate-400">
                  Nenhum resultado encontrado.
                </div>
              )}
              {results.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSelect(item.slug)}
                  className={cn(
                    "flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-white/5",
                    "focus:bg-white/10 focus:outline-none"
                  )}
                >
                  <div>
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.slug}</div>
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                    {item.type}
                  </span>
                </button>
              ))}
            </div>
            <div className="border-t border-white/10 px-4 py-2 text-xs text-slate-500">
              Enter para abrir • Esc para fechar
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
