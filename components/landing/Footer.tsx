import Link from "next/link";
import { getFeaturedClientSites } from "@/components/clients";

export default function Footer() {
  const sites = getFeaturedClientSites();

  return (
    <>
      {/* Final CTA Banner */}
      <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#1F1B18] px-8 py-20 text-center text-[#FAF7F2] sm:px-16">
          <div className="pointer-events-none absolute inset-5 rounded-[2rem] border border-[#C9A36B]/20" />
          <p className="text-xs font-semibold tracking-[0.28em] text-[#D9C39E] uppercase">
            Ready to Begin
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif-display text-4xl font-medium sm:text-6xl">
            Let&apos;s craft your unforgettable invitation link.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/70 sm:text-base">
            Share your event date, theme, and guest details — we will design and
            sub-host your bespoke website so you can send one beautiful link.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@yourinvitationlink.com?subject=New%20Invitation%20Website"
              className="rounded-full bg-[#C9A36B] px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#1F1B18] uppercase transition-colors hover:bg-[#DFBE88]"
            >
              hello@yourinvitationlink.com
            </a>
            <a
              href="#showcase"
              className="rounded-full border border-[#FAF7F2]/25 px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:border-[#C9A36B] hover:text-[#E8D2AB]"
            >
              View Live Demos
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E6DDD0] bg-[#F3EDE4]/55">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F1B18] text-[#D9C39E]">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="m2 7 10 6 10-6" />
                </svg>
              </span>
              <span className="font-serif-display text-xl font-semibold text-[#1F1B18]">
                YourInvitationLink
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6B6258]">
              Bespoke digital invitation websites designed with editorial grace
              and sub-hosted on personal, memorable links.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1F1B18] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B6258]">
              <li>
                <a href="#showcase" className="hover:text-[#1F1B18]">
                  Live Showcase
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#1F1B18]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#1F1B18]">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#1F1B18]">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1F1B18] uppercase">
              Live Client Sites
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B6258]">
              {sites.map((site) => (
                <li key={site.slug}>
                  <Link href={`/${site.slug}`} className="hover:text-[#1F1B18]">
                    /{site.slug}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E6DDD0] py-6 text-center text-xs text-[#8C8277]">
          © 2026 YourInvitationLink. Crafted with care for unforgettable
          celebrations.
        </div>
      </footer>
    </>
  );
}
