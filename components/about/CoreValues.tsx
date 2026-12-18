"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Handshake, HardHat, Leaf, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";

const valuesData = [
  {
    title: "Quality",
    subtitle: "First",
    icon: Award,
  },
  {
    title: "Integrity &",
    subtitle: "Transparency",
    icon: Handshake,
  },
  {
    title: "Customer",
    subtitle: "Centric",
    icon: Users,
  },
  {
    title: "Safety",
    subtitle: "Always",
    icon: HardHat,
  },
  {
    title: "Sustainable",
    subtitle: "Construction",
    icon: Leaf,
  },
] as const;

export function CoreValues() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="values-heading"
      className="relative bg-white pt-6 sm:pt-20 pb-12 sm:pb-32 overflow-hidden"
    >
      <Container className="relative z-10">
        {/* Section Heading with brand green horizontal accent lines */}
        <div className="flex items-center justify-center gap-2 sm:gap-6 mb-4 sm:mb-16">
          <span className="h-[2px] w-10 sm:w-16 bg-brand-accent" />
          <h2
            id="values-heading"
            className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-brand-dark text-center"
          >
            Our <span className="text-brand-primary">Core Values</span>
          </h2>
          <span className="h-[2px] w-10 sm:w-16 bg-brand-accent" />
        </div>

        {/* 5 Horizontally Aligned Value Items */}
        <div
          ref={itemsRef}
          className="grid grid-cols-6 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-8 lg:gap-0"
        >
          {valuesData.map((val, idx) => {
            const Icon = val.icon;
            const isLast = idx === valuesData.length - 1;

            return (
              <div
                key={val.subtitle}
                className={`value-item min-w-0 flex flex-col items-center text-center px-1 sm:px-4 py-1 sm:py-2 transition-all duration-700 max-sm:col-span-2 ${idx === 3 ? "max-sm:col-start-2" : ""} ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } ${!isLast ? "lg:border-r lg:border-brand-line" : ""}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Large Elegant Brand Green Outline Icon */}
                <div className="flex size-9 sm:size-18 items-center justify-center text-brand-primary mb-1 sm:mb-3 transition-transform duration-300 hover:scale-110">
                  <Icon className="size-7 sm:size-12" strokeWidth={1.6} />
                </div>

                {/* Title */}
                <div className="text-[11px] sm:text-base font-bold text-brand-dark leading-tight max-sm:[&>p]:!text-[11px] max-sm:[&>p]:!leading-tight max-sm:[&>p]:!text-center">
                  <p>{val.title}</p>
                  <p>{val.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Decorative Deep-Green and Accent-Green Curved Wave Footer Transition */}
      <div className="absolute bottom-0 inset-x-0 z-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-20 lg:h-24"
        >
          {/* Brand Accent Green Underline Curve */}
          <path
            d="M0,90 Q720,-10 1440,90 L1440,90 L0,90 Z"
            fill="#65b516"
            className="opacity-90"
          />
          {/* Deep Forest-Green Main Wave */}
          <path
            d="M0,90 Q720,10 1440,90 L1440,90 L0,90 Z"
            fill="#153d16"
          />
        </svg>
      </div>
    </section>
  );
}

