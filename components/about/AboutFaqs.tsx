"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { aboutFaqs } from "@/data/about-faqs";


/**
 * About Page GEO & AEO Frequently Asked Questions Section
 * Structured question-based headings and clear factual answers optimized for
 * AI search engines (Perplexity, Google SGE, Gemini) and human visitors.
 */
export function AboutFaqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section aria-labelledby="about-faq-heading" className="bg-[#fcfdfa] py-6 sm:py-20 border-b border-brand-line/60">
      <Container>
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: sticky section header */}
        <div className="flex flex-col items-start text-left lg:col-span-5 lg:sticky lg:top-[calc(var(--header-height,76px)+2rem)]">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-mono font-bold text-brand-primary uppercase tracking-widest mb-2 sm:mb-3">
            <HelpCircle className="size-3.5" />
            <span>Company FAQs</span>
          </div>

          <h2
            id="about-faq-heading"
            className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark tracking-tight"
          >
            Frequently Asked Questions About SKI Construction
          </h2>

          <p className="mt-2 sm:mt-3.5 max-w-md text-sm sm:text-base text-brand-muted leading-relaxed max-sm:!text-xs max-sm:!leading-snug max-sm:text-left">
            Direct answers to common questions about our leadership, service coverage in Coimbatore, approval credentials, and billing policies.
          </p>
        </div>

        {/* Right: accordion list */}
        <div className="flex flex-col gap-1.5 sm:gap-3.5 lg:col-span-7">
          {aboutFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-brand-line/80 shadow-xs overflow-hidden transition-all duration-200 hover:border-brand-primary/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-2 sm:gap-4 p-2.5 sm:p-5 text-left font-bold text-brand-dark text-[11px] sm:text-sm cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="flex size-5 sm:size-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-primary transition-colors">
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-2.5 pb-2.5 sm:px-5 sm:pb-5 text-[11px] sm:text-sm text-brand-muted leading-snug sm:leading-relaxed border-t border-brand-line/60 pt-2 sm:pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </Container>
    </section>
  );
}

