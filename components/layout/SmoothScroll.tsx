"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Site-wide smooth (inertia) scrolling for mouse wheel and trackpad, powered by Lenis.
 *
 * Lenis drives the real window scroll position, so existing `scroll` listeners,
 * IntersectionObservers and GSAP ScrollTrigger keep working unchanged.
 * Touch devices keep their native momentum scrolling, and users who prefer
 * reduced motion get plain 1:1 scrolling (Lenis `respectReducedMotion`).
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Lower = silkier, longer glide. 0.07 feels premium without feeling laggy.
      lerp: 0.07,
      wheelMultiplier: 1,
      smoothWheel: true,
      // Nested scroll areas (menus, lists) keep scrolling natively.
      allowNestedScroll: true,
      // Never hijack the wheel inside dialogs / lightboxes.
      prevent: (node) => Boolean(node.closest?.('dialog, [aria-modal="true"]')),
      // Smoothly glide to in-page #anchors, clearing the fixed header.
      anchors: { offset: -92 },
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: jump to the top instantly and kill any leftover inertia.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
