"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function MayaEthanEngagement() {
  const [guestName, setGuestName] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function handleRsvp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!guestName.trim()) return;
    setConfirmed(true);
  }

  return (
    <div className="min-h-screen bg-[#EEF2EC] text-[#243026]">
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#3F5744]/15 bg-[#EEF2EC]/90 px-6 py-3 backdrop-blur-md">
        <Link
          href="/"
          className="text-xs tracking-[0.18em] text-[#3F5744] uppercase transition-colors hover:text-[#1D261F]"
        >
          ← Back to YourInvitationLink
        </Link>
        <span className="hidden text-xs tracking-[0.14em] text-[#3F5744]/65 sm:inline">
          yourinvitationlink.com/maya-ethan
        </span>
      </div>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="rounded-[2.5rem] border border-[#3F5744]/20 bg-[#FAFBF9] px-6 py-20 shadow-sm sm:px-14">
          <p className="text-xs tracking-[0.32em] text-[#5B7560] uppercase">
            She said yes
          </p>

          <h1 className="mt-6 font-serif-display text-5xl font-normal text-[#1F2C22] sm:text-7xl">
            Maya <span className="italic text-[#5B7560]">&amp;</span> Ethan
          </h1>

          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-[#4C5D4F] sm:text-base">
            Join us for an intimate botanical garden evening filled with
            champagne, acoustic music, and warm conversation.
          </p>

          <div className="mx-auto my-10 h-px w-24 bg-[#5B7560]/35" />

          <div className="grid gap-6 text-center sm:grid-cols-3">
            <div>
              <p className="text-[11px] tracking-[0.2em] text-[#5B7560] uppercase">
                Date
              </p>
              <p className="mt-1 font-serif-display text-2xl">April 18, 2027</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.2em] text-[#5B7560] uppercase">
                Time
              </p>
              <p className="mt-1 font-serif-display text-2xl">5:30 PM – 10 PM</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.2em] text-[#5B7560] uppercase">
                Venue
              </p>
              <p className="mt-1 font-serif-display text-2xl">Glasshouse Lawn</p>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-[#3F5744]/15 bg-[#F2F6F0] p-6">
            {confirmed ? (
              <div>
                <p className="font-serif-display text-2xl text-[#1F2C22]">
                  See you in the garden, {guestName}!
                </p>
                <p className="mt-2 text-xs text-[#4C5D4F]">
                  A calendar reminder has been saved in our guest list.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRsvp} className="space-y-3">
                <p className="text-xs font-medium tracking-[0.16em] text-[#3F5744] uppercase">
                  Quick RSVP
                </p>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-full border border-[#3F5744]/25 bg-white px-5 py-3 text-sm text-[#1F2C22] placeholder:text-[#5B7560]/60 focus:border-[#3F5744] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#3F5744] py-3 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#2E4032]"
                >
                  Count Me In
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="pb-10 text-center text-xs text-[#4C5D4F]/70">
        Sub-hosted with elegance by{" "}
        <Link href="/" className="font-medium text-[#3F5744] hover:underline">
          YourInvitationLink
        </Link>
      </footer>
    </div>
  );
}
