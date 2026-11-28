"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CalendarDays, Clock, Globe2 } from "lucide-react";
import { UiFrame } from "./UiFrame";
import { cn } from "@/lib/cn";

const slots = ["Tue 09:30", "Tue 14:00", "Wed 11:00", "Thu 10:30", "Thu 16:00", "Fri 09:00"];
const CYCLE_MS = 2200;

export function BookingPreview() {
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(1);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setSelected((current) => (current + 1) % slots.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <UiFrame label="northkitlabs.com/contact">
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-softgreen" aria-hidden />
            Discovery call
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-softgreen" aria-hidden />
            30 min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Globe2 className="size-3.5 text-softgreen" aria-hidden />
            CET / CEST
          </span>
        </div>

        <ul className="mt-4 grid grid-cols-3 gap-2">
          {slots.map((slot, index) => {
            const isSelected = index === selected;
            return (
              <li key={slot}>
                <motion.button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    "w-full rounded-lg border px-2 py-2.5 font-mono text-[11px] transition-colors duration-300",
                    isSelected
                      ? "border-softgreen bg-softgreen text-midnight"
                      : "border-[var(--hairline)] bg-white/[0.02] text-offwhite/70 hover:border-softgreen/40",
                  )}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                >
                  {slot}
                </motion.button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[var(--hairline)] bg-midnight-sunken/70 p-3">
          {[
            { label: "What you need", value: "Web app · AI automation" },
            { label: "Budget range", value: "€25k – €60k" },
            { label: "Timeline", value: "Q1 kickoff" },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
                {row.label}
              </span>
              <span className="truncate text-xs text-offwhite/80">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg bg-softgreen px-4 py-2.5">
          <span className="text-xs font-medium text-midnight">Confirm discovery call</span>
          <span className="font-mono text-[10px] text-midnight/70">{slots[selected]}</span>
        </div>
      </div>
    </UiFrame>
  );
}
