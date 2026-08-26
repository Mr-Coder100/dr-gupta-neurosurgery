"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-ivory py-20 sm:py-28" aria-labelledby="faq-heading">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          title="Frequently Asked Questions"
          description="Practical information for patients considering a neurosurgical consultation."
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <h3 className="font-display text-lg text-navy sm:text-xl">{item.q}</h3>
                  <span className="mt-1 text-gold" aria-hidden="true">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                {isOpen ? <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
