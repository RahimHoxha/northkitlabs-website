"use client";

import type { ElementType, PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type SpotlightCardProps = {
  readonly children: ReactNode;
  readonly as?: ElementType;
  readonly className?: string;
  readonly tone?: "dark" | "light";
};

export function SpotlightCard({
  children,
  as: Component = "div",
  className,
  tone = "dark",
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse") return;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <Component
      ref={ref}
      onPointerMove={onPointerMove}
      data-spotlight={tone}
      className={cn("spotlight", className)}
    >
      {children}
    </Component>
  );
}
