"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Every single guest messaged us about how magical our wedding link looked. Having our entire Udaipur itinerary on one elegant URL made planning effortless.",
    author: "Ananya & Rahul",
    event: "Wedding · Udaipur",
  },
  {
    quote:
      "We wanted something airy, minimal, and personal — not a generic template. Our garden engagement page felt like us from the very first glance.",
    author: "Maya & Ethan",
    event: "Engagement Soirée",
  },
  {
    quote:
      "The blessings wall on Baby Aarav's invitation became our favorite keepsake from the shower. Simple, warm, and so easy to share on WhatsApp.",
    author: "Priya & Vikram",
    event: "Baby Shower · Bengaluru",
  },
];

const FAQS = [
  {
    q: "How does sub-hosting each client website work?",
    a: "Every client receives their own isolated React component hosted directly under a clean URL such as yourinvitationlink.com/ananya-rahul. This gives you complete visual freedom without affecting any other client site.",
  },
  {
    q: "Can we keep our invitation link private?",
    a: "Yes. Any client site can be marked as unlisted so it never appears on the public landing page showcase — only guests who have your link can view it.",
  },
  {
    q: "How quickly can our invitation website go live?",
    a: "Most Essential and Signature invitations launch within 48 hours of receiving your event details, venue info, and preferred aesthetic.",
  },
  {
    q: "Can we update timings or venue details after sharing the link?",
    a: "Absolutely. Since your invitation lives on a hosted link rather than printed paper, updates appear instantly for every guest without re-sending anything.",
  },
];

export default function TestimonialsFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      {/* Testimonials */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.26em] text-[#937240] uppercase">
          Kind Words
        </p>
        <h2 className="mt-3 font-serif-display text-4xl font-medium text-[#1F1B18] sm:text-5xl">
          Loved by hosts &amp; delighted guests.
        </h2>
      </div>

      <div className="mt-14 grid gap-7 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <figure
            key={item.author}
            className="flex flex-col justify-between rounded-3xl border border-[#E6DDD0] bg-white p-8"
          >
            <blockquote className="font-serif-display text-2xl leading-snug text-[#1F1B18]">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-[#F0EAE0] pt-4">
              <p className="text-sm font-semibold text-[#1F1B18]">
                {item.author}
              </p>
              <p className="text-xs text-[#8C8277]">{item.event}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* FAQ */}
      <div id="faq" className="mx-auto mt-28 max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#937240] uppercase">
            Questions
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-medium text-[#1F1B18]">
            Frequently Asked
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E6DDD0] rounded-3xl border border-[#E6DDD0] bg-white">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="px-6 py-5 sm:px-8">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif-display text-2xl font-medium text-[#1F1B18]">
                    {faq.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6DDD0] text-lg text-[#937240]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#6B6258]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
