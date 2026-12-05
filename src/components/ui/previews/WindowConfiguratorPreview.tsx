"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import type { PreviewProps } from "./types";
import { UiFrame } from "./UiFrame";
import { cn } from "@/lib/cn";

const steps = [
  { label: "Fenstertyp", options: ["Dreh-Kipp", "Festverglasung", "Schiebe"] },
  { label: "Material", options: ["Kunststoff", "Holz-Metall", "Aluminium"] },
  { label: "Verglasung", options: ["2-fach", "3-fach", "Schallschutz"] },
  { label: "Masse", options: ["100 × 120", "120 × 150", "Nach Mass"] },
] as const;

const cantons = [
  { code: "SO", covered: true },
  { code: "AG", covered: true },
  { code: "BL", covered: true },
  { code: "BS", covered: true },
  { code: "BE", covered: true },
  { code: "LU", covered: true },
  { code: "ZH", covered: true },
  { code: "ZG", covered: false },
  { code: "SZ", covered: false },
  { code: "JU", covered: true },
  { code: "NE", covered: false },
  { code: "SG", covered: false },
] as const;

const CYCLE_MS = 2400;

export function WindowConfiguratorPreview({ autoplay = true }: PreviewProps) {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [choice, setChoice] = useState(1);

  useEffect(() => {
    if (reduceMotion || !autoplay) return;
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
      setChoice((current) => (current + 2) % 3);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, autoplay]);

  const step = steps[activeStep] ?? steps[0];

  return (
    <UiFrame
      label="eis-bear.ch/fenster-konfigurator"
      trailing={
        <span className="rounded-full border border-softgreen/30 bg-softgreen/10 px-2 py-0.5 font-mono text-[10px] text-softgreen">
          Schritt {activeStep + 1}/4
        </span>
      }
    >
      <div className="grid gap-4 p-4 sm:p-5">
        <ol className="flex items-center gap-1.5">
          {steps.map((entry, index) => (
            <li key={entry.label} className="flex min-w-0 flex-1 flex-col gap-1.5">
              <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                <motion.span
                  className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-softgreen"
                  animate={{ scaleX: index <= activeStep ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ willChange: "transform" }}
                />
              </span>
              <span
                className={cn(
                  "truncate font-mono text-[9px] uppercase tracking-wider transition-colors duration-300",
                  index === activeStep ? "text-softgreen" : "text-slate/70",
                )}
              >
                {entry.label}
              </span>
            </li>
          ))}
        </ol>

        <div className="rounded-xl border border-[var(--hairline)] bg-white/[0.02] p-3.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={step?.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate">
                {step?.label}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {step?.options.map((option, index) => (
                  <li key={option}>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors duration-300",
                        index === choice
                          ? "border-softgreen bg-softgreen text-midnight"
                          : "border-[var(--hairline)] text-offwhite/65",
                      )}
                    >
                      {index === choice ? <Check className="size-3" aria-hidden /> : null}
                      {option}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="rounded-xl border border-[var(--hairline)] bg-midnight-sunken/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate">
              Einsatzgebiet · Kantone
            </p>
            <span className="font-mono text-[10px] text-softgreen">
              {cantons.filter((canton) => canton.covered).length} aktiv
            </span>
          </div>

          <ul className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
            {cantons.map((canton, index) => (
              <motion.li
                key={canton.code}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.025 }}
                className={cn(
                  "flex items-center justify-center rounded-md border py-1.5 font-mono text-[10px] transition-colors duration-300",
                  canton.covered
                    ? "border-softgreen/40 bg-softgreen/10 text-softgreen"
                    : "border-[var(--hairline)] text-slate/60",
                )}
              >
                {canton.code}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </UiFrame>
  );
}
