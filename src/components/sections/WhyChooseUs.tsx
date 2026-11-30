// =============================================================================
// WHY CHOOSE US / FACTORY CREDENTIALS SECTION
// =============================================================================
// In Java terms: This component displays the verified "Trust Strategy".
// It iterates over `siteConfig.trustPillars` and renders each capability
// inside our reusable `<Card>` primitive.
//
// Designed to answer the 3 biggest fears of foreign procurement managers:
// 1. Quality & Chemical Purity (Spectrometer / MTC)
// 2. Volume Capacity (15,000 MT / 50k sq.ft plant)
// 3. Ocean Shipping Transit (ISPM-15 wooden crates & VCI anti-rust wrap)
// =============================================================================

import { Container } from "@/components/ui/Container";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { siteConfig } from "@/lib/siteConfig";
import type { TrustPillar } from "@/types/site";

// Helper: Technical SVG icon selector based on pillar type
function PillarIcon({ type }: { type: TrustPillar["icon"] }) {
  const iconClasses = "h-6 w-6 text-primary group-hover:text-secondary transition-colors";

  switch (type) {
    case "quality":
      return (
        // Microscope / Inspection icon
        <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
    case "infrastructure":
      return (
        // Industrial Factory / Manufacturing plant icon
        <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      );
    case "packaging":
      return (
        // Seaworthy Cargo / Shipping Container icon
        <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      );
    case "standards":
      return (
        // Caliper / Engineering Tolerances icon
        <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
          />
        </svg>
      );
  }
}

export function WhyChooseUs() {
  const { trustPillars, whyChooseUs } = siteConfig;
  const badge = whyChooseUs?.badge ?? "Reliable Manufacturing & Supply Partner";
  const headline = whyChooseUs?.headline ?? "Why Industrial Procurement Teams Choose Us";
  const description =
    whyChooseUs?.description ??
    "Eliminating supply-chain risk with certified quality standards, state-of-the-art infrastructure, and on-time global logistics.";

  return (
    <section className="border-t border-foreground/10 bg-foreground/[0.015] py-20 lg:py-28">
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            {badge}
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {headline}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            {description}
          </p>
        </div>

        {/* 4-Column Grid utilizing our reusable <Card> component */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((pillar) => (
            <Card key={pillar.title} hover className="justify-between">
              <div>
                {/* Header row with Icon and Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/10">
                    <PillarIcon type={pillar.icon} />
                  </div>
                  {pillar.badge && (
                    <span className="rounded-md bg-foreground/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                      {pillar.badge}
                    </span>
                  )}
                </div>

                {/* Highlight metric (e.g. "100% Spectrometer Tested") */}
                <div className="mt-6 text-sm font-bold text-secondary">
                  {pillar.highlight}
                </div>

                {/* Title */}
                <CardTitle className="mt-1 text-lg">
                  {pillar.title}
                </CardTitle>

                {/* Description */}
                <CardDescription className="mt-3 text-xs leading-relaxed">
                  {pillar.description}
                </CardDescription>
              </div>

              {/* Bottom micro-assurance badge */}
              <div className="mt-6 border-t border-foreground/5 pt-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground/50">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Verified Compliance
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Proximity / Port Logistics Strip */}
        <div className="mt-12 rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              Strategic Port Proximity — 55 km to Nhava Sheva (JNPT)
            </h3>
            <p className="mt-1 text-sm text-foreground/60">
              Our Saravali MIDC processing yard offers direct 55 km corridor transit to Jawaharlal Nehru Port (JNPT),
              enabling rapid container destuffing and ocean shipping to Europe, USA, and the Middle East.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:shrink-0">
            <a
              href="/quote?inquiry=audit"
              className="inline-flex items-center justify-center rounded-lg border border-primary/30 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              Request Yard Audit / Sample
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
