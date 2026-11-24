// =============================================================================
// NAVIGATION BUILDER UTILITY
// =============================================================================
// In Java terms: This is a Factory / Builder method.
//
// Why build nav dynamically?
// Instead of hardcoding "Products" or "Services" into navigation, this builder
// inspects `siteConfig.offerings.mode`:
//   - "products" -> Adds a "Products" dropdown with all product categories
//   - "services" -> Adds a "Services" dropdown with all service categories
//   - "both"     -> Adds BOTH dropdowns automatically!
//
// If a client specifies their own manual `mainNav` array, this builder
// respects that as an override.
// =============================================================================

import type { NavItem, NavGroup, SiteConfig, OfferingSectionConfig } from "@/types/site";

/** Converts an OfferingSectionConfig into a NavGroup with a dropdown */
function toNavGroup(offering: OfferingSectionConfig): NavGroup {
  return {
    label: offering.label,
    href: offering.basePath,
    children: offering.categories.map((cat) => ({
      label: cat.title,
      href: `${offering.basePath}/${cat.slug}`,
    })),
  };
}

/**
 * Returns the final navigation structure for the header and footer.
 * Guarantees a non-null array of navigation items.
 */
export function getNavigation(config: SiteConfig): (NavItem | NavGroup)[] {
  // If the client has supplied a manual navigation override, use it
  if (config.mainNav && config.mainNav.length > 0) {
    return config.mainNav;
  }

  const { offerings } = config;
  const dynamicOfferings: (NavItem | NavGroup)[] = [];

  if (offerings.mode === "products" || offerings.mode === "services") {
    // Single offering mode (either Products OR Services)
    dynamicOfferings.push(toNavGroup(offerings.primary));
  } else if (offerings.mode === "both") {
    // Hybrid mode (both Products AND Services)
    dynamicOfferings.push(toNavGroup(offerings.primary));
    if (offerings.secondary) {
      dynamicOfferings.push(toNavGroup(offerings.secondary));
    }
  }

  return [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    ...dynamicOfferings,
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Certifications", href: "/certifications" },
    { label: "Contact", href: "/contact" },
  ];
}
