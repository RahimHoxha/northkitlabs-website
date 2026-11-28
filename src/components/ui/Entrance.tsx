"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type EntranceProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly step?: number;
  readonly delay?: number;
};

export function Entrance({ children, className, step = 0.1, delay = 0 }: EntranceProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

type EntranceItemProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly distance?: number;
  readonly delay?: number;
};

export function EntranceItem({
  children,
  className,
  distance = 12,
  delay,
}: EntranceItemProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1], ...(delay !== undefined && { delay }) },
        },
      }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
