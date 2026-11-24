// =============================================================================
// INFRASTRUCTURE DATA STORE — METALLOYS RECYCLING LIMITED (MRL)
// =============================================================================
// Seeded processing yard records: 9B/2 Saravali MIDC, Kalyan-Bhiwandi.
// Highlighting hydraulic baling presses, rotary shredders, induction melting,
// and in-house OES spectrometer verification.
// =============================================================================

import type { InfrastructurePageData } from "@/types/infrastructure";

export const infrastructureData: InfrastructurePageData = {
  // ---- TOP LEVEL PLANT METRICS ----
  metrics: [
    { value: "50,000+", label: "Sq. Ft Processing Yard", subtext: "Saravali MIDC, Kalyan-Bhiwandi" },
    { value: "30,000 MT", label: "Annual Recycling Throughput", subtext: "Continuous multi-shift operations" },
    { value: "500-Ton", label: "3-Way Hydraulic Balers", subtext: "High-density container briquetting" },
    { value: "55 km", label: "Proximity to JNPT Port", subtext: "Nhava Sheva ocean container hub" },
  ],

  // ---- MANUFACTURING DEPARTMENTS & MACHINERY ----
  departments: [
    {
      id: "scrap-processing",
      title: "Scrap Processing, Sorting & High-Density Baling",
      badge: "Primary Yard Operations",
      summary:
      "Equipped with heavy hydraulic scrap balers and automated segregation lines capable of compressing loose sheet and extrusion scrap into export-ready high-density briquettes for maximum container weight optimization.",
      equipment: [
        {
          name: "500-Ton 3-Way Heavy Hydraulic Scrap Baling Press",
          makeOrOrigin: "High-Pressure Hydraulic Automation",
          capacityOrSpecs: "Bale Size: 400 x 400 mm | Density: 1.8 to 2.2 g/cm³",
          description: "Transforms loose Zorba, aluminium sheet scrap, and copper wire into rigid, high-density blocks ideal for rapid furnace charging.",
        },
        {
          name: "High-Torque Rotary Scrap Shredder & Trommel",
          makeOrOrigin: "Heavy Industrial Dual-Shaft",
          capacityOrSpecs: "Throughput: 8-10 MT per hour | Uniform size reduction",
          description: "Shreds bulky non-ferrous mixed scrap and automotive castings into uniform furnace-ready chips for clean magnetic separation.",
        },
        {
          name: "Automated Eddy-Current Non-Ferrous Separator",
          makeOrOrigin: "Rare-Earth High-Intensity Rotor",
          capacityOrSpecs: "Belt Width: 1,200 mm | 99% Non-ferrous separation",
          description: "Automatically segregates non-ferrous metals (Aluminium, Copper, Brass) from plastics, rubber, and residual ferrous fractions.",
        },
        {
          name: "100 MT Electronic Computerized Weighbridge",
          makeOrOrigin: "NABL Calibrated Digital Load Cells",
          capacityOrSpecs: "Gross Weight: 100 MT | Tare Accuracy ±10 kg",
          description: "Full CCTV camera surveillance and computerized weighment slips generated for every inward container and outward consignment.",
        },
      ],
    },
    {
      id: "foundry-melting",
      title: "Induction Melting & Continuous Ingot Casting",
      badge: "Smelting & Refining",
      summary:
        "Secondary smelting facility equipped with medium-frequency induction crucibles and gas-fired tilting reverberatory furnaces with automated melt degassing to eliminate dissolved hydrogen.",
      equipment: [
        {
          name: "Medium-Frequency Induction Smelting Crucibles",
          makeOrOrigin: "Solid-State Controlled Induction",
          capacityOrSpecs: "Batch Capacity: 1,500 kg per heat | Fast melt cycle",
          description: "Dedicated melting furnaces for high-purity continuous cast copper wire bars and specialized brass alloy formulation.",
        },
        {
          name: "Tilting Reverberatory Aluminium Smelting Furnaces",
          makeOrOrigin: "Gas-Fired with Computerized Temp Controls",
          capacityOrSpecs: "Holding Capacity: 5 MT | Accurate ±5°C temperature control",
          description: "Used for high-volume secondary aluminium alloy refinement (ADC12 / LM6) with active dross-skimming chambers.",
        },
        {
          name: "Rotary Nitrogen Degassing & Ceramic Foam Filter",
          makeOrOrigin: "Dual Graphite Rotor Technology",
          capacityOrSpecs: "Ceramic Foam: 20-30 PPI | Density Index < 1.0%",
          description: "Purges dissolved hydrogen gas and captures micro-inclusions before metal flows into continuous casting moulds.",
        },
        {
          name: "Automated Ingot Casting & Stacking Conveyor",
          makeOrOrigin: "Variable Speed Water-Cooled Moulds",
          capacityOrSpecs: "Capacity: 3 MT/hr | Notched trapezoidal ingot format",
          description: "Cools and automatically discharges uniform, smooth-surface ingots free from cold-shuts or internal air cavities.",
        },
      ],
    },
    {
      id: "testing-lab",
      title: "Metallurgical Quality & Spectro Testing Laboratory",
      badge: "Quality Assurance",
      summary:
        "Every single furnace charge and incoming scrap consignment is validated via optical emission spectrometry. Chemical analysis certificates are generated per heat number and stored in our digital archives.",
      equipment: [
        {
          name: "German Optical Emission Spectrometer (OES)",
          makeOrOrigin: "Thermo / SPECTRO Multi-Matrix",
          capacityOrSpecs: "Analyzes 24+ elements including Cu, Zn, Al, Pb, Sn, Ni, Fe, Si",
          description: "Provides quantitative element percentages down to 0.0001% (ppm) accuracy within 30 seconds of sample pouring.",
        },
        {
          name: "Handheld Thermo Niton XRF Metal Analyzers",
          makeOrOrigin: "Thermo Scientific Golden Standard",
          capacityOrSpecs: "Instant Positive Material Identification (PMI)",
          description: "Used by inward yard inspectors to verify alloy grades (e.g. distinguishing 304 from 316 stainless) directly inside containers.",
        },
        {
          name: "Specific Gravity & Density Index Testing Unit",
          makeOrOrigin: "Reduced Pressure Test (RPT)",
          capacityOrSpecs: "Vacuum Solidification Chamber",
          description: "Calculates hydrogen porosity in molten aluminium prior to tapping, guaranteeing zero blister or gas porosity.",
        },
      ],
    },
  ],

  // ---- THIRD-PARTY AUDIT & FACTORY INSPECTION PROTOCOL ----
  auditProtocol: {
    title: "Open Yard Inspection & Inward Sourcing Protocol",
    description:
      "At MRL, we welcome pre-shipment inspections and yard audits from international buyers, foundry metallurgists, and independent third-party agencies (SGS, TUV, Bureau Veritas, Alex Stewart).",
    points: [
      "Live witnessing of OES spectrometer sample burns for each production batch",
      "Full traceability back to container bill of lading and inward scrap lot documentation",
      "Container stuffing supervised under high-resolution CCTV with timestamped photographic proof",
      "Weighbridge cross-calibration certificates provided from the Department of Legal Metrology",
    ],
  },
};
