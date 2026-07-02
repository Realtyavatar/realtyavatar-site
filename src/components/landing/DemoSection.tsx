"use client";
import { useState, useEffect } from "react";

const MESSAGES = [
  { role: "user", text: "I'm looking for a 3-bed home in Brighton under $2.5M" },
  { role: "ai", text: "Great choice! Brighton is beautiful. Found 2 properties that match perfectly 👇" },
  { role: "card", address: "32 Ocean Parade", suburb: "Brighton VIC", price: "$2,200,000", beds: 3, baths: 2 },
  { role: "card", address: "18 Esplanade Crescent", suburb: "Brighton VIC", price: "$2,350,000", beds: 3, baths: 2 },
  { role: "user", text: "Can I get the Section 32 for Ocean Parade?" },
  { role: "ai", text: "Of course! Just need your details to send it through securely." },
  { role: "capture" },
  { role: "ai", text: "✓ Section 32 sent to your email. An agent will follow up shortly!" },
];

export function DemoSection() {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= MESSAGES.length) return;
    const t = setTimeout(() => setShown(s => s + 1), shown === 0 ? 800 : 1300);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <section id="demo" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14] to-[#060b18]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(35,66,176,0.06) 0%, transparent 70%)" }} />

      <div className="container relative z-10">
        <div className="text-center mb-14 fade-up">
          <span className="text-[12px] text-[#d4a03c] font-semibold tracking-[0.15em] uppercase">Live Demo</span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[48px] font-bold tracking-[-0.03em] mt-3">
            <span className="text-white">Watch it work in </span>
            <span className="text-gradient">real time.</span>
          </h2>
          <p className="text-[16px] text-white/50 mt-4 max-w-lg mx-auto">Documents only delivered after a property is selected — qualifying your leads automatically.</p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="rounded-2xl overflow-hidden border border-white/8 shadow-2xl" style={{ background: "#0d1120" }}>
            {/* Header */}
            <div className="flex items-center gap-2.5 px-5 py-4 bg-gradient-to-r from-[#2342B0] to-[#4169E1]">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">S</div>
              <div>
                <p className="text-[13px] font-semibold text-white">Samantha</p>
                <p className="text-[10px] text-white/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] inline-block" /> AI Property Guide
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="p-5 space-y-3 min-h-[380px]">
              {MESSAGES.slice(0, shown).map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  style={{ animation: "fadeSlide 0.3s ease forwards" }}>
                  {msg.role === "user" && (
                    <span className="bg-[#2342B0] text-white text-[13px] px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[80%]">{msg.text}</span>
                  )}
                  {msg.role === "ai" && (
                    <span className="text-white/85 text-[13px] px-4 py-2.5 rounded-2xl rounded-bl-sm max-w-[80%]" style={{ background: "rgba(255,255,255,0.07)" }}>{msg.text}</span>
                  )}
                  {msg.role === "card" && (
                    <div className="rounded-2xl overflow-hidden w-full max-w-[85%] border border-white/10" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <div className="h-14 bg-gradient-to-r from-[#1e3a6e] to-[#2342B0]/40 p-2.5 flex items-end">
                        <span className="text-[10px] text-white/50 bg-black/30 px-2 py-0.5 rounded-full">Sale</span>
                      </div>
                      <div className="p-3">
                        <p className="text-[13px] font-semibold text-white">{(msg as any).address}</p>
                        <p className="text-[11px] text-white/50 mt-0.5">{(msg as any).suburb}</p>
                        <p className="text-[14px] font-bold text-[#d4a03c] mt-1.5">{(msg as any).price}</p>
                      </div>
                    </div>
                  )}
                  {msg.role === "capture" && (
                    <div className="rounded-2xl p-4 w-full border border-[#d4a03c]/20" style={{ background: "rgba(212,160,60,0.05)" }}>
                      <p className="text-[12px] text-[#d4a03c] font-semibold mb-3">Quick details to send your document</p>
                      <input readOnly placeholder="Your name" className="w-full rounded-xl px-3 py-2 text-[12px] text-white/50 mb-2" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
                      <input readOnly placeholder="Email address" className="w-full rounded-xl px-3 py-2 text-[12px] text-white/50 mb-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
                      <button className="w-full bg-gradient-to-r from-[#2342B0] to-[#4169E1] text-white text-[12px] font-semibold py-2 rounded-xl">Send Document</button>
                    </div>
                  )}
                </div>
              ))}

              {shown < MESSAGES.length && (
                <div className="flex gap-1 px-2">
                  {[0,1,2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block"
                      style={{ animation: `bounce 0.8s ease infinite ${i * 0.2}s` }} />
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="text-center text-[12px] text-white/30 mt-4">↑ Documents only delivered after property selection</p>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      `}</style>
    </section>
  );
}
