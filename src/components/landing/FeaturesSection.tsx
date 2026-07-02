const features = [
  { icon: "💬", title: "Conversational Search", desc: "Buyers describe what they want in plain English. The AI finds matching listings instantly — no filters, no friction.", color: "#2342B0" },
  { icon: "🎯", title: "Smart Lead Capture", desc: "Captures name, email, and intent before delivering documents. Every conversation becomes a qualified lead.", color: "#d4a03c" },
  { icon: "📄", title: "Secure Document Delivery", desc: "Section 32s, contracts, and floor plans — delivered automatically after a property is selected. Never before.", color: "#16A34A" },
  { icon: "🔄", title: "CRM Integration", desc: "Every lead, conversation, and document request flows straight into your dashboard. Nothing falls through the cracks.", color: "#9333EA" },
  { icon: "🎨", title: "Fully Branded", desc: "Your logo, your colours, your agent's name. Looks like it was built just for your agency.", color: "#0EA5E9" },
  { icon: "⚡", title: "2-Minute Install", desc: "One line of code. Paste it into your website and go live. Works on any platform — no developers needed.", color: "#F59E0B" },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0" style={{ background: "#07090f" }} />
      <div className="container relative z-10">
        <div className="text-center mb-14 fade-up">
          <span className="text-[12px] text-[#d4a03c] font-semibold tracking-[0.15em] uppercase">Features</span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[48px] font-bold tracking-[-0.03em] mt-3">
            <span className="text-white">Everything your agency needs.</span><br />
            <span className="text-gradient">Nothing it doesn't.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={i} className="card-dark p-6 fade-up">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl mb-5"
                style={{ background: f.color + "22", boxShadow: `0 0 20px ${f.color}33` }}>
                {f.icon}
              </div>
              <h3 className="text-[17px] font-bold text-white mb-2">{f.title}</h3>
              <p className="text-[14px] text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
