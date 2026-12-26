import Link from "next/link";
import { getFeaturedClientSites } from "@/components/clients";

export default function ClientShowcase() {
  const sites = getFeaturedClientSites();

  return (
    <section id="showcase" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#937240] uppercase">
            Live Sub-Hosted Showcase
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-medium tracking-tight text-[#1F1B18] sm:text-5xl">
            Real client websites, each hosted on its own link.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#6B6258]">
          Click any invitation below to experience the live sub-hosted client
          component directly — complete with custom themes and interactive RSVP.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sites.map((site) => (
          <Link
            key={site.slug}
            href={`/${site.slug}`}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B08D57]/60 hover:shadow-xl hover:shadow-[#1F1B18]/5"
          >
            {/* Visual Miniature Preview */}
            <div
              className="relative flex h-64 flex-col items-center justify-center p-8 text-center transition-transform duration-500"
              style={{
                backgroundColor: site.preview.background,
                color: site.preview.foreground,
              }}
            >
              <div
                className="pointer-events-none absolute inset-4 rounded-2xl border transition-all duration-300 group-hover:inset-3"
                style={{ borderColor: site.preview.border }}
              />
              <span
                className="text-[10px] tracking-[0.24em] uppercase"
                style={{ color: site.preview.accent }}
              >
                {site.preview.label}
              </span>
              <span className="mt-4 font-serif-display text-4xl font-normal">
                {site.hosts}
              </span>
              <span className="mt-2 text-xs opacity-70">{site.date}</span>
              <span
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors"
                style={{
                  borderColor: site.preview.border,
                  color: site.preview.accent,
                }}
              >
                Preview Live ↗
              </span>
            </div>

            {/* Card Info */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#F3EDE4] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#7D6545] uppercase">
                    {site.category}
                  </span>
                  <span className="text-xs text-[#8C8277]">{site.location}</span>
                </div>
                <h3 className="mt-4 font-serif-display text-2xl font-medium text-[#1F1B18]">
                  {site.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6258]">
                  {site.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F0EAE0] pt-4 text-xs">
                <span className="font-mono text-[11px] text-[#7D6545]">
                  /{site.slug}
                </span>
                <span className="font-semibold text-[#1F1B18] transition-transform group-hover:translate-x-1">
                  Open Website →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
