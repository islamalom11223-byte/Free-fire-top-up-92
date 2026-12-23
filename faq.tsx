"use client";

import { useState } from "react";
import { faqItems } from "@/lib/site";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-violet-2">
          ❓ FAQ
        </span>
        <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-gradient-gold sm:text-4xl">
          সাধারণ প্রশ্ন
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 sm:text-base">
          ডায়মন্ড টপআপ সম্পর্কে গেমারদের সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নের উত্তর।
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-3">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border transition ${
                isOpen
                  ? "border-gold/50 bg-gradient-to-b from-gold/[0.08] to-transparent"
                  : "border-violet/25 bg-panel/60 hover:border-violet/50"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-base font-bold text-white sm:text-lg">
                  {item.q}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-violet/40 text-gold transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-white/65">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
