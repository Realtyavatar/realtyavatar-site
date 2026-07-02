"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function AssistantFigure() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, x: 12 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-full min-h-[620px] items-end justify-center xl:min-h-[680px]"
    >
      <div className="pointer-events-none absolute inset-x-[14%] bottom-10 h-14 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.18),transparent_70%)] blur-2xl" />
      <div className="absolute inset-0 rounded-[36px] bg-[radial-gradient(circle_at_top,rgba(200,155,74,0.22),transparent_30%),radial-gradient(circle_at_center,rgba(255,255,255,0.52),transparent_56%)]" />

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-full w-full items-end justify-center pt-18"
      >
        <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.84),rgba(246,242,234,0.6))] shadow-[0_28px_80px_rgba(15,23,42,0.12)] backdrop-blur-md">
          <Image
            src="/images/avatars/samantha-standing.png"
            alt="Samantha, full-body RealtyAvatar AI agent"
            width={680}
            height={1020}
            className="h-auto max-h-[80%] w-[78%] object-contain object-bottom"
            sizes="(max-width: 1024px) 60vw, 24vw"
            priority
          />
        </div>
      </motion.div>

      <div className="absolute left-5 top-5 rounded-[24px] border border-white/75 bg-white/88 px-4 py-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">AI persona</div>
        <div className="mt-2 text-lg font-semibold tracking-[-0.04em] text-slate-950">Samantha</div>
        <div className="mt-1 text-sm text-slate-600">Luxury real estate guide</div>
      </div>
    </motion.div>
  );
}
