// =============================================================================
// ABOUT US DOMAIN TYPES (Entity / DTO Layer)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, these would be your corporate profile DTOs:
//
//   public record CompanyMilestone(String year, String title, String description, String badge) {}
//   public record LeadershipProfile(String name, String role, String experience, String statement) {}
//   public record CorporateValue(String title, String highlight, String description) {}
// =============================================================================

export type CompanyMilestone = {
  year: string;
  title: string;
  badge: string;
  description: string;
};

export type LeadershipProfile = {
  name: string;
  role: string;
  credentials: string;
  statement: string;
};

export type CorporateValue = {
  title: string;
  highlight: string;
  description: string;
  icon: "purity" | "delivery" | "audit";
};

export type ExportMarket = {
  region: string;
  countries: string;
  sectors: string;
};

export type AboutPageData = {
  milestones: CompanyMilestone[];
  leadership: LeadershipProfile[];
  values: CorporateValue[];
  markets: ExportMarket[];
};
