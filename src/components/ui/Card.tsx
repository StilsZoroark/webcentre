// =============================================================================
// CARD COMPONENT — Generic, reusable UI primitive
// =============================================================================
// In Java terms: This is a generic Container / Panel class (like a JPanel or
// Android CardView). It knows NOTHING about aluminium, products, or services.
//
// Its sole job:
//   - Provide consistent borders, rounded corners, and background colors
//   - Provide consistent hover elevation and shadow physics
//   - Expose composable sub-components (CardHeader, CardTitle, CardContent, CardFooter)
//
// By centralizing this here:
//   - If a client wants sharp corners instead of rounded, we change ONE line here.
//   - All sections (Offerings, Why Choose Us, Infrastructure) stay 100% visually unified.
// =============================================================================

import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  hover?: boolean; // When true, enables smooth hover lift and border glow
};

export function Card({
  className,
  hover = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        // Base styling for every card across the website
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm",
        // Optional interactive hover physics
        hover &&
          "transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("mt-3 text-sm leading-relaxed text-foreground/60", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mt-6 border-t border-foreground/5 pt-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
