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

  return {
    title: site.title,
    description: site.description,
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
