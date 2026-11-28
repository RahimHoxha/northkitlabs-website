"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type MaskedTextProps = {
  readonly text: string;
  readonly lines?: readonly string[];
  readonly className?: string;
  readonly as?: "h1" | "h2" | "h3" | "p";
  readonly delay?: number;
  readonly step?: number;
  readonly animateOnMount?: boolean;
};

export function MaskedText({
  text,
  lines,
  className,
  as = "h2",
  delay = 0,
  step = 0.055,
  animateOnMount = false,
}: MaskedTextProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  const parts = lines ?? text.split(" ");
  const inline = !lines;

  const activation = animateOnMount
    ? ({ animate: "visible" } as const)
    : ({ whileInView: "visible", viewport: { once: true, margin: "-70px" } } as const);

  if (reduceMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component
      className={className}
      aria-label={text}
      initial="hidden"
      {...activation}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {parts.map((part, index) => (
        <span
          key={`${part}-${index}`}
          aria-hidden
          className={cn(
            "overflow-hidden pb-[0.14em] -mb-[0.14em]",
            inline ? "inline-flex" : "block",
          )}
        >
          <motion.span
            className={inline ? "inline-block" : "block"}
            variants={{
              hidden: { y: "105%" },
              visible: { y: "0%", transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } },
            }}
            style={{ willChange: "transform" }}
          >
            {part}
            {inline && index < parts.length - 1 ? " " : null}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
