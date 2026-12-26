import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllClientSlugs, getClientSite } from "@/components/clients";

export function generateStaticParams() {
  return getAllClientSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const site = getClientSite(slug);

  if (!site) {
    return {
      title: "Invitation Not Found — YourInvitationLink",
    };
  }

  const shareImage = site.ogImage || `/${site.slug}/opengraph-image`;
  const shareTitle = `${site.hosts} — ${site.category} Invitation`;
  const shareDescription = `${site.date} · ${site.location} — ${site.description}`;

  return {
    title: site.title,
    description: shareDescription,
    openGraph: {
      type: "website",
      url: `/${site.slug}`,
      siteName: `${site.hosts} — ${site.category} Invitation`,
      title: shareTitle,
      description: shareDescription,
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: `${site.hosts} ${site.category} Invitation`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
  };
}

export default async function ClientInvitationPage({
  params,
}: PageProps<"/[slug]">) {
  const { slug } = await params;
  const site = getClientSite(slug);

  if (!site) {
    notFound();
  }

  const ClientComponent = site.Component;
  return <ClientComponent />;
}
