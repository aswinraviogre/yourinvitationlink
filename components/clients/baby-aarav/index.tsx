"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const INITIAL_WISHES = [
  { from: "Aunt Kavita", text: "May your home always be filled with laughter and tiny footsteps!" },
  { from: "Rohan & Neha", text: "So excited to welcome baby Aarav into the world!" },
];

export default function BabyAaravShower() {
  const [sender, setSender] = useState("");
  const [wish, setWish] = useState("");
  const [wishes, setWishes] = useState(INITIAL_WISHES);

  function addWish(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!sender.trim() || !wish.trim()) return;
    setWishes((prev) => [{ from: sender.trim(), text: wish.trim() }, ...prev]);
    setSender("");
    setWish("");
  }

  return (
    <div className="min-h-screen bg-[#FCF4EC] text-[#3A2820]">
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#B86E50]/15 bg-[#FCF4EC]/90 px-6 py-3 backdrop-blur-md">
        <Link
          href="/"
          className="text-xs tracking-[0.18em] text-[#9E593D] uppercase transition-colors hover:text-[#3A2820]"
        >
          ← Back to YourInvitationLink
        </Link>
        <span className="hidden text-xs tracking-[0.14em] text-[#9E593D]/65 sm:inline">
          yourinvitationlink.com/baby-aarav
        </span>
      </div>

      <main className="mx-auto max-w-3xl px-6 py-20">
        <div className="rounded-[2.5rem] border border-[#B86E50]/25 bg-[#FFFBF7] p-8 text-center shadow-sm sm:p-16">
          <p className="text-xs tracking-[0.3em] text-[#B86E50] uppercase">
            A little blessing is on the way
          </p>
          <h1 className="mt-5 font-serif-display text-5xl font-normal text-[#3A2820] sm:text-6xl">
            Celebrating <span className="italic text-[#B86E50]">Baby Aarav</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#6E5346]">
            Hosted with love by Priya &amp; Vikram. Join us for afternoon tea,
            games, and warm wishes as we prepare for our newest arrival.
          </p>

          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-4 rounded-full border border-[#B86E50]/25 bg-[#FCF4EC] px-6 py-3 text-xs tracking-[0.16em] text-[#874B32] uppercase">
            <span>Sunday, June 6, 2027</span>
            <span>•</span>
            <span>2:00 PM</span>
            <span>•</span>
            <span>Indiranagar, Bengaluru</span>
          </div>
        </div>

        {/* Wishes Wall */}
        <section className="mt-12 rounded-3xl border border-[#B86E50]/20 bg-[#FFFBF7] p-8">
          <h2 className="text-center font-serif-display text-3xl text-[#3A2820]">
            Leave a Blessing
          </h2>
          <form onSubmit={addWish} className="mt-6 space-y-3">
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="Your name"
              required
              className="w-full rounded-xl border border-[#B86E50]/25 bg-[#FCF4EC]/50 px-4 py-3 text-sm focus:border-[#B86E50] focus:outline-none"
            />
            <textarea
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Write a sweet wish for the baby and parents..."
              required
              rows={3}
              className="w-full rounded-xl border border-[#B86E50]/25 bg-[#FCF4EC]/50 px-4 py-3 text-sm focus:border-[#B86E50] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#B86E50] py-3 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#9E593D]"
            >
              Post Blessing
            </button>
          </form>

          <div className="mt-8 space-y-4">
            {wishes.map((item, idx) => (
              <div
                key={`${item.from}-${idx}`}
                className="rounded-2xl border border-[#B86E50]/15 bg-[#FCF4EC]/60 p-5"
              >
                <p className="text-sm leading-relaxed text-[#4F392E]">
                  “{item.text}”
                </p>
                <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-[#B86E50] uppercase">
                  — {item.from}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="pb-10 text-center text-xs text-[#6E5346]/70">
        Sub-hosted with elegance by{" "}
        <Link href="/" className="font-medium text-[#9E593D] hover:underline">
          YourInvitationLink
        </Link>
      </footer>
    </div>
  );
}
