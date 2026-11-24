// =============================================================================
// ANIMATED COUNTER COMPONENT (UI Primitive)
// =============================================================================
// Animates a numerical counter smoothly from 0 to the target value when the
// element scrolls into the browser viewport using IntersectionObserver and
// window.requestAnimationFrame with an ease-out cubic deceleration curve.
//
// FEATURES:
// 1. Viewport-Triggered: Starts counting only when scrolled into view.
// 2. 60fps Hardware-synced animation via requestAnimationFrame.
// 3. Tabular number formatting with locale-aware thousand separators.
// 4. Screen-reader accessible with aria-label containing the final value.
// 5. Memory-safe cleanup disconnecting observers and animation frames on unmount.
// =============================================================================

"use client";

import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  target: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  formatCommas?: boolean;
  className?: string;
}

export function AnimatedCounter({
  target,
  durationMs = 1800,
  prefix = "",
  suffix = "",
  formatCommas = true,
  className,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let animationFrameId: number;
    let startTimestamp: number | null = null;

    const startCounting = () => {
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / durationMs, 1);

        // Ease-out cubic formula for silky deceleration
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(easedProgress * target);

        setCount(currentVal);

        if (progress < 1) {
          animationFrameId = window.requestAnimationFrame(step);
        }
      };

      animationFrameId = window.requestAnimationFrame(step);
    };

    // Use IntersectionObserver to trigger counting only when in view
    if (typeof window !== "undefined" && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry && entry.isIntersecting) {
            observer.disconnect();
            startCounting();
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(element);

      return () => {
        observer.disconnect();
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
        }
      };
    } else {
      // Fallback: start immediately if IntersectionObserver is unavailable
      startCounting();

      return () => {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
        }
      };
    }
  }, [target, durationMs]);

  const formatted = formatCommas
    ? count.toLocaleString("en-US")
    : count.toString();

  const finalFormatted = formatCommas
    ? target.toLocaleString("en-US")
    : target.toString();

  return (
    <span
      ref={elementRef}
      className={className}
      aria-label={`${prefix}${finalFormatted}${suffix}`}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
