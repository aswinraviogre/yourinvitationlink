import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yourinvitationlink.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "YourInvitationLink — Bespoke Digital Invitations & Event Websites",
  description:
    "Create and host unforgettable digital invitation websites on your own custom link. Designed for weddings, engagements, baby showers, birthdays, and milestone celebrations.",
  openGraph: {
    type: "website",
    siteName: "YourInvitationLink",
    title: "YourInvitationLink — Bespoke Digital Invitations",
    description:
      "Beautiful digital invitation websites for weddings, engagements, baby showers, and milestone celebrations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YourInvitationLink — Bespoke Digital Invitations",
    description:
      "Beautiful digital invitation websites for weddings, engagements, baby showers, and milestone celebrations.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF7F2] font-sans text-[#1F1B18] selection:bg-[#B08D57]/20 selection:text-[#1F1B18]">
        {children}
      </body>
    </html>
  );
}
