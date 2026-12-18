"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

type TabType = "mission" | "vision" | "values";

interface TabContent {
  description: string;
  points: [string, string, string, string, string, string];
}

const tabContents: Record<TabType, TabContent> = {
  mission: {
    description:
      "SKI Construction delivers tailored architectural design, statutory plan approvals, structural consulting, and turnkey construction execution across Coimbatore. As a Trusted Brand built on reliability and consistent service, we operate with strict Highest Standards engineering oversight, Reasonable Cost through transparent milestone BOQ schedules, No Quality Compromise, and Specialized Finishing under direct on-site supervision by Registered LBS Engineer Er. D. Satheeshkumar.",
    points: [
      "Trusted Brand & Reliability",
      "Reasonable Cost & Clear BOQ",
      "No Quality Compromise",
      "Specialized Finishing",
      "Highest Standards",
      "Direct LBS Site Supervision",
    ],
  },
  vision: {
    description:
      "To be the foremost Trusted Brand in civil engineering and construction across Coimbatore—building lasting customer trust through reliability and consistent service, Reasonable Cost, No Quality Compromise, and Specialized Finishing with statutory compliance, 3D photorealistic elevations, and generational durability for every homeowner.",
    points: [
      "Trusted Brand Leadership",
      "No Quality Compromise",
      "Specialized Finishing",
      "Reasonable Competitive Pricing",
      "Bylaw-Compliant Blueprints",
      "Generational Durability",
    ],
  },
  values: {
    description:
      "Our core values stand on four pillars: Trusted Brand reliability through consistent service, Reasonable Cost with affordable and competitive pricing, No Quality Compromise across materials and workmanship, and Specialized Finishing that delivers professional, precise craftsmanship in every residential and commercial project.",
    points: [
      "Trusted Brand Reliability",
      "Reasonable & Competitive Cost",
      "No Quality Compromise",
      "Specialized Project Finishing",
      "100% Transparent Quotations",
      "Direct Engineer Supervision",
    ],
  },
};

/**
 * SKI Construction Mission, Vision & Values Section
 * - Brand Theme Colors: Primary Green (#367c08), Accent Green (#65b516), Deep Forest (#0d3822)
 * - 100% Authentic Content (Zero dummy / placeholder text)
 * - Left: Eyebrow + Heading + Chamfered Project Construction Visual
 * - Right: Experience Badge Card + Folded Ribbon Tabs + 2-Column Checklist + CTA
 */
export function MissionVision() {
  const [activeTab, setActiveTab] = useState<TabType>("mission");
  const current = tabContents[activeTab];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-10 lg:gap-14 items-start">
        {/* =======================================================
            LEFT COLUMN: Eyebrow + Heading + Chamfered Image
           ======================================================= */}
        <div className="lg:col-span-6 flex flex-col">
          {/* Eyebrow: —o MISSION VISION & VALUES in Brand Theme Green */}
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-brand-primary" />
            <span className="size-2 rounded-full border-2 border-brand-accent bg-white" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
              MISSION, VISION & VALUES
            </span>
          </div>

          {/* Heading in Brand Dark */}
          <h2 className="text-xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-brand-dark tracking-tight leading-[1.2] mb-3 sm:mb-8">
            We Deliver Lasting Quality Using The Best Skilled Engineering.
          </h2>

          {/* Big Photo with Diagonal Chamfered Top-Right Corner */}
          <div
            className="relative h-[190px] sm:h-[400px] lg:h-[450px] w-full overflow-hidden shadow-card rounded-2xl bg-brand-soft border border-brand-line/60"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%)",
            }}
          >
            <Image
              src="/images/services/building-construction.png"
              alt="SKI Construction engineers on site supervising structural building works"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* =======================================================
            RIGHT COLUMN: Experience Card + Tabs + Checklist + CTA
           ======================================================= */}
        <div className="lg:col-span-6 flex flex-col gap-3 sm:gap-8">
          {/* 1. Top Experience Badge Card with Chamfered Top-Right Corner in Forest Green Theme */}
          <div
            className="flex items-stretch overflow-hidden bg-gradient-to-r from-[#072415] via-[#0d3822] to-[#12452a] shadow-card rounded-xl border border-white/10"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)",
            }}
          >
            {/* Left Photo with Brand Accent Border */}
            <div className="relative w-16 sm:w-28 shrink-0 border-l-4 border-brand-accent bg-white">
              <Image
                src="/images/about/ref/helmet-blueprint.png"
                alt="Construction engineering leadership"
                fill
                sizes="120px"
                className="object-cover object-center"
              />
            </div>

            {/* Right Text */}
            <div className="p-2 sm:p-5 flex flex-col justify-center text-white">
              <h3 className="text-xs sm:text-base lg:text-lg font-black uppercase tracking-tight text-white leading-snug">
                CONSTRUCTION WORK EXPERIENCE AND BUILDING{" "}
                <span className="text-brand-accent">QUALITY.</span>
              </h3>
              <div className="flex items-center gap-2 mt-2 text-xs text-white/80">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-accent text-[#072415] text-[10px] font-black">
                  ✓
                </span>
                <span className="font-medium">Direct engineering steps to ensure 100% quality control.</span>
              </div>
            </div>
          </div>

          {/* 2. Ribbon Tabs with Brand Theme Styling */}
          <div
            role="tablist"
            aria-label="Mission, Vision and Values Tabs"
            className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-3 max-sm:[&>button]:flex-1 max-sm:[&>button]:min-w-0 max-sm:[&>button]:!px-1 max-sm:[&>button]:!py-2 max-sm:[&>button]:!text-[10px] max-sm:[&>button]:!tracking-normal max-sm:[&>button]:whitespace-nowrap"
          >
            {/* Tab 1: OUR MISSION */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "mission"}
              onClick={() => setActiveTab("mission")}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-xl ${
                activeTab === "mission"
                  ? "bg-brand-primary text-white shadow-button"
                  : "bg-brand-soft text-brand-dark hover:bg-brand-mist/70 border border-brand-line/60"
              }`}
            >
              OUR MISSION
            </button>

            {/* Tab 2: OUR VISION */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "vision"}
              onClick={() => setActiveTab("vision")}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-xl ${
                activeTab === "vision"
                  ? "bg-brand-primary text-white shadow-button"
                  : "bg-brand-soft text-brand-dark hover:bg-brand-mist/70 border border-brand-line/60"
              }`}
            >
              OUR VISION
            </button>

            {/* Tab 3: OUR VALUES */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "values"}
              onClick={() => setActiveTab("values")}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-xl ${
                activeTab === "values"
                  ? "bg-brand-primary text-white shadow-button"
                  : "bg-brand-soft text-brand-dark hover:bg-brand-mist/70 border border-brand-line/60"
              }`}
            >
              OUR VALUES
            </button>
          </div>

          {/* 3. Tab Narrative Paragraph in Brand Typography */}
          <p className="text-sm sm:text-[0.95rem] text-brand-dark/85 leading-relaxed font-medium max-sm:!text-xs max-sm:!leading-snug max-sm:text-left">
            {current.description}
          </p>

          {/* 4. 2-Column Checklist Grid in Brand Green Theme */}
          <div className="border-t border-brand-line">
            <div className="grid grid-cols-2 max-sm:[&>div]:!gap-1.5 max-sm:[&>div]:!py-2 max-sm:[&>div]:!px-1 max-sm:[&>div>span:last-child]:!text-[10px]">
              {/* Row 1 */}
              <div className="flex items-center gap-3 py-3 pr-4 border-b border-brand-line sm:border-r">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[0]}
                </span>
              </div>
              <div className="flex items-center gap-3 py-3 sm:pl-4 border-b border-brand-line">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[1]}
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-center gap-3 py-3 pr-4 border-b border-brand-line sm:border-r">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[2]}
                </span>
              </div>
              <div className="flex items-center gap-3 py-3 sm:pl-4 border-b border-brand-line">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[3]}
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-center gap-3 py-3 pr-4 border-b border-brand-line sm:border-r">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[4]}
                </span>
              </div>
              <div className="flex items-center gap-3 py-3 sm:pl-4 border-b border-brand-line">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-brand-primary text-white shadow-2xs">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-ink">
                  {current.points[5]}
                </span>
              </div>
            </div>
          </div>

          {/* 5. [ READ MORE | ↗ ] Button in Brand Green Theme */}
          <div>
            <Link
              href="/contact"
              className="group inline-flex items-center rounded-full bg-brand-primary hover:bg-brand-dark transition-all duration-300 text-white font-bold text-xs sm:text-sm tracking-wider uppercase pl-6 pr-1.5 py-1.5 shadow-button"
            >
              <span>READ MORE</span>
              <span className="ml-5 size-8 rounded-full bg-white text-brand-primary flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-xs">
                <ArrowUpRight className="size-4 text-brand-primary" strokeWidth={2.5} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
