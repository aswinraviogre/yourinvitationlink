import type { EventCategory } from "./types";

export interface ClientMetadata {
  /** URL slug — hosted at `/<slug>` */
  slug: string;
  /** Display title shown on the showcase card and HTML `<title>` */
  title: string;
  /** Short subtitle / couple or host name */
  hosts: string;
  /** Occasion category */
  category: EventCategory;
  /** Human-readable date string */
  date: string;
  /** City / Venue summary */
  location: string;
  /** Short editorial description for metadata and showcase */
  description: string;
  /** Monogram letters for miniature preview crest */
  monogram: string;
  /** Preview styling tokens used on the landing page showcase card and OG image */
  preview: {
    background: string;
    foreground: string;
    accent: string;
    border: string;
    label: string;
  };
  /** Whether to feature this client on the main landing page */
  featured?: boolean;
  /** Optional custom Open Graph preview image URL */
  ogImage?: string;
}

/**
 * Pure data-only metadata registry (zero React/CSS imports).
 * Safe to import from metadata routes such as `app/[slug]/opengraph-image.tsx`.
 */
export const CLIENT_METADATA: ClientMetadata[] = [
  {
    slug: "uthpala-rohit",
    title: "Uthpala & Naga Sai Krishna Rohit — Wedding Invitation",
    hosts: "Uthpala & Rohit",
    category: "Wedding",
    date: "February 12, 2027",
    location: "RSN Convention Hall, Nellore",
    description:
      "You are warmly invited to the wedding of Chi. Sow. Uthpala & Chi. Naga Sai Krishna Rohit on Friday, 12th February 2027 at RSN Convention Hall, Nellore.",
    monogram: "U & R",
    featured: true,
    preview: {
      background: "#3b0d0e",
      foreground: "#f4e4ae",
      accent: "#d9ac45",
      border: "rgba(217, 172, 69, 0.45)",
      label: "Traditional Bilingual",
    },
  },
  {
    slug: "ananya-rahul",
    title: "Ananya & Rahul — Royal Wedding Invitation",
    hosts: "Ananya & Rahul",
    category: "Wedding",
    date: "November 19–21, 2027",
    location: "Udaipur, Rajasthan",
    description:
      "A three-day heritage lakefront wedding celebration featuring itinerary, dress codes, and instant RSVP.",
    monogram: "A & R",
    featured: true,
    preview: {
      background: "#1A1512",
      foreground: "#FAF4EA",
      accent: "#C9A36B",
      border: "rgba(201, 163, 107, 0.35)",
      label: "Royal Heritage",
    },
  },
  {
    slug: "maya-ethan",
    title: "Maya & Ethan — Garden Engagement Soirée",
    hosts: "Maya & Ethan",
    category: "Engagement",
    date: "April 18, 2027",
    location: "Glasshouse Lawn",
    description:
      "An airy botanical garden engagement invitation with crisp editorial typography and one-tap RSVP.",
    monogram: "M & E",
    featured: true,
    preview: {
      background: "#EEF2EC",
      foreground: "#1F2C22",
      accent: "#3F5744",
      border: "rgba(63, 87, 68, 0.25)",
      label: "Botanical Minimal",
    },
  },
  {
    slug: "baby-aarav",
    title: "Baby Aarav — Baby Shower & Blessings",
    hosts: "Priya & Vikram",
    category: "Baby Shower",
    date: "June 6, 2027",
    location: "Indiranagar, Bengaluru",
    description:
      "A warm heirloom baby shower microsite complete with event details and an interactive guest wishes wall.",
    monogram: "B · A",
    featured: true,
    preview: {
      background: "#FCF4EC",
      foreground: "#3A2820",
      accent: "#B86E50",
      border: "rgba(184, 110, 80, 0.28)",
      label: "Warm Heirloom",
    },
  },
];

export function getClientMetadata(slug: string): ClientMetadata | undefined {
  return CLIENT_METADATA.find((site) => site.slug === slug);
}

export function getAllClientMetadataSlugs(): string[] {
  return CLIENT_METADATA.map((site) => site.slug);
}
