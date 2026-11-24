// =============================================================================
// INFRASTRUCTURE DOMAIN TYPES (Entity / DTO Layer)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this would be:
//
//   public record PlantMetric(String value, String label, String subtext) {}
//   public record EquipmentItem(String name, String make, String capacity, String purpose) {}
//   public record InfrastructureDepartment(String id, String title, String summary, List<EquipmentItem> equipment) {}
//
// Separating this into types guarantees that when you onboard a client with
// 50 machines, every entry follows a consistent schema.
// =============================================================================

export type PlantMetric = {
  value: string;
  label: string;
  subtext?: string;
};

export type EquipmentItem = {
  name: string;
  makeOrOrigin: string; // e.g. "Taiwan", "Germany", "In-House PLC"
  capacityOrSpecs: string; // e.g. "2,200 Metric Tons", "±0.005 mm"
  description: string;
};

export type InfrastructureDepartment = {
  id: string;
  title: string;
  badge: string;
  summary: string;
  equipment: EquipmentItem[];
};

export type AuditProtocol = {
  title: string;
  description: string;
  points: string[];
};

export type InfrastructurePageData = {
  metrics: PlantMetric[];
  departments: InfrastructureDepartment[];
  auditProtocol?: AuditProtocol;
};
