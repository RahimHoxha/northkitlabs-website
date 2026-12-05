"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { PreviewProps } from "./types";
import { UiFrame } from "./UiFrame";
import { StatusDot } from "../StatusDot";
import { cn } from "@/lib/cn";

const shifts = [
  { name: "M. Brunner", role: "Montage", started: "07:15", active: true },
  { name: "L. Keller", role: "Fassade", started: "07:30", active: true },
  { name: "S. Aliti", role: "Planung", started: "08:00", active: false },
];

const allocation = [
  { project: "Fassade Trimbach", share: 46 },
  { project: "Fenster Olten", share: 31 },
  { project: "Innenausbau Aarau", share: 23 },
];

export function ZeitroxPreview({ autoplay = true }: PreviewProps) {
  const reduceMotion = useReducedMotion();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (reduceMotion || !autoplay) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, autoplay]);

  const elapsed = 6 * 3600 + 42 * 60 + seconds;
  const clock = [
    Math.floor(elapsed / 3600),
    Math.floor((elapsed % 3600) / 60),
    elapsed % 60,
  ]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");

  return (
    <UiFrame
      label="zeitrox.app/operations"
      trailing={<StatusDot label="2 active" className="font-mono text-[10px] text-softgreen" />}
    >
      <div className="grid gap-4 p-4 sm:p-5">
        <div className="flex items-end justify-between gap-4 rounded-xl border border-[var(--hairline)] bg-white/[0.02] px-3.5 py-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate">
              Logged today · team
            </p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-softgreen">
              {clock}
            </p>
          </div>
          <span className="rounded-full border border-softgreen/30 bg-softgreen/10 px-2.5 py-1 font-mono text-[10px] text-softgreen">
            Live
          </span>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate">
            Project allocation
          </p>
          <ul className="mt-2.5 flex flex-col gap-2">
            {allocation.map((entry, index) => (
              <li key={entry.project} className="flex items-center gap-3">
                <span className="w-20 shrink-0 truncate text-[11px] text-offwhite/75 sm:w-28">
                  {entry.project}
                </span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.span
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-softgreen/75"
                    initial={reduceMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: entry.share / 100 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.36,
                      delay: index * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ willChange: "transform" }}
                  />
                </span>
                <span className="w-8 shrink-0 text-right font-mono text-[10px] text-softgreen">
                  {entry.share}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate">
            Active shifts
          </p>
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {shifts.map((shift, index) => (
              <motion.li
                key={shift.name}
                className="flex items-center gap-3 rounded-lg border border-[var(--hairline)] bg-white/[0.015] px-3 py-2"
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-md border font-mono text-[10px]",
                    shift.active
                      ? "border-softgreen/40 bg-softgreen/10 text-softgreen"
                      : "border-[var(--hairline)] text-slate",
                  )}
                  aria-hidden
                >
                  {shift.name.slice(0, 1)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs text-offwhite/85">{shift.name}</span>
                  <span className="block font-mono text-[10px] text-slate">{shift.role}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] text-slate">
                  {shift.started}
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider",
                    shift.active
                      ? "bg-softgreen/15 text-softgreen"
                      : "bg-white/[0.05] text-slate",
                  )}
                >
                  {shift.active ? "On shift" : "Scheduled"}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </UiFrame>
  );
}
