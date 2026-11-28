"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type FilterPillsProps<T extends string> = {
  readonly options: readonly T[];
  readonly value: T;
  readonly onChange: (next: T) => void;
  readonly layoutId: string;
  readonly label: string;
};

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  label,
}: FilterPillsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option === value;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={cn(
              "relative rounded-full border px-4 py-2 text-sm transition-colors duration-300",
              isActive
                ? "border-softgreen text-midnight"
                : "border-[var(--hairline)] text-offwhite/70 hover:border-softgreen/40 hover:text-offwhite",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-softgreen"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            ) : null}
            <span className="relative">{option}</span>
          </button>
        );
      })}
    </div>
  );
}
