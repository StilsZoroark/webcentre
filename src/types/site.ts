// =============================================================================
// SITE TYPES — Think of these as Java Interfaces / DTOs
// =============================================================================
// In Java:   public interface NavItem { String label(); String href(); }
// In TS:     type NavItem = { label: string; href: string; }
//
// These types define the SHAPE of our data. Every component that reads from
// siteConfig will know exactly what fields are available — TypeScript will
// yell at you (like Java) if you misspell a field or forget a required one.
// =============================================================================

/** Visual branding theme presets */
export type ThemePreset = "molten" | "sapphire" | "emerald" | "obsidian";

/** A single navigation link */
export type NavItem = {
  label: string;
  href: string;
};

/** An animated metric for the hero credibility bar */
export type StatItem = {
  target: number;
  suffix: string;
  label: string;
};

/** Optional custom hero copy configuration */
export type HeroConfig = {
  badge?: string;                // e.g. "Est. 1987 | ISO 9001:2015"
  headlinePrefix?: string;       // e.g. "Pioneering"
  headlineHighlight: string;     // e.g. "Circular Metallurgy" or "5-Axis Precision CNC"
  headlineSuffix?: string;       // e.g. "& Secondary Alloys"
  subheadline: string;           // Summary paragraph
  primaryCtaText?: string;       // Defaults to "Request a Quote"
  primaryCtaHref?: string;       // Defaults to "/quote"
  secondaryCtaText?: string;     // Defaults to "Our Capabilities"
  secondaryCtaHref?: string;     // Defaults to "/services" or "/products"
  stats?: StatItem[];            // 4 trust stats shown below CTAs
};

/** Optional custom Why Choose Us section copy */
export type WhyChooseUsConfig = {
  badge?: string;
  headline?: string;
  description?: string;
};

/** A group of nav links with an optional dropdown */
export type NavGroup = {
  label: string;
  href?: string; // Optional — group header might not be clickable
  children?: NavItem[]; // Dropdown items (undefined = no dropdown)
};

/** Company contact information */
export type ContactInfo = {
  phone: string[];
  email: string[];
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  whatsapp?: string; // Optional — not all companies use WhatsApp
};

/** Social media links */
export type SocialLink = {
  platform: "linkedin" | "facebook" | "twitter" | "instagram" | "youtube";
  url: string;
};

/** Company certification / trust badge */
export type Certification = {
  name: string; // e.g., "ISO 9001:2015"
  description?: string;
};

/** A concrete capability/trust pillar for the "Why Choose Us" section */
export type TrustPillar = {
  title: string;
  highlight: string; // e.g. "±0.02 mm" or "100% Spectrometer Tested"
  description: string;
  badge?: string;
  icon: "quality" | "infrastructure" | "packaging" | "standards";
};

// =============================================================================
// OFFERINGS TYPES (Products vs Services Switch)
// =============================================================================
// Like a Java Enum: public enum OfferingMode { PRODUCTS, SERVICES, BOTH }
export type OfferingMode = "products" | "services" | "both";

/** A single product category or service line (e.g. "Aluminium Extrusions" or "CNC Machining") */
export type OfferingCategory = {
  title: string;
  slug: string;
  description?: string;
  imageUrl?: string;
};

/** Configuration for either the Products or Services catalog */
export type OfferingSectionConfig = {
  label: string;       // "Products", "Services & Capabilities", "Solutions"
  basePath: string;    // "/products" or "/services"
  ctaText: string;     // "View Products", "Explore Capabilities"
  badge?: string;      // Custom section badge (e.g. "Alloy & Ingot Supply")
  headline?: string;   // Custom section heading
  description?: string;// Custom section summary text
  categories: OfferingCategory[];
};

/** The master offering setup for the business */
export type BusinessOfferingsConfig = {
  mode: OfferingMode;
  primary: OfferingSectionConfig;
  secondary?: OfferingSectionConfig; // Used when mode is "both"
};

/** The complete site configuration type */
export type SiteConfig = {
  // --- IDENTITY ---
  companyName: string;
  companyShortName: string; // For mobile / logo text
  theme?: ThemePreset; // Visual color theme preset ("molten" | "sapphire" | "emerald" | "obsidian")
  logoUrl?: string; // Path to brand logo image
  tagline: string;
  description: string; // Used in SEO meta description
  foundedYear: number;
  yearsOfExperience?: number;

  // --- URLS ---
  baseUrl: string; // e.g., "https://www.example.com"

  // --- CORE BUSINESS OFFERINGS (Smart Switch) ---
  offerings: BusinessOfferingsConfig;

  // --- NAVIGATION (Can be custom-provided or auto-generated) ---
  mainNav?: (NavItem | NavGroup)[];

  // --- CONTACT ---
  contact: ContactInfo;
  socialLinks: SocialLink[];

  // --- TRUST ---
  certifications: Certification[];
  trustPillars: TrustPillar[];

  // --- SECTION COPY OVERRIDES (For Rapid Client Rebranding) ---
  hero?: HeroConfig;
  whyChooseUs?: WhyChooseUsConfig;

  // --- BUSINESS-SPECIFIC ---
  iecCode?: string; // Import Export Code (India-specific)
  gstNumber?: string;
  cinNumber?: string; // Corporate Identity Number (Registrar of Companies)
  msmeUan?: string;   // Udyam / MSME Registration Number
  dunsNumber?: string;
};
