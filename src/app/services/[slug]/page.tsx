// =============================================================================
// DYNAMIC ROUTE CONTROLLER: /services/[slug]
// =============================================================================
// Reuses the exact same OfferingDetailView view component, but configures
// breadcrumbs and metadata under the "/services" namespace.
// =============================================================================

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOfferingBySlug, getAllOfferingSlugs } from "@/data/offeringsData";
import { OfferingDetailView } from "@/components/sections/OfferingDetailView";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllOfferingSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getOfferingBySlug(slug);

  if (!item) {
    return { title: "Service Not Found" };
  }

  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getOfferingBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <OfferingDetailView
      item={item}
      parentPath="/services"
      parentLabel="Services"
    />
  );
}
