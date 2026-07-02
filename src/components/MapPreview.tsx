import { featuredSuburbs } from "@/data/properties";

export function MapPreview() {
  return (
    <section className="grid gap-10 lg:grid-cols-[0.5fr_0.5fr] lg:items-center">
      <div className="space-y-5">
        <span className="eyebrow-light">Visual exploration</span>
        <h2 className="max-w-xl text-balance text-[2.2rem] font-semibold tracking-[-0.06em] text-slate-950 sm:text-[3rem]">
          Explore premium listings through a map-first, suburb-led interface.
        </h2>
        <p className="max-w-xl text-base leading-8 text-slate-600">
          Make location feel tactile. Buyers can move across premium suburbs, see active inventory, and drop directly into listing conversations without losing momentum.
        </p>
        <div className="flex flex-wrap gap-3">
          {featuredSuburbs.map((suburb) => (
            <span
              key={suburb.name}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                suburb.active ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-500"
              }`}
            >
              {suburb.name}
            </span>
          ))}
        </div>
      </div>

      <div className="premium-card relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(15,23,42,0.06),transparent_18%),radial-gradient(circle_at_68%_40%,rgba(200,155,74,0.20),transparent_15%),radial-gradient(circle_at_84%_72%,rgba(15,23,42,0.08),transparent_14%)]" />
        <div className="relative rounded-[28px] border border-slate-200 bg-[linear-gradient(160deg,#fcfbf8,#f4efe5)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
          <div className="aspect-[1.15/0.92] rounded-[24px] border border-dashed border-slate-300 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(244,239,229,0.7))] p-5">
            <div className="map-grid h-full rounded-[22px] border border-white/70 p-4">
              <Marker x="16%" y="22%" label="Brighton" active />
              <Marker x="49%" y="36%" label="Toorak" active />
              <Marker x="66%" y="58%" label="Armadale" active />
              <Marker x="82%" y="72%" label="South Yarra" />
              <Marker x="28%" y="72%" label="Sorrento" />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] bg-white p-4 shadow-[0_18px_34px_rgba(15,23,42,0.06)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Active map insights</p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-slate-950">3 suburbs showing high-intent activity</p>
            </div>
            <div className="rounded-[20px] bg-slate-950 p-4 text-white shadow-[0_18px_34px_rgba(15,23,42,0.16)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Assistant signal</p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-white">Map interactions can feed listing-aware chat prompts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marker({ x, y, label, active = false }: { x: string; y: string; label: string; active?: boolean }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <div className={`map-marker ${active ? "map-marker-active" : ""}`}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{label}</span>
      </div>
    </div>
  );
}
