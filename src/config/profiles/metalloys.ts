// =============================================================================
// CLIENT PROFILE: METALLOYS RECYCLING LIMITED (MRL)
// =============================================================================
// Single Source of Truth for MRL corporate identity, offerings mode,
// factory addresses, accreditation numbers, and contact channels.
// =============================================================================

import type { SiteConfig } from "@/types/site";

export const metalloysProfile: SiteConfig = {
  // --- IDENTITY ---
  companyName: "Metalloys Recycling Limited",
  companyShortName: "MRL",
  theme: "molten", // Flame Orange & Molten Copper
  logoUrl: "/images/mrl-logo.png",
  tagline: "Pioneering Circular Metallurgy & Secondary Non-Ferrous Alloys",
  description:
    "Established in 1987, Metalloys Recycling Limited (MRL) is a leading Indian processor of secondary raw materials and manufacturer of high-purity copper, brass, zinc, and aluminium alloys. ISO 9001:2015 certified with in-house OES spectrometer verification.",
  foundedYear: 1987,
  yearsOfExperience: 39,

  // --- URLS ---
  baseUrl: "https://www.metalloysrecycling.com",

  // --- CORE BUSINESS OFFERINGS (Smart Switch set to BOTH) ---
  offerings: {
    mode: "both",
    primary: {
      label: "Alloys & Ingots",
      basePath: "/products",
      ctaText: "View Alloy Catalog",
      badge: "Alloy & Ingot Supply",
      headline: "Engineered Secondary Alloys & Foundry Ingots",
      description:
        "High-purity secondary copper wire bars, precision brass, ZAMAK zinc, and automotive ADC12 aluminium ingots manufactured to strict ASTM and EN tolerances with certified OES spectrometer melt assay reports.",
      categories: [
        {
          title: "Copper Wire Bars & Ingots",
          slug: "copper-alloys",
          description: "High-purity 99.9% electrolytic grade copper bars and remelted ingots",
          imageUrl: "/images/products/copper-alloys.jpg",
        },
        {
          title: "Brass Foundry Ingots",
          slug: "brass-ingots",
          description: "Precision CB491K, CuZn39Pb3, and lead-free brass alloys for valves and plumbing",
          imageUrl: "/images/products/brass-ingots.jpg",
        },
        {
          title: "Zinc Die-Casting Alloys",
          slug: "zinc-alloys",
          description: "ZAMAK 3 and ZAMAK 5 ASTM B240 pressure die-casting ingots",
          imageUrl: "/images/products/zinc-alloys.jpg",
        },
        {
          title: "Aluminium Foundry Ingots",
          slug: "aluminium-alloys",
          description: "ADC12, LM6, and AlSi10Mg automotive-grade secondary recycled ingots",
          imageUrl: "/images/products/aluminium-alloys.jpg",
        },
      ],
    },
    secondary: {
      label: "Scrap Procurement",
      basePath: "/services",
      ctaText: "Scrap We Import",
      badge: "Scrap Procurement & Processing",
      headline: "Global Non-Ferrous Scrap Sourcing & Inward Consignments",
      description:
        "Direct containerized purchasing of segregated ISRI-grade non-ferrous scrap (Zorba, aluminium sheet, shredded stainless, and copper scrap) from international recyclers and yards, processed at our 50,000+ sq.ft Saravali facility.",
      categories: [
        {
          title: "Zorba & Mixed Non-Ferrous",
          slug: "zorba-scrap",
          description: "High-density shredded aluminium and mixed non-ferrous scrap lots",
        },
        {
          title: "Aluminium Taint/Tabor & Tense",
          slug: "aluminium-scrap",
          description: "Clean old aluminium sheet, profile cut-offs, and cast scrap consignments",
        },
        {
          title: "Shredded Stainless Steel Scrap",
          slug: "stainless-scrap",
          description: "Blended 304 and 316 induction melting scrap with verified metallics",
        },
        {
          title: "Copper & Brass Scrap",
          slug: "copper-brass-scrap" as string,
          description: "Birch/Cliff, Berry wire, and Honey brass scrap imported from Europe and USA",
        },
      ],
    },
  },

  // --- CONTACT ---
  contact: {
    // Original values: ["+91 (22) 4260-8787", "+91 (22) 2687-2152"]
    phone: ["(XXXXX)", "(XXXXX)"],
    email: ["info@metalloysrecycling.com", "exports@metalloysrecycling.com"],
    address: {
      street: "12-12A, Niraj Industrial Estate, Paper Box Road, Off Mahakali Caves Road",
      city: "Andheri (East), Mumbai",
      state: "Maharashtra",
      pincode: "400093",
      country: "India",
    },
    // Original value: "+919820042608"
    // Put your WhatsApp number below (country code + digits, e.g. "9198XXXXXXXX")
    whatsapp: "(XXXXX)",
  },

  socialLinks: [
    { platform: "linkedin", url: "https://www.linkedin.com/company/metalloys-recycling-limited" },
  ],

  // --- TRUST & CERTIFICATIONS ---
  certifications: [
    {
      name: "ISO 9001:2015",
      description: "Quality Management System Certified",
    },
    {
      name: "Ministry of MSME",
      description: "Registered Enterprise Udyam Registration",
    },
    {
      name: "MPCB Green Consent",
      description: "Maharashtra Pollution Control Board Authorized Recycling & Processing Facility",
    },
    {
      name: "ISRI Member Standards",
      description: "Strict Adherence to Institute of Scrap Recycling Industries Specifications",
    },
  ],

  trustPillars: [
    {
      title: "Optical Emission Spectrometer Assay",
      highlight: "100% Batch Traceable",
      badge: "Zero Contamination",
      icon: "quality",
      description:
        "Every melted charge and sorted scrap consignment is verified via German Optical Emission Spectrometers (OES). We guarantee chemical composition stamps on every Mill Test Certificate.",
    },
    {
      title: "Saravali MIDC Processing Yard",
      highlight: "50,000+ Sq.Ft Facility",
      badge: "Kalyan-Bhiwandi",
      icon: "infrastructure",
      description:
        "Equipped with 500-ton 3-way hydraulic scrap balers, high-torque rotary shredders, and eddy-current separators for automated segregation of non-ferrous and ferrous fractions.",
    },
    {
      title: "Heavy-Duty Ocean Packaging",
      highlight: "ISPM-15 Strapped",
      badge: "Port-Ready",
      icon: "packaging",
      description:
        "All ingots and wire bars are strapped on heat-treated Euro-pallets with weather-tight stretch shrink film. Containerized stuffing is locked and inspected for ocean transport.",
    },
    {
      title: "Circular Economy Decarbonization",
      highlight: "95% Energy Savings",
      badge: "Scope 3 Reduction",
      icon: "standards",
      description:
        "Secondary recycled metal processing consumes up to 95% less electrical energy and cuts greenhouse emissions compared to virgin mining, empowering global ESG supply chains.",
    },
  ],

  // --- HERO & SECTION COPY (Customizable per client) ---
  hero: {
    badge: "Est. 1987 | ISO 9001:2015",
    headlinePrefix: "Pioneering",
    headlineHighlight: "Circular Metallurgy",
    headlineSuffix: "& Secondary Alloys",
    subheadline:
      "From continuous cast copper wire bars to precision brass, zinc ZAMAK, and ADC12 aluminium ingots — we deliver certified secondary non-ferrous raw materials with 37+ years of unblemished trust from Mumbai, India.",
    primaryCtaText: "Request a Quote",
    primaryCtaHref: "/quote",
    secondaryCtaText: "Our Capabilities",
    secondaryCtaHref: "/services",
    stats: [
      { target: 37, suffix: "+", label: "Years Heritage" },
      { target: 30000, suffix: " MT", label: "Annual Output" },
      { target: 50000, suffix: "+", label: "Sq.Ft Yard Area" },
      { target: 55, suffix: " km", label: "To JNPT Port" },
    ],
  },

  whyChooseUs: {
    badge: "Reliable Metallurgical Exporter",
    headline: "Why Global Procurement Teams Choose Us",
    description:
      "Eliminating supply-chain risk with certified metallurgical consistency, state-of-the-art plant infrastructure, and seaworthy logistics from Western India.",
  },

  // --- REGULATORY & LOGISTICS CREDENTIALS ---
  // Temporarily commented out for prototype video recording and client presentation
  // to avoid displaying official corporate registration IDs publicly.
  // cinNumber: "U15205MH1987PLC043227",
  // msmeUan: "MH19B0011632",
  // iecCode: "0388045612",
  // gstNumber: "27AABCM1987P1ZQ",
};
