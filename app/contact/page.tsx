import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationMap } from "@/components/contact/LocationMap";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { enquiryTopics, type EnquiryTopic } from "@/lib/validation/contact-schema";
import { brand } from "@/lib/brand";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Builders & LBS Engineer in Kinathukadavu, Coimbatore",
  description:
    "Contact SKI Construction in Kinathukadavu, Coimbatore, Tamil Nadu. Call +91 8526 224354, WhatsApp, email, or submit an enquiry for house construction, 3D elevation design, and LBS/DTCP plan approvals.",
  keywords: [
    "contact SKI Construction",
    "builders in Kinathukadavu Coimbatore",
    "LBS engineer contact Coimbatore",
    "construction enquiry Tamil Nadu",
  ],
  alternates: { canonical: `${siteUrl}/contact` },
  openGraph: {
    title: "Contact Us | SKI Construction Coimbatore",
    description:
      "Contact SKI Construction in Kinathukadavu, Coimbatore, Tamil Nadu for building construction, 3D elevation design, and plan approvals.",
    url: `${siteUrl}/contact`,
    siteName: brand.name,
    locale: brand.locale,
    type: "website",
    images: [`${siteUrl}/images/background/contact-breadcrums.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | SKI Construction Coimbatore",
    description:
      "Contact SKI Construction in Kinathukadavu, Coimbatore, Tamil Nadu for building construction, 3D elevation design, and plan approvals.",
    images: [`${siteUrl}/images/background/contact-breadcrums.png`],
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

/** Accepts only known service names, so arbitrary query text never reaches the form. */
function topicFromQuery(value: string | string[] | undefined): EnquiryTopic | undefined {
  const candidate = Array.isArray(value) ? value[0] : value;
  return enquiryTopics.find((topic) => topic === candidate);
}

/**
 * Contact Page
 * Completely matches the approved design layout:
 * 1. Curved Emerald & Gold Hero ("Let's Build Your Dream Together" + Luxury Villa)
 * 2. Contact Information & "Send Us a Message" 2-Column Section
 * 3. 3-Part "Our Location" Section (Map + Address & Directions + Office Facade)
 * 4. 4 Horizontal Value Pillar Cards
 * 5. "Ready to Start Your Project?" Bottom Call-to-Action Banner
 */
export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultTopic = topicFromQuery(params.service);

  return (
    <article className="bg-[#fcfdfa] min-h-screen">
      {/* 1. Consistent Breadcrumb PageHero matching all pages */}
      <PageHero
        eyebrow="Contact us"
        title="Let's Build Your Dream Together"
        description="Have a project in mind? Get in touch with us for expert consultation, planning and construction support."
        breadcrumb="Contact"
        backgroundImage="/images/background/contact-breadcrums.png"
        imagePosition="object-right md:object-center"
      />

      {/* 2. Contact Information & Send Us a Message Card */}
      <section aria-label="Contact options and enquiry form" className="py-6 sm:py-10">
        <Container className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-8 lg:gap-12 items-stretch">
          <MotionReveal variant="fade-right" className="h-full">
            <ContactDetails />
          </MotionReveal>
          <MotionReveal variant="fade-left" delayMs={100} className="h-full">
            <ContactForm defaultTopic={defaultTopic} />
          </MotionReveal>
        </Container>
      </section>

      {/* 3. 3-Part Location Section */}
      <section aria-label="Our office location" className="py-4 sm:py-6 pb-12 sm:pb-16">
        <Container>
          <MotionReveal variant="fade-up">
            <LocationMap />
          </MotionReveal>
        </Container>
      </section>
    </article>
  );
}
