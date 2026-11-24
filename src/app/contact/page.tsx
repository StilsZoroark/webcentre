// =============================================================================
// CORPORATE CONTACT PAGE (/contact)
// =============================================================================
// JAVA SPRING ANALOGY:
// In enterprise systems, this is the General Corporate Desk:
// It routes general inquiries, career applications, vendor supply pitches,
// and administrative questions WITHOUT clogging the commercial export sales inbox.
//
// Commercial purchase RFQs are routed separately to `/quote`.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card, CardTitle } from "@/components/ui/Card";
import { GeneralContactForm } from "@/components/sections/GeneralContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us & Corporate Locations | Mumbai & Kalyan Yard",
  description:
    "Get in touch with Metalloys Recycling Limited (MRL). Admin office in Andheri East, Mumbai, and processing yard in Saravali MIDC, Kalyan. Phone, email directory, and transit hubs.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <div className="py-12 lg:py-20">
      <Container>
        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Corporate Headquarters & Processing Yard
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Contact & Location Directory
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            Have a metal supply inquiry, scrap consignment offer, or vendor partnership proposal? Connect directly
            with our commercial desks in Mumbai or visit our Saravali MIDC processing yard.
          </p>

          {/* Quick Notice pointing commercial buyers to /quote */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-secondary/30 bg-secondary/10 px-4 py-2.5 text-xs text-foreground">
            <span className="font-bold text-secondary-dark dark:text-secondary">Looking for alloy pricing or scrap purchase contracts?</span>
            <Link href="/quote" className="font-semibold underline hover:text-primary transition-colors">
              Go to the Commercial RFQ & Scrap Desk &rarr;
            </Link>
          </div>
        </div>

        {/* 3-Column Layout: Departments, Factory Visit, General Form */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Card 1: Department Directory */}
          <Card className="p-6 sm:p-8">
            <CardTitle className="text-lg">Department Directory</CardTitle>

            <div className="mt-6 flex flex-col gap-6 text-sm divide-y divide-foreground/5">
              {/* Export Sales */}
              <div>
                <span className="text-xs font-semibold uppercase text-secondary">
                  International Trade & Imports
                </span>
                <p className="mt-1 font-medium text-foreground">{contact.email[0]}</p>
                <p className="text-xs text-foreground/60">{contact.phone[0]}</p>
              </div>

              {/* Domestic Sales & Purchase */}
              <div className="pt-4">
                <span className="text-xs font-semibold uppercase text-primary">
                  Domestic Foundry Sales & Procurement
                </span>
                <p className="mt-1 font-medium text-foreground">{contact.email[1] ?? contact.email[0]}</p>
                <p className="text-xs text-foreground/60">{contact.phone[1] ?? contact.phone[0]}</p>
              </div>

              {/* Working Hours */}
              <div className="pt-4">
                <span className="text-xs font-semibold uppercase text-foreground/50">
                  Business Working Hours
                </span>
                <p className="mt-1 text-xs text-foreground/80">
                  Monday – Saturday: 9:00 AM – 6:30 PM IST (GMT +5:30)
                </p>
                <p className="text-xs text-foreground/50 mt-0.5">Sunday: Closed</p>
              </div>
            </div>
          </Card>

          {/* Card 2: Plant Location & Visiting Protocol */}
          <Card className="p-6 sm:p-8">
            <CardTitle className="text-lg">Locations & Transit Hubs</CardTitle>

            <div className="mt-6 flex flex-col gap-5 text-sm">
              <div>
                <span className="text-xs font-semibold uppercase text-primary">
                  Admin & Registered Office
                </span>
                <address className="mt-1 not-italic leading-relaxed text-xs text-foreground/80">
                  12-12A, Niraj Industrial Estate, Paper Box Road, Off Mahakali Caves Road, Andheri (East), Mumbai 400093
                </address>
              </div>

              <div className="border-t border-foreground/5 pt-3">
                <span className="text-xs font-semibold uppercase text-secondary">
                  Processing & Smelting Yard
                </span>
                <address className="mt-1 not-italic leading-relaxed text-xs text-foreground/80">
                  Plot 9B/2, Saravali MIDC, Kalyan-Bhiwandi Road, Kalyan, Thane District, Maharashtra 421311
                </address>
              </div>

              <div className="border-t border-foreground/5 pt-4">
                <span className="text-xs font-semibold uppercase text-foreground/50">
                  Nearest Transit & Ports
                </span>
                <ul className="mt-2 flex flex-col gap-2 text-xs text-foreground/75">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <strong>Nhava Sheva (JNPT) Ocean Port:</strong> 55 km
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <strong>Mumbai International Airport (BOM):</strong> 8 km (from HQ)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <strong>Kalyan Railway Junction:</strong> 8 km (from Yard)
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Card 3: Lightweight General Inquiry Form */}
          <Card className="p-6 sm:p-8 bg-foreground/[0.015]">
            <CardTitle className="text-lg">General Message</CardTitle>
            <p className="mt-1 text-xs text-foreground/60 mb-6">
              For administrative, corporate, or non-commercial inquiries.
            </p>

            <GeneralContactForm />
          </Card>
        </div>
      </Container>
    </div>
  );
}
