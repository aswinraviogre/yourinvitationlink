"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "#showcase", label: "Showcase" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6DDD0]/80 bg-[#FAF7F2]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B08D57]/50 bg-[#1F1B18] text-[#D9C39E] transition-transform duration-300 group-hover:scale-105">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m2 7 10 6 10-6" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif-display text-xl font-semibold tracking-tight text-[#1F1B18]">
              YourInvitationLink
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[#8C7352] uppercase">
              Digital Invitations
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.12em] text-[#5B5249] uppercase transition-colors hover:text-[#1F1B18]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#showcase"
            className="text-xs font-medium tracking-[0.12em] text-[#5B5249] uppercase transition-colors hover:text-[#1F1B18]"
          >
            Live Demos
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-[#1F1B18] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase transition-all hover:bg-[#3A322C]"
          >
            Get Your Link
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DDD0] text-[#1F1B18] md:hidden"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-[#E6DDD0] bg-[#FAF7F2] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#1F1B18]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#1F1B18] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase"
            >
              Get Your Link
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
