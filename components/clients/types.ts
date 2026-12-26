import type { ComponentType } from "react";

export type EventCategory =
  | "Wedding"
  | "Engagement"
  | "Baby Shower"
  | "Birthday"
  | "Anniversary"
  | "Corporate Gala";

export interface ClientSiteConfig {
  /** URL slug — hosted at `/<slug>` (e.g. `yourinvitationlink.com/ananya-rahul`) */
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
  /** Preview styling tokens used on the landing page showcase card */
  preview: {
    background: string;
    foreground: string;
    accent: string;
    border: string;
    label: string;
  };
  /** Whether to feature this client on the main landing page */
  featured?: boolean;
  /** Optional custom Open Graph preview image URL (defaults to auto-generated card) */
  ogImage?: string;
  /** The React component that renders this client's full sub-hosted website */
  Component: ComponentType;
}
