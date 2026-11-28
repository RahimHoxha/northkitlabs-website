"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { pipelineStages } from "@/data/studio";
import { cn } from "@/lib/cn";
import { StatusDot } from "../StatusDot";

const CYCLE_MS = 3500;

export function PipelineCard() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % pipelineStages.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused]);

  const trackPointer = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const element = cardRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }, []);

  const active = pipelineStages[activeIndex] ?? pipelineStages[0];

  return (
    <div
      ref={cardRef}
      onPointerMove={trackPointer}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      data-spotlight="dark"
      className="spotlight relative w-full overflow-hidden rounded-[var(--radius-frame)] border border-[var(--hairline)] bg-midnight-raised p-5 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.9)] sm:p-6"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(120% 90% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
            Delivery console
          </p>
          <p className="mt-1.5 font-display text-sm font-semibold text-offwhite">
            NorthKit engineering pipeline
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-softgreen/30 bg-softgreen/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-softgreen">
          <StatusDot />
          {paused ? "Held" : "Live"}
        </span>
      </div>

      <ol className="relative mt-5 flex flex-col gap-1.5">
        {pipelineStages.map((stage, index) => {
          const isActive = index === activeIndex;
          const isComplete = index < activeIndex;

          return (
            <li key={stage.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-current={isActive}
                aria-label={`Inspect stage ${stage.index}: ${stage.title}`}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-300 ease-[var(--ease-reveal)]",
                  isActive
                    ? "border-softgreen/40 bg-softgreen/[0.07]"
                    : "border-[var(--grid-line)] bg-white/[0.015] hover:border-softgreen/30",
                )}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-[10px] tabular-nums transition-colors duration-300",
                    isActive
                      ? "bg-softgreen text-midnight"
                      : isComplete
                        ? "bg-softgreen/15 text-softgreen"
                        : "bg-white/[0.04] text-slate",
                  )}
                >
                  {isComplete ? <Check className="size-3.5" aria-hidden /> : stage.index}
                </span>

                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-sm font-medium transition-colors duration-300",
                    isActive ? "text-offwhite" : "text-offwhite/65",
                  )}
                >
                  {stage.title}
                </span>

                <span
                  className={cn(
                    "shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors duration-300",
                    isActive ? "text-softgreen" : "text-slate/70",
                  )}
                >
                  {stage.meta}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-4 rounded-xl border border-[var(--grid-line)] bg-midnight-sunken/70 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active?.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            <p className="text-sm leading-relaxed text-slate">{active?.detail}</p>

            <ul className="flex flex-col gap-1.5 border-t border-[var(--grid-line)] pt-3">
              {active?.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-snug text-offwhite/75"
                >
                  <Check className="mt-0.5 size-3 shrink-0 text-softgreen" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-[var(--grid-line)] pt-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
                {active?.status.label}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-softgreen">
                {active?.status.value}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
