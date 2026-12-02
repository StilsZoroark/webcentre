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

  // ===========================================================================
  // 5. APEX PRECISION TECHNOLOGIES — GENERAL SHOWCASE OFFERINGS
  // ===========================================================================
  "cnc-machining": {
    slug: "cnc-machining",
    title: "5-Axis High-Precision CNC Milled Components",
    category: "Precision Machining",
    badge: "±0.005 mm Micron Tolerance",
    imageUrl: "/images/products/cnc-machining.jpg",
    summary:
      "Complex 5-axis simultaneous milling of aerospace structural brackets, medical instrument housings, and titanium turbine components with 100% Zeiss 3D CMM metrology verification.",
    specifications: [
      { parameter: "Machining Accuracy", value: "±0.005 mm (5 microns)", standard: "ISO 2768-mK" },
      { parameter: "Surface Roughness", value: "Ra 0.4 μm to Ra 0.2 μm as-machined", standard: "DIN EN ISO 4287" },
      { parameter: "Work Envelope", value: "Up to 1,000 mm x 800 mm x 600 mm", standard: "DMG MORI 5-Axis" },
      { parameter: "Batch Traceability", value: "100% Heat-lot traceable with Mill Test Certificates", standard: "EN 10204 Type 3.1" },
      { parameter: "Inspection Report", value: "AS9102 First Article Inspection (FAI) with CMM reports", standard: "AS9100D" },
    ],
    alloyGrades: ["Aluminium 6061-T6 / 7075-T651", "Stainless Steel 316L / 17-4 PH", "Titanium Grade 5 (Ti-6Al-4V)", "Inconel 718"],
    applications: [
      "Aerospace Structural Bulkheads & Wing Flap Linkages",
      "Surgical Robotic End-Effectors & Implant Housings",
      "Satellite Sensor Gimbal Enclosures",
      "Automotive Turbocharger & High-Pressure Fuel Rails",
    ],
    moq: "50 pieces (Prototype runs from 1 piece available)",
    leadTime: "Rapid Prototypes: 3–5 days | Production Batches: 2–3 weeks",
    exportPackaging: "Cleanroom ultrasonically washed, individually pocketed in custom thermoformed trays, VCI barrier sealed.",
    certifications: ["AS9100D Aerospace", "ISO 9001:2015", "Zeiss 3D CMM Report"],
  },

  "precision-castings": {
    slug: "precision-castings",
    title: "High-Pressure Aluminium & Magnesium Die Castings",
    category: "Precision Casting",
    badge: "Zero Porosity Vacuum Die Cast",
    imageUrl: "/images/products/precision-castings.jpg",
    summary:
      "Thin-walled structural aluminium and magnesium high-pressure die-castings for automotive EV powertrains, electronic radar housings, and industrial valve bodies.",
    specifications: [
      { parameter: "Dimensional Tolerance", value: "CT4 to CT6 precision class", standard: "ISO 8062" },
      { parameter: "Clamping Force Range", value: "250 Tons to 1,600 Tons automated cold-chamber", standard: "Bühler High-Pressure" },
      { parameter: "Internal Soundness", value: "Vacuum-assisted injection with real-time X-ray NDT", standard: "ASTM E505 Level 1" },
      { parameter: "Leak Tightness", value: "100% Pressure-decay tested to 10 bar without leakage", standard: "DIN EN 1779" },
    ],
    alloyGrades: ["ADC12 / A383 (Al-Si-Cu)", "A380 (High Fluidity)", "AlSi10Mg (High Strength)", "AZ91D (Magnesium)"],
    applications: [
      "Electric Vehicle (EV) Inverter & Battery Module Enclosures",
      "Automotive Steering Knuckles & Engine Mounts",
      "Industrial Pneumatic Actuator Bodies",
      "Outdoor 5G Telecom Heat Sink Enclosures",
    ],
    moq: "500 pieces",
    leadTime: "Tooling & First Samples: 4 weeks | Production: 2 weeks",
    exportPackaging: "VCI foil lined corrugated export master cartons on Euro-pallets.",
    certifications: ["IATF 16949:2016", "ISO 9001:2015", "PPAP Level 3"],
  },

  "aerospace-extrusions": {
    slug: "aerospace-extrusions",
    title: "Structural Aluminium Extrusions & Milled Profiles",
    category: "Extrusions",
    badge: "EN AW-7075 & 6061-T6",
    imageUrl: "/images/products/aerospace-extrusions.jpg",
    summary:
      "Custom structural aluminium extrusions with integrated CNC precision cut-to-length, slot milling, and anodized corrosion protection.",
    specifications: [
      { parameter: "Profile Dimension", value: "CCD from 15 mm up to 350 mm cross-section", standard: "EN 755-9" },
      { parameter: "Straightness & Twist", value: "Precision grade under 0.5 mm per meter", standard: "ASTM B221M" },
      { parameter: "Temper Condition", value: "T6, T6511 stress-relieved artificial aging", standard: "AMS-QQ-A-200" },
    ],
    alloyGrades: ["6061-T6 Structural", "6082-T6 High Strength", "7075-T651 Aerospace", "2024-T351 High Fatigue"],
    applications: ["Aircraft Seat Tracks & Cargo Rails", "Modular Automation Gantry Beams", "Solar Array Framing"],
    moq: "1,000 kg",
    leadTime: "Die Tooling: 10 days | Extrusion & CNC: 2 weeks",
    exportPackaging: "Wooden cases with interleaf protective paper and moisture desiccant bags.",
    certifications: ["AS9100D", "ISO 9001:2015", "Mil-Spec Verification"],
  },

  "turned-components": {
    slug: "turned-components",
    title: "Swiss CNC Turned Precision Shafts & Valve Stems",
    category: "Precision Turning",
    badge: "Ra 0.2 μm Mirror Finish",
    imageUrl: "/images/products/turned-components.jpg",
    summary:
      "High-speed sliding head Swiss-turned micro shafts, precision valve needles, and hydraulic spools produced with sub-micron concentricity.",
    specifications: [
      { parameter: "Diameter Tolerance", value: "h6 to h7 (within 0.004 mm)", standard: "ISO 286" },
      { parameter: "Concentricity & Runout", value: "< 0.003 mm Total Indicator Reading", standard: "ASME Y14.5" },
      { parameter: "Diameter Range", value: "Ø 1.5 mm to Ø 42 mm Swiss Turning", standard: "Citizen Cincom" },
    ],
    alloyGrades: ["SS 303 / 316L Free-Machining", "17-4PH Precipitation Hardened", "Brass CuZn39Pb3", "Titanium Gr 2 / Gr 5"],
    applications: ["Automotive Common Rail Fuel Injectors", "Medical Syringe Pump Screws", "Aerospace Hydraulic Valves"],
    moq: "1,000 pieces",
    leadTime: "Production batches: 10-14 days",
    exportPackaging: "Compartmentalized anti-static blister packs.",
    certifications: ["ISO 9001:2015", "IATF 16949"],
  },

  "rapid-tooling": {
    slug: "rapid-tooling",
    title: "Rapid DFM Tooling & Prototype Machining Services",
    category: "Engineering Services",
    badge: "72-Hour Rapid Turnaround",
    summary:
      "Direct CAD-to-part prototype machining, rapid soft tooling, and DFM manufacturability feedback to compress product launch timelines.",
    specifications: [
      { parameter: "Lead Time", value: "Fast-track 72 hours from STEP model approval", standard: "Rapid Service" },
      { parameter: "Software Pipeline", value: "Siemens NX, Mastercam, HyperMILL 5-Axis", standard: "Direct CAM" },
      { parameter: "Deliverables", value: "Physical prototypes + DFM engineering report", standard: "Design Verification" },
    ],
    alloyGrades: ["All Engineering Aluminium, Stainless, Brass, Acetal / PEEK Polymers"],
    applications: ["New Product Introduction (NPI)", "Functional Pre-Production Rig Testing", "Customer Pilot Samples"],
    moq: "1 piece",
    leadTime: "3 to 5 business days",
    exportPackaging: "Express courier packaging with foam shock dampening.",
    certifications: ["ISO 9001:2015 Protocol", "NDT Material Assay"],
  },

  "cmm-metrology": {
    slug: "cmm-metrology",
    title: "Zeiss 3D CMM Metrology & AS9102 FAI Inspection",
    category: "Quality Services",
    badge: "Sub-Micron Calibration",
    summary:
      "Third-party metrology services, optical scanning, reverse engineering, and complete AS9102 First Article Inspection reports in temperature-controlled labs.",
    specifications: [
      { parameter: "Volumetric Accuracy", value: "0.9 μm + L/350 μm in cleanroom lab", standard: "Zeiss PRISMO" },
      { parameter: "Environment Control", value: "20.0°C ± 0.2°C temperature stabilized", standard: "ISO 1" },
      { parameter: "Deliverable Format", value: "AS9102 Form 1, 2, 3 + Color Heat Maps", standard: "Aerospace Standard" },
    ],
    alloyGrades: ["All solid metals, ceramics, and high-density composites"],
    applications: ["Aerospace First Article Verification", "Mold & Die Cavity Wear Analysis", "GD&T Dispute Resolution"],
    moq: "Per component / lot",
    leadTime: "24-48 hours",
    exportPackaging: "Digital signed calibration dossiers with NIST/NABL traceability.",
    certifications: ["NABL Accredited Lab", "AS9100D Compliance"],
  },

  "surface-treatment": {
    slug: "surface-treatment",
    title: "Precision Anodizing, Passivation & Chemical Conversion",
    category: "Surface Finishing",
    badge: "Mil-A-8625 Type II & III",
    summary:
      "Military-spec hard coat anodizing, electroless nickel plating, titanium anodizing, and RoHS-compliant passivation for harsh environment protection.",
    specifications: [
      { parameter: "Hard Anodize Coating", value: "25 μm to 50 μm thickness, 60+ HRC hardness", standard: "MIL-A-8625 Type III" },
      { parameter: "Salt Spray Resistance", value: "Up to 1,000 hours without white rust", standard: "ASTM B117" },
      { parameter: "Compliance", value: "100% RoHS & REACH compliant hexavalent-free", standard: "EU Directives" },
    ],
    alloyGrades: ["Aluminium 6000 & 7000 Series", "Stainless Steel 300 & 400 Series", "Titanium"],
    applications: ["Marine Radar Enclosures", "Defense Optical Assemblies", "Hydraulic Cylinder Sleeves"],
    moq: "Batch processing",
    leadTime: "3–5 days",
    exportPackaging: "Individual tissue wrap with desiccant sealed outer packs.",
    certifications: ["NADCAP Ready Process", "RoHS Compliance"],
  },

  "cleanroom-assembly": {
    slug: "cleanroom-assembly",
    title: "Class 10,000 Cleanroom Mechanical Sub-Assembly",
    category: "Contract Services",
    badge: "ISO Class 7 Cleanroom",
    summary:
      "Turnkey assembly of multi-part sub-systems, bearing presses, helicoil insertion, laser marking, and vacuum-sealed packaging for particle-sensitive industries.",
    specifications: [
      { parameter: "Cleanroom Standard", value: "ISO Class 7 (Fed Std 209E Class 10,000)", standard: "ISO 14644-1" },
      { parameter: "Torque Control", value: "Calibrated digital screwdrivers with data logging", standard: "ISO 6789" },
      { parameter: "Identification", value: "High-contrast fiber laser etching of 2D DataMatrix", standard: "MIL-STD-130" },
    ],
    alloyGrades: ["Multi-material mechanical assemblies (Metals + Seals + Hardware)"],
    applications: ["Medical Diagnostic Pump Cartridges", "Optical Beam Steerers", "Semiconductor Wafer Chucks"],
    moq: "100 units",
    leadTime: "Coordinated with machining schedule",
    exportPackaging: "Double-bagged vacuum sealed in static shielding poly bags.",
    certifications: ["ISO 13485:2016 Compliant", "ESD Safe Environment"],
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
