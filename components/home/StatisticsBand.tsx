"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Calendar, MapPin, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { Stat } from "@/data/types";

interface StatItem {
  value: string;
  number?: number;
  suffix?: string;
  label: string;
  icon: typeof Calendar;
}

const statsData: StatItem[] = [
  {
    value: "16",
    number: 16,
    suffix: "",
    label: "Years of Experience",
    icon: Calendar,
  },
  {
    value: "100+",
    number: 100,
    suffix: "+",
    label: "Projects Completed",
    icon: Building2,
  },
  {
    value: "500+",
    number: 500,
    suffix: "+",
    label: "Happy Clients",
    icon: Users,
  },
  {
    value: "Coimbatore",
    label: "Our Base",
    icon: MapPin,
  },
];

/**
 * Company Highlights Statistics Band
 * Standardized across both Homepage and About page for visual and data consistency.
 */
export function StatisticsBand({ items: _items }: { items?: readonly Stat[] }) {
  void _items;
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || visible) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        setVisible(true);

        const counters = Array.from(el.querySelectorAll<HTMLElement>(".counter-value"));
        const duration = 1200;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          for (const node of counters) {
            const target = parseFloat(node.getAttribute("data-target") ?? "0");
            if (target > 0) {
              node.textContent = Math.max(1, Math.floor(target * eased)).toString();
            }
          }
          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            for (const node of counters) {
              const target = node.getAttribute("data-target");
              if (target) node.textContent = target;
            }
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible]);

  return (
    <section
      aria-label="Company statistics"
      ref={containerRef}
      className="border-y border-brand-line bg-brand-soft/60 py-8 sm:py-10"
    >
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-6 sm:gap-8">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            const isLast = idx === statsData.length - 1;

            return (
              <div
                key={stat.label}
                className={`stat-col min-w-0 flex flex-col items-center text-center gap-3 px-2 lg:flex-row lg:items-center lg:justify-start lg:gap-3 lg:px-2 xl:gap-4 xl:px-4 lg:text-left transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                } ${!isLast ? "md:border-r md:border-brand-line" : ""}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Brand Green Outline Icon */}
                <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-white border border-brand-primary/25 shadow-xs text-brand-primary">
                  <Icon className="size-6 sm:size-7" strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="flex min-w-0 flex-col items-center lg:items-start">
                  <div className="flex flex-wrap items-baseline text-2xl xl:text-[2rem] font-extrabold tracking-tight text-brand-dark leading-none">
                    {stat.number !== undefined ? (
                      <>
                        <span className="counter-value" data-target={stat.number}>
                          {stat.number}
                        </span>
                        <span>{stat.suffix}</span>
                      </>
                    ) : (
                      <span>{stat.value}</span>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm text-brand-muted font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
