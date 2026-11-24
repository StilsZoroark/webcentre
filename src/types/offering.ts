// =============================================================================
// OFFERING DETAIL DOMAIN TYPES (Entity / DTO Layer)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your Domain Entity or Data Transfer Object (DTO):
//
//   public record TechnicalSpecification(
//       String parameter,
//       String value,
//       String standard
//   ) {}
//
//   public record OfferingDetail(
//       String slug,
//       String title,
//       String category,
//       String summary,
//       List<TechnicalSpecification> specs,
//       List<String> applications,
//       String moq,
//       String leadTime,
//       String exportPackaging
//   ) {}
//
// In TypeScript, we use type aliases with strict typing so the compiler
// guarantees that no required export specification field is missing.
// =============================================================================

/** A single technical specification row (e.g. Alloy: 6063-T6, Standard: ASTM B221) */
export type TechnicalSpec = {
  parameter: string; // e.g. "Available Alloys", "Wall Thickness", "Tolerances"
  value: string;     // e.g. "6063, 6061, 6082", "0.8 mm to 25 mm"
  standard?: string; // e.g. "ASTM B221", "DIN 17615", "EN 755"
};

/** Complete specification record for a product category or service line */
export type OfferingDetail = {
  // Primary Key / Unique URL path (like an indexed @Id field in JPA)
  slug: string;

  // Header & Overview
  title: string;
  category: string;
  summary: string;
  badge?: string;
  imageUrl?: string; // High-resolution real industrial photograph

  // Technical Domain Data (Crucial for foreign procurement engineers)
  specifications: TechnicalSpec[];
  alloyGrades: string[];
  applications: string[];

  // Commercial & Export Terms (Crucial for procurement managers)
  moq: string;               // Minimum Order Quantity (e.g., "500 kg per section")
  leadTime: string;          // e.g., "Die Development: 10-14 days | Bulk: 20 days"
  exportPackaging: string;   // e.g., "ISPM-15 heat-treated wooden crates, VCI paper"
  certifications: string[];  // e.g., ["EN 10204 3.1 MTC", "ISO 9001:2015"]
};
