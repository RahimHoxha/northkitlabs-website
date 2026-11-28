"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UiFrame } from "./UiFrame";
import { StatusDot } from "../StatusDot";

const bars = [38, 52, 44, 68, 59, 81, 73, 94];

const rows = [
  { id: "SHP-4821", route: "Zurich → Milan", status: "Cleared" },
  { id: "SHP-4822", route: "Basel → Vienna", status: "In transit" },
  { id: "SHP-4823", route: "Geneva → Lyon", status: "Cleared" },
];

export function DashboardPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <UiFrame
      label="app.northkit.dev/operations"
      trailing={<StatusDot label="Live" className="font-mono text-[10px] text-softgreen" />}
    >
      <div className="grid gap-4 p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Admin time", value: "-65%" },
            { label: "Throughput", value: "1.8k" },
            { label: "Errors", value: "0.2%" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[var(--hairline)] bg-white/[0.02] px-3 py-2.5"
            >
              <p className="font-display text-base font-semibold text-softgreen">
                {metric.value}
              </p>
              <p className="mt-0.5 truncate text-[10px] text-slate">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-[var(--hairline)] bg-white/[0.02] p-3">
          <div className="flex items-end gap-1.5" aria-hidden>
            {bars.map((height, index) => (
              <motion.span
                key={height}
                className="flex-1 rounded-sm bg-gradient-to-t from-softgreen/25 to-softgreen/70"
                initial={reduceMotion ? false : { scaleY: 0.2, opacity: 0.4 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.34,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ height: `${height}px`, transformOrigin: "bottom" }}
              />
            ))}
          </div>
        </div>

        <ul className="flex flex-col gap-1.5">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex items-center gap-3 rounded-lg border border-[var(--hairline)] bg-white/[0.015] px-3 py-2"
            >
              <span className="font-mono text-[10px] text-slate">{row.id}</span>
              <span className="truncate text-xs text-offwhite/75">{row.route}</span>
              <span className="ml-auto shrink-0 rounded-full bg-softgreen/10 px-2 py-0.5 font-mono text-[10px] text-softgreen">
                {row.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </UiFrame>
  );
}
