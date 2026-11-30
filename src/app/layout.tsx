// =============================================================================
// ROOT LAYOUT — The master template that wraps EVERY page
// =============================================================================
// This file runs on the server. It:
//   1. Sets up HTML <head> (fonts, metadata for SEO)
//   2. Renders the Header (navigation)
//   3. Renders {children} — the current page's content
//   4. Renders the Footer
//
// When a user navigates between pages, the Header and Footer STAY.
// Only {children} swaps out. This is why Next.js feels instant.
//
// Java analogy: This is your Thymeleaf base template / JSP decorator.
// =============================================================================

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";

// Font setup — Next.js self-hosts these fonts (no external Google Fonts requests)
// This is both a PERFORMANCE and PRIVACY win:
//   - Faster: fonts load from your own server, not Google's
//   - Privacy: no user data sent to Google on every page load
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO METADATA — This becomes the <title> and <meta> tags in the HTML <head>
// Search engines (Google) read these to understand and rank your page.
// These are the DEFAULTS. Individual pages can override them.
export const metadata: Metadata = {
  title: {
    default: `${siteConfig.companyName} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.companyName}`,
    // "template" means: if a page sets title: "Products",
    // the actual title becomes: "Products | Bharat Aluminium Works"
  },
  description: siteConfig.description,
  keywords: [
    "aluminium manufacturer India",
    "aluminium exporter",
    "aluminium extrusions",
    "aluminium castings",
    siteConfig.contact.address.city,
    "metal fabrication India",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const activeTheme = siteConfig.theme ?? "molten";

  return (
    <html
      lang="en"
      data-theme={activeTheme}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* 
        h-full       → html takes full viewport height
        antialiased  → smoother font rendering
      */}
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/*
          flex flex-col  → Stack children vertically (Header → main → Footer)
          min-h-full     → Body takes at least full viewport height
          
          This combo ensures the Footer always stays at the bottom,
          even if page content is short. The <main> stretches with flex-1.
        */}
        <Header />
        <main className="flex-1">
          {/* flex-1 = this grows to fill available space */}
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
