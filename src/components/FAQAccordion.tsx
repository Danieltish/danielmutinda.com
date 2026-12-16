"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/site";

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-10 mx-auto w-full max-w-3xl space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60"
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white transition-colors hover:bg-white/[0.03] sm:text-base"
              >
                {faq.question}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-blue-400 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              hidden={!isOpen}
              className="border-t border-white/10 px-5 py-4"
            >
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
