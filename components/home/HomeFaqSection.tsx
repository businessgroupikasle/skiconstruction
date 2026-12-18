"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { homeFaqs } from "@/data/home-faqs";

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="bg-[#fbfdf9] py-6 sm:py-20 lg:py-24 border-t border-brand-line/60"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: sticky section header */}
        <MotionReveal variant="fade-right" className="flex flex-col items-start text-left lg:col-span-5 lg:sticky lg:top-[calc(var(--header-height,76px)+2rem)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-soft px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-semibold text-brand-primary">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2
            id="home-faq-heading"
            className="mt-2 sm:mt-3 text-xl font-bold tracking-tight text-brand-dark sm:text-3xl lg:text-4xl"
          >
            Got Questions About Building or Approvals?
          </h2>

          <p className="mt-2 sm:mt-3 text-sm text-brand-muted sm:text-base max-w-md max-sm:!text-xs max-sm:!leading-snug">
            Find clear, honest answers about our construction process, Registered LBS plan approvals, Vastu plans, and engineering consulting services in Kinathukadavu and Coimbatore.
          </p>
        </MotionReveal>

        {/* Right: accordion list */}
        <MotionReveal variant="fade-up" delayMs={100} className="lg:col-span-7 divide-y divide-brand-line/70 rounded-2xl border border-brand-line/70 bg-white p-3 sm:p-8 shadow-xs">
          {homeFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-2 sm:py-5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-start justify-between gap-2 sm:gap-4 text-left font-semibold text-brand-dark transition-colors hover:text-brand-primary"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-base leading-snug">{faq.question}</span>
                  <span className="mt-0.5 flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                    <ChevronDown
                      className={`size-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-brand-primary" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-1.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-brand-muted pr-2 sm:pr-8 max-sm:!text-[11px] max-sm:!leading-snug max-sm:text-left">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
