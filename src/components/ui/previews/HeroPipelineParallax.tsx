"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { PipelineCard } from "./PipelineCard";

export function HeroPipelineParallax() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [0, -28]);

  if (reduceMotion) {
    return <PipelineCard />;
  }

  return (
    <motion.div ref={ref} style={{ y, willChange: "transform" }}>
      <PipelineCard />
    </motion.div>
  );
}
