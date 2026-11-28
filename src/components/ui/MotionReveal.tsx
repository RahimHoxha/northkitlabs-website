"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MotionRevealProps = {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly distance?: number;
  readonly duration?: number;
  readonly className?: string;
  readonly as?: "div" | "section" | "li" | "article" | "header";
};

export function MotionReveal({
  children,
  delay = 0,
  distance = 12,
  duration = 0.32,
  className,
  as = "div",
}: MotionRevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
