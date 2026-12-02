// =============================================================================
// CLIENT PROFILE: APEX PRECISION TECHNOLOGIES (Flagship General Showcase)
// =============================================================================
// High-tech, AS9100D-certified aerospace CNC machining, die-casting, and
// complex sub-assembly manufacturing profile designed for cold reachout.
// =============================================================================

import type { SiteConfig } from "@/types/site";

export const apexPrecisionProfile: SiteConfig = {
  // --- IDENTITY ---
  companyName: "Apex Precision Technologies",
  companyShortName: "Apex",
  theme: "sapphire", // Electric Sky Blue & Deep Midnight Navy
  tagline: "Aerospace-Grade 5-Axis CNC Machining & Sub-Micron Precision Components",
  description:
    "Established in 1991, Apex Precision Technologies is an AS9100D and ISO 9001:2015 certified manufacturer of high-tolerance CNC machined components, precision die-castings, and engineered mechanical assemblies for aerospace, medical, automotive, and defense OEMs worldwide.",
  foundedYear: 1991,
  yearsOfExperience: 35,

  // --- URLS ---
  baseUrl: "https://www.apexprecision.example.com",

  // --- CORE BUSINESS OFFERINGS (Dual Mode: Manufactured Products & Contract Services) ---
  offerings: {
    mode: "both",
    primary: {
      label: "Precision Components",
      basePath: "/products",
      ctaText: "View Component Catalog",
      badge: "High-Tolerance Manufacturing",
      headline: "Engineered Metal Components & Assemblies",
      description:
        "AS9100-certified precision CNC components, complex 5-axis milled housings, automotive high-pressure die-castings, and custom structural extrusions machined to sub-micron tolerances with 100% Zeiss CMM verification.",
      categories: [
        {
          title: "5-Axis CNC Milled Components",
          slug: "cnc-machining",
          description: "Complex structural aviation brackets, manifold blocks, and titanium impeller housings",
          imageUrl: "/images/products/cnc-machining.jpg",
        },
        {
          title: "High-Pressure Die Castings",
          slug: "precision-castings",
          description: "High-integrity ADC12, A380, and magnesium die-castings with zero porosity",
          imageUrl: "/images/products/precision-castings.jpg",
        },
        {
          title: "Structural Aluminium Extrusions",
          slug: "aerospace-extrusions",
          description: "6061-T6 and 7075 aircraft-grade custom extruded profiles with CNC post-machining",
          imageUrl: "/images/products/aerospace-extrusions.jpg",
        },
        {
          title: "Precision Turned Shafts & Spindles",
          slug: "turned-components",
          description: "Swiss-machined stainless steel and bronze spindles with Ra 0.2 surface finish",
          imageUrl: "/images/products/turned-components.jpg",
        },
      ],
    },
    secondary: {
      label: "Contract Services",
      basePath: "/services",
      ctaText: "Explore Capabilities",
      badge: "Advanced Plant Capabilities",
      headline: "Turnkey Contract Manufacturing & Metrology Services",
      description:
        "From rapid DFM prototyping to high-volume multi-pallet production with Zeiss 3D CMM metrology inspection, automated robotic deburring, and cleanroom packaging.",
      categories: [
        {
          title: "Rapid DFM & Tooling Prototyping",
          slug: "rapid-tooling",
          description: "Fast-track 5-axis prototype machining and mold validation within 72 hours",
        },
        {
          title: "Zeiss 3D CMM Metrology & NDT",
          slug: "cmm-metrology",
          description: "Sub-micron optical and contact coordinate measuring with full AS9102 FAI reports",
        },
        {
          title: "Anodizing & Surface Finishing",
          slug: "surface-treatment",
          description: "Mil-A-8625 Type II/III hard anodizing, chemical conversion, and electroless nickel",
        },
        {
          title: "Cleanroom Assembly & VCI Packaging",
          slug: "cleanroom-assembly",
          description: "Class 10,000 cleanroom mechanical assembly and vacuum sealed export preservation",
        },
      ],
    },
  },

  // --- CONTACT ---
  contact: {
    // Original values: ["+91 (22) 6890-4100", "+91 (22) 6890-4101"]
    phone: ["(XXXXX)", "(XXXXX)"],
    email: ["commercial@apexprecision.example.com", "export@apexprecision.example.com"],
    address: {
      street: "Plot C-14, Trans-Thane Industrial Corridor, TTC MIDC",
      city: "Navi Mumbai",
      state: "Maharashtra",
      pincode: "400705",
      country: "India",
    },
    // Original value: "+919820011223"
    // Put your WhatsApp number below (country code + digits, e.g. "9198XXXXXXXX")
    whatsapp: "919370125466",
  },

  socialLinks: [
    { platform: "linkedin", url: "https://www.linkedin.com/company/apex-precision-example" },
  ],

  // --- TRUST & CERTIFICATIONS ---
  certifications: [
    {
      name: "AS9100D Aerospace",
      description: "Aviation, Space & Defense Quality Management Certified",
    },
    {
      name: "ISO 9001:2015",
      description: "Certified Quality Management System for Precision Machining",
    },
    {
      name: "IATF 16949:2016",
      description: "Automotive OEM Supply Chain Standard Compliant",
    },
    {
      name: "ISO 13485:2016",
      description: "Medical Devices Component Manufacturing Compliance",
    },
  ],

  trustPillars: [
    {
      title: "Zeiss 3D CMM Metrology Lab",
      highlight: "±0.005 mm Tolerance",
      badge: "Sub-Micron Precision",
      icon: "quality",
      description:
        "Every batch passes Zeiss coordinate measuring machines and optical profilometers. We provide complete AS9102 First Article Inspection (FAI) reports with 100% dimensional traceability.",
    },
    {
      title: "150+ Advanced CNC Spindles",
      highlight: "75,000 Sq.Ft Plant",
      badge: "High-Volume Capacity",
      icon: "infrastructure",
      description:
        "Equipped with DMG MORI 5-axis machining centers, Mazak multi-tasking lathes, and automated robotic pallet changers operating 24/7 for zero-delay production cycles.",
    },
    {
      title: "Mil-Spec Sealed Export Packaging",
      highlight: "ISPM-15 & VCI Sealed",
      badge: "Port-Ready",
      icon: "packaging",
      description:
        "All machined components receive ultrasonic cleaning and are packed in vacuum-sealed VCI anti-corrosion barrier pouches inside custom CNC-cut foam inserts for air and ocean freight.",
    },
    {
      title: "Automated Lot Traceability",
      highlight: "100% Heat-Traceable",
      badge: "Zero Defect Target",
      icon: "standards",
      description:
        "Raw materials sourced exclusively from certified mills with chemical and mechanical test certificates (MTC Type 3.1). Laser barcode etching ensures lifetime serial part traceability.",
    },
  ],

  // --- HERO & SECTION COPY ---
  hero: {
    badge: "AS9100D & IATF 16949 Certified | 35+ Years Heritage",
    headlinePrefix: "Engineering",
    headlineHighlight: "Precision CNC Machining",
    headlineSuffix: "& Complex Assemblies",
    subheadline:
      "Delivering mission-critical 5-axis milled components, high-pressure die-castings, and sub-micron assemblies to aerospace, medical, and defense OEMs across 45+ global markets with 35+ years of verified precision.",
    primaryCtaText: "Request an Engineering Quote",
    primaryCtaHref: "/quote",
    secondaryCtaText: "Explore Plant Capabilities",
    secondaryCtaHref: "/services",
    stats: [
      { target: 35, suffix: "+", label: "Years Heritage" },
      { target: 150, suffix: "+", label: "CNC Spindles" },
      { target: 45, suffix: "+", label: "Export Nations" },
      { target: 99, suffix: ".6%", label: "On-Time Dispatch" },
    ],
  },

  whyChooseUs: {
    badge: "Trusted Tier-1 Manufacturing Partner",
    headline: "Why Global OEMs & Defense Contractors Choose Apex",
    description:
      "Eliminating supply-chain risk with certified sub-micron metrology, dedicated multi-axis production cells, and bonded warehouse ocean export logistics.",
  },
};
