"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export interface HoverFaqEntry {
  q: string;
  a: string;
}

/** Accordion list of questions. Opens on click; one at a time. */
export default function HoverFaq({ faqs, idPrefix = "faq" }: { faqs: HoverFaqEntry[]; idPrefix?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (faqs.length === 0) return null;

  return (
    <div className="border-t border-line">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.q} className="border-b border-line">
            <h3>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={`${idPrefix}-panel-${i}`}
                id={`${idPrefix}-q-${i}`}
                className="flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">{faq.q}</span>
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
                    open ? "border-ink bg-deep text-paper" : "border-line text-ink"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className={`size-4 transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-q-${i}`}
              hidden={!open}
            >
              <p className="max-w-2xl pb-7 text-[16px] leading-relaxed text-muted">{faq.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
