import Image from "next/image";
import { Bath, BedDouble, CarFront, MapPin } from "lucide-react";
import { Property } from "@/data/properties";

export function PropertyCard({ property, featured = false }: { property: Property; featured?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_32px_90px_rgba(15,23,42,0.12)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_100px_rgba(15,23,42,0.16)]">
      <div className={`relative overflow-hidden ${featured ? "aspect-[1.25/1]" : "aspect-[1.08/1]"}`}>
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 1024px) 100vw, 33vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/0 to-slate-950/0" />
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/60 bg-white/18 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            {property.status}
          </span>
          {property.documentsAvailable && (
            <span className="rounded-full border border-[#c89b4a]/20 bg-[#c89b4a]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-950">
              Docs ready
            </span>
          )}
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[1.35rem] font-semibold tracking-[-0.04em] text-slate-950">{property.title}</h3>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="size-4" />
                <span>{property.location}</span>
              </div>
            </div>
            <div className="text-right text-[1.2rem] font-semibold tracking-[-0.03em] text-slate-950">{property.price}</div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">{property.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-[24px] border border-slate-200/80 bg-slate-50 p-4 text-sm text-slate-700">
          <div className="flex items-center gap-2">
            <BedDouble className="size-4 text-slate-400" />
            <span>{property.bedrooms} bed</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="size-4 text-slate-400" />
            <span>{property.bathrooms} bath</span>
          </div>
          <div className="flex items-center gap-2">
            <CarFront className="size-4 text-slate-400" />
            <span>{property.parking} car</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {property.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[#0f172a]/[0.04] px-3 py-2 text-xs font-medium tracking-[0.04em] text-slate-700">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
