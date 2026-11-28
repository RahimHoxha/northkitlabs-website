"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MaskedText } from "@/components/ui/MaskedText";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { regions } from "@/data/regions";
import { cn } from "@/lib/cn";

export function EuropeanMatrix() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = regions[activeIndex] ?? regions[0];

  return (
    <Section
      id="trust"
      tone="light"
      ariaLabel="European operations and compliance matrix"
      meta={["EU / CH HOSTED", "CET / UTC+1", "100% IP OWNERSHIP", "GDPR BY DESIGN"]}
    >
      <div className="flex flex-col gap-4">
        <MotionReveal distance={10}>
          <p className="eyebrow text-slate-ink">Trust</p>
        </MotionReveal>

        <MaskedText
          as="h2"
          text="European operations and compliance matrix"
          lines={["European operations", "and compliance matrix"]}
          className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.08] text-midnight"
        />

        <MotionReveal delay={0.1}>
          <p className="max-w-2xl leading-relaxed text-slate-ink">
            Pick the market you operate in to see where your data would sit, which rules
            apply, and how much of the working day we share.
          </p>
        </MotionReveal>
      </div>

      <MotionReveal delay={0.12} className="mt-10">
        <div
          role="tablist"
          aria-label="European regions"
          className="flex flex-wrap gap-2 border-b border-[var(--grid-line)] pb-4"
        >
          {regions.map((region, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={region.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`region-panel-${region.id}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "relative flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ease-[var(--ease-reveal)]",
                  isActive
                    ? "border-midnight text-offwhite"
                    : "border-[var(--grid-line)] text-midnight/60 hover:border-midnight/40 hover:text-midnight",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="region-pill"
                    className="absolute inset-0 rounded-full bg-midnight"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
                <span className="relative">{region.name}</span>
                <span className="relative font-mono text-[10px] tracking-[0.14em] opacity-70">
                  {region.codes.join(" / ")}
                </span>
              </button>
            );
          })}
        </div>
      </MotionReveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={active?.id}
          id={`region-panel-${active?.id}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-slate-ink">
            {active?.summary}
          </p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {active?.rows.map((row, index) => (
              <motion.li
                key={row.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: 0.05 + index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard
                  tone="light"
                  className="flex h-full flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--grid-line)] bg-white p-5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-ink">
                    {row.label}
                  </span>
                  <span className="font-display text-lg font-semibold leading-tight text-midnight">
                    {row.value}
                  </span>
                  <span className="mt-auto text-xs leading-relaxed text-slate-ink">
                    {row.note}
                  </span>
                </SpotlightCard>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
