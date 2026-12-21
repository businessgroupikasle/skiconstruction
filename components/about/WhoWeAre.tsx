"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { founder } from "@/lib/brand";

export function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const centerColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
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
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-we-are-heading"
      className="relative bg-white pt-10 sm:pt-14 pb-14 sm:pb-20 overflow-hidden"
    >
      <Container className="relative">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1.2fr_1.05fr_0.75fr] lg:gap-10">
          {/* Left Column: Image with signature brand green top-left swoosh curve */}
          <div
            ref={leftColRef}
            className={`relative mx-auto w-full max-w-md lg:max-w-none transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
            }`}
          >
            {/* Signature Brand Green Corner Swoosh / Frame Accent */}
            <div className="absolute -top-3.5 -left-3.5 z-20 pointer-events-none">
              <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
                <path
                  d="M0,45 C0,15 15,0 45,0 L15,0 C5,0 0,5 0,15 Z"
                  fill="url(#green-gradient-who)"
                />
                <defs>
                  <linearGradient id="green-gradient-who" x1="0" y1="0" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#65b516" />
                    <stop offset="0.6" stopColor="#367c08" />
                    <stop offset="1" stopColor="#153d16" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Main Rounded Frame */}
            <div className="relative aspect-[1550/1015] w-full overflow-hidden rounded-3xl border border-brand-line/60 bg-brand-soft shadow-card">
              <Image
                src="/images/about/Satheeshkumar.png"
                alt="Er. D. Satheeshkumar, Registered LBS Engineer at SKI Construction"
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 100vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
              />
              <div className="absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] flex items-center gap-2 rounded-xl bg-white/95 px-2.5 py-1.5 shadow-soft backdrop-blur">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  <UserRound aria-hidden="true" className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[11px] sm:text-xs leading-tight font-extrabold text-brand-dark">
                    {founder.name}
                    <span className="font-semibold text-brand-primary"> · {founder.credentials}</span>
                  </div>
                  <div className="truncate text-[10px] text-brand-muted">{founder.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: Text Description */}
          <div
            ref={centerColRef}
            className={`flex flex-col gap-4 text-left transition-all duration-700 delay-150 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2
              id="who-we-are-heading"
              className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-brand-dark leading-tight"
            >
              Who We <span className="text-brand-primary">Are</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-brand-muted font-normal">
              Led by Registered LBS Engineer{" "}
              <strong className="font-bold text-brand-dark">Er. D. Satheeshkumar</strong>,{" "}
              <strong className="font-bold text-brand-dark">SKI Construction</strong> is a trusted construction and
              civil engineering company in Kinathukadavu, Coimbatore, specializing in turnkey residential and
              commercial building construction, 3D elevation design, and end-to-end DTCP and LPA plan approval
              consulting. We design and build functional, aesthetic, and structurally durable homes and real
              estate assets built to last across Coimbatore and Tamil Nadu.
            </p>
          </div>

          {/* Right Column: Modern 3D Architectural Building Render */}
          <div
            ref={rightColRef}
            className="hidden lg:flex justify-end items-center select-none"
          >
            <div className="relative w-[280px] lg:w-[310px] aspect-[1000/1135] overflow-hidden transition-transform duration-500 hover:scale-105">
              <Image
                src="/images/cutouts/building-transparent-2.png"
                alt="SKI Construction Modern 3D Architectural Building"
                fill
                sizes="(min-width: 1024px) 310px, 270px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

