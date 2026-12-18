"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUp,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { SkiLogo } from "@/components/brand/SkiLogo";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from "@/components/ui/icons";
import { footerQuickLinks } from "@/data/content";
import { brand, contact, socialProfiles } from "@/lib/brand";
import {
  buildWhatsAppUrl,
  defaultWhatsAppMessage,
  mapsDirectionsUrl,
  officeTelHref,
  telHref,
  mailtoHref,
  officeMailtoHref,
} from "@/lib/links";

const featuredServices = [
  { name: "Construction", href: "/services/building-construction" },
  { name: "Consulting", href: "/services/construction-consulting" },
  { name: "LBS – Plan Approval", href: "/services/lbs-plan-approval" },
  { name: "Vastu Plan", href: "/services/vastu-plan" },
  { name: "3D Elevation", href: "/services/3d-elevation-design" },
  { name: "Bank Loan Estimate", href: "/services/bank-loan-estimate" },
  { name: "DTCP / LPA", href: "/services/dtcp-lpa-approval" },
  { name: "Real Estate", href: "/services/real-estate" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const update = () => setShowBackToTop(window.scrollY > 300);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const consultationWhatsAppUrl = buildWhatsAppUrl(
    "Hello Er. D. Satheeshkumar, I would like to consult about construction and elevation services for my site in Coimbatore."
  );

  return (
    <>
    <footer className="relative bg-[#05140b] text-white overflow-hidden border-t border-emerald-950">
      {/* Subtle architectural grid pattern overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none"
      />

      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 -z-10 size-96 rounded-full bg-brand-primary/15 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-10 -z-10 size-80 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none"
      />



      {/* =========================================================
          MAIN 4-COLUMN FOOTER CONTENT (2 COLS ON MOBILE, 4 ON DESKTOP)
         ========================================================= */}
      <Container className="py-7 sm:py-9">
        <MotionReveal variant="fade">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-6 lg:gap-8 xl:gap-10 items-start">
          {/* -------------------------------------------------------
              COL 1: Brand & Company Summary
             ------------------------------------------------------- */}
          <div className="flex flex-col gap-3 col-span-2 md:col-span-1 lg:col-span-1">
            {/* Logo in bright card */}
            <div>
              <div className="inline-flex items-center rounded-2xl bg-white px-3.5 py-2 shadow-md shadow-black/20 border border-white/20">
                <SkiLogo imageClassName="h-10 sm:h-12 w-auto object-contain" />
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed !text-left max-sm:!text-[11px]">
              Delivering turnkey residential & commercial construction, realistic 3D
              elevation designs, and statutory LBS/DTCP plan approvals across
              Coimbatore, Kinathukadavu, and surrounding areas.
            </p>

            {/* Social & Direct Contact Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={consultationWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-xl bg-white/8 hover:bg-brand-primary text-gray-300 hover:text-white border border-white/10 hover:border-brand-primary transition-all duration-200 shadow-xs"
                aria-label="WhatsApp SKI Construction"
              >
                <WhatsAppIcon className="size-4" />
              </a>

              <a
                href={mailtoHref}
                className="flex size-9 items-center justify-center rounded-xl bg-white/8 hover:bg-brand-primary text-gray-300 hover:text-white border border-white/10 hover:border-brand-primary transition-all duration-200 shadow-xs"
                aria-label={`Email ${contact.email}`}
              >
                <Mail className="size-4" />
              </a>

              {socialProfiles.map((profile) => {
                const isInstagram = profile.label.toLowerCase().includes("instagram");
                const isFacebook = profile.label.toLowerCase().includes("facebook");

                return (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-xl bg-white/8 hover:bg-brand-primary text-gray-300 hover:text-white border border-white/10 hover:border-brand-primary transition-all duration-200 shadow-xs"
                    aria-label={profile.label}
                  >
                    {isInstagram ? (
                      <InstagramIcon className="size-4" />
                    ) : isFacebook ? (
                      <FacebookIcon className="size-4" />
                    ) : (
                      <span className="text-xs font-bold">
                        {profile.label.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* -------------------------------------------------------
              COL 2: Core Engineering Services (Mobile Col 1 of Row 2)
             ------------------------------------------------------- */}
          <div className="flex flex-col gap-2.5 col-span-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400" />
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                Our Services
              </h2>
            </div>

            <ul className="flex flex-col gap-1">
              {featuredServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="inline-flex items-center py-0.5 text-xs sm:text-sm text-gray-300 hover:text-emerald-300 transition-colors duration-150"
                  >
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* -------------------------------------------------------
              COL 3: Quick Navigation & Legal (Mobile Col 2 of Row 2)
             ------------------------------------------------------- */}
          <div className="flex flex-col gap-2.5 col-span-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400" />
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                Navigation
              </h2>
            </div>

            <ul className="flex flex-col gap-1">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    scroll={true}
                    onClick={() => {
                      if (link.href === "/" && typeof window !== "undefined") {
                        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                      }
                    }}
                    className="inline-flex items-center py-0.5 text-xs sm:text-sm text-gray-300 hover:text-emerald-300 transition-colors duration-150"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* -------------------------------------------------------
              COL 4: Visit & Office Coordinates (Equal 1 col)
             ------------------------------------------------------- */}
          <div className="flex flex-col gap-2.5 col-span-2 md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400" />
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                Visit & Contact
              </h2>
            </div>

            {/* Address box */}
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
              <div className="flex items-start gap-2.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400 mt-0.5">
                  <MapPin className="size-3.5" />
                </span>
                <div className="text-xs text-gray-300 leading-relaxed !text-left">
                  <span className="font-semibold text-white block">
                    SKI Construction Office
                  </span>
                  {contact.addressLine1},
                  <br />
                  {contact.addressLine2}
                </div>
              </div>

              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/30 transition-colors">
                  <Compass className="size-3.5" />
                </span>
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Direct Contact links */}
            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-start gap-2.5 py-0.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400 mt-0.5">
                  <Phone className="size-3.5" />
                </span>
                <div className="flex flex-col gap-1">
                  <a
                    href={telHref}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {contact.phoneDisplay}
                  </a>
                  <a
                    href={officeTelHref}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Office: {contact.officePhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 py-0.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400 mt-0.5">
                  <Mail className="size-3.5" />
                </span>
                <div className="flex flex-col gap-1 break-all">
                  <a
                    href={mailtoHref}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={officeMailtoHref}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Office: {contact.officeEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Compliance Badge */}
            <div className="flex items-center gap-2.5 pt-0.5 text-xs text-gray-400">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="size-3.5" />
              </span>
              <span>GSTIN: {contact.gstin}</span>
            </div>
          </div>
        </div>
        </MotionReveal>
      </Container>

      {/* =========================================================
          CREATIVE BOTTOM BAR
         ========================================================= */}
      <div className="border-t border-white/10 bg-[#030d07]">
        <Container className="flex flex-col lg:flex-row items-center justify-between gap-2 sm:gap-3 py-2.5 sm:py-3.5 text-xs text-gray-400 max-sm:!px-2">
          <div className="order-last flex w-full items-center justify-center gap-1 whitespace-nowrap text-[9px] min-[360px]:text-[10px] sm:hidden">
            <span>© {year} <span className="font-semibold text-white">{brand.name}</span></span>
            <span className="text-white/30">·</span>
            <span>By <a href="https://www.ikasletechnologies.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-400">Ikaslé Technologies</a></span>
          </div>
          <div className="hidden sm:flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p className="!text-center sm:!text-left text-xs leading-relaxed text-gray-400 [text-align-last:center] sm:[text-align-last:left] [word-spacing:normal]">
              © {year} <span className="text-white font-medium">{brand.name}</span>. All rights reserved.
            </p>
            <span className="hidden sm:inline text-white/20">|</span>
            <p className="text-gray-400 !text-center sm:!text-left text-xs leading-relaxed [text-align-last:center] sm:[text-align-last:left] [word-spacing:normal]">
              Crafted and Maintained by{" "}
              <a
                href="https://www.ikasletechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 font-semibold hover:text-emerald-300 hover:underline transition-colors"
              >
                Ikaslé Technologies
              </a>
            </p>
          </div>

          {/* Legal & Directory Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-1.5 text-[10px] sm:text-xs text-gray-400">
            <Link
              href="/privacy-policy"
              className="hover:text-emerald-300 transition-colors duration-150"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-emerald-300 transition-colors duration-150"
            >
              Terms & Conditions
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link
              href="/sitemap"
              className="hover:text-emerald-300 transition-colors duration-150"
            >
              Sitemap
            </Link>
          </div>

          {/* Smooth Back to Top Button */}
          <button
            onClick={scrollToTop}
            type="button"
            className="group hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-brand-primary text-gray-300 hover:text-white border border-white/10 hover:border-brand-primary transition-all duration-200 cursor-pointer text-xs font-semibold"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </Container>
      </div>
    </footer>
    {showBackToTop && (
      <button type="button" onClick={scrollToTop} aria-label="Scroll back to top" className="fixed right-3 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 flex size-10 items-center justify-center rounded-full border border-white/70 bg-brand-primary text-white shadow-lg active:scale-95 sm:hidden">
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
    )}
    </>
  );
}
