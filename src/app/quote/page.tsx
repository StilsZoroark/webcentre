// =============================================================================
// COMMERCIAL RFQ PAGE (/quote)
// =============================================================================
// JAVA SPRING ANALOGY:
// In enterprise architecture, this is the high-priority Sales Escalation Desk:
// It receives technical inquiries with Incoterms, quantities, and drawings,
// routing directly to the Export Sales Director.
// =============================================================================

import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle } from "@/components/ui/Card";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Request for Quotation (RFQ) | Export Sales Desk",
  description:
    "Direct technical RFQ submission for international buyers. Request formal CIF/FOB pricing for aluminium extrusions, castings, and precision fabrication.",
};

export default function QuotePage() {
  const { contact } = siteConfig;

  return (
    <div className="py-12 lg:py-20">
      <Container>
        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Commercial Export Desk
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Request an Export Quotation (RFQ)
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            Submit your part specifications, estimated container volume, or technical CAD drawing.
            Our export sales engineering team will evaluate your requirements and provide an official Proforma Estimate within 24 business hours.
          </p>
        </div>

        {/* Main 2-Column Grid: Form (2 spans) + Credentials Sidebar (1 span) */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Form Column */}
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-10">
              <CardTitle className="text-xl">Commercial & Technical Specifications</CardTitle>
              <p className="mt-1 text-xs text-foreground/60 mb-6">
                Fields marked with <span className="text-secondary">*</span> are required for official export documentation.
              </p>

              {/* Suspense boundary for useSearchParams reading ?product=... */}
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-foreground/50">
                    Loading quotation form...
                  </div>
                }
              >
                <QuoteForm />
              </Suspense>
            </Card>
          </div>

          {/* Sidebar: Export Credentials & Port Dispatch */}
          <div className="flex flex-col gap-6">
            {/* Direct Export Desk Card */}
            <Card className="p-6 sm:p-8 bg-foreground/[0.015]">
              <CardTitle className="text-lg">Export Sales Directorate</CardTitle>

              <div className="mt-6 flex flex-col gap-5 text-sm">
                {/* Phone */}
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
                    Export Hotline (Voice & WhatsApp)
                  </span>
                  <div className="mt-1 flex flex-col gap-1">
                    {contact.phone.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="border-t border-foreground/5 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
                    Direct RFQ & Drawing Submission
                  </span>
                  <div className="mt-1 flex flex-col gap-1">
                    {contact.email.map((e) => (
                      <a
                        key={e}
                        href={`mailto:${e}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {e}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Official Business Identifiers Card */}
            {(siteConfig.cinNumber || siteConfig.msmeUan || siteConfig.iecCode || siteConfig.gstNumber) && (
              <Card className="p-6 bg-primary-light/30 border-primary/20">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
                  Export Registrations & Credentials
                </h3>

                <dl className="mt-4 flex flex-col gap-3 text-xs">
                  {siteConfig.cinNumber && (
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <dt className="text-foreground/60">Corporate CIN:</dt>
                      <dd className="font-mono font-semibold text-foreground">{siteConfig.cinNumber}</dd>
                    </div>
                  )}

                  {siteConfig.msmeUan && (
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <dt className="text-foreground/60">MSME Udyam:</dt>
                      <dd className="font-mono font-semibold text-foreground">{siteConfig.msmeUan}</dd>
                    </div>
                  )}

                  {siteConfig.iecCode && (
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <dt className="text-foreground/60">Import Export Code (IEC):</dt>
                      <dd className="font-mono font-semibold text-foreground">{siteConfig.iecCode}</dd>
                    </div>
                  )}

                  {siteConfig.gstNumber && (
                    <div className="flex justify-between items-center">
                      <dt className="text-foreground/60">GST Identification:</dt>
                      <dd className="font-mono font-semibold text-foreground">{siteConfig.gstNumber}</dd>
                    </div>
                  )}
                </dl>
              </Card>
            )}

            {/* Port Logistics Callout */}
            <div className="rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm text-xs leading-relaxed text-foreground/70">
              <span className="font-semibold text-foreground block mb-1">
                Port Logistics & Nhava Sheva Transit:
              </span>
              Direct ocean container dispatches executed via Jawaharlal Nehru Port (JNPT) / Nhava Sheva (55 km). CIF and FOB contracts with verified pre-shipment inspection certificates.
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
