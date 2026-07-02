const plans = [
  {
    name: "Starter",
    price: "$199",
    period: "/month",
    listings: "Up to 5 listings",
    desc: "Perfect for independent agents getting started.",
    features: ["CRM dashboard", "Up to 5 active listings", "Lead capture", "Documents & campaigns", "Team management", "Chat widget"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$499",
    period: "/month",
    listings: "Up to 20 listings",
    desc: "For growing agencies that want real results.",
    features: ["Everything in Starter", "Up to 20 active listings", "Advanced lead scoring", "Campaign analytics", "Custom branding", "Priority support"],
    cta: "Get Started",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Agency",
    price: "$899",
    period: "/month",
    listings: "Up to 50 listings",
    desc: "For high-volume agencies scaling fast.",
    features: ["Everything in Pro", "Up to 50 active listings", "Multi-agent team access", "Bulk import/export", "API access", "Dedicated onboarding"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Unlimited",
    price: "$1,499",
    period: "/month",
    listings: "No listing cap",
    desc: "Enterprise-grade. No limits, no compromises.",
    features: ["Everything in Agency", "Unlimited listings", "White-label option", "Custom integrations", "SLA guarantee", "Account manager"],
    cta: "Talk to Sales",
    highlight: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0" style={{ background: "#060810" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,160,60,0.05) 0%, transparent 60%)" }} />

      <div className="container relative z-10">
        <div className="text-center mb-14 fade-up">
          <span className="text-[12px] text-[#d4a03c] font-semibold tracking-[0.15em] uppercase">Pricing</span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[48px] font-bold tracking-[-0.03em] mt-3">
            <span className="text-white">Simple pricing.</span><br />
            <span className="text-gradient">Serious results.</span>
          </h2>
          <p className="text-[15px] text-white/40 mt-4">All plans include the full CRM. Scale with your listings.</p>

          {/* Competitor comparison callout */}
          <div className="inline-flex items-center gap-3 mt-6 px-5 py-3 rounded-2xl border border-[#d4a03c]/30" style={{ background: "rgba(212,160,60,0.07)" }}>
            <span className="text-[22px]">💡</span>
            <p className="text-[13px] text-white/70 text-left">
              <span className="text-white font-semibold">Competitors charge $3,000 per listing.</span>
              {" "}With RealtyAvatar Pro, get 15 listings a month for <span className="text-[#d4a03c] font-semibold">$499</span> — that&apos;s a saving of up to <span className="text-[#d4a03c] font-semibold">$44,500/mo</span>.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-5 max-w-6xl mx-auto mb-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 fade-up ${plan.highlight ? "border border-[#2342B0]/40" : "card-dark"}`}
              style={plan.highlight ? { background: "linear-gradient(135deg, rgba(35,66,176,0.15), rgba(35,66,176,0.05))", boxShadow: "0 0 40px rgba(35,66,176,0.2)" } : {}}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-black text-[11px] font-bold px-4 py-1 rounded-full"
                  style={{ background: "linear-gradient(135deg, #d4a03c, #f0c96e)" }}>
                  {plan.badge}
                </div>
              )}
              <h3 className="text-[15px] font-semibold text-white/60 mb-0.5">{plan.name}</h3>
              <p className="text-[11px] text-[#d4a03c] font-medium mb-3">{plan.listings}</p>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-[38px] font-bold text-white leading-none">{plan.price}</span>
                <span className="text-[13px] text-white/40 mb-1.5">{plan.period}</span>
              </div>
              <p className="text-[12px] text-white/40 mb-5">{plan.desc}</p>
              <div className="space-y-2.5 mb-7">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center gap-2.5">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7l4 4 6-7" stroke={plan.highlight ? "#4169E1" : "#d4a03c"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-[12px] text-white/70">{f}</span>
                  </div>
                ))}
              </div>
              <a href="https://realtyavatar-dashboard.vercel.app/signup" className={plan.highlight ? "btn-primary w-full justify-center" : "btn-secondary w-full justify-center"}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* AI Agent Add-on */}
        <div className="max-w-6xl mx-auto fade-up">
          <div className="rounded-2xl p-7 border border-[#d4a03c]/25" style={{ background: "linear-gradient(135deg, rgba(212,160,60,0.06), rgba(35,66,176,0.06))" }}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: "rgba(212,160,60,0.15)", boxShadow: "0 0 30px rgba(212,160,60,0.2)" }}>🤖</div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-[18px] font-bold text-white">AI Agent Add-on</h3>
                    <span className="text-[11px] font-bold text-black px-3 py-0.5 rounded-full" style={{ background: "linear-gradient(135deg, #d4a03c, #f0c96e)" }}>ADD-ON</span>
                  </div>
                  <p className="text-[14px] text-white/50 max-w-xl">
                    Your team gets an AI agent living in your WhatsApp group — upload contracts, photos, and documents, ask it anything, and it remembers everything. Qualifies leads and books inspections 24/7.
                  </p>
                  <div className="flex flex-wrap gap-4 mt-4">
                    {[
                      "Lives in your team WhatsApp chat",
                      "Remembers every client, property & conversation",
                      "Upload contracts, photos & docs — stored forever",
                      "Qualifies leads & books inspections",
                      "Linked to your calendar",
                      "Powered by Claude AI",
                    ].map(f => (
                      <span key={f} className="flex items-center gap-1.5 text-[12px] text-white/60">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#d4a03c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-center">
                <p className="text-[13px] text-white/40 mb-1">Add to any plan</p>
                <p className="text-[40px] font-bold text-gold leading-none">$399</p>
                <p className="text-[13px] text-white/40">/month</p>
                <a href="https://realtyavatar-dashboard.vercel.app/signup" className="mt-4 inline-block px-7 py-3 rounded-full text-[14px] font-semibold text-black transition-opacity hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #d4a03c, #f0c96e)" }}>
                  Add to My Plan
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
