// =============================================================================
// ABOUT US DATA STORE — METALLOYS RECYCLING LIMITED (MRL)
// =============================================================================
// 37-Year Corporate Journey, Porwal Family Leadership, and Circular Metallurgy Creed.
// =============================================================================

import type { AboutPageData } from "@/types/about";

export const aboutData: AboutPageData = {
  // ---- 1. COMPANY JOURNEY & MILESTONES ----
  milestones: [
    {
      year: "1987",
      title: "Founding & Incorporation in Mumbai",
      badge: "Inception",
      description:
        "Incorporated under the visionary leadership of Promoter Directors Mr. Vijay Porwal and Mr. Ambalal Porwal as a dedicated non-ferrous metal recycling and trading enterprise in Mumbai.",
    },
    {
      year: "1996",
      title: "Secondary Copper & Brass Smelting Lines",
      badge: "Manufacturing Leap",
      description:
        "Transitioned from pure trading into secondary smelting and ingot casting, commissioning oil and induction melting furnaces to produce high-purity copper wire bars and foundry brass ingots.",
    },
    {
      year: "2008",
      title: "Relocation to 50,000+ Sq.Ft Saravali MIDC Yard",
      badge: "Yard Expansion",
      description:
        "Acquired plot 9B/2 in Saravali MIDC, Kalyan-Bhiwandi industrial zone. Installed heavy 500-ton 3-way hydraulic scrap balers and rotary shredders within 55 km of Nhava Sheva (JNPT) port.",
    },
    {
      year: "2017",
      title: "ISO 9001:2015 & German OES Spectrometer Lab",
      badge: "Technology Upgrade",
      description:
        "Achieved ISO 9001:2015 certification and installed in-house German Optical Emission Spectrometers (OES) and portable XRF guns for instant chemical composition assay.", // VPQS/91/023
    },
    {
      year: "Present",
      title: "3rd Generation Leadership & 30,000 MT Annual Output",
      badge: "Global Footprint",
      description:
        "Driven forward on fast-track mode by 3rd-generation leadership. Importing containerized scrap from Europe, USA, and Far East, and supplying certified non-ferrous ingots to India's automotive and electrical sectors.",
    },
  ],

  // ---- 2. LEADERSHIP & TECHNICAL GOVERNANCE ----
  leadership: [
    {
      name: "Mr. Vijay Porwal",
      role: "Promoter Director & Chairman",
      credentials: "Almost 4 Decades of Non-Ferrous Metal Experience",
      statement:
        "Since our incorporation in 1987, MRL has held true to its founding principles: complete customer satisfaction through honest, straightforward dealings, uncompromising product quality, and strict adherence to international delivery schedules.",
    },
    {
      name: "Mr. Ambalal Porwal",
      role: "Promoter Director — Plant & Operations",
      credentials: "35+ Years Foundry & Yard Operations Veteran",
      statement:
        "Scientific metal recycling is the single most vital pillar for environmental conservation. Every metric ton of secondary aluminium and copper we refine saves up to 95% of the energy consumed by virgin mining while preserving our planet's natural ore reserves.",
    },
  ],

  // ---- 3. THE CIRCULAR METALLURGY CREED (Core Values) ----
  values: [
    {
      title: "Honest & Fair Business Ethics",
      highlight: "39 Years of Financial Trust",
      icon: "audit",
      description:
        "We have built our reputation across Europe, the USA, and India on unblemished banking records, prompt Letter of Credit (LC at Sight) settlements, and reliable contractual execution.",
    },
    {
      title: "100% Spectrometric Assay Guarantee",
      highlight: "Zero Off-Spec Tolerance",
      icon: "purity",
      description:
        "No ingot leaves our Saravali yard without an OES chemical assay burn. We ensure that exact elemental compositions stamped on test certificates match the physical metal down to ppm levels.",
    },
    {
      title: "Conserving Natural Resources",
      highlight: "95% Carbon Footprint Reduction",
      icon: "delivery",
      description:
        "Metals can be recycled infinitely without losing their mechanical or electrical properties. MRL empowers the green supply chains of automotive, electrical, and plumbing manufacturers worldwide.",
    },
  ],

  // ---- 4. GLOBAL SOURCING & EXPORT CORRIDORS ----
  markets: [
    {
      region: "European Union & UK (Import Sourcing)",
      countries: "United Kingdom, Germany, Netherlands, Poland, Belgium",
      sectors: "Zorba 95/5, shredded stainless steel melting scrap, clean auto castings",
    },
    {
      region: "North America (Import Sourcing)",
      countries: "United States, Canada",
      sectors: "No. 1 Bare Bright copper wire (Berry), yellow brass (Honey), Taint/Tabor sheet scrap",
    },
    {
      region: "Domestic & Asian Foundries (Alloy Supply)",
      countries: "India (Nationwide), UAE, Far East",
      sectors: "Automotive engine die-casters, electrical busbar manufacturers, sanitary faucet foundries",
    },
  ],
};
