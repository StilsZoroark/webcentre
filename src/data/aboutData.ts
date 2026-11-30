// =============================================================================
// ABOUT US DATA STORE — MULTI-PROFILE AWARE
// =============================================================================
// Dynamically supplies company journey, leadership profiles, and core values
// based on the currently active client profile (MRL vs Apex Precision).
// =============================================================================

import type { AboutPageData } from "@/types/about";
import { siteConfig } from "@/lib/siteConfig";

// -----------------------------------------------------------------------------
// 1. METALLOYS RECYCLING LIMITED (MRL) ABOUT DATA
// -----------------------------------------------------------------------------
const metalloysAboutData: AboutPageData = {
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
        "Achieved ISO 9001:2015 certification and installed in-house German Optical Emission Spectrometers (OES) and portable XRF guns for instant chemical composition assay.",
    },
    {
      year: "Present",
      title: "3rd Generation Leadership & 30,000 MT Annual Output",
      badge: "Global Footprint",
      description:
        "Driven forward on fast-track mode by 3rd-generation leadership. Importing containerized scrap from Europe, USA, and Far East, and supplying certified non-ferrous ingots to India's automotive and electrical sectors.",
    },
  ],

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

// -----------------------------------------------------------------------------
// 2. APEX PRECISION TECHNOLOGIES (GENERAL SHOWCASE) ABOUT DATA
// -----------------------------------------------------------------------------
const apexAboutData: AboutPageData = {
  milestones: [
    {
      year: "1991",
      title: "Toolroom Foundation in Navi Mumbai",
      badge: "Inception",
      description:
        "Established as a precision tool & die shop serving domestic automotive manufacturers with high-accuracy jigs, fixtures, and stamping dies.",
    },
    {
      year: "2002",
      title: "Transition to CNC Machining Centers",
      badge: "Modernization",
      description:
        "Commissioned our first multi-axis CNC milling and turning centers from Mazak, transitioning into direct component manufacturing for global export markets.",
    },
    {
      year: "2012",
      title: "AS9100 Aerospace Certification & 5-Axis Cells",
      badge: "Aerospace Entry",
      description:
        "Achieved AS9100D aerospace certification. Invested in simultaneous 5-axis DMG MORI machining cells to manufacture critical structural titanium and aluminium airframe components.",
    },
    {
      year: "2019",
      title: "Automated Robotic Palletizing & Zeiss Metrology Lab",
      badge: "Industry 4.0",
      description:
        "Expanded into our 75,000 sq.ft Trans-Thane facility with 150+ CNC spindles, automated robotic pallet changers, and a temperature-controlled Zeiss 3D CMM metrology laboratory.",
    },
    {
      year: "Present",
      title: "Tier-1 Global Supplier to 45+ Nations",
      badge: "Global Leadership",
      description:
        "Delivering mission-critical precision machined assemblies, EV powertrain castings, and medical components with zero defect PPM rates and 99.6% on-time delivery records.",
    },
  ],

  leadership: [
    {
      name: "Dr. Rajiv Mehta",
      role: "Managing Director & Chief Engineer",
      credentials: "Ph.D. in Mechanical Engineering, 35+ Years Precision Machining Experience",
      statement:
        "At Apex, precision is not a specification—it is our culture. By uniting sub-micron metrology with multi-axis automated machining cells, we deliver complex mission-critical components that empower global aerospace and medical innovation.",
    },
    {
      name: "Mr. Sanjay Deshmukh",
      role: "VP — Operations & Metrology",
      credentials: "Ex-HAL Aerospace Quality Lead, AS9100 Lead Auditor",
      statement:
        "Zero-defect manufacturing requires uncompromised discipline. From incoming raw material spectroscopy to Zeiss coordinate measuring machines, our engineering team guarantees 100% lot traceability on every exported assembly.",
    },
  ],

  values: [
    {
      title: "Sub-Micron Precision Guarantee",
      highlight: "±0.005 mm Dimensional Tolerance",
      icon: "audit",
      description:
        "Every production batch is verified via high-precision Zeiss PRISMO CMMs in temperature-controlled cleanrooms. We provide complete AS9102 First Article Inspection reports with full GD&T compliance.",
    },
    {
      title: "100% Heat-Lot Traceability",
      highlight: "Certified Mill Test Reports (MTC 3.1)",
      icon: "purity",
      description:
        "We source aerospace-grade raw materials exclusively from DFARS and ISO-certified mills. Fiber laser serialization ensures lifetime cradle-to-grave traceability for mission-critical parts.",
    },
    {
      title: "Rapid 72-Hour DFM Turnaround",
      highlight: "Compressing Time-to-Market",
      icon: "delivery",
      description:
        "Our engineering team provides comprehensive Design for Manufacturability (DFM) feedback and fast-track 5-axis prototyping within 72 hours, accelerating product launch cycles.",
    },
  ],

  markets: [
    {
      region: "North America (Commercial Aviation & Defense)",
      countries: "United States, Canada",
      sectors: "Airframe structural bulkheads, avionics enclosures, satellite sensor mounts",
    },
    {
      region: "European Union & UK (Medical & Robotics)",
      countries: "Germany, United Kingdom, Switzerland, France",
      sectors: "Surgical robotic end-effectors, high-pressure fluid valves, precision optics",
    },
    {
      region: "Asia-Pacific & Domestic (Automotive EV & Telecom)",
      countries: "India, Japan, Singapore, UAE",
      sectors: "EV battery inverter housings, high-pressure die-castings, 5G telecom heat sinks",
    },
  ],
};

// Profile-aware dynamic resolver
export const aboutData: AboutPageData =
  siteConfig.companyShortName === "MRL" ? metalloysAboutData : apexAboutData;
