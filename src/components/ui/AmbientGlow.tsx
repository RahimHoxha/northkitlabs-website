"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AmbientGlow({ className }: { readonly className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={className}
      style={{
        background:
          "radial-gradient(closest-side, rgba(165,214,167,0.06), rgba(165,214,167,0.03) 55%, transparent 78%)",
        willChange: "transform, opacity",
      }}
      initial={{ opacity: 0.55, scale: 0.97 }}
      animate={
        reduceMotion
          ? { opacity: 0.55, scale: 1 }
          : { opacity: [0.55, 0.85, 0.55], scale: [0.97, 1.03, 0.97] }
      }
      transition={
        reduceMotion
          ? { duration: 0.3 }
          : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }
      }
    />
  );
}
