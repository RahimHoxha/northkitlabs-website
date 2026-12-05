"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { DashboardPreview } from "@/components/ui/previews/DashboardPreview";
import { WebFramePreview } from "@/components/ui/previews/WebFramePreview";
import { WorkflowPreview } from "@/components/ui/previews/WorkflowPreview";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";

const previews = {
  webframe: WebFramePreview,
  dashboard: DashboardPreview,
  workflow: WorkflowPreview,
} as const;

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section id="services" tone="light" ariaLabel="Services">
      <div className="grid gap-12 [&>*]:min-w-0 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <MotionReveal distance={12}>
          <div className="rounded-[var(--radius-frame)] border border-[var(--hairline)] bg-midnight p-5 shadow-[0_40px_90px_-60px_rgba(17,19,24,0.7)] sm:p-7">
            <div className="grid">
              {services.map((service, index) => {
                const Preview = previews[service.preview];
                const isActive = index === activeIndex;

                return (
                  <motion.div
                    key={service.id}
                    aria-hidden={!isActive}
                    className="col-start-1 row-start-1"
                    style={{ pointerEvents: isActive ? "auto" : "none" }}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : index < activeIndex ? -10 : 12,
                    }}
                    initial={false}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Preview />
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 grid">
              {services.map((service, index) => {
                const isActive = index === activeIndex;

                return (
                  <motion.ul
                    key={service.id}
                    aria-hidden={!isActive}
                    className="col-start-1 row-start-1 flex flex-wrap content-start gap-2"
                    style={{ pointerEvents: isActive ? "auto" : "none" }}
                    initial="hidden"
                    animate={isActive ? "visible" : "hidden"}
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
                    }}
                  >
                    {service.capabilities.map((capability) => (
                      <motion.li
                        key={capability}
                        variants={{
                          hidden: { opacity: 0, y: 8 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[11px] text-slate"
                      >
                        {capability}
                      </motion.li>
                    ))}
                  </motion.ul>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        <div className="flex flex-col">
          <MotionReveal distance={12}>
            <p className="eyebrow text-slate-ink">Services</p>
          </MotionReveal>

          <ul className="mt-6 flex flex-col">
            {services.map((service, index) => {
              const isActive = index === activeIndex;

              return (
                <MotionReveal as="li" key={service.id} delay={index * 0.07}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className="relative w-full py-5 pl-6 pr-2 text-left"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-midnight/10"
                    />
                    {isActive ? (
                      <motion.span
                        aria-hidden
                        layoutId="service-indicator"
                        className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-midnight"
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      />
                    ) : null}
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-tight transition-colors duration-300",
                        isActive ? "text-midnight" : "text-midnight/55",
                      )}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 max-w-lg text-sm leading-relaxed transition-colors duration-300",
                        isActive ? "text-slate-ink" : "text-slate-ink/65",
                      )}
                    >
                      {service.description}
                    </p>
                  </button>
                </MotionReveal>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
