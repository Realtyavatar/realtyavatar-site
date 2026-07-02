export function CTASection() {
  return (
    <section
      id="contact"
      className="overflow-hidden rounded-[36px] border border-slate-200/80 bg-[linear-gradient(135deg,#0f172a,#1e293b)] px-6 py-10 text-white shadow-[0_36px_90px_rgba(15,23,42,0.22)] sm:px-8 lg:px-10 lg:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-[0.62fr_0.38fr] lg:items-end">
        <div className="space-y-5">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/72">
            Final call to action
          </span>
          <h2 className="max-w-3xl text-balance text-[2.3rem] font-semibold tracking-[-0.06em] sm:text-[3.2rem]">
            Turn your website into a 24/7 AI sales engine.
          </h2>
          <p className="max-w-2xl text-base leading-8 text-slate-300">
            RealtyAvatar gives premium agencies and developers a cleaner way to present listings, answer buyer questions, and convert intent without sacrificing brand control.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
          <div className="grid gap-3">
            <input
              className="h-13 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-slate-400"
              placeholder="Agency or developer name"
            />
            <input
              className="h-13 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-slate-400"
              placeholder="Work email"
            />
            <button className="mt-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">
              Book a Demo
            </button>
            <p className="text-sm leading-7 text-slate-400">Concept capture only. Production version would connect into CRM, analytics, and booking workflows.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
