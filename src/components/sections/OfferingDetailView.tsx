// =============================================================================
// OFFERING DETAIL VIEW COMPONENT (Presentation / View Template)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot + Thymeleaf/JSP, this is your detail view template (`product-detail.html`).
// It receives a model attribute `item` (the DTO) and formats it into HTML.
//
// By keeping this view separated from the route file (`page.tsx`), we can reuse
// the exact same UI for BOTH `/products/[slug]` and `/services/[slug]`.
// =============================================================================

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";
import type { OfferingDetail } from "@/types/offering";

type OfferingDetailViewProps = {
  item: OfferingDetail;
  parentPath: string; // e.g. "/products" or "/services"
  parentLabel: string; // e.g. "Products" or "Services"
};

export function OfferingDetailView({
  item,
  parentPath,
  parentLabel,
}: OfferingDetailViewProps) {
  // Pre-formatted WhatsApp inquiry message specific to this product
  const cleanPhone = siteConfig.contact.whatsapp?.replace(/\D/g, "") ?? "";
  const whatsappInquiryUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello ${siteConfig.companyName}, I would like to request technical specifications and a quote for: ${item.title}.`,
  )}`;

  return (
    <div className="py-12 lg:py-20">
      <Container>
        {/* ---- BREADCRUMB NAVIGATION ---- */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-foreground/60">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href={parentPath} className="hover:text-primary transition-colors">
            {parentLabel}
          </Link>
          <span>/</span>
          <span className="font-semibold text-foreground">{item.title}</span>
        </nav>

        {/* ---- HERO / TITLE SECTION ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className={item.imageUrl ? "lg:col-span-7" : "lg:col-span-12"}>
            {item.badge && (
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                {item.badge}
              </div>
            )}

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {item.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-foreground/70">
              {item.summary}
            </p>
          </div>

          {item.imageUrl && (
            <div className="lg:col-span-5 relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-foreground/10 shadow-lg bg-surface">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          )}
        </div>

        {/* ---- MAIN 2-COLUMN TECHNICAL GRID ---- */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* COLUMN 1 & 2: Technical Specifications & Applications (2 spans on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Technical Specifications Table */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Technical Specifications & Standards
              </h2>
              <p className="mt-1 text-sm text-foreground/60">
                Manufactured to international metallurgical and dimensional tolerances.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-foreground/10 bg-background shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-foreground/10 bg-foreground/[0.02] text-xs font-semibold uppercase text-foreground/70">
                    <tr>
                      <th className="px-6 py-4">Parameter</th>
                      <th className="px-6 py-4">Specification / Value</th>
                      <th className="px-6 py-4 hidden sm:table-cell">Standard</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-foreground/5">
                    {item.specifications.map((spec) => (
                      <tr key={spec.parameter} className="hover:bg-foreground/[0.01] transition-colors">
                        <td className="px-6 py-4 font-medium text-foreground">
                          {spec.parameter}
                        </td>
                        <td className="px-6 py-4 text-foreground/80">
                          {spec.value}
                        </td>
                        <td className="px-6 py-4 text-xs font-mono text-primary hidden sm:table-cell">
                          {spec.standard ?? "In-House"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Alloy Grades & Chemical Series */}
            {item.alloyGrades.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Available Alloys & Metallurgy
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {item.alloyGrades.map((grade) => (
                    <span
                      key={grade}
                      className="rounded-lg border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary"
                    >
                      {grade}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Industrial Applications List */}
            {item.applications.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Typical Industrial Applications
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {item.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2.5 text-sm text-foreground/75">
                      <svg className="h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* COLUMN 3: Commercial & Export Summary Card */}
          <div className="flex flex-col gap-6">
            <Card className="border-primary/20 bg-primary-light/40 p-6 lg:p-8">
              <CardTitle className="text-xl">Commercial & Export Terms</CardTitle>

              <dl className="mt-6 flex flex-col gap-4 text-sm divide-y divide-foreground/5">
                <div className="pt-2">
                  <dt className="text-xs font-semibold uppercase text-foreground/50">Minimum Order (MOQ)</dt>
                  <dd className="mt-1 font-medium text-foreground">{item.moq}</dd>
                </div>

                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase text-foreground/50">Lead Time</dt>
                  <dd className="mt-1 font-medium text-foreground">{item.leadTime}</dd>
                </div>

                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase text-foreground/50">Export Packaging</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-foreground/80">{item.exportPackaging}</dd>
                </div>

                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase text-foreground/50">Quality Verification</dt>
                  <dd className="mt-1 text-xs text-foreground/80">
                    {item.certifications.join(" • ")}
                  </dd>
                </div>
              </dl>

              {/* Action CTAs */}
              <div className="mt-8 flex flex-col gap-3">
                <Button href={`/quote?product=${encodeURIComponent(item.title)}`} size="md">
                  Request a Formal Quote
                </Button>

                {cleanPhone && (
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-all"
                  >
                    Chat on WhatsApp
                  </a>
                )}
              </div>
            </Card>

            {/* Secondary reassurance note */}
            <div className="rounded-xl border border-foreground/10 bg-background p-4 text-xs text-foreground/60">
              <span className="font-semibold text-foreground">Custom Drawings Welcome:</span> We accept .STEP, .DWG, and .PDF technical drawings under strict Non-Disclosure Agreements (NDA).
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
