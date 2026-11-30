// =============================================================================
// HOMEPAGE — The "/" route
// =============================================================================
// This is a SERVER Component (no "use client" = server by default).
//
// For now, we're building the HERO SECTION — the first thing visitors see.
// A good hero for an exporter needs:
//   1. Clear headline (what you make)
//   2. Trust signals (certifications, years in business)
//   3. Two CTAs: primary (Get Quote) and secondary (View Products)
//   4. Stats (countries exported to, products made, etc.)
//
// We'll add more sections (Why Choose Us, Products Preview, etc.) in Phase 3.
// =============================================================================

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HeroBackgroundEffect } from "@/components/ui/HeroBackgroundEffect";
import { OfferingsGrid } from "@/components/sections/OfferingsGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { siteConfig } from "@/lib/siteConfig";

export default function Home() {
  const yearsInBusiness = siteConfig.yearsOfExperience ?? 25;

  const hero = siteConfig.hero ?? {
    badge: `Est. ${siteConfig.foundedYear} | ${siteConfig.certifications[0]?.name ?? "ISO Certified"}`,
    headlinePrefix: "Pioneering",
    headlineHighlight: "Advanced Manufacturing",
    headlineSuffix: "& Industrial Supply",
    subheadline: `High-precision engineering and certified manufacturing solutions delivered with ${yearsInBusiness}+ years of unblemished trust.`,
    primaryCtaText: "Request a Quote",
    primaryCtaHref: "/quote",
    secondaryCtaText: "Our Capabilities",
    secondaryCtaHref: siteConfig.offerings.mode === "services" ? "/services" : "/products",
    stats: [
      { target: yearsInBusiness, suffix: "+", label: "Years Heritage" },
      { target: 50, suffix: "+", label: "Export Markets" },
      { target: 99, suffix: ".4%", label: "On-Time Dispatch" },
      { target: 100, suffix: "%", label: "Quality Verified" },
    ],
  };

  const heroStats = hero.stats && hero.stats.length > 0 ? hero.stats : [
    { target: yearsInBusiness, suffix: "+", label: "Years Heritage" },
    { target: 50, suffix: "+", label: "Export Markets" },
    { target: 99, suffix: ".4%", label: "On-Time Dispatch" },
    { target: 100, suffix: "%", label: "Quality Verified" },
  ];

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[var(--hero-glow-edge)] pt-20 sm:pt-28 lg:pt-36 pb-28 sm:pb-36 lg:pb-44">
        {/* Dynamic Bloom & Atmospheric Effect */}
        <HeroBackgroundEffect />

        <Container className="relative">
          {/* "relative" so content sits above the decorative background */}
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge / Tagline chip */}
            <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-white/90">
              <span className="font-bold uppercase tracking-wider text-white">
                {siteConfig.companyName}
              </span>
              <span className="text-white/40">•</span>
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                {hero.badge ?? `Est. ${siteConfig.foundedYear} | ${siteConfig.certifications[0]?.name ?? "ISO Certified"}`}
              </span>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headlinePrefix && <>{hero.headlinePrefix}{" "}</>}
              <span className="text-black">{hero.headlineHighlight}</span>{" "}
              {hero.headlineSuffix}
            </h1>

            {/* SUBHEADLINE */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {hero.subheadline}
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={hero.primaryCtaHref ?? "/quote"} variant="hero-primary" size="lg">
                {hero.primaryCtaText ?? "Request a Quote"}
              </Button>
              <Button
                href={hero.secondaryCtaHref ?? (siteConfig.offerings.mode === "services" ? "/services" : "/products")}
                variant="hero-secondary"
                size="lg"
              >
                {hero.secondaryCtaText ?? "Our Capabilities"}
              </Button>
            </div>

            {/* TRUST STATS — Dynamic Metrics Engine */}
            <div className="mx-auto mt-16 grid max-w-xl grid-cols-2 gap-8 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white sm:text-3xl tabular-nums tracking-tight">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      durationMs={1800}
                    />
                  </div>
                  <div className="mt-1 text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CERTIFICATIONS TRUST ROW (Transparent & seamlessly integrated into hero) */}
            <div className="mx-auto mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-8 border-t border-white/15 text-xs sm:text-sm text-white/80">
              {siteConfig.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center gap-2 font-medium"
                >
                  <svg className="h-4 w-4 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          OFFERINGS GRID (Products or Services)
          ════════════════════════════════════════════════════════════════════ */}
      <OfferingsGrid />

      {/* ════════════════════════════════════════════════════════════════════
          WHY CHOOSE US / FACTORY CREDENTIALS
          ════════════════════════════════════════════════════════════════════ */}
      <WhyChooseUs />
    </>
  );
}
