"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

type MagneticProps = {
  readonly children: ReactNode;
  readonly strength?: number;
  readonly className?: string;
};

export function Magnetic({ children, strength = 0.2, className }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 26, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 300, damping: 26, mass: 0.35 });

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  const onPointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse") return;
    const bounds = element.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * strength);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={reset}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
