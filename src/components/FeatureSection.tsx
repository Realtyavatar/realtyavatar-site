import { ArrowUpRight, Building2, Clock3, Database, ShieldCheck, Sparkles, Users } from "lucide-react";

const platformFeatures = [
  {
    icon: Sparkles,
    title: "Keep buyers on your website",
    body: "The experience stays inside your domain, your brand, and your listing context instead of leaking attention to portals.",
  },
  {
    icon: Clock3,
    title: "AI handles enquiries 24/7",
    body: "Questions about properties, inspections, features, and next steps get answered instantly, even outside office hours.",
  },
  {
    icon: Users,
    title: "Better lead capture",
    body: "Lead details are captured after intent is visible, giving agents cleaner context and a stronger reason to follow up.",
  },
  {
    icon: ShieldCheck,
    title: "Faster decision-making",
    body: "Buyers move from curiosity to clarity faster because the platform removes friction from discovery, enquiry, and document requests.",
  },
];

const agencyHighlights = [
  {
    icon: Building2,
    title: "Built for modern agencies",
    body: "Luxury presentation on the front end, operational leverage underneath. The site behaves like a conversion product, not a brochure.",
  },
  {
    icon: Database,
    title: "CRM-ready messaging",
    body: "Conversation context, selected properties, and buyer intent are already structured for clean downstream integration.",
  },
  {
    icon: ArrowUpRight,
    title: "Lead ownership stays with you",
    body: "Your website becomes the engagement layer, so the relationship, attribution, and conversion path stay inside the agency ecosystem.",
  },
];

export function FeatureSection() {
  return (
    <>
      <section id="platform" className="grid gap-10 lg:grid-cols-[0.56fr_0.44fr] lg:items-start">
        <div className="space-y-5">
          <span className="eyebrow-light">Why this platform</span>
          <h2 className="max-w-xl text-balance text-[2.2rem] font-semibold tracking-[-0.06em] text-slate-950 sm:text-[3rem]">
            A property website designed to feel like a premium product, not digital clutter.
          </h2>
          <p className="max-w-xl text-base leading-8 text-slate-600">
            Every part of the experience is built to reduce friction, preserve buyer attention, and give agencies a stronger digital sales engine.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {platformFeatures.map(({ icon: Icon, title, body }) => (
            <article key={title} className="premium-card p-5">
              <div className="mb-5 inline-flex rounded-full bg-slate-950 p-3 text-white">
                <Icon className="size-5" />
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.04em] text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[0.44fr_0.56fr] lg:items-start">
        <div className="premium-card overflow-hidden p-6 sm:p-8">
          <div className="space-y-5">
            <span className="eyebrow-light">Built for modern agencies</span>
            <h2 className="text-balance text-[2rem] font-semibold tracking-[-0.06em] text-slate-950 sm:text-[2.5rem]">
              Luxury presentation outside, serious operating system underneath.
            </h2>
            <p className="max-w-xl text-sm leading-8 text-slate-600">
              Developers, premium agencies, and marketing teams need more than polished visuals. They need lead ownership, structured data, and a better way to convert enquiries.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {agencyHighlights.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)]">
              <div className="mb-5 inline-flex rounded-full bg-[#c89b4a]/12 p-3 text-[#8f6a2b]">
                <Icon className="size-5" />
              </div>
              <h3 className="text-[1.15rem] font-semibold tracking-[-0.04em] text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
