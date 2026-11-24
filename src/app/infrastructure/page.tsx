// =============================================================================
// INFRASTRUCTURE PAGE (/infrastructure)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your InfrastructureController:
//
//   @Controller
//   @RequestMapping("/infrastructure")
//   public class InfrastructureController {
//       @Autowired
//       private InfrastructureRepository repo;
//
//       @GetMapping
//       public String showInfrastructure(Model model) {
//           model.addAttribute("data", repo.getInfrastructureData());
//           return "infrastructure";
//       }
//   }
// =============================================================================

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { infrastructureData } from "@/data/infrastructureData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Processing Yard Infrastructure & Spectrometer Lab | Saravali MIDC, Kalyan",
  description:
    "Explore MRL's 50,000 sq.ft non-ferrous processing facility in Saravali MIDC, Kalyan. Equipped with 500T 3-way hydraulic balers, rotary shredders, and German OES spectrometer lab.",
};

export default function InfrastructurePage() {
  const { metrics, departments } = infrastructureData;

  return (
    <div className="py-12 lg:py-20">
      <Container>
        {/* ---- PAGE HEADER ---- */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Yard & Foundry Capabilities
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            State-of-the-Art Processing Yard & Testing Laboratory
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            Located in Saravali MIDC, Kalyan-Bhiwandi, {siteConfig.companyName} operates an integrated 50,000+ sq.ft
            scrap processing, baling, and secondary induction melting facility with direct access to Nhava Sheva (JNPT) port.
          </p>
        </div>

        {/* ---- PLANT SCALE METRICS GRID ---- */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label} className="p-6 bg-primary-light/30 border-primary/20">
              <div className="text-3xl font-extrabold text-primary sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-bold text-foreground">
                {metric.label}
              </div>
              {metric.subtext && (
                <div className="mt-1 text-xs text-foreground/60">
                  {metric.subtext}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* ---- MANUFACTURING DEPARTMENTS ---- */}
        <div className="mt-20 flex flex-col gap-20">
          {departments.map((dept, deptIndex) => (
            <section key={dept.id} id={dept.id}>
              {/* Department Header */}
              <div className="flex flex-col gap-2 border-b border-foreground/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary">
                    <span>0{deptIndex + 1}</span>
                    <span>•</span>
                    <span>{dept.badge}</span>
                  </div>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {dept.title}
                  </h2>
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/70 sm:text-base">
                {dept.summary}
              </p>

              {/* Machinery Cards Grid */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {dept.equipment.map((item) => (
                  <Card key={item.name} hover className="p-6 justify-between">
                    <div>
                      {/* Make / Origin badge */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {item.makeOrOrigin}
                        </span>
                        <span className="rounded bg-foreground/5 px-2 py-0.5 font-mono text-[11px] text-foreground/60">
                          Verified Asset
                        </span>
                      </div>

                      {/* Machine Name */}
                      <CardTitle className="mt-3 text-lg">
                        {item.name}
                      </CardTitle>

                      {/* Capacity highlight */}
                      <div className="mt-2 inline-block rounded-md bg-secondary/10 px-2.5 py-1 font-mono text-xs font-bold text-secondary-dark dark:text-secondary">
                        {item.capacityOrSpecs}
                      </div>

                      {/* Description */}
                      <CardDescription className="mt-3 text-xs leading-relaxed">
                        {item.description}
                      </CardDescription>
                    </div>

                    {/* Quality stamp footer */}
                    <div className="mt-6 border-t border-foreground/5 pt-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-foreground/50">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Integrated in Factory Quality Management System
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* ---- FACTORY AUDIT CALLOUT BOX ---- */}
        <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary via-primary-dark to-primary p-8 text-white sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
              International Procurement Protocol
            </span>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Schedule a Factory Audit (Physical or Live Virtual Tour)
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              We welcome foreign technical delegation visits. We provide complimentary airport transit
              from Rajkot (RAJ) or Ahmedabad (AMD) international airports, or can arrange a real-time 
              high-definition video walkthrough of our extrusion lines and testing laboratory.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                href="/contact"
                variant="secondary"
                size="md"
              >
                Arrange Factory Audit
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.contact.whatsapp?.replace(/\D/g, "") ?? ""}?text=${encodeURIComponent("Hello, I would like to schedule a virtual tour of your manufacturing facility.")}`}
                variant="outline"
                size="md"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Inquire on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
