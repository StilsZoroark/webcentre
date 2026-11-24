// =============================================================================
// CERTIFICATIONS PAGE (/certifications)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your CertificationsController:
//
//   @Controller
//   @RequestMapping("/certifications")
//   public class CertificationsController {
//       @Autowired
//       private CertificationsRepository repo;
//
//       @GetMapping
//       public String showCertifications(Model model) {
//           model.addAttribute("pillars", repo.getCompliancePillars());
//           model.addAttribute("records", repo.getCertifications());
//           return "certifications";
//       }
//   }
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { compliancePillars, certificationsData } from "@/data/certificationsData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Quality Certifications, ISO Accreditations & Standards Compliance",
  description:
    "Explore our accredited ISO 9001:2015, RoHS, REACH, ASTM B221, and EN 755 certifications. Download Mill Test Certificates (MTC 3.1) for export shipments.",
};

export default function CertificationsPage() {
  return (
    <div className="py-12 lg:py-20">
      <Container>
        {/* ---- PAGE HEADER ---- */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            International Quality Assurance
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Accreditations, Standards & Export Compliance
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            International trade demands rigorous compliance. Our manufacturing operations strictly adhere to
            global metallurgical, environmental, and dimensional standards certified by recognized audit agencies.
          </p>
        </div>

        {/* ---- CORE COMPLIANCE PILLARS GRID ---- */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {compliancePillars.map((pillar) => (
            <Card key={pillar.code} className="p-6 bg-primary-light/30 border-primary/20 justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-secondary">
                  {pillar.code}
                </span>
                <CardTitle className="mt-2 text-base">
                  {pillar.title}
                </CardTitle>
                <CardDescription className="mt-2 text-xs leading-relaxed">
                  {pillar.description}
                </CardDescription>
              </div>

              <div className="mt-4 border-t border-foreground/5 pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Verified Specification
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* ---- CERTIFICATION RECORDS DIRECTORY ---- */}
        <div className="mt-20">
          <div className="border-b border-foreground/10 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Certified Standards & Regulatory Registry
            </h2>
            <p className="mt-1 text-sm text-foreground/60">
              Details of active third-party audits, standard scopes, and certifying bodies.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificationsData.map((cert) => (
              <Card key={cert.id} hover className="p-6 justify-between">
                <div>
                  {/* Top Badge & Code */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-primary">
                      {cert.standardCode}
                    </span>
                    {cert.badge && (
                      <span className="rounded bg-foreground/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/60">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <CardTitle className="mt-3 text-lg">
                    {cert.title}
                  </CardTitle>

                  {/* Issuing Authority */}
                  <div className="mt-2 text-xs font-medium text-secondary-dark dark:text-secondary">
                    Audited by: {cert.issuingBody}
                  </div>

                  {/* Scope Summary */}
                  <CardDescription className="mt-3 text-xs leading-relaxed">
                    {cert.scopeSummary}
                  </CardDescription>
                </div>

                {/* Footer with Validity */}
                <div className="mt-6 border-t border-foreground/5 pt-3 flex items-center justify-between text-xs text-foreground/50">
                  <span className="font-mono text-[11px]">{cert.validityInfo}</span>
                  <Link
                    href={`/quote?inquiry=${encodeURIComponent(`Certificate Request: ${cert.standardCode}`)}`}
                    className="font-semibold text-primary hover:text-secondary transition-colors"
                  >
                    Request Copy &rarr;
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ---- MILL TEST CERTIFICATE (MTC) CALLOUT BOX ---- */}
        <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary via-primary-dark to-primary p-8 text-white sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
              Metallurgical Transparency
            </span>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Request a Sample Mill Test Certificate (MTC 3.1)
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              We provide full EN 10204 Type 3.1 Inspection Certificates with every export shipment. 
              Our reports include Optical Emission Spectrometry (OES) chemical analysis, tensile strength (Rm),
              yield proof stress (Rp0.2), and percentage elongation.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                href="/quote?inquiry=sample-mtc"
                variant="secondary"
                size="md"
              >
                Request Sample MTC Report
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.contact.whatsapp?.replace(/\D/g, "") ?? ""}?text=${encodeURIComponent("Hello, I would like to verify your ISO and EN 10204 3.1 certificates.")}`}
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
