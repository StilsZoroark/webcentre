// =============================================================================
// SERVICES & CONTRACT MANUFACTURING CONTROLLER (Server Component)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your Services Controller:
//
//   @Controller
//   @RequestMapping("/services")
//   public class ServiceCatalogController {
//       @GetMapping
//       public String getServices(Model model) {
//           List<OfferingDetail> services = offeringService.findAllServices();
//           model.addAttribute("services", services);
//           return "services/index";
//       }
//   }
//
// In Next.js App Router:
//   - A Server Component pre-rendered at build time.
//   - Renders contract manufacturing, CNC job-work, surface anodizing, and die
//     tooling capabilities without requiring client-side JavaScript execution.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { offeringsData } from "@/data/offeringsData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Scrap Procurement & Import Portal | Zorba, Aluminium, Stainless & Copper Scrap",
  description:
    "Metalloys Recycling Limited (MRL) is a major direct importer of secondary raw materials from Europe, USA, and Far East. Verified LC payment terms, fast customs clearance at Nhava Sheva (JNPT).",
};

export default function ServicesPage() {
  const serviceKeys = siteConfig.offerings.secondary?.categories.map((c) => c.slug) ?? [];
  const services = serviceKeys
    .map((key) => offeringsData[key])
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="py-12 lg:py-16">
      <Container>
        {/* ---- 1. HERO HEADER ---- */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Raw Material Procurement Portal
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Secondary Metal Scrap Import & Processing Desk
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
            MRL purchases, imports, and processes continuous container volumes of non-ferrous and stainless steel
            scrap from global dismantling yards, shredder operators, and metal merchants across Europe, North America,
            and the Middle East.
          </p>

          {/* Capabilities Snapshot */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-foreground/70">
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> 100% Confirmed Irrevocable LC at Sight Terms
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> Direct Port Handling at Nhava Sheva (JNPT)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> Basel Convention & PSIC Compliant Inward Desk
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> Rapid Container CFS Destuffing (48 Hours)
            </div>
          </div>
        </div>

        {/* ---- 2. SCRAP CATEGORY CARDS ---- */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service) => (
            <Card
              key={service.slug}
              hover
              className="flex flex-col justify-between border-foreground/10 bg-surface p-6 sm:p-8 transition-shadow"
            >
              <div>
                {/* Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {service.category}
                  </span>
                  {service.badge && (
                    <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary-dark">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors">
                  <Link href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>
                </h3>

                {/* Summary */}
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  {service.summary}
                </p>

                {/* Technical Highlights Table */}
                <div className="mt-6 border-t border-foreground/10 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/60 mb-2">
                    Procurement Specifications & Yields:
                  </h4>
                  <dl className="space-y-2 text-xs">
                    {service.specifications.slice(0, 3).map((spec) => (
                      <div key={spec.parameter} className="flex justify-between gap-2">
                        <dt className="text-foreground/50">{spec.parameter}:</dt>
                        <dd className="font-semibold text-foreground text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 border-t border-foreground/10 pt-4 flex flex-col gap-2">
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  View Full Scrap Specifications &rarr;
                </Link>
                <Button
                  href={`/quote?product=${encodeURIComponent(service.title)}`}
                  variant="primary"
                  size="sm"
                  className="w-full mt-1"
                >
                  Submit Scrap Offer / Consignment
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* ---- 3. PORT & LOGISTICS ADVANTAGE ---- */}
        <div className="mt-20 rounded-2xl border border-foreground/10 bg-surface p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Ocean Port Logistics
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Strategically Located 55 km from Nhava Sheva (JNPT)
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                Our primary processing yard in <strong>Saravali MIDC, Kalyan-Bhiwandi</strong> provides seamless
                highway connectivity to India&apos;s premier container hub, <strong>Jawaharlal Nehru Port (JNPT)</strong>.
                This eliminates demurrage risk and guarantees rapid container turnaround.
              </p>

              <ul className="mt-4 space-y-2 text-xs text-foreground/80">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Pre-Shipment Inspection Certificate (PSIC) clearance protocol
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Container freight station (CFS) destuffing within 48 hours of vessel discharge
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Weighment verification on calibrated electronic weighbridges
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-primary">Have Scrap Containers to Offer?</h3>
              <p className="text-xs leading-relaxed text-foreground/75">
                International scrap aggregators, automotive shredders, and scrap brokers: send us your packing list,
                assay estimates, and target CIF Nhava Sheva pricing for immediate review.
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <Button href="/quote" variant="primary" size="sm">
                  Submit Scrap Consignment
                </Button>
                <Button href="/infrastructure" variant="outline" size="sm">
                  View Processing Yard
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
