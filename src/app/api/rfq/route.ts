// =============================================================================
// BACKEND API ROUTE CONTROLLER: POST /api/rfq
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your @RestController:
//
//   @RestController
//   @RequestMapping("/api/rfq")
//   public class RfqApiController {
//
//       @PostMapping
//       public ResponseEntity<?> handleRfqSubmission(
//           @Valid @RequestBody QuoteRequestDto dto,
//           BindingResult bindingResult
//       ) {
//           if (bindingResult.hasErrors()) {
//               return ResponseEntity.badRequest().body(bindingResult.getAllErrors());
//           }
//           if (StringUtils.hasText(dto.getHoneypot())) {
//               return ResponseEntity.ok().build(); // Silently drop bot
//           }
//           emailService.sendNotification(dto);
//           return ResponseEntity.ok(new ApiResponse("Quotation received"));
//       }
//   }
// =============================================================================

import { NextResponse } from "next/server";
import { QuoteFormSchema } from "@/types/rfq";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Strict Server-Side Validation using Zod (like @Valid in Spring)
    const result = QuoteFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = result.data;

    // 2. Security: Honeypot Bot Trap Check
    // If the hidden field was filled out, a bot scraper hit this endpoint.
    // We return a fake 200 so the bot thinks it succeeded, but we drop the lead.
    if (data._gotcha && data._gotcha.length > 0) {
      return NextResponse.json(
        { success: true, message: "Request received" },
        { status: 200 },
      );
    }

    // 3. Log received RFQ (In production, forward to Resend, SendGrid, or CRM)
    console.log("=== [NEW EXPORT RFQ RECEIVED] ===");
    console.log(`From: ${data.fullName} (${data.companyName}) - ${data.country}`);
    console.log(`Email: ${data.email} | Phone: ${data.phone}`);
    console.log(`Product: ${data.productCategory} | Volume: ${data.estimatedQuantity}`);
    console.log(`Incoterm: ${data.incoterm} | Port: ${data.destinationPort ?? "N/A"}`);
    console.log(`Specs: ${data.specificationsNote}`);
    console.log("=================================");

    // In a future increment: integrate with Resend or Web3Forms API
    // For now, return a successful response with an RFQ reference number
    const referenceNumber = `RFQ-${Date.now().toString().slice(-6)}`;

    return NextResponse.json(
      {
        success: true,
        referenceNumber,
        message:
          "Your Request for Quotation has been logged. Our export engineering team will review your specifications and respond with an initial proforma estimate within 24 hours.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("RFQ submission server error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while processing your quotation request.",
      },
      { status: 500 },
    );
  }
}
