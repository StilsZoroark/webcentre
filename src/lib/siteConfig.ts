// =============================================================================
// SITE CONFIGURATION & MULTI-TENANT PROFILE SELECTOR
// =============================================================================
// Spring Boot Analogy: This operates like `@Profile("apex")` or `@Profile("metalloys")`.
// Switching this single constant re-themes the entire application, swaps the catalog,
// updates certifications, hero copy, and contact info across all pages instantaneously.
// =============================================================================

import type { SiteConfig } from "@/types/site";
import { metalloysProfile } from "@/config/profiles/metalloys";
import { apexPrecisionProfile } from "@/config/profiles/apexPrecision";

export type ProfileKey = "apex" | "metalloys";

export const PROFILES: Record<ProfileKey, SiteConfig> = {
  apex: apexPrecisionProfile,
  metalloys: metalloysProfile,
};

// --- CHOOSE ACTIVE PROFILE HERE ---
// "apex"      -> Flagship General Showcase (Sapphire blue, 5-Axis Aerospace CNC)
// "metalloys" -> Metalloys Recycling Limited (Molten copper, Alloys & Scrap)
export const ACTIVE_PROFILE: ProfileKey = "apex";

export const siteConfig: SiteConfig = PROFILES[ACTIVE_PROFILE];
