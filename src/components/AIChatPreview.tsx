"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { properties } from "@/data/properties";
import { AssistantAvatar } from "@/components/AssistantAvatar";
import { AssistantFigure } from "@/components/AssistantFigure";

export function AIChatPreview() {
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const property = useMemo(
    () => properties.find((item) => item.id === selectedPropertyId) ?? properties[0],
    [selectedPropertyId],
  );

  const canOfferDocuments = property.documentsAvailable;

  return (
    <section id="assistant" className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
      <div className="space-y-6">
        <div className="space-y-5">
          <span className="eyebrow-light">AI assistant</span>
          <div className="space-y-4">
            <h2 className="max-w-xl text-balance text-[2.3rem] font-semibold tracking-[-0.06em] text-slate-950 sm:text-[3rem]">
              The product difference is not chat. It is context.
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              RealtyAvatar answers listing questions, qualifies intent, and only offers documents when a specific property is selected and files exist for that listing.
            </p>
          </div>
        </div>

        <div className="premium-card p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Listing context</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-950">Select a property</h3>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-slate-950 px-3 py-2 text-white">
              <AssistantAvatar size="sm" className="border-white/10 bg-white/10 shadow-none" />
              <div className="pr-1 text-left">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">AI agent</div>
                <div className="text-xs font-semibold tracking-[0.02em] text-white">Samantha</div>
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            {properties.map((item) => {
              const isActive = item.id === property.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedPropertyId(item.id)}
                  className={`rounded-[22px] border p-4 text-left transition ${
                    isActive
                      ? "border-slate-950 bg-slate-950 text-white shadow-[0_18px_40px_rgba(15,23,42,0.2)]"
                      : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold tracking-[-0.02em]">{item.title}</div>
                      <div className={`mt-1 text-xs ${isActive ? "text-slate-300" : "text-slate-500"}`}>{item.location}</div>
                    </div>
                    <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${isActive ? "text-[#f4d7a1]" : item.documentsAvailable ? "text-emerald-600" : "text-slate-400"}`}>
                      {item.documentsAvailable ? "Docs uploaded" : "No docs"}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="premium-card overflow-hidden p-5 sm:p-6">
        <div className="grid gap-6 xl:grid-cols-[1fr_280px] xl:items-stretch">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Conversation preview</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-950">{property.title}</h3>
              </div>
              <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {canOfferDocuments ? "Document logic active" : "Document logic blocked"}
              </div>
            </div>

            <div className="space-y-4 py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <Bubble align="right">Does this property have a pool?</Bubble>
                  <Bubble align="left">
                    {property.tags.includes("Pool")
                      ? "Yes, it includes a heated outdoor pool and an entertaining area."
                      : "No pool is listed for this property, but the outdoor entertaining area is a key feature."}
                  </Bubble>
                  <Bubble align="right">Can you send the documents?</Bubble>

                  {canOfferDocuments ? (
                    <Bubble align="left" accent>
                      Yes. This listing has documents uploaded. Would you like the Section 32 for {property.suburb} sent through now?
                    </Bubble>
                  ) : (
                    <Bubble align="left" muted>
                      I can help with details for this listing, but I cannot offer documents here because none are uploaded for this property.
                    </Bubble>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid gap-4 rounded-[28px] bg-[linear-gradient(135deg,rgba(15,23,42,1),rgba(30,41,59,0.94))] p-5 text-white sm:grid-cols-[auto_1fr_1fr_1fr] sm:items-center">
              <AssistantAvatar size="lg" className="border-white/10 bg-white/5 shadow-[0_18px_42px_rgba(0,0,0,0.22)]" />
              <Metric label="Selected property" value={property.suburb} />
              <Metric label="Document state" value={canOfferDocuments ? "Available" : "Unavailable"} />
              <Metric label="Next action" value={canOfferDocuments ? "Capture lead" : "Keep guiding"} />
            </div>
          </div>

          <div className="block xl:block">
            <AssistantFigure />
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-white">{value}</p>
    </div>
  );
}

function Bubble({
  children,
  align,
  accent,
  muted,
}: {
  children: React.ReactNode;
  align: "left" | "right";
  accent?: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`flex ${align === "right" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-[24px] px-5 py-4 text-sm leading-7 shadow-sm ${
          align === "right"
            ? "bg-slate-950 text-white"
            : accent
              ? "bg-[linear-gradient(135deg,rgba(198,155,74,0.18),rgba(15,23,42,0.08))] text-slate-900"
              : muted
                ? "bg-slate-100 text-slate-600"
                : "bg-slate-100 text-slate-900"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
