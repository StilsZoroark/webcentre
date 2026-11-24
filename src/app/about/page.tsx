// =============================================================================
// ABOUT US PAGE (/about)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your AboutController:
// It binds the company narrative, timeline DTOs, and leadership models
// to the Thymeleaf/JSP view template.
//
// In Next.js:
// Uses our `ScrollReveal` client primitive for GPU-accelerated scroll animations,
// while keeping the page as a high-performance static Server Component.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { aboutData } from "@/data/aboutData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Our Manufacturing & Export Heritage",
  description:
    "Learn about our 25+ year journey from a single press in Rajkot to a 50,000 sq.ft export house supplying aluminium extrusions to 30+ countries worldwide.",
};

export default function AboutPage() {
  const { milestones, leadership, values, markets } = aboutData;
  const years = siteConfig.yearsOfExperience ?? 25;

  return (
    <div className="py-12 lg:py-20 overflow-x-hidden">
      <Container>
        {/* ---- 1. HERO STORY SECTION ---- */}
        <ScrollReveal direction="up">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              Our Manufacturing Heritage
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Precision Engineering Rooted in {years}+ Years of Excellence
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-foreground/75">
              Founded in the industrial heartland of Rajkot, Gujarat, {siteConfig.companyName} has grown
              from a regional extrusion workshop into an internationally recognized manufacturer-exporter.
              Today, our certified aluminium profiles and components power global infrastructure across 30+ countries.
            </p>
          </div>
        </ScrollReveal>

        {/* ---- 2. INTERACTIVE TIMELINE (Alternating Scroll Reveal) ---- */}
        <div className="mt-28">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Milestones of Growth
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                The Journey of Continuous Innovation
              </h2>
              <p className="mt-3 text-sm text-foreground/60">
                Key milestones that shaped our engineering capabilities, plant scale, and global footprint.
              </p>
            </div>
          </ScrollReveal>

          {/* Timeline Center Line */}
          <div className="relative mt-16">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-foreground/10 md:left-1/2 md:-translate-x-1/2" />

            <div className="flex flex-col gap-12">
              {milestones.map((milestone, index) => {
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={milestone.year}
                    className="relative flex flex-col md:flex-row items-start md:items-center"
                  >
                    {/* Center Year Badge / Anchor Dot */}
                    <div className="absolute left-4 -translate-x-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary bg-background shadow-md md:left-1/2">
                      <div className="h-2.5 w-2.5 rounded-full bg-secondary" />
                    </div>

                    {/* Timeline Card with Slide-in animation */}
                    <div
                      className={`w-full pl-12 md:pl-0 md:w-1/2 ${
                        isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
                      }`}
                    >
                      <ScrollReveal
                        direction={isEven ? "right" : "left"}
                        delayMs={index * 100}
                      >
                        <Card hover className="p-6">
                          <div className={`flex items-center gap-2 ${isEven ? "md:justify-end" : ""}`}>
                            <span className="font-mono text-sm font-bold text-primary">
                              {milestone.year}
                            </span>
                            <span className="rounded bg-secondary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-dark dark:text-secondary">
                              {milestone.badge}
                            </span>
                          </div>

                          <CardTitle className="mt-2 text-lg">
                            {milestone.title}
                          </CardTitle>

                          <CardDescription className="mt-2 text-xs leading-relaxed">
                            {milestone.description}
                          </CardDescription>
                        </Card>
                      </ScrollReveal>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---- 3. THE METALLURGICAL CREED (Core Values) ---- */}
        <div className="mt-32">
          <ScrollReveal direction="up">
            <div className="border-b border-foreground/10 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Uncompromising Standards
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Our Metallurgical & Operational Creed
              </h2>
              <p className="mt-1 text-sm text-foreground/60">
                The three foundational principles that eliminate quality risk for our international buyers.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((val, idx) => (
              <ScrollReveal key={val.title} direction="up" delayMs={idx * 150}>
                <Card hover className="p-6 h-full justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-secondary">
                      {val.highlight}
                    </span>
                    <CardTitle className="mt-2 text-lg">
                      {val.title}
                    </CardTitle>
                    <CardDescription className="mt-3 text-xs leading-relaxed">
                      {val.description}
                    </CardDescription>
                  </div>

                  <div className="mt-6 border-t border-foreground/5 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Contractual Guarantee
                    </span>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ---- 4. LEADERSHIP & EXECUTIVE GOVERNANCE ---- */}
        <div className="mt-32">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Executive Governance
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Engineering Leadership Behind the Metal
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {leadership.map((leader, idx) => (
              <ScrollReveal key={leader.name} direction="up" delayMs={idx * 150}>
                <Card className="p-8 bg-foreground/[0.015]">
                  <div className="flex flex-col gap-4">
                    {/* Quote mark */}
                    <svg className="h-8 w-8 text-primary/30" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>

                    <p className="text-sm italic leading-relaxed text-foreground/80">
                      &ldquo;{leader.statement}&rdquo;
                    </p>

                    <div className="mt-4 border-t border-foreground/10 pt-4">
                      <h4 className="text-base font-bold text-foreground">{leader.name}</h4>
                      <p className="text-xs font-semibold text-primary">{leader.role}</p>
                      <p className="mt-0.5 text-xs text-foreground/50">{leader.credentials}</p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ---- 5. GLOBAL CORRIDORS ---- */}
        <div className="mt-32">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Export Destinations
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Serving Critical Industrial Supply Chains Worldwide
              </h2>
              <p className="mt-3 text-sm text-foreground/70">
                Direct container bookings from Mundra & Nhava Sheva (JNPT) ports with full CIF / FOB handling.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {markets.map((market, idx) => (
              <ScrollReveal key={market.region} direction="up" delayMs={idx * 100}>
                <Card className="h-full p-6 border-foreground/10 bg-surface">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {market.region}
                  </span>
                  <h4 className="mt-2 text-base font-bold text-foreground">
                    {market.countries}
                  </h4>
                  <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                    <strong className="text-foreground/90">Key Sectors:</strong> {market.sectors}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ---- 6. PARTNERSHIP CALLOUT ---- */}
        <ScrollReveal direction="up">
          <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary via-primary-dark to-primary p-8 text-white sm:p-12">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-white/90">
                Global Footprint
              </span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Ready to Partner with an Established Indian Exporter?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                With export corridors established across Europe, North America, and the Middle East,
                we handle complete customs documentation, fumigated crating, and reliable port dispatches.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button
                  href="/quote"
                  size="md"
                  className="bg-neutral-950 text-white border border-white/20 shadow-xl shadow-black/40 hover:bg-black hover:border-white/35 hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md transition-all duration-150"
                >
                  Request an Export Quotation
                </Button>
                <Button
                  href="/infrastructure"
                  size="md"
                  className="bg-neutral-950/80 text-white border border-white/25 shadow-xl shadow-black/30 hover:bg-neutral-950 hover:border-white/40 hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md transition-all duration-150"
                >
                  View Plant Machinery &rarr;
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </div>
  );
}
