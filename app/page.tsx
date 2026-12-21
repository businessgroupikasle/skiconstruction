import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ArchitecturalHero } from "@/components/home/ArchitecturalHero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { HomeJourneySection } from "@/components/home/HomeJourneySection";
import { StatisticsBand } from "@/components/home/StatisticsBand";
import { HomeJsonLd } from "@/components/seo/HomeJsonLd";
import { projects, stats } from "@/data/content";
import { siteUrl } from "@/lib/site";
import { brand } from "@/lib/brand";

const ProjectArc = dynamic(
  () => import("@/components/home/ProjectArc").then((m) => m.ProjectArc),
);
const GalleryPreview = dynamic(
  () => import("@/components/home/GalleryPreview").then((m) => m.GalleryPreview),
);
const WhyChooseUsSection = dynamic(
  () => import("@/components/home/WhyChooseUsSection").then((m) => m.WhyChooseUsSection),
);
const TestimonialsSection = dynamic(
  () => import("@/components/home/TestimonialsSection").then((m) => m.TestimonialsSection),
);
const HomeFaqSection = dynamic(
  () => import("@/components/home/HomeFaqSection").then((m) => m.HomeFaqSection),
);
const ContactBanner = dynamic(
  () => import("@/components/home/ContactBanner").then((m) => m.ContactBanner),
);

export const metadata: Metadata = {
  title: {
    absolute: "SKI Construction | Building Construction & Plan Approval in Coimbatore, Tamil Nadu",
  },
  description:
    "SKI Construction in Kinathukadavu, Coimbatore: turnkey house construction, 3D elevation design, Registered LBS plan approvals, DTCP/LPA guidance, Vastu house plans, bank loan estimates, and real estate services led by Er. D. Satheeshkumar.",
  keywords: [
    "building construction Coimbatore",
    "house construction Kinathukadavu",
    "Registered LBS Coimbatore",
    "building plan approval Kinathukadavu",
    "3D elevation design Coimbatore",
    "DTCP LPA approval Coimbatore",
    "Vastu house plan Coimbatore",
    "bank loan estimate Kinathukadavu",
    "real estate Kinathukadavu Coimbatore",
    "Er D Satheeshkumar civil engineer",
  ],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: "SKI Construction | Building Construction & Plan Approval in Coimbatore",
    description:
      "SKI Construction in Kinathukadavu, Coimbatore: building construction, 3D elevation design, LBS & DTCP/LPA plan approvals, Vastu plans, bank loan estimates and real estate. Led by Registered LBS Engineer Er. D. Satheeshkumar.",
    url: `${siteUrl}/`,
    siteName: brand.name,
    locale: brand.locale,
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/background/breadcrumb-banner.jpg`,
        width: 1920,
        height: 600,
        alt: "SKI Construction - Build With Quality in Coimbatore and Kinathukadavu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SKI Construction | Building Construction & Plan Approval in Coimbatore",
    description:
      "Professional civil engineering, building construction, and registered LBS plan approvals in Kinathukadavu and Coimbatore.",
    images: [`${siteUrl}/images/background/breadcrumb-banner.jpg`],
  },
};

/** Home page: sections follow the approved design order, top to bottom. */
export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <ArchitecturalHero />
      <AboutPreview />
      <ServicesShowcase />
      <HomeJourneySection />
      <ProjectArc projects={projects} />
      <StatisticsBand items={stats} />
      <GalleryPreview />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <HomeFaqSection />
      <ContactBanner />
    </>
  );
}
