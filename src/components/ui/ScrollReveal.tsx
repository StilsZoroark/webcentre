// =============================================================================
// SCROLL REVEAL ANIMATION COMPONENT (UI Primitive Layer)
// =============================================================================
// JAVA DESIGN PATTERN ANALOGY:
// In Java, this is the classic OBSERVER PATTERN (like java.util.Observer or
// Spring ApplicationEvent / PropertyChangeListener):
//
//   public class ViewportObserver {
//       public void onIntersection(Element element) {
//           element.markVisible();
//       }
//   }
//
// In the browser, `IntersectionObserver` is a native C++ asynchronous API.
// Instead of attaching a laggy `window.onscroll` listener that fires 500 times/sec,
// the browser engine notifies us ONLY when the element crosses the screen edge!
//
// This gives buttery 60 FPS performance with zero external library bloat.
// =============================================================================
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delayMs?: number; // Delay in milliseconds for staggered card sequences
  threshold?: number; // How much of the element must be visible (0.1 = 10%)
  className?: string;
};

export function ScrollReveal({
  children,
  direction = "up",
  delayMs = 0,
  threshold = 0.15,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Create the native browser Intersection Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If element entered the viewport, trigger visibility
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once revealed, disconnect observer so it doesn't re-trigger unnecessarily
          observer.unobserve(element);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -40px 0px", // Triggers slightly before element reaches bottom edge
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  // Directional initial offsets (before reveal)
  const directionClasses = {
    up: "translate-y-12",
    down: "-translate-y-12",
    left: "translate-x-12",
    right: "-translate-x-12",
    none: "",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        // Base transition physics: hardware-accelerated transform & opacity
        "transition-all duration-700 ease-out will-change-transform",
        // Hidden state
        !isVisible && `opacity-0 ${directionClasses[direction]}`,
        // Revealed state (smooth slide into neutral position)
        isVisible && "opacity-100 translate-x-0 translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
