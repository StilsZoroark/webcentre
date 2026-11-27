// =============================================================================
// CERTIFICATIONS DATA STORE — METALLOYS RECYCLING LIMITED (MRL)
// =============================================================================
// Accreditations and regulatory compliance records for MRL:
// ISO 9001:2015, MSME Udyam, MPCB Environmental Consents, and ISRI specifications.
// =============================================================================

import type { CertificationRecord, CompliancePillar } from "@/types/certification";

export const compliancePillars: CompliancePillar[] = [
  {
    title: "Optical Emission Spectro Assay",
    code: "EN 10204 Type 3.1",
    description: "Every ingot lot and remelted batch is backed by a verified chemical test certificate stamped with German OES spectro values.",
  },
  {
    title: "Quality Management System",
    code: "ISO 9001:2015",
    description: "Quality management system certified for non-ferrous metal recycling.", // Certificate No. VPQS/91/023 dt. 01.01.2017
  },
  {
    title: "Environmental & Pollution Control",
    code: "MPCB & CPCB Consents",
    description: "Authorized recycling facility operating with full environmental clearance from Maharashtra Pollution Control Board.",
  },
  {
    title: "Global Scrap Trade Standards",
    code: "ISRI Specifications",
    description: "Sourcing and grading strictly in accordance with Institute of Scrap Recycling Industries (ISRI) international trade rules.",
  },
];

export const certificationsData: CertificationRecord[] = [
  // ---- 1. MANAGEMENT & QUALITY ----
  {
    id: "iso-9001",
    title: "Quality Management System Accreditation",
    standardCode: "ISO 9001:2015",
    issuingBody: "VPQS Accredited Certification Body",
    category: "management",
    badge: "Core QMS",
    scopeSummary:
      "Processing, sorting, smelting, and supply of secondary raw materials, copper wire bars, brass ingots, zinc alloys, and aluminium foundry ingots.",
    validityInfo: "ISO 9001:2015 Certified | Regular Surveillance Audited", // Certificate No: VPQS/91/023
  },
  {
    id: "msme-udyam",
    title: "Ministry of MSME Enterprise Registration",
    standardCode: "Udyam Registered Enterprise", // MH19B0011632
    issuingBody: "Ministry of Micro, Small and Medium Enterprises, Govt. of India",
    category: "trade",
    badge: "Govt Registered",
    scopeSummary:
      "Recognized manufacturing enterprise under industrial code for non-ferrous casting, refining, and scrap processing.",
    validityInfo: "Active National Enterprise Registration",
  },

  // ---- 2. ENVIRONMENTAL & REGULATORY ----
  {
    id: "mpcb-green",
    title: "Pollution Control & Waste Management Consent",
    standardCode: "MPCB / CPCB Authorization",
    issuingBody: "Maharashtra Pollution Control Board",
    category: "environmental",
    badge: "Green Recycling",
    scopeSummary:
      "Consent to operate heavy hydraulic baling, shredding, and secondary non-ferrous melting with baghouse dust filtration.",
    validityInfo: "Statutory Environmental Compliance",
  },
  {
    id: "basel-transboundary",
    title: "Basel Convention Transboundary Compliance",
    standardCode: "DGFT / Customs Authorized",
    issuingBody: "Directorate General of Foreign Trade (DGFT), India",
    category: "trade",
    badge: "Import Licensed",
    scopeSummary:
      "Licensed importer for transboundary shipments of metallic scrap accompanied by certified Pre-Shipment Inspection Certificates (PSIC).",
    validityInfo: "Authorized Green Channel Inward Clearance",
  },

  // ---- 3. METALLURGICAL PRODUCT STANDARDS ----
  {
    id: "astm-b115",
    title: "Electrolytic Copper Specification",
    standardCode: "ASTM B115 / IS 191",
    issuingBody: "American Society for Testing and Materials",
    category: "product-standards",
    badge: "99.9% Cu Purity",
    scopeSummary:
      "Electrolytic cathode and remelted copper wire bar standards ensuring minimum 100% IACS electrical conductivity.",
    validityInfo: "Melt-by-Melt Spectro Verification",
  },
  {
    id: "astm-b240",
    title: "Zinc Die-Casting Alloy Ingot Specification",
    standardCode: "ASTM B240 / EN 12844",
    issuingBody: "ASTM International",
    category: "product-standards",
    badge: "ZAMAK Standard",
    scopeSummary:
      "Rigid elemental bounds on ZAMAK 3 and ZAMAK 5 formulations with ultra-low lead, cadmium, and tin limits to prevent intergranular corrosion.",
    validityInfo: "Continuous Quality Monitored",
  },
];
