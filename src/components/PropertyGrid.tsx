import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";

export function PropertyGrid() {
  const [lead, ...rest] = properties;

  return (
    <div className="space-y-6" id="properties">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PropertyCard property={lead} featured />
        <div className="premium-card flex flex-col justify-between overflow-hidden p-6">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-[#c89b4a]/35 bg-[#c89b4a]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8f6a2b]">
              AI highlighted listing
            </span>
            <div className="space-y-3">
              <h3 className="max-w-sm text-[2rem] font-semibold tracking-[-0.06em] text-slate-950">
                The assistant surfaces the right next move, not just the next click.
              </h3>
              <p className="max-w-lg text-sm leading-7 text-slate-600">
                High-intent listings get promoted with richer context, document readiness,
                and cleaner buyer handoff. The site does not just look premium. It behaves like a product.
              </p>
            </div>
          </div>

          <div className="grid gap-4 rounded-[26px] bg-slate-950 p-5 text-white sm:grid-cols-3">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Lead signal</div>
              <div className="mt-2 text-2xl font-semibold tracking-[-0.05em]">High</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Response mode</div>
              <div className="mt-2 text-2xl font-semibold tracking-[-0.05em]">24/7</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Docs release</div>
              <div className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Conditional</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
