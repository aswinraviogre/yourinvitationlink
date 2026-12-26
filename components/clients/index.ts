import AnanyaRahulWedding from "./ananya-rahul";
import BabyAaravShower from "./baby-aarav";
import MayaEthanEngagement from "./maya-ethan";
import UthpalaRohitWedding from "./uthpala-rohit";
import type { ClientSiteConfig } from "./types";

/**
 * Central Registry of All Sub-Hosted Client Invitation Websites.
 *
 * To add a new client website:
 * 1. Create `components/clients/<slug>/index.tsx`
 * 2. Import it above and add an entry to `CLIENT_SITES` below.
 * 3. It will automatically be live at `/<slug>`!
 */
export const CLIENT_SITES: ClientSiteConfig[] = [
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
    Component: UthpalaRohitWedding,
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
    Component: AnanyaRahulWedding,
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
    Component: MayaEthanEngagement,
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
    Component: BabyAaravShower,
  },
];

export function getClientSite(slug: string): ClientSiteConfig | undefined {
  return CLIENT_SITES.find((site) => site.slug === slug);
}

export function getFeaturedClientSites(): ClientSiteConfig[] {
  return CLIENT_SITES.filter((site) => site.featured !== false);
}

export function getAllClientSlugs(): string[] {
  return CLIENT_SITES.map((site) => site.slug);
}
