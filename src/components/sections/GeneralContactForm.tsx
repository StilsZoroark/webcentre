// =============================================================================
// GENERAL CONTACT FORM (Interactive Client Component)
// =============================================================================
// "use client" is required because this component handles browser events (onSubmit).
// In Java terms: Think of this as the client-side UI fragment for general inquiries.
// =============================================================================
"use client";

import { useState } from "react";

export function GeneralContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="mt-2 text-sm font-bold text-foreground">Message Dispatched</h4>
        <p className="mt-1 text-xs text-foreground/60">
          Thank you for reaching our corporate desk. Our administrative team will respond shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="flex flex-col gap-4 text-sm"
    >
      <div>
        <label htmlFor="general-name" className="block text-xs font-medium text-foreground">
          Your Name
        </label>
        <input
          id="general-name"
          type="text"
          required
          placeholder="Full name"
          className="mt-1 w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-xs text-foreground shadow-sm focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="general-email" className="block text-xs font-medium text-foreground">
          Your Email
        </label>
        <input
          id="general-email"
          type="email"
          required
          placeholder="name@domain.com"
          className="mt-1 w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-xs text-foreground shadow-sm focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="general-dept" className="block text-xs font-medium text-foreground">
          Inquiry Department
        </label>
        <select
          id="general-dept"
          className="mt-1 w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-xs text-foreground shadow-sm focus:border-primary focus:outline-none"
        >
          <option>General Administration</option>
          <option>Vendor / Raw Material Supply Pitch</option>
          <option>Careers & Employment</option>
          <option>Logistics & Transport</option>
        </select>
      </div>

      <div>
        <label htmlFor="general-msg" className="block text-xs font-medium text-foreground">
          Message
        </label>
        <textarea
          id="general-msg"
          rows={3}
          required
          placeholder="How can we assist you?"
          className="mt-1 w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-xs text-foreground shadow-sm focus:border-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-2 w-full rounded-lg bg-primary py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
      >
        Send General Message
      </button>
    </form>
  );
}
