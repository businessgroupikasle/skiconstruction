"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type MotionVariant = "fade" | "fade-up" | "fade-left" | "fade-right" | "scale-in";

interface MotionRevealProps {
  children: ReactNode;
  variant?: MotionVariant;
  delayMs?: number;
  className?: string;
}

const HIDDEN_CLASSES: Record<MotionVariant, string> = {
  fade: "opacity-0",
  "fade-up": "opacity-0 translate-y-5",
  "fade-left": "opacity-0 translate-x-5",
  "fade-right": "opacity-0 -translate-x-5",
  "scale-in": "opacity-0 scale-[0.97]",
};

const VISIBLE_CLASSES = "opacity-100 translate-x-0 translate-y-0 scale-100";

/**
 * Lightweight GPU-composited entrance animation triggered once via IntersectionObserver.
 * Respects `prefers-reduced-motion: reduce` and triggers no layout shifts.
 */
export function MotionReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none ${
        visible ? VISIBLE_CLASSES : HIDDEN_CLASSES[variant]
      } ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
