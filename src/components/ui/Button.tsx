// =============================================================================
// BUTTON COMPONENT — Reusable, styled button with variants
// =============================================================================
// This is the React equivalent of a Java class with constructor overloading.
// Instead of:
//   new Button("primary", "Get Quote")
//   new Button("outline", "Learn More")
//
// We write:
//   <Button variant="primary">Get Quote</Button>
//   <Button variant="outline">Learn More</Button>
//
// The component picks the right styles based on the "variant" prop.
// =============================================================================

import { cn } from "@/lib/utils";
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "hero-primary" | "hero-secondary";
  size?: "sm" | "md" | "lg";
  href?: string; // If provided, renders as a link instead of a button
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;
// That last line ↑ means: "also accept every standard HTML button prop"
// Like onClick, disabled, type="submit", etc.
// In Java: "extends ButtonAttributes" — inheriting all standard button properties.

// Style maps — each variant/size maps to Tailwind classes
// This pattern makes it trivial to add new variants later
const variantStyles = {
  primary:
    "bg-primary text-white hover:bg-primary-dark " +
    "shadow-sm hover:shadow-md",
  secondary:
    "bg-secondary text-white hover:bg-secondary-dark " +
    "shadow-sm",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  ghost:
    "text-foreground hover:bg-foreground/5",
  "hero-primary":
    "btn-hero-primary text-white border-t border-t-white/30 border-x border-x-white/20 border-b border-b-black/50 shadow-xl shadow-black/45 hover:border-white/40 hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md active:shadow-black/50 transition-all duration-150",
  "hero-secondary":
    "btn-hero-secondary text-white border-t border-t-white/25 border-x border-x-white/15 border-b border-b-black/50 shadow-xl shadow-black/40 hover:border-white/35 hover:shadow-2xl hover:shadow-black/55 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-md active:shadow-black/50 transition-all duration-150",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  ...rest // Collects all remaining props (onClick, disabled, etc.)
}: ButtonProps) {
  const combinedClasses = cn(
    // Base styles that ALL buttons share
    "inline-flex items-center justify-center rounded-lg font-semibold cursor-pointer",
    "transition-all duration-150 ease-in-out", // Smooth hover animation
    "active:scale-[0.98] active:translate-y-0.5", // Tactile physical press inward
    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2",
    // ↑ Accessibility: visible focus ring for keyboard users
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  // If `href` is provided, render as a Next.js Link (for navigation)
  // Otherwise, render as a regular <button> (for actions like form submit)
  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...rest}>
      {children}
    </button>
  );
}
