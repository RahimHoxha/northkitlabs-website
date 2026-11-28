"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/cn";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" tone="dark" ariaLabel="Frequently asked questions">
      <div className="mx-auto max-w-3xl">
        <MotionReveal className="text-center">
          <h2 className="text-[clamp(2.2rem,5vw,3.25rem)] font-semibold text-offwhite">FAQs</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate">
            Straight answers about timelines, pricing, ownership, and support.
          </p>
        </MotionReveal>

        <ul className="mt-14 border-t border-[var(--hairline)]">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <MotionReveal
                as="li"
                key={item.question}
                delay={index * 0.05}
                className="border-b border-[var(--hairline)]"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-softgreen"
                  >
                    <span
                      className={cn(
                        "font-display text-base font-medium transition-colors duration-300 sm:text-lg",
                        isOpen ? "text-softgreen" : "text-offwhite",
                      )}
                    >
                      {item.question}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] text-softgreen">
                      {isOpen ? (
                        <Minus className="size-4" aria-hidden />
                      ) : (
                        <Plus className="size-4" aria-hidden />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${index}`}
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
                        style={{ willChange: "transform, opacity" }}
                        className="max-w-2xl pb-6 text-sm leading-relaxed text-slate sm:text-base"
                      >
                        {item.answer}
                      </motion.p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </MotionReveal>
            );
          })}
        </ul>

        <MotionReveal delay={0.1} className="mt-16 text-center">
          <h3 className="font-display text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold text-offwhite">
            Still have questions?
          </h3>
          <p className="mt-3 text-slate">Reach out and we will give you a straight answer.</p>
          <div className="mt-6 flex justify-center">
            <Button href="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </MotionReveal>
      </div>
    </Section>
  );
}
