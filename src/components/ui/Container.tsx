// =============================================================================
// CONTAINER COMPONENT — Centers and constrains content width
// =============================================================================
// Think of it as a reusable <div> that:
//   1. Sets a max-width so content doesn't stretch across a 4K monitor
//   2. Centers itself horizontally
//   3. Adds consistent side padding
//
// In Java terms: a utility wrapper class. You don't NEED it, but every section
// will use it, so extracting it avoids repeating the same 3 CSS classes
// 50 times across your codebase.
//
// Usage:
//   <Container>
//     <h1>Your content here</h1>
//   </Container>
// =============================================================================

import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode; // Whatever you put inside <Container>...</Container>
  className?: string; // Optional extra classes to add
  as?: "div" | "section" | "main" | "article"; // Which HTML tag to render as
};

export function Container({
  children,
  className,
  as: Component = "div", // Default to <div>. "as" is renamed to "Component" because
  // "as" is just the prop name the caller uses.
  // Why rename? So we can use it as <Component> in JSX below.
}: ContainerProps) {
  return (
    <Component className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </Component>
  );
}
// WHAT THOSE TAILWIND CLASSES MEAN:
// mx-auto     → margin-left: auto; margin-right: auto;  (centers the div)
// w-full      → width: 100%;
// max-w-7xl   → max-width: 80rem (1280px) — content won't stretch wider
// px-4        → padding-left & right: 1rem (16px) — on mobile
// sm:px-6     → at 640px+ screens: padding becomes 1.5rem (24px)
// lg:px-8     → at 1024px+ screens: padding becomes 2rem (32px)
//
// The sm: and lg: prefixes are BREAKPOINTS — Tailwind's responsive design.
// Think of them as: if (screenWidth >= 640) { use this style }
