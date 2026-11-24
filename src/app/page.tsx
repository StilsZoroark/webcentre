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
import { OfferingsGrid } from "@/components/sections/OfferingsGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { siteConfig } from "@/lib/siteConfig";

export default function Home() {
  const yearsInBusiness = siteConfig.yearsOfExperience ?? 25;

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary py-20 sm:py-28 lg:py-36">
        {/* 
          GRADIENT BACKGROUND:
          bg-gradient-to-br     → gradient goes from top-left to bottom-right
          from-primary          → starts with primary color
          via-primary-dark      → passes through darker shade in the middle
          to-primary            → ends with primary color
          
          py-20                 → vertical padding: 5rem (80px) on mobile
          sm:py-28              → 7rem on tablet
          lg:py-36              → 9rem on desktop
        */}

        {/* Decorative background pattern — subtle geometric shapes */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/20" />
          <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-white/10" />
        </div>

        <Container className="relative">
          {/* "relative" so content sits above the decorative circles (which are absolute) */}
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge / Tagline chip */}
            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white/90">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              ISO 9001:2015 Certified Secondary Non-Ferrous Recycler
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Pioneering{" "}
              <span className="text-black">Circular Metallurgy</span>{" "}
              & Secondary Alloys
            </h1>

            {/* SUBHEADLINE */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              From continuous cast copper wire bars to precision brass, zinc ZAMAK, and ADC12 aluminium ingots — we deliver
              certified secondary non-ferrous raw materials with {yearsInBusiness}+ years of unblemished trust from Mumbai, India.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/quote"
                size="lg"
                className="bg-neutral-950 text-white border border-white/20 shadow-xl shadow-black/40 hover:bg-black hover:border-white/35 hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md transition-all duration-150"
              >
                Request a Quote
              </Button>
              <Button
                href="/services"
                size="lg"
                className="bg-neutral-950/80 text-white border border-white/25 shadow-xl shadow-black/30 hover:bg-neutral-950 hover:border-white/40 hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md transition-all duration-150"
              >
                Our Capabilities
              </Button>
            </div>

            {/* TRUST STATS — Numbers that build credibility */}
            <div className="mx-auto mt-16 grid max-w-xl grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                { target: yearsInBusiness, suffix: "+", label: "Years Heritage" },
                { target: 30000, suffix: " MT", label: "Annual Output" },
                { target: 50000, suffix: "+", label: "Sq.Ft Yard Area" },
                { target: 55, suffix: " km", label: "To JNPT Port" },
              ].map((stat) => (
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
            {/*
              The stats array ↑ is a common React pattern:
              Define data as an array of objects, then .map() to render each one.
              
              Java equivalent:
              List<Stat> stats = List.of(new Stat("25+", "Years"), ...);
              stats.forEach(stat -> renderStat(stat));
            */}
          </div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          CERTIFICATIONS BAR — Quick trust strip below hero
          ════════════════════════════════════════════════════════════════════ */}
      <section className="border-b border-foreground/10 bg-primary-light py-6">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {siteConfig.certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-2 text-sm font-medium text-foreground/70"
              >
                {/* Checkmark icon */}
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {cert.name}
              </div>
            ))}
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
