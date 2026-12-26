"use client";

import Link from "next/link";
import { useState } from "react";
import { getFeaturedClientSites } from "@/components/clients";

export default function Hero() {
  const sites = getFeaturedClientSites();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sites[activeIndex];

  return (
    <section className="paper-texture relative overflow-hidden border-b border-[#E6DDD0]/80">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute top-[-120px] right-[-80px] h-[520px] w-[520px] rounded-full bg-[#D9C39E]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-160px] left-[-100px] h-[420px] w-[420px] rounded-full bg-[#B08D57]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D9C39E] bg-[#F3EDE4]/90 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#7D6545] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B08D57]" />
            Bespoke Digital Invitations · Custom Hosted Links
          </div>

          <h1 className="mt-7 font-serif-display text-5xl leading-[1.04] font-medium tracking-tight text-[#1F1B18] sm:text-6xl lg:text-7xl">
            Every celebration deserves an{" "}
            <span className="italic text-[#937240]">unforgettable</span> link.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B6258] sm:text-lg">
            We design, craft, and sub-host your personal event website on a
            clean, memorable link — complete with itineraries, instant RSVPs,
            venue maps, and timeless elegance on every screen.
          </p>

          {/* Example URL Pill */}
          <div className="mt-7 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6DDD0] bg-white/80 px-4 py-3 text-sm shadow-xs backdrop-blur-sm sm:inline-flex">
            <svg
              className="h-4 w-4 text-[#B08D57]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <span className="text-[#8C8277]">yourinvitationlink.com/</span>
            <span className="font-semibold text-[#1F1B18]">{active?.slug}</span>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1B18] px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#362E28]"
            >
              Explore Live Invites
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center rounded-full border border-[#CFC3B2] bg-transparent px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#1F1B18] uppercase transition-all hover:border-[#B08D57] hover:bg-[#F3EDE4]/70"
            >
              Start Your Website
            </a>
          </div>

          {/* Key metrics */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#E6DDD0] pt-7">
            <div>
              <p className="font-serif-display text-3xl font-semibold text-[#1F1B18]">
                250+
              </p>
              <p className="mt-0.5 text-xs text-[#6B6258]">Celebrations Hosted</p>
            </div>
            <div>
              <p className="font-serif-display text-3xl font-semibold text-[#1F1B18]">
                48 hrs
              </p>
              <p className="mt-0.5 text-xs text-[#6B6258]">Average Launch</p>
            </div>
            <div>
              <p className="font-serif-display text-3xl font-semibold text-[#1F1B18]">
                100%
              </p>
              <p className="mt-0.5 text-xs text-[#6B6258]">Mobile Crafted</p>
            </div>
          </div>
        </div>

        {/* Interactive Phone Showcase Mockup */}
        <div className="flex flex-col items-center lg:col-span-5">
          {active && (
            <div className="animate-float-slow relative w-full max-w-[320px]">
              {/* Soft outer halo */}
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-[#D9C39E]/35 via-transparent to-[#B08D57]/20 blur-xl" />

              {/* Device frame */}
              <div className="relative rounded-[2.6rem] border-[6px] border-[#26211D] bg-[#26211D] p-1.5 shadow-2xl">
                <div className="mx-auto mb-1.5 h-1.5 w-16 rounded-full bg-[#3E3731]" />
                <div
                  className="flex min-h-[430px] flex-col items-center justify-between rounded-[2rem] border p-7 text-center transition-colors duration-500"
                  style={{
                    backgroundColor: active.preview.background,
                    color: active.preview.foreground,
                    borderColor: active.preview.border,
                  }}
                >
                  <div>
                    <p
                      className="text-[10px] tracking-[0.26em] uppercase opacity-85"
                      style={{ color: active.preview.accent }}
                    >
                      {active.category} · {active.preview.label}
                    </p>
                    <div
                      className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-full border font-serif-display text-lg"
                      style={{
                        borderColor: active.preview.border,
                        color: active.preview.accent,
                      }}
                    >
                      {active.monogram}
                    </div>
                  </div>

                  <div className="my-6">
                    <h2 className="font-serif-display text-4xl leading-tight font-normal">
                      {active.hosts}
                    </h2>
                    <p className="mt-3 text-xs leading-relaxed opacity-75">
                      {active.date}
                      <br />
                      {active.location}
                    </p>
                  </div>

                  <div className="w-full space-y-3">
                    <Link
                      href={`/${active.slug}`}
                      className="block w-full rounded-full py-3 text-[11px] font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: active.preview.accent,
                        color: active.preview.background,
                      }}
                    >
                      Open Live Site ↗
                    </Link>
                    <p className="text-[10px] tracking-[0.12em] opacity-55">
                      yourinvitationlink.com/{active.slug}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Switcher dots / buttons */}
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {sites.map((site, idx) => (
              <button
                key={site.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-all ${
                  idx === activeIndex
                    ? "bg-[#1F1B18] text-[#FAF7F2]"
                    : "border border-[#E6DDD0] bg-white/70 text-[#6B6258] hover:border-[#B08D57]"
                }`}
              >
                {site.hosts}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
