// =============================================================================
// UTILITY FUNCTIONS — Small helpers used across the project
// =============================================================================
// In Java, this would be your "StringUtils" or "CommonUtils" class.
// In TS/React, we use a utility file with pure functions.
//
// The `cn()` function below is an industry-standard pattern for combining
// Tailwind CSS class names conditionally. You'll see it in almost every
// professional Next.js project.
// =============================================================================

/**
 * Combines multiple class name strings, filtering out falsy values.
 *
 * Usage:
 *   cn("bg-blue-500", isActive && "text-white", !isActive && "text-gray-500")
 *
 * Java equivalent concept:
 *   String.join(" ", Stream.of(classes).filter(Objects::nonNull).toList())
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
