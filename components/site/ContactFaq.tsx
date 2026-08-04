"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";
import { cn } from "@/lib/utils";

export function ContactFaq() {
  const { contactPage } = siteContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border/60 bg-secondary/40 py-16 lg:py-24">
      <ScrollAnimate className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          {contactPage.faqsEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {contactPage.faqsHeading}
        </h2>
      </ScrollAnimate>

      <div className="mx-auto mt-10 w-full max-w-3xl divide-y divide-border overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-soft">
        {contactPage.faqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div key={faq.q} className={cn("p-6 transition-colors", open && "bg-secondary/50")}>
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 text-left"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className="font-display text-base font-semibold tracking-tight">{faq.q}</span>
                <Plus
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0 text-brand transition-transform duration-300",
                    open && "rotate-45",
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
