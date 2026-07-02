const before = [
  { icon: "😴", text: "Static listing pages" },
  { icon: "📉", text: "No buyer engagement" },
  { icon: "🚪", text: "Visitors leave — forever" },
  { icon: "💸", text: "Leads go to other platforms" },
  { icon: "📵", text: "Zero follow-up capture" },
];
const after = [
  { icon: "💬", text: "AI chat on every listing" },
  { icon: "🎯", text: "Buyers qualified instantly" },
  { icon: "📋", text: "Leads captured + saved" },
  { icon: "📄", text: "Documents delivered on demand" },
  { icon: "🔄", text: "CRM synced automatically" },
];

export function ProblemSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14] via-[#060b18] to-[#080c14]" />
      <div className="container relative z-10">
        <div className="text-center mb-14 fade-up">
          <span className="text-[12px] text-[#d4a03c] font-semibold tracking-[0.15em] uppercase">The Problem</span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[48px] font-bold tracking-[-0.03em] mt-3">
            <span className="text-white">You already have traffic.</span><br />
            <span className="text-gradient">You're just not converting it.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="card-dark p-6 fade-up border-red-500/10" style={{ background: "rgba(239,68,68,0.04)" }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 font-bold">✗</div>
              <h3 className="text-[16px] font-bold text-white/70">Your current website</h3>
            </div>
            <div className="space-y-2.5">
              {before.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 px-3 rounded-xl bg-red-500/5 border border-red-500/10">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-[14px] text-white/50">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-dark p-6 fade-up border-[#2342B0]/25" style={{ background: "rgba(35,66,176,0.06)", boxShadow: "0 0 40px rgba(35,66,176,0.15)" }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-[#2342B0]/20 flex items-center justify-center text-[#4169E1] font-bold">✓</div>
              <h3 className="text-[16px] font-bold text-white">With RealtyAvatar</h3>
            </div>
            <div className="space-y-2.5">
              {after.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 px-3 rounded-xl bg-[#2342B0]/5 border border-[#2342B0]/15">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-[14px] text-white/80">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
