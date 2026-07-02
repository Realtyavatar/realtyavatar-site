"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessagesSquare, Sparkles } from "lucide-react";
import { AssistantAvatar } from "@/components/AssistantAvatar";

export function HeroSection() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden px-4 pb-18 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
      <div className="absolute inset-0">
        <Image
          src="/images/properties/hero.jpg"
          alt="Luxury property exterior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(7,15,29,0.78),rgba(7,15,29,0.22)_48%,rgba(7,15,29,0.75))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,155,74,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.10),transparent_24%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
        <div className="max-w-4xl space-y-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/88 backdrop-blur-md"
          >
            <Sparkles className="size-4 text-[#f2d18b]" />
            Next-generation property discovery platform
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h1 className="max-w-5xl text-balance text-[3.4rem] font-semibold leading-[0.95] tracking-[-0.07em] sm:text-[4.5rem] lg:text-[6.4rem]">
              Find your next property. <span className="text-[#f5ddab]">Smarter.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              AI-powered real estate, built for modern buyers and agencies. Explore premium listings, ask better questions, and request details without leaving the website.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#properties"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
            >
              Explore Properties
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#assistant"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/14"
            >
              Talk to the Assistant
              <MessagesSquare className="size-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid max-w-3xl gap-4 sm:grid-cols-3"
          >
            <Stat label="Listings explored with AI" value="Always-on" />
            <Stat label="Lead capture moments" value="Intent-driven" />
            <Stat label="Document release" value="Context-aware" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:pb-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -top-6 right-2 z-10 max-w-[320px] rounded-[28px] border border-white/55 bg-white/88 p-4 shadow-[0_28px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:right-6"
          >
            <div className="flex items-start gap-3">
              <AssistantAvatar size="sm" />
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Samantha says</div>
                <p className="text-sm font-medium leading-7 text-slate-800">
                  Hi, I’m Samantha. Ask me about any listing and I’ll help buyers get answers fast.
                </p>
              </div>
            </div>
          </motion.div>
          <div className="rounded-[32px] border border-white/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08))] p-4 shadow-[0_28px_80px_rgba(15,23,42,0.28)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[28px] bg-[#f9f6ef] p-5 text-slate-950">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-4">
                  <AssistantAvatar size="md" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Assistant preview</p>
                    <h2 className="mt-2 text-lg font-semibold tracking-[-0.04em] text-slate-950">Samantha, your on-site guide</h2>
                  </div>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Live now
                </div>
              </div>

              <div className="space-y-4 py-5">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-[22px] bg-slate-950 px-4 py-3 text-sm leading-7 text-white">
                    I’m looking for a four-bedroom home near the beach under $2M.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-[22px] bg-slate-100 px-4 py-3 text-sm leading-7 text-slate-900">
                    I found two matches in Brighton and one in Sorrento. Do you want homes with a pool or inspection availability this weekend?
                  </div>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold tracking-[-0.03em] text-slate-950">Brighton Beachfront Residence</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Pool • Beach • Docs ready</p>
                    </div>
                    <div className="rounded-full bg-[#c89b4a]/12 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8f6a2b]">
                      High match
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 rounded-[24px] bg-slate-950 p-4 text-white sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Intent captured</p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.04em]">Buyer preference, budget, location</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Next action</p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.04em]">Continue with property-specific questions</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] border border-white/18 bg-white/10 px-5 py-5 backdrop-blur-md">
      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/58">{label}</div>
      <div className="mt-3 text-lg font-semibold tracking-[-0.04em] text-white">{value}</div>
    </div>
  );
}
