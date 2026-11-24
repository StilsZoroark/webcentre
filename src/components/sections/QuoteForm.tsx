// =============================================================================
// QUOTE FORM COMPONENT (Interactive Client Component)
// =============================================================================
// "use client" is required because this component manages:
//   - Form input state
//   - Client-side validation feedback
//   - Asynchronous POST fetch to /api/rfq
//   - Reading URL query parameters (?product=...)
// =============================================================================
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { QuoteFormSchema, type QuoteFormData } from "@/types/rfq";
import { Button } from "@/components/ui/Button";

export function QuoteForm() {
  const searchParams = useSearchParams();
  const preselectedProduct = searchParams.get("product") || searchParams.get("category") || "";

  // Form Field State
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    country: "",
    productCategory: preselectedProduct || siteConfig.offerings.primary.categories[0]?.title || "",
    estimatedQuantity: "",
    incoterm: "CIF",
    destinationPort: "",
    specificationsNote: preselectedProduct ? `Inquiring regarding ${preselectedProduct}. Required specifications: ` : "",
    _gotcha: "",
  });

  // UI States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  // Field change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error as user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    // 1. Run Client-side validation via Zod
    const validationResult = QuoteFormSchema.safeParse(formData);

    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      const issues = validationResult.error.issues;
      for (const issue of issues) {
        const fieldName = String(issue.path[0]);
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // 2. Dispatch to backend API route
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setServerError(result.message || "Failed to submit quotation. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // 3. Display success screen
      setSubmissionSuccess({
        referenceNumber: result.referenceNumber ?? "RFQ-CONFIRMED",
        message: result.message,
      });
    } catch (err) {
      console.error("Submission error:", err);
      setServerError("Network connection issue. Please check your internet or reach us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Collect all category choices from active offering configuration
  const productOptions = [
    ...siteConfig.offerings.primary.categories.map((c) => c.title),
    ...(siteConfig.offerings.secondary?.categories.map((c) => c.title) ?? []),
    "Other / Custom Specification",
  ];

  // If form was successfully submitted, show clean B2B confirmation screen
  if (submissionSuccess) {
    return (
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <span className="mt-4 inline-block font-mono text-xs font-bold uppercase tracking-wider text-secondary">
          Reference: {submissionSuccess.referenceNumber}
        </span>

        <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
          Quotation Request Logged
        </h3>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
          {submissionSuccess.message}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            variant="outline"
            onClick={() => {
              setSubmissionSuccess(null);
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                companyName: "",
                country: "",
                productCategory: siteConfig.offerings.primary.categories[0]?.title || "",
                estimatedQuantity: "",
                incoterm: "CIF",
                destinationPort: "",
                specificationsNote: "",
                _gotcha: "",
              });
            }}
          >
            Submit Another RFQ
          </Button>

          <Button href="/" variant="primary">
            Return to Homepage
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {serverError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400">
          {serverError}
        </div>
      )}

      {/* ---- ROW 1: Name & Work Email ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Full Name <span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Corporate Email <span className="text-secondary">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      {/* ---- ROW 2: Phone/WhatsApp & Company Name ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Phone / WhatsApp <span className="text-secondary">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 555-019-2834"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Company Name <span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Global Industrial Ltd"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.companyName && <p className="mt-1 text-xs text-red-500">{errors.companyName}</p>}
        </div>
      </div>

      {/* ---- ROW 3: Country & Category Selection ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Destination Country <span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="e.g. Germany, USA, UAE"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.country && <p className="mt-1 text-xs text-red-500">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="productCategory" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Product / Capability <span className="text-secondary">*</span>
          </label>
          <select
            id="productCategory"
            name="productCategory"
            value={formData.productCategory}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.productCategory && <p className="mt-1 text-xs text-red-500">{errors.productCategory}</p>}
        </div>
      </div>

      {/* ---- ROW 4: Estimated Quantity, Incoterm & Destination Port ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="estimatedQuantity" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Estimated Quantity <span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="estimatedQuantity"
            name="estimatedQuantity"
            value={formData.estimatedQuantity}
            onChange={handleChange}
            placeholder="e.g. 5,000 kg / 1 FCL"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.estimatedQuantity && <p className="mt-1 text-xs text-red-500">{errors.estimatedQuantity}</p>}
        </div>

        <div>
          <label htmlFor="incoterm" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Incoterm
          </label>
          <select
            id="incoterm"
            name="incoterm"
            value={formData.incoterm}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="CIF">CIF (Cost, Insurance & Freight)</option>
            <option value="FOB">FOB (Free on Board - Mundra/JNPT)</option>
            <option value="CFR">CFR (Cost & Freight)</option>
            <option value="EXW">EXW (Ex Works - Factory Gate)</option>
          </select>
        </div>

        <div>
          <label htmlFor="destinationPort" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Destination Port
          </label>
          <input
            type="text"
            id="destinationPort"
            name="destinationPort"
            value={formData.destinationPort}
            onChange={handleChange}
            placeholder="e.g. Hamburg / Rotterdam"
            className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* ---- ROW 5: Detailed Specifications / Message ---- */}
      <div>
        <label htmlFor="specificationsNote" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
          Technical Specifications / Drawing Details <span className="text-secondary">*</span>
        </label>
        <textarea
          id="specificationsNote"
          name="specificationsNote"
          rows={4}
          value={formData.specificationsNote}
          onChange={handleChange}
          placeholder="Please describe alloy grades (e.g. 6063-T6), critical dimensional tolerances, finish requirements, or link to CAD/PDF drawing..."
          className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {errors.specificationsNote && <p className="mt-1 text-xs text-red-500">{errors.specificationsNote}</p>}
      </div>

      {/* ---- SECURITY: Honeypot field (hidden from view) ---- */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_gotcha">Leave this empty</label>
        <input
          type="text"
          id="_gotcha"
          name="_gotcha"
          value={formData._gotcha}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* ---- SUBMISSION BUTTON ---- */}
      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto min-w-[200px]"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing RFQ...
            </span>
          ) : (
            "Submit Request for Quotation"
          )}
        </Button>
      </div>
    </form>
  );
}
