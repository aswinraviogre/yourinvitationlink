import { ImageResponse } from "next/og";
import {
  getAllClientMetadataSlugs,
  getClientMetadata,
} from "@/components/clients/metadata";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return getAllClientMetadataSlugs().map((slug) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getClientMetadata(slug);

  const bg = site?.preview.background ?? "#3b0d0e";
  const fg = site?.preview.foreground ?? "#f4e4ae";
  const accent = site?.preview.accent ?? "#d9ac45";
  const border = site?.preview.border ?? "rgba(217, 172, 69, 0.5)";
  const hosts = site?.hosts ?? "Wedding Celebration";
  const category = site?.category ?? "Wedding";
  const monogram = site?.monogram ?? "♡";
  const date = site?.date ?? "";
  const location = site?.location ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: bg,
          color: fg,
          position: "relative",
          padding: "48px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer decorative border */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: `2px solid ${border}`,
            borderRadius: 24,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 40,
            right: 40,
            bottom: 40,
            border: `1px solid ${border}`,
            borderRadius: 18,
            display: "flex",
            opacity: 0.65,
          }}
        />

        {/* Label */}
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: accent,
            display: "flex",
            marginBottom: 24,
          }}
        >
          {category} Invitation
        </div>

        {/* Monogram crest */}
        <div
          style={{
            width: 104,
            height: 104,
            borderRadius: 9999,
            border: `2px solid ${accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            color: accent,
            marginBottom: 28,
          }}
        >
          {monogram}
        </div>

        {/* Bride & Groom / Hosts */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            textAlign: "center",
            lineHeight: 1.15,
            display: "flex",
            color: fg,
            maxWidth: 980,
          }}
        >
          {hosts}
        </div>

        {/* Divider */}
        <div
          style={{
            width: 180,
            height: 2,
            backgroundColor: accent,
            marginTop: 28,
            marginBottom: 24,
            opacity: 0.8,
            display: "flex",
          }}
        />

        {/* Date & Venue */}
        <div
          style={{
            fontSize: 28,
            color: fg,
            opacity: 0.9,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span>{date}</span>
          <span style={{ color: accent }}>•</span>
          <span>{location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
