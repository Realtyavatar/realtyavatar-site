export function FinalCTA() {
  return (
    <section className="relative py-24 lg:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14] to-[#060810]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(35,66,176,0.15) 0%, transparent 60%)" }} />

      <div className="container relative z-10 fade-up">
        <p className="text-[12px] text-[#d4a03c] font-semibold tracking-[0.15em] uppercase mb-4">Ready to convert?</p>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[52px] font-bold tracking-[-0.04em] text-white mb-4">
          Stop paying for traffic<br />
          <span className="text-gradient">you don't convert.</span>
        </h2>
        <p className="text-[17px] text-white/50 mb-10 max-w-xl mx-auto">
          Install RealtyAvatar today. Your competitors are losing buyers every day.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#pricing" className="btn-primary text-[16px] !px-10 !py-4">Install RealtyAvatar →</a>
          <a href="#demo" className="btn-secondary text-[16px] !px-10 !py-4">See the demo</a>
        </div>
        <p className="text-[13px] text-white/25 mt-6">14-day free trial · No credit card · Cancel anytime</p>
      </div>
    </section>
  );
}
