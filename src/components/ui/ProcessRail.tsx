"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { RefObject } from "react";

type ProcessRailProps = {
  readonly target: RefObject<HTMLElement | null>;
  readonly count: number;
};

export function ProcessRail({ target, count }: ProcessRailProps) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 78%", "end 62%"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const markers = Array.from({ length: count }, (_, index) =>
    count > 1 ? index / (count - 1) : 0,
  );

  return (
    <div aria-hidden className="relative mb-8 hidden h-3 lg:block">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--hairline-strong)]" />

      <motion.span
        className="absolute inset-x-0 top-1/2 h-px origin-left -translate-y-1/2 bg-softgreen"
        style={{ scaleX: reduceMotion ? 1 : scaleX, willChange: "transform" }}
      />

      {markers.map((position, index) => (
        <Marker key={index} position={position} progress={scaleX} reduceMotion={reduceMotion} />
      ))}
    </div>
  );
}

function Marker({
  position,
  progress,
  reduceMotion,
}: {
  readonly position: number;
  readonly progress: ReturnType<typeof useSpring>;
  readonly reduceMotion: boolean | null;
}) {
  const reached = useTransform(progress, (value) => (value >= position - 0.02 ? 1 : 0.25));
  const scale = useTransform(progress, (value) => (value >= position - 0.02 ? 1 : 0.7));

  return (
    <motion.span
      className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-softgreen"
      style={{
        left: `${position * 100}%`,
        opacity: reduceMotion ? 1 : reached,
        scale: reduceMotion ? 1 : scale,
        willChange: "transform, opacity",
      }}
    />
  );
}
