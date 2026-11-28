"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type StaggerProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly as?: "ul" | "ol" | "div";
  readonly delay?: number;
  readonly step?: number;
};

export function Stagger({
  children,
  className,
  as = "ul",
  delay = 0,
  step = 0.055,
}: StaggerProps) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly as?: "li" | "div";
};

export function StaggerItem({ children, className, as = "li" }: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </Component>
  );
}
