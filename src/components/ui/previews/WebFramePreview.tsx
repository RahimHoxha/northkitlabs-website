"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UiFrame } from "./UiFrame";

const scores = [
  { label: "LCP", value: "0.9s" },
  { label: "CLS", value: "0.00" },
  { label: "SEO", value: "100" },
];

export function WebFramePreview() {
  const reduceMotion = useReducedMotion();

  return (
    <UiFrame
      label="northkitlabs.com"
      trailing={
        <span className="rounded-full border border-softgreen/30 bg-softgreen/10 px-2 py-0.5 font-mono text-[10px] text-softgreen">
          98 / 100
        </span>
      }
    >
      <div className="p-4 sm:p-5">
        <div className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-midnight-sunken/70">
          <div className="flex items-center gap-2 border-b border-[var(--hairline)] px-3 py-2">
            <span className="h-1.5 w-10 rounded-full bg-offwhite/50" />
            <span className="ml-auto flex gap-2" aria-hidden>
              {[12, 14, 10].map((width) => (
                <span
                  key={width}
                  className="h-1 rounded-full bg-slate/40"
                  style={{ width: `${width * 1.4}px` }}
                />
              ))}
              <span className="h-3 w-10 rounded-full bg-softgreen/70" />
            </span>
          </div>

          <div className="flex flex-col gap-2 px-4 py-5">
            <motion.span
              className="h-2.5 w-3/4 rounded-full bg-offwhite/75"
              initial={reduceMotion ? false : { scaleX: 0.3, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
            />
            <motion.span
              className="h-2.5 w-1/2 rounded-full bg-offwhite/45"
              initial={reduceMotion ? false : { scaleX: 0.3, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.32, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
            />
            <span className="mt-1 h-1.5 w-5/6 rounded-full bg-slate/35" />
            <span className="h-1.5 w-2/3 rounded-full bg-slate/25" />
            <span className="mt-3 h-6 w-28 rounded-full bg-softgreen" />
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-[var(--hairline)] p-3">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="h-10 rounded-lg border border-[var(--hairline)] bg-white/[0.02]"
              />
            ))}
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-3 gap-2">
          {scores.map((score) => (
            <div
              key={score.label}
              className="rounded-lg border border-[var(--hairline)] bg-white/[0.02] px-3 py-2"
            >
              <dt className="font-mono text-[10px] uppercase tracking-widest text-slate">
                {score.label}
              </dt>
              <dd className="mt-0.5 font-display text-sm font-semibold text-softgreen">
                {score.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </UiFrame>
  );
}
