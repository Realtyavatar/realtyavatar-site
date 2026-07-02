export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060b19] via-[#080c14] to-[#0d1530]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(35,66,176,0.2) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(212,160,60,0.08) 0%, transparent 50%)" }} />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" style={{ animation: "pulse 2s infinite" }} />
              <span className="text-[12px] text-white/70">AI-powered real estate widget</span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] font-bold leading-[1.1] tracking-[-0.03em] mb-6">
              <span className="text-white">Turn Your</span><br />
              <span className="text-gradient">Listings Into</span><br />
              <span className="text-white">Conversations.</span>
            </h1>

            <p className="text-[17px] text-white/55 leading-relaxed mb-8 max-w-lg">
              An AI-powered widget that lives on your website and converts visitors into qualified buyers — <span className="text-white/80">instantly.</span>
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#pricing" className="btn-primary">Start Free Trial</a>
              <a href="#demo" className="btn-secondary">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                  <svg width="8" height="10" viewBox="0 0 8 10" fill="white"><path d="M0 0l8 5-8 5V0z"/></svg>
                </span>
                See It In Action
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[13px] text-white/40">
              {["No credit card required", "2-min setup", "Works on any site"].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l4 4 6-7" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — widget mockup */}
          <div className="relative">
            {/* Browser chrome */}
            <div className="glass rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                <div className="flex-1 mx-3 bg-white/5 rounded-full h-5 flex items-center px-3">
                  <span className="text-[11px] text-white/30">youragency.com.au/properties</span>
                </div>
              </div>
              <div className="p-4 bg-[#0d1530]/60 min-h-[280px] relative">
                {/* Fake listings */}
                <div className="grid grid-cols-2 gap-3 mb-4 opacity-40">
                  <div className="h-20 rounded-xl bg-gradient-to-r from-[#1e3a6e] to-[#2342B0]/40" />
                  <div className="h-20 rounded-xl bg-gradient-to-r from-[#1a3a2e] to-[#16A34A]/20" />
                </div>

                {/* Widget */}
                <div className="absolute bottom-4 right-4 w-64 bg-[#080c14] rounded-2xl overflow-hidden shadow-xl border border-white/10">
                  <div className="flex items-center gap-2 px-3 py-2.5 bg-gradient-to-r from-[#2342B0] to-[#4169E1]">
                    <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xs">S</div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">Samantha</p>
                      <p className="text-[9px] text-white/60">AI Property Guide · Online</p>
                    </div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="flex justify-end">
                      <span className="bg-[#2342B0] text-white text-[10px] px-3 py-1.5 rounded-xl rounded-br-sm">Show me 4-bed homes under $2M</span>
                    </div>
                    <div className="flex justify-start">
                      <span className="bg-white/8 text-white/80 text-[10px] px-3 py-1.5 rounded-xl rounded-bl-sm">Found 3 perfect matches! 👇</span>
                    </div>
                    <div className="glass rounded-xl p-2.5 border border-[#2342B0]/30">
                      <div className="h-10 rounded-lg bg-gradient-to-r from-[#1e3a6e] to-[#2342B0]/40 mb-1.5" />
                      <p className="text-[10px] font-semibold text-white">32 Ocean Parade, Brighton</p>
                      <p className="text-[9px] text-[#d4a03c]">$1,950,000 · 4bd · 3ba</p>
                    </div>
                  </div>
                  <div className="px-3 pb-3">
                    <div className="glass rounded-full px-3 py-2 flex items-center gap-2">
                      <span className="text-[10px] text-white/30 flex-1">Ask me anything…</span>
                      <div className="w-5 h-5 rounded-full bg-[#2342B0] flex items-center justify-center shrink-0">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 4h6M4 1l3 3-3 3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats */}
            <div className="absolute -left-6 top-1/3 glass rounded-2xl p-3.5 shadow-xl hidden lg:block">
              <p className="text-[22px] font-bold text-white">3.2x</p>
              <p className="text-[11px] text-white/50">more leads</p>
            </div>
            <div className="absolute -right-4 bottom-1/4 glass rounded-2xl p-3.5 shadow-xl hidden lg:block">
              <p className="text-[22px] font-bold text-[#d4a03c]">87%</p>
              <p className="text-[11px] text-white/50">engagement rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
