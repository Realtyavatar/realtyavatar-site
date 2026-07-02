"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export function SearchBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="premium-card overflow-hidden"
    >
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3 rounded-full bg-white/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.18)] sm:min-w-[520px]">
          <Search className="size-5 text-slate-500" />
          <span className="text-sm font-medium text-slate-500 sm:text-[15px]">
            4 bedroom home near beach under $2M
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-white">
            <SlidersHorizontal className="size-4" />
            Refine Search
          </button>
          <button className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-slate-900">
            Search with AI
          </button>
        </div>
      </div>
    </motion.div>
  );
}
