const PLANS = [
  {
    name: "Essential",
    price: "$49",
    subtitle: "Perfect for intimate gatherings & single-day celebrations.",
    features: [
      "1-page custom hosted invitation link",
      "Event details, venue & dress code",
      "Mobile-optimized editorial design",
      "6 months live sub-hosting",
    ],
    cta: "Choose Essential",
    highlighted: false,
  },
  {
    name: "Signature",
    price: "$119",
    subtitle: "Our most loved package for weddings & multi-day celebrations.",
    features: [
      "Multi-section custom client component",
      "Full weekend itinerary & venue pins",
      "Interactive RSVP or blessings wall",
      "Custom color palette & monogram",
      "1 year live sub-hosting",
    ],
    cta: "Choose Signature",
    highlighted: true,
  },
  {
    name: "Bespoke",
    price: "$249",
    subtitle: "Fully tailored digital experience designed from scratch.",
    features: [
      "100% original concept & art direction",
      "Photo gallery, story & custom animations",
      "Priority launch & unlimited revisions",
      "Private unlisted link option",
      "2 years live sub-hosting",
    ],
    cta: "Request Bespoke",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="border-t border-[#E6DDD0] bg-[#1F1B18] text-[#FAF7F2]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D9C39E] uppercase">
            Simple Pricing
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-medium text-[#FAF7F2] sm:text-5xl">
            Timeless invitations, transparent hosting.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/65">
            One-time design and hosting fee. No hidden monthly surprises for you
            or your guests.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1 ${
                plan.highlighted
                  ? "border-[#C9A36B] bg-[#29231F] shadow-2xl shadow-black/30"
                  : "border-[#FAF7F2]/12 bg-[#25201C]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif-display text-3xl text-[#FAF7F2]">
                    {plan.name}
                  </h3>
                  {plan.highlighted && (
                    <span className="rounded-full bg-[#C9A36B] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#1F1B18] uppercase">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-[#FAF7F2]/65">{plan.subtitle}</p>

                <div className="mt-7 flex items-baseline gap-2 border-b border-[#FAF7F2]/10 pb-7">
                  <span className="font-serif-display text-5xl font-semibold text-[#E8D2AB]">
                    {plan.price}
                  </span>
                  <span className="text-xs text-[#FAF7F2]/50">one-time</span>
                </div>

                <ul className="mt-7 space-y-3.5 text-sm text-[#FAF7F2]/85">
                  {plan.features.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A36B]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-9 inline-flex w-full justify-center rounded-full py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                  plan.highlighted
                    ? "bg-[#C9A36B] text-[#1F1B18] hover:bg-[#DFBE88]"
                    : "border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#C9A36B] hover:text-[#E8D2AB]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
