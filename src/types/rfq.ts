// =============================================================================
// RFQ (REQUEST FOR QUOTATION) SCHEMA & DTO LAYER
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your validated Request DTO:
//
//   public class QuoteRequestDto {
//       @NotBlank(message = "Full name is required")
//       @Size(min = 2, max = 100)
//       private String fullName;
//
//       @NotBlank(message = "Work email is required")
//       @Email(message = "Please enter a valid business email")
//       private String email;
//
//       @NotBlank(message = "Company name is required")
//       private String companyName;
//
//       @NotBlank(message = "Destination country is required")
//       private String country;
//
//       private String incoterm; // FOB, CIF, CFR, EXW
//       private String destinationPort;
//       private String estimatedQuantity;
//       private String message;
//       private String honeypot; // Bot trap
//   }
//
// In TypeScript, Zod provides the exact same compile-time + runtime validation.
// The single `QuoteFormSchema` is used on BOTH:
//   1. The browser form (instant client validation without server roundtrip)
//   2. The backend API route (strict server-side payload validation)
// =============================================================================

import { z } from "zod";

export const QuoteFormSchema = z.object({
  // Buyer Identity
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name exceeds 100 characters"),

  email: z
    .string()
    .email("Please provide a valid corporate email address"),

  phone: z
    .string()
    .min(6, "Please include country code and phone/WhatsApp number")
    .max(30, "Phone number too long"),

  companyName: z
    .string()
    .min(2, "Company name is required for commercial quotation"),

  country: z
    .string()
    .min(2, "Destination country is required for export CIF/FOB logistics"),

  // Technical & Commercial Scope
  productCategory: z
    .string()
    .min(1, "Please select an export category or service"),

  estimatedQuantity: z
    .string()
    .min(1, "Please indicate estimated order volume or trial quantity"),

  incoterm: z
    .enum(["FOB", "CIF", "CFR", "EXW"], {
      error: "Please select an Incoterm (e.g. CIF or FOB)",
    })
    .default("CIF"),

  destinationPort: z
    .string()
    .max(100, "Port name too long")
    .optional()
    .or(z.literal("")),

  specificationsNote: z
    .string()
    .min(10, "Please briefly describe alloys, dimensions, or annual volume")
    .max(2000, "Message exceeds 2000 characters"),

  // Security: Honeypot Anti-Spam field
  // Real human users never see or fill this. If a spam bot fills it, we reject!
  _gotcha: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

// Infer TypeScript type directly from Zod schema (Single Source of Truth)
export type QuoteFormData = z.infer<typeof QuoteFormSchema>;
