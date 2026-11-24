// =============================================================================
// OFFERINGS GRID SECTION — Showcases Products or Services dynamically
// =============================================================================
// In Java terms: Think of this as a polymorphic View component.
// It inspects the `siteConfig.offerings` strategy object and renders either:
//   - A Product Catalog Grid (Extrusions, Castings, Fabrications)
//   - A Services & Capabilities Grid (CNC Machining, Anodizing, Tooling)
//   - Or both, if mode === "both"
//
// ZERO hardcoded labels: Titles, slugs, badges, and links adapt automatically.
// =============================================================================

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { siteConfig } from "@/lib/siteConfig";
import type { OfferingSectionConfig } from "@/types/site";

// Sub-component: A single category card
function OfferingCard({
  category,
  basePath,
  index,
}: {
  category: { title: string; slug: string; description?: string; imageUrl?: string };
  basePath: string;
  index: number;
}) {
  const destinationUrl = `${basePath}/${category.slug}`;

  return (
    <Card hover className="group">
      <div>
        {/* Top visual graphic with real photography or metallic blueprint fallback */}
        <div className="relative mb-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary-light via-primary/5 to-foreground/5 border border-foreground/10">
          {category.imageUrl ? (
            <Image
              src={category.imageUrl}
              alt={category.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          ) : (
            <>
              {/* Subtle industrial blueprint grid background */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                  backgroundSize: "16px 16px",
                }}
              />

              {/* Technical blueprint icon */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-background/80 shadow-sm border border-foreground/10 group-hover:scale-110 group-hover:border-primary/40 transition-all duration-300">
                <svg
                  className="h-7 w-7 text-primary group-hover:text-secondary transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
            </>
          )}

          {/* Category Number badge (01, 02, 03, etc.) */}
          <span className="absolute right-3 top-3 z-10 rounded-md bg-black/60 backdrop-blur-sm px-2 py-0.5 font-mono text-xs font-semibold text-white shadow-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Card Title */}
        <CardTitle>{category.title}</CardTitle>

        {/* Card Description */}
        {category.description && (
          <CardDescription className="line-clamp-3">
            {category.description}
          </CardDescription>
        )}
      </div>

      {/* Card Footer Link with animated right arrow */}
      <CardFooter>
        <Link
          href={destinationUrl}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-secondary"
        >
          <span>Explore Specifications</span>
          <svg
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </CardFooter>
    </Card>
  );
}

// Sub-component: Section block for an offering group
function OfferingSectionBlock({
  offering,
  isSecondary = false,
}: {
  offering: OfferingSectionConfig;
  isSecondary?: boolean;
}) {
  const isServicesMode = siteConfig.offerings.mode === "services";

  const badgeText =
    offering.badge ??
    (isSecondary
      ? "Scrap Procurement & Processing"
      : isServicesMode
      ? "Contract Manufacturing"
      : "Alloy & Ingot Supply");

  const headlineText =
    offering.headline ??
    (isSecondary
      ? "Global Metal Scrap Procurement & Inward Sourcing"
      : isServicesMode
      ? "Precision Engineering & Job-Work Capabilities"
      : `Engineered ${offering.label} for Global Export`);

  const subtitleText =
    offering.description ??
    (isSecondary
      ? "Direct containerized procurement of segregated ISRI-grade non-ferrous scrap from international recyclers and yards, processed at our 50,000+ sq.ft Saravali facility."
      : isServicesMode
      ? "From custom CNC machining to surface treatment — delivering tolerances and finishes compliant with international standards."
      : "High-purity secondary non-ferrous alloys and remelted ingots manufactured with certified OES optical emission spectrometer verification.");

  return (
    <div className="py-8">
      {/* Section Header */}
      <div className="mx-auto max-w-3xl text-center">
        {/* Category Pill Badge */}
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="h-2 w-2 rounded-full bg-secondary" />
          {badgeText}
        </div>

        {/* Main Section Headline */}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {headlineText}
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
          {subtitleText}
        </p>
      </div>

      {/* Responsive Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {offering.categories.map((category, index) => (
          <OfferingCard
            key={category.slug}
            category={category}
            basePath={offering.basePath}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export function OfferingsGrid() {
  const { offerings } = siteConfig;

  return (
    <section id="offerings" className="py-20 lg:py-28">
      <Container>
        {/* Render Primary Offering */}
        <OfferingSectionBlock offering={offerings.primary} />

        {/* If hybrid mode ("both"), also render secondary section */}
        {offerings.mode === "both" && offerings.secondary && (
          <div className="mt-16 border-t border-foreground/10 pt-12">
            <OfferingSectionBlock offering={offerings.secondary} isSecondary />
          </div>
        )}
      </Container>
    </section>
  );
}
