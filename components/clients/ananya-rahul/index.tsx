"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const EVENTS = [
  {
    day: "Friday, Nov 19",
    title: "Mehendi & Sunset Soirée",
    time: "4:00 PM onwards",
    venue: "The Courtyard Pavilion, Taj Lake Palace",
    attire: "Vibrant Festive & Florals",
  },
  {
    day: "Saturday, Nov 20",
    title: "Sangeet Under the Stars",
    time: "7:30 PM onwards",
    venue: "Zenana Mahal Terrace",
    attire: "Midnight Glamour & Indo-Western",
  },
  {
    day: "Sunday, Nov 21",
    title: "The Wedding Ceremony",
    time: "10:30 AM Muhurat",
    venue: "Jagmandir Island Palace, Udaipur",
    attire: "Traditional Silks & Ivory Gold",
  },
];

export default function AnanyaRahulWedding() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#1A1512] text-[#F7F1E8]">
      {/* Top return bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#C9A36B]/20 bg-[#1A1512]/85 px-6 py-3 backdrop-blur-md">
        <Link
          href="/"
          className="text-xs tracking-[0.18em] text-[#D8BE93] uppercase transition-colors hover:text-white"
        >
          ← Back to YourInvitationLink
        </Link>
        <span className="hidden text-xs tracking-[0.14em] text-[#F7F1E8]/55 sm:inline">
          yourinvitationlink.com/ananya-rahul
        </span>
      </div>

      {/* Hero */}
      <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        <div className="pointer-events-none absolute inset-6 rounded-[2rem] border border-[#C9A36B]/25 sm:inset-10" />
        <div className="pointer-events-none absolute inset-8 rounded-[1.75rem] border border-[#C9A36B]/10 sm:inset-12" />

        <p className="text-xs tracking-[0.35em] text-[#C9A36B] uppercase">
          Together with their families
        </p>

        <div className="my-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A36B]/50 font-serif-display text-2xl tracking-wider text-[#E6CFA5]">
          A&amp;R
        </div>

        <h1 className="font-serif-display text-5xl font-normal tracking-tight text-[#FAF4EA] sm:text-7xl md:text-8xl">
          Ananya <span className="italic text-[#C9A36B]">&amp;</span> Rahul
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-relaxed tracking-wide text-[#F7F1E8]/75 sm:text-base">
          Request the honour of your presence as we celebrate our wedding by the
          lakes of Udaipur.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs tracking-[0.22em] text-[#E6CFA5] uppercase">
          <span>November 19–21, 2027</span>
          <span className="h-1 w-1 rounded-full bg-[#C9A36B]" />
          <span>Udaipur, Rajasthan</span>
        </div>

        <a
          href="#rsvp"
          className="mt-12 inline-flex items-center rounded-full bg-[#C9A36B] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#1A1512] uppercase transition-all hover:bg-[#DFBE88]"
        >
          Kindly RSVP
        </a>
      </section>

      {/* Itinerary */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-[#C9A36B] uppercase">
            The Celebration
          </p>
          <h2 className="mt-3 font-serif-display text-4xl text-[#FAF4EA] sm:text-5xl">
            Weekend Itinerary
          </h2>
          <div className="gold-rule mx-auto mt-6 h-px w-40" />
        </div>

        <div className="mt-14 space-y-6">
          {EVENTS.map((event) => (
            <div
              key={event.title}
              className="rounded-2xl border border-[#C9A36B]/20 bg-[#231C18] p-7 transition-colors hover:border-[#C9A36B]/45 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs tracking-[0.22em] text-[#C9A36B] uppercase">
                    {event.day} · {event.time}
                  </p>
                  <h3 className="mt-2 font-serif-display text-3xl text-[#FAF4EA]">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#F7F1E8]/70">{event.venue}</p>
                </div>
                <div className="shrink-0 rounded-full border border-[#C9A36B]/30 px-4 py-1.5 text-xs text-[#E6CFA5]">
                  Dress: {event.attire}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className="mx-auto max-w-2xl px-6 py-20">
        <div className="rounded-3xl border border-[#C9A36B]/30 bg-[#231C18] p-8 sm:p-12">
          <div className="text-center">
            <p className="text-xs tracking-[0.3em] text-[#C9A36B] uppercase">
              Respond by October 1, 2027
            </p>
            <h2 className="mt-3 font-serif-display text-4xl text-[#FAF4EA]">
              Will You Join Us?
            </h2>
          </div>

          {submitted ? (
            <div className="mt-8 rounded-2xl border border-[#C9A36B]/35 bg-[#1A1512] p-8 text-center">
              <p className="font-serif-display text-3xl text-[#E6CFA5]">
                Thank you, {name}
              </p>
              <p className="mt-3 text-sm text-[#F7F1E8]/75">
                {attendance === "yes"
                  ? `Your RSVP for ${guests} guest${guests === "1" ? "" : "s"} has been noted. We cannot wait to celebrate with you!`
                  : "We will miss you dearly and thank you for your warm wishes."}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs tracking-[0.18em] text-[#C9A36B] uppercase underline underline-offset-4"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-xs tracking-[0.16em] text-[#E6CFA5] uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#C9A36B]/25 bg-[#1A1512] px-4 py-3 text-sm text-[#FAF4EA] placeholder:text-[#F7F1E8]/35 focus:border-[#C9A36B] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.16em] text-[#E6CFA5] uppercase">
                    Attending
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttendance("yes")}
                      className={`rounded-xl border px-3 py-3 text-xs font-medium transition-all ${
                        attendance === "yes"
                          ? "border-[#C9A36B] bg-[#C9A36B] text-[#1A1512]"
                          : "border-[#C9A36B]/25 bg-[#1A1512] text-[#F7F1E8]/75"
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance("no")}
                      className={`rounded-xl border px-3 py-3 text-xs font-medium transition-all ${
                        attendance === "no"
                          ? "border-[#C9A36B] bg-[#C9A36B] text-[#1A1512]"
                          : "border-[#C9A36B]/25 bg-[#1A1512] text-[#F7F1E8]/75"
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-[0.16em] text-[#E6CFA5] uppercase">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#C9A36B]/25 bg-[#1A1512] px-4 py-3 text-sm text-[#FAF4EA] focus:border-[#C9A36B] focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#C9A36B] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#1A1512] uppercase transition-colors hover:bg-[#DFBE88]"
              >
                Send RSVP
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-[#C9A36B]/15 py-8 text-center text-xs text-[#F7F1E8]/45">
        Sub-hosted with elegance by{" "}
        <Link href="/" className="text-[#C9A36B] hover:underline">
          YourInvitationLink
        </Link>
      </footer>
    </div>
  );
}
