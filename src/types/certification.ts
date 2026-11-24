// =============================================================================
// CERTIFICATION DOMAIN TYPES (Entity / DTO Layer)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this represents your Compliance DTO:
//
//   public record CertificationRecord(
//       String id,
//       String title,
//       String standardCode,      // e.g. "ISO 9001:2015", "EN 10204 Type 3.1"
//       String issuingBody,       // e.g. "TUV NORD", "BSI", "SGS", "Bureau Veritas"
//       String scopeSummary,      // What this certificate authorizes
//       String category,          // "management", "product-standards", "environmental", "trade"
//       String validityInfo
//   ) {}
// =============================================================================

export type CertificationCategory =
  | "management"
  | "product-standards"
  | "environmental"
  | "trade";

export type CertificationRecord = {
  id: string;
  title: string;
  standardCode: string;
  issuingBody: string;
  scopeSummary: string;
  category: CertificationCategory;
  validityInfo?: string;
  badge?: string;
};

export type CompliancePillar = {
  title: string;
  code: string;
  description: string;
};
