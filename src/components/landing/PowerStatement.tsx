export function PowerStatement() {
  return (
    <section className="relative py-24 lg:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#07090f] to-[#080c14]" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(35,66,176,0.1) 0%, transparent 70%)" }} />

      <div className="container relative z-10">
        <div className="fade-up">
          <p className="text-[28px] sm:text-[38px] lg:text-[56px] font-bold tracking-[-0.03em] text-white leading-tight">
            Every visitor is a potential buyer.
          </p>
          <p className="text-[28px] sm:text-[38px] lg:text-[56px] font-bold tracking-[-0.03em] leading-tight" style={{ color: "rgba(255,255,255,0.25)" }}>
            Most just leave.
          </p>
          <p className="text-[28px] sm:text-[38px] lg:text-[56px] font-bold tracking-[-0.03em] leading-tight text-gradient">
            We stop that.
          </p>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-12 lg:gap-20 fade-up">
          {[
            { value: "3.2x", label: "more leads per visitor" },
            { value: "87%", label: "buyer engagement rate" },
            { value: "2 min", label: "to install and go live" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-[52px] font-bold text-gold">{value}</p>
              <p className="text-[14px] text-white/40 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
