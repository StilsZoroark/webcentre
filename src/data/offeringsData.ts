// =============================================================================
// OFFERINGS DATA STORE — METALLOYS RECYCLING LIMITED (MRL)
// =============================================================================
// Domain Repository Layer representing MRL's dual commercial offerings:
// 1. Primary: Manufactured Alloys & Ingots (What MRL supplies & sells)
// 2. Secondary: Raw Material Scrap Procurement (What MRL imports & buys)
//
// Every record contains engineering specifications (ISRI codes, ASTM/EN
// metallurgy standards, chemical composition thresholds, and port terms).
// =============================================================================

import type { OfferingDetail } from "@/types/offering";

export const offeringsData: Record<string, OfferingDetail> = {
  // ---------------------------------------------------------------------------
  // 1. COPPER WIRE BARS & INGOTS (SUPPLIED / SOLD)
  // ---------------------------------------------------------------------------
  "copper-alloys": {
    slug: "copper-alloys",
    title: "Electrolytic Copper Wire Bars & Secondary Remelted Ingots",
    category: "Copper Metallurgy",
    badge: "99.9% Cu Minimum",
    imageUrl: "/images/products/copper-alloys.jpg",
    summary:
      "Continuous cast high-conductivity copper wire bars and secondary remelted ingots manufactured from segregated Berry and Birch copper scrap. Suitable for electrical conductors, busbars, and brass alloying.",
    specifications: [
      { parameter: "Copper Purity (Cu)", value: "Min 99.90% to 99.95% Cu", standard: "ASTM B115 / IS 191" },
      { parameter: "Electrical Conductivity", value: "Min 100% IACS at 20°C", standard: "IEC 60028" },
      { parameter: "Oxygen Content", value: "< 400 ppm (Electrolytic Tough Pitch standard)", standard: "ASTM B49" },
      { parameter: "Ingot Weight & Format", value: "25 kg to 100 kg continuous cast bars", standard: "In-House Foundry" },
      { parameter: "Critical Impurities", value: "Pb < 0.005%, Fe < 0.005%, Bi < 0.001%", standard: "OES Spectrometer" },
      { parameter: "Hydrogen Embrittlement", value: "Certified free from micro-porosity and inclusions", standard: "ASTM B577" },
    ],
    alloyGrades: ["ETP Grade (Cu-ETP)", "DHP Deoxidized Copper", "Continuous Cast Wire Rod Grade", "Foundry Remelt Ingot"],
    applications: [
      "Electrical Cable Drawing & Enamelled Wire Rods",
      "Power Transformer Busbars & Heavy Grounding Strips",
      "High-Conductivity Brass & Gunmetal Master Melts",
      "Industrial Plating Anodes & Metallurgical Alloys",
    ],
    moq: "2,000 kg (Full container loads 25 MT for export)",
    leadTime: "Ex-Stock from Saravali Yard: 24-48 hours | Mill run: 7-10 days",
    exportPackaging:
      "Steel-strapped bundles on heat-treated ISPM-15 Euro-pallets, shrink-wrapped with UV and moisture-barrier film.",
    certifications: ["ISO 9001:2015", "OES Spectrometer Melt Assay Certificate", "Certificate of Origin"],
  },

  // ---------------------------------------------------------------------------
  // 2. BRASS FOUNDRY INGOTS (SUPPLIED / SOLD)
  // ---------------------------------------------------------------------------
  "brass-ingots": {
    slug: "brass-ingots",
    title: "Precision Foundry Brass Ingots (CB491K & Leaded Alloys)",
    category: "Brass Metallurgy",
    badge: "Sanitaryware & Valve Grade",
    imageUrl: "/images/products/brass-ingots.jpg",
    summary:
      "Homogenized secondary brass ingots formulated to tight European and American standards (EN 1982, ASTM B584). Ideal for high-pressure sanitary tapware, water meter bodies, and gas valve casting.",
    specifications: [
      { parameter: "Standard Specifications", value: "CB491K (CuSn5Zn5Pb5-C), CB752S (CuZn39Pb2)", standard: "EN 1982 / ASTM B584" },
      { parameter: "Copper Content (Cu)", value: "58.0% - 62.0% (grade specific)", standard: "DIN 17660" },
      { parameter: "Lead Content (Pb)", value: "1.5% - 2.5% (RoHS low-lead < 0.1% available)", standard: "RoHS Directive" },
      { parameter: "Zinc (Zn)", value: "Balance with refined anti-dross fluxing", standard: "In-House" },
      { parameter: "Ingot Unit Weight", value: "Approx. 5.0 kg to 7.0 kg notched bars", standard: "Foundry Spec" },
      { parameter: "Melt Characteristics", value: "High fluidity, zero internal dross, clean dross separation", standard: "Castability Test" },
    ],
    alloyGrades: ["EN 1982 CB491K (Gunmetal)", "EN 1982 CB752S", "ASTM B584 C85700", "RoHS Low-Lead Alloy"],
    applications: [
      "Sanitary Bathroom Faucets, Mixers & Chrome Plated Fittings",
      "Municipal Water Meter Housings & Pipe Connectors",
      "High-Pressure LPG / CNG Gas Cylinder Valves",
      "Automotive Synchronizer Rings & Heavy Duty Bushings",
    ],
    moq: "1,000 kg / 20 MT FCL Container",
    leadTime: "Immediate stock dispatch / 5-7 days for customized chemistry",
    exportPackaging:
      "Palletized strapped bundles wrapped with heavy-gauge polyethylene film and containerized with dunnage.",
    certifications: ["ISO 9001:2015", "EN 10204 3.1 Spectro Assay Report", "RoHS Compliance"],
  },

  // ---------------------------------------------------------------------------
  // 3. ZINC DIE-CASTING ALLOYS (SUPPLIED / SOLD)
  // ---------------------------------------------------------------------------
  "zinc-alloys": {
    slug: "zinc-alloys",
    title: "High-Purity Zinc Die-Casting Alloy Ingots (ZAMAK 3 & ZAMAK 5)",
    category: "Zinc Metallurgy",
    badge: "ASTM B240 Certified",
    imageUrl: "/images/products/zinc-alloys.jpg",
    summary:
      "Engineered Zamak die-casting alloys produced from purified secondary zinc scrap and primary virgin alloying additions. Delivers superior dimensional stability, high impact strength, and flawless chrome plating receptivity.",
    specifications: [
      { parameter: "Standard Formulations", value: "ZAMAK 3 (ZnAl4), ZAMAK 5 (ZnAl4Cu1)", standard: "ASTM B240 / EN 12844" },
      { parameter: "Aluminium Content (Al)", value: "3.8% to 4.2%", standard: "ASTM B240" },
      { parameter: "Magnesium Content (Mg)", value: "0.035% to 0.060%", standard: "ASTM B240" },
      { parameter: "Copper Content (Cu)", value: "< 0.10% (Zamak 3) / 0.75% to 1.25% (Zamak 5)", standard: "ASTM B240" },
      { parameter: "Critical Impurities", value: "Pb < 0.005%, Cd < 0.004%, Sn < 0.003%", standard: "Spectrometer" },
      { parameter: "Ingot Unit Weight", value: "Approx. 10.0 kg continuous cast ingot", standard: "Foundry Spec" },
    ],
    alloyGrades: ["ZAMAK 3 (ASTM AG40A)", "ZAMAK 5 (ASTM AC41A)", "ZA-8 High Strength Alloy", "ZA-12 Gravity Alloy"],
    applications: [
      "Automotive Door Handles, Mirrors & Lock Mechanisms",
      "Zippers, Sliders & Luxury Fashion Hardware",
      "Precision Electronics Enclosures & Telecommunication Shields",
      "Architectural Window Friction Stays & Security Latches",
    ],
    moq: "2,000 kg (25 MT for ocean freight)",
    leadTime: "Immediate dispatch from Saravali MIDC Yard",
    exportPackaging:
      "Euro-pallet bundles strapped with heavy-gauge PET strapping and labeled with heat number.",
    certifications: ["ISO 9001:2015", "Full Chemical Traceability Spectro Report"],
  },

  // ---------------------------------------------------------------------------
  // 4. RECYCLED ALUMINIUM INGOTS (SUPPLIED / SOLD)
  // ---------------------------------------------------------------------------
  "aluminium-alloys": {
    slug: "aluminium-alloys",
    title: "Automotive-Grade Secondary Aluminium Foundry Ingots (ADC12 & LM6)",
    category: "Aluminium Metallurgy",
    badge: "Pressure & Gravity Die-Casting",
    imageUrl: "/images/products/aluminium-alloys.jpg",
    summary:
      "Refined secondary aluminium alloy ingots produced in rotary and reverberatory furnaces with rotary degassing and ceramic foam filtration. Ensures low dross loss and exceptional pressure-tight integrity.",
    specifications: [
      { parameter: "Alloy Specifications", value: "ADC12 (JIS H2118), LM6 (BS 1490 / AlSi12), LM24", standard: "JIS / EN / ASTM" },
      { parameter: "Silicon Content (Si)", value: "9.6% to 12.0% (grade specific)", standard: "ASTM E1251" },
      { parameter: "Copper Content (Cu)", value: "1.5% to 3.5% (ADC12) / < 0.1% (LM6)", standard: "OES Spectrometer" },
      { parameter: "Iron Content (Fe)", value: "Controlled 0.6% to 0.9% to prevent die solder", standard: "In-House" },
      { parameter: "Inclusion & Gas Level", value: "Rotary Nitrogen Degassed & Ceramic Filtered", standard: "Density Index < 1%" },
      { parameter: "Ingot Unit Weight", value: "Approx. 6.0 kg notched bars", standard: "Automated Stacking" },
    ],
    alloyGrades: ["ADC12 (JIS Standard)", "LM6 / Al-Si12 (Marine Corrosion Resistant)", "A380 (US Automotive)", "LM24"],
    applications: [
      "Two-Wheeler & Passenger Car Engine Crankcases",
      "LED High-Bay Industrial Streetlight Housings",
      "Power Tool Motor Bodies & Transmission Covers",
      "Pneumatic Cylinder Caps & Hydraulic Pump Valve Bodies",
    ],
    moq: "5,000 kg / 22 MT Container load",
    leadTime: "Bulk container stuffing within 5-7 business days",
    exportPackaging:
      "Steel-strapped bundle on wooden skids with weatherproof shrink encapsulation.",
    certifications: ["ISO 9001:2015", "Spectro Chemical Composition Certificate", "EN 10204 3.1"],
  },

  // ---------------------------------------------------------------------------
  // 5. ZORBA & SHREDDED METALS (PROCURED / IMPORTED)
  // ---------------------------------------------------------------------------
  "zorba-scrap": {
    slug: "zorba-scrap",
    title: "Zorba Shredded Non-Ferrous Scrap (ISRI Specification: ZORBA)",
    category: "Scrap Procurement & Import",
    badge: "ISRI Spec 95/5 & 90/10",
    summary:
      "MRL is a bulk direct importer of shredded Zorba originating from automotive shredder residue (ASR) across Europe, USA, and Far East. We offer prompt Letter of Credit (LC) payment and guaranteed Customs clearance at Nhava Sheva (JNPT).",
    specifications: [
      { parameter: "ISRI Specification", value: "ISRI ZORBA (Shredded mixed non-ferrous metals)", standard: "ISRI Circular 2024" },
      { parameter: "Metallic Recovery Yield", value: "90% to 98% clean non-ferrous recovery", standard: "Melt Trial" },
      { parameter: "Heavy Metal Content", value: "Cu, Brass, Stainless separated via in-house eddy current", standard: "In-House Yard" },
      { parameter: "Moisture & Fines Tolerance", value: "Guaranteed maximum tolerance < 1.0%", standard: "Inspection Protocol" },
      { parameter: "Origin Ports Accepted", value: "Rotterdam, Hamburg, New York, Los Angeles, Jebel Ali", standard: "Shipping Lines" },
    ],
    alloyGrades: ["Zorba 95/5", "Zorba 90/10", "High-Heavies Zorba", "Flotation Media Heavy Fraction"],
    applications: [
      "Direct Smelting into High-Integrity ADC12 Ingots",
      "Copper & Brass Recovery for Master Foundry Alloys",
      "Secondary Zinc Extraction & Zinc Oxide Production",
    ],
    moq: "Minimum 1 x 40ft High Cube Container (approx. 25-27 Metric Tons)",
    leadTime: "Immediate container booking and customs clearance at Nhava Sheva (JNPT)",
    exportPackaging: "Containerized loose bulk stuffing or heavy-duty woven polypropylene jumbo bags.",
    certifications: ["Basel Convention Compliant", "Pre-Shipment Inspection Certificate (PSIC) Approved"],
  },

  // ---------------------------------------------------------------------------
  // 6. TAINT/TABOR & ALUMINIUM SCRAP (PROCURED / IMPORTED)
  // ---------------------------------------------------------------------------
  "aluminium-scrap": {
    slug: "aluminium-scrap",
    title: "Aluminium Taint/Tabor, Tense & Extrusion Scrap",
    category: "Scrap Procurement & Import",
    badge: "ISRI: TAINT/TABOR & TENSE",
    summary:
      "Continuous procurement of clean old sheet scrap (Taint/Tabor), unalloyed extrusion cut-offs (Tutu), and clean auto casting scrap (Tense). We ensure competitive CIF Nhava Sheva contracts with verified LC terms.",
    specifications: [
      { parameter: "ISRI Classifications", value: "TAINT/TABOR (Old Sheet), TENSE (Cast), TUTO (6063)", standard: "ISRI Specifications" },
      { parameter: "Foreign Attachments", value: "Non-metallic content strictly < 2.0%", standard: "Visual & Gravimetric" },
      { parameter: "Free of Corrosive Dross", value: "Zero lead, zinc, or magnesium foreign attachments", standard: "Quality Control" },
      { parameter: "Delivery Terms", value: "CIF Nhava Sheva (JNPT) / Mundra / Hazira", standard: "Incoterms 2020" },
    ],
    alloyGrades: ["ISRI Taint/Tabor (Old Sheet)", "ISRI Tense (Clean Automotive Cast)", "ISRI Tutu (6063 Extrusions)", "ISRI Talon Cable"],
    applications: [
      "Direct Secondary Smelting into Automotive Foundry Alloys",
      "Steel Deoxidizing Notch Bar & Cone Manufacturing",
      "Secondary Billet Production for Extrusion Plants",
    ],
    moq: "20 to 25 Metric Tons per 40ft container",
    leadTime: "Container turnaround within 48 hours of Nhava Sheva CFS destuffing",
    exportPackaging: "High-density hydraulic compressed bales (3-way compression) or briquettes.",
    certifications: ["Customs Authorized Green Channel", "ISO 9001:2015 Approved Receiving Yard"],
  },

  // ---------------------------------------------------------------------------
  // 7. SHREDDED STAINLESS STEEL SCRAP (PROCURED / IMPORTED)
  // ---------------------------------------------------------------------------
  "stainless-scrap": {
    slug: "stainless-scrap",
    title: "Shredded & Blended Stainless Steel Melting Scrap",
    category: "Scrap Procurement & Import",
    badge: "AISI 304 & 316 Grades",
    summary:
      "We process, sort, and supply furnace-ready shredded stainless steel scrap for high-grade induction melting and secondary alloy steel manufacturers across India.",
    specifications: [
      { parameter: "Grades Handled", value: "AISI 304 (18/8), AISI 316 (18/10/2 Mo), 400 Series", standard: "AISI / ASTM" },
      { parameter: "Nickel Verification", value: "Min 8.0% Ni (304) / Min 10.0% Ni (316) verified by portable XRF", standard: "Thermo Niton XRF" },
      { parameter: "Contamination Control", value: "100% Magnetically tested; zero carbon steel or galvanised scrap", standard: "Inspection Norms" },
      { parameter: "Size Fraction", value: "Shredded & sheared pieces under 300 mm for induction crucible", standard: "Furnace Ready" },
    ],
    alloyGrades: ["AISI 304 (18/8 Stainless)", "AISI 316 (Molybdenum Marine Grade)", "AISI 310 (Heat Resistant)", "Duplex Scrap"],
    applications: [
      "Induction Melting Furnaces for Stainless Steel Rebar & Billets",
      "Chemical Valve & Industrial Pump Castings",
      "Automotive Exhaust Pipe & Manifold Casting",
    ],
    moq: "25 Metric Tons (Container or Direct Flatbed Truckload)",
    leadTime: "Processed and ready for dispatch within 3 business days from Saravali Yard",
    exportPackaging: "Containerized loose shredded bulk or strapped crates.",
    certifications: ["Portable XRF Assay Sheet", "ISO 9001:2015 Verified Receiving Standard"],
  },

  // ---------------------------------------------------------------------------
  // 8. COPPER & BRASS SCRAP (PROCURED / IMPORTED)
  // ---------------------------------------------------------------------------
  "copper-brass-scrap": {
    slug: "copper-brass-scrap",
    title: "High-Grade Copper & Brass Scrap Consignments (ISRI Berry, Birch, Honey)",
    category: "Scrap Procurement & Import",
    badge: "High-Yield Sourcing",
    summary:
      "Continuous international procurement of clean unalloyed copper wire scrap (Berry), clean burnt wire (Birch), and yellow brass scrap (Honey) from certified recycling yards worldwide.",
    specifications: [
      { parameter: "ISRI Classifications", value: "BERRY (No. 1 Bare Bright), BIRCH (No. 2 Copper), HONEY (Brass)", standard: "ISRI Standards" },
      { parameter: "Recovery Yield Guarantee", value: "98% - 99.5% on No. 1 Copper / 94% on No. 2 Copper", standard: "Assay Assay" },
      { parameter: "Foreign Matters", value: "Free of burnt insulation, hair wire, and solder contamination", standard: "Inspection Protocol" },
      { parameter: "Payment & Terms", value: "100% Confirmed Irrevocable LC at Sight on CIF Nhava Sheva", standard: "Banking Standards" },
    ],
    alloyGrades: ["ISRI BERRY (99% Bare Bright Copper)", "ISRI BIRCH (No. 2 Copper)", "ISRI HONEY (Yellow Brass)", "ISRI EBONY (Red Brass)"],
    applications: [
      "Direct Continuous Cast Copper Wire Bar Manufacturing",
      "Sanitary & Plumbing Brass Ingot Smelting",
      "High-Conductivity Master Alloy Preparation",
    ],
    moq: "20 Metric Tons per 20ft/40ft container",
    leadTime: "Fast-track customs destuffing at Saravali MIDC yard",
    exportPackaging: "Compressed briquettes, strapped bundles, or steel drum containers.",
    certifications: ["Pre-Shipment Inspection Certificate (PSIC) Approved", "ISO 9001:2015 Protocol"],
  },
};

/**
 * REPOSITORY HELPER: Find an offering detail by its slug.
 */
export function getOfferingBySlug(slug: string): OfferingDetail | undefined {
  return offeringsData[slug];
}

/**
 * Returns all registered slugs for build-time static page generation.
 */
export function getAllOfferingSlugs(): string[] {
  return Object.keys(offeringsData);
}
