// =============================================================================
// CLIENT PROFILE TEMPLATE (5-Minute Rapid Rebranding Starter)
// =============================================================================
// Copy this file to create a bespoke profile for any new client prospect:
//   e.g. `src/config/profiles/clientName.ts`
//
// Then register it in `src/lib/siteConfig.ts` to switch the entire site instantly.
// =============================================================================

import type { SiteConfig } from "@/types/site";

export const clientTemplateProfile: SiteConfig = {
  // --- 1. IDENTITY ---
  companyName: "Acme Industrial Technologies Ltd",
  companyShortName: "Acme",
  theme: "sapphire", // Options: "molten" (orange) | "sapphire" (blue) | "emerald" (green) | "obsidian" (titanium)
  tagline: "Leading Manufacturer & Global Exporter of Precision Components",
  description:
    "Established in 1995, Acme Industrial Technologies is an ISO 9001:2015 certified manufacturer of high-precision components and engineered solutions for international OEMs.",
  foundedYear: 1995,
  yearsOfExperience: 30,

  // --- 2. URLS ---
  baseUrl: "https://www.acme-industrial.example.com",

  // --- 3. OFFERINGS (Choose mode: "products" | "services" | "both") ---
  offerings: {
    mode: "products",
    primary: {
      label: "Our Products",
      basePath: "/products",
      ctaText: "View Product Catalog",
      badge: "Manufactured Products",
      headline: "Engineered High-Performance Components",
      description: "Manufactured to international ASTM, DIN, and ISO standards with full inspection test certificates.",
      categories: [
        {
          title: "Precision Metal Components",
          slug: "cnc-machining",
          description: "High-accuracy machined components for industrial machinery and automotive assemblies",
        },
        {
          title: "Custom Foundry Castings",
          slug: "precision-castings",
          description: "Engineered sand and investment castings with certified chemical assays",
        },
      ],
    },
  },

  // --- 4. CONTACT ---
  contact: {
    // Original example: ["+91 (22) 5555-0100"]
    phone: ["(XXXXX)"],
    email: ["info@acme-industrial.example.com"],
    address: {
      street: "Plot 100, Industrial Area Phase I",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India",
    },
    // Optional: country code + digits (e.g. "9198XXXXXXXX")
    // whatsapp: "(XXXXX)",
  },

  socialLinks: [],

  // --- 5. TRUST & ACCREDITATIONS ---
  certifications: [
    { name: "ISO 9001:2015", description: "Quality Management System Certified" },
    { name: "Export Inspection Agency", description: "Government of India Approved Exporter" },
  ],

  trustPillars: [
    {
      title: "100% Quality Inspection",
      highlight: "Zero Defect Policy",
      badge: "Quality Assured",
      icon: "quality",
      description: "Every shipment is verified with optical instruments and accompanied by Mill Test Certificates.",
    },
    {
      title: "State-of-the-Art Plant",
      highlight: "Modern Infrastructure",
      badge: "Advanced Plant",
      icon: "infrastructure",
      description: "Equipped with modern production machinery for high-volume, consistent manufacturing.",
    },
    {
      title: "Seaworthy Export Packing",
      highlight: "ISPM-15 Certified",
      badge: "Port Ready",
      icon: "packaging",
      description: "Moisture-resistant, heat-treated packaging engineered for long-haul ocean and air freight.",
    },
    {
      title: "Global Export Compliance",
      highlight: "On-Time Dispatch",
      badge: "Global Logistics",
      icon: "standards",
      description: "Direct logistics coordination with major container terminals for reliable CIF and FOB delivery.",
    },
  ],

  // --- 6. HERO SECTION ---
  hero: {
    badge: "ISO 9001:2015 Certified Exporter | 30+ Years Heritage",
    headlinePrefix: "Pioneering",
    headlineHighlight: "Precision Manufacturing",
    headlineSuffix: "& Global Supply",
    subheadline:
      "Reliable manufacturer and exporter of precision components, delivering certified quality and on-time international shipments.",
    primaryCtaText: "Request a Quote",
    primaryCtaHref: "/quote",
    secondaryCtaText: "Our Capabilities",
    secondaryCtaHref: "/products",
    stats: [
      { target: 30, suffix: "+", label: "Years Experience" },
      { target: 25, suffix: "+", label: "Export Markets" },
      { target: 100, suffix: "%", label: "Batch Traceable" },
      { target: 99, suffix: "%", label: "On-Time Delivery" },
    ],
  },
};
