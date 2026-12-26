const STEPS = [
  {
    number: "01",
    title: "Choose Your Aesthetic",
    description:
      "Pick from our curated editorial palettes or share your moodboard, wedding card, or venue theme for a completely bespoke design.",
  },
  {
    number: "02",
    title: "We Craft & Sub-Host It",
    description:
      "We build your event website as a fast, dedicated component and host it on your clean personal URL: yourinvitationlink.com/your-name.",
  },
  {
    number: "03",
    title: "Share & Collect RSVPs",
    description:
      "Send one effortless link on WhatsApp, Instagram, or email. Guests explore schedules, maps, dress codes, and RSVP in seconds.",
  },
];

const FEATURES = [
  {
    title: "Personal Custom Slug",
    description:
      "Every client receives a dedicated, easy-to-remember link like /ananya-rahul ready to share anywhere.",
    icon: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  },
  {
    title: "Multi-Event Itineraries",
    description:
      "Beautiful timelines for Mehendi, Sangeet, Ceremony, Reception, or multi-day destination weekends.",
    icon: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  },
  {
    title: "Instant Guest RSVP",
    description:
      "Mobile-first RSVP forms and blessings walls tailored to collect guest counts, wishes, and meal notes.",
    icon: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
  },
  {
    title: "Tailored Typography & Colors",
    description:
      "Each client website is isolated in its own component — zero cookie-cutter restrictions on your story.",
    icon: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  },
  {
    title: "Venue Maps & Dress Codes",
    description:
      "Help out-of-town guests arrive effortlessly with clear venue pins, directions, and attire guides.",
    icon: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  },
  {
    title: "Lightning-Fast Hosting",
    description:
      "Optimized for instant loading on 4G mobile networks so every guest enjoys a silky-smooth opening.",
    icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  },
];

const OCCASIONS = [
  "Weddings",
  "Engagements",
  "Save the Dates",
  "Baby Showers",
  "Naming Ceremonies",
  "Milestone Birthdays",
  "Anniversaries",
  "Housewarmings",
  "Corporate Galas",
];

export default function FeaturesAndProcess() {
  return (
    <>
      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-[#E6DDD0] bg-[#F3EDE4]/70"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#937240] uppercase">
              Simple Process
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-medium text-[#1F1B18] sm:text-5xl">
              From vision to live link in three effortless steps.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-3xl border border-[#E2D6C5] bg-[#FAF7F2] p-8 shadow-xs"
              >
                <span className="font-serif-display text-5xl font-medium text-[#C5AB82]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif-display text-2xl font-medium text-[#1F1B18]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B6258]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#937240] uppercase">
            Thoughtfully Crafted
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-medium text-[#1F1B18] sm:text-5xl">
            Everything your guests need, beautifully organized.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-[#E6DDD0] bg-white p-7 transition-colors hover:border-[#B08D57]/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3EDE4] text-[#937240]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={feature.icon} />
                </svg>
              </div>
              <h3 className="mt-5 font-serif-display text-2xl font-medium text-[#1F1B18]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6258]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Occasions ribbon */}
        <div className="mt-16 rounded-3xl border border-[#E6DDD0] bg-[#F3EDE4]/55 px-6 py-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#7D6545] uppercase">
            Crafted for every milestone
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {OCCASIONS.map((occasion) => (
              <span
                key={occasion}
                className="rounded-full border border-[#DDD1C0] bg-white px-4 py-1.5 text-xs font-medium text-[#4F473F]"
              >
                {occasion}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
