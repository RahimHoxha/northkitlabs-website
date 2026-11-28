"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

type ToggleGroupProps<T extends string> = {
  readonly legend: string;
  readonly hint?: string;
  readonly options: readonly T[];
  readonly selected: readonly T[];
  readonly onToggle: (option: T) => void;
  readonly error?: string;
  readonly columns?: 2 | 4;
};

export function ToggleGroup<T extends string>({
  legend,
  hint,
  options,
  selected,
  onToggle,
  error,
  columns = 2,
}: ToggleGroupProps<T>) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="flex w-full items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-offwhite">{legend}</span>
        {hint ? <span className="font-mono text-[10px] text-slate">{hint}</span> : null}
      </legend>

      <div className={cn("grid gap-2", columns === 2 ? "sm:grid-cols-2" : "grid-cols-2")}>
        {options.map((option) => {
          const isSelected = selected.includes(option);

          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              aria-pressed={isSelected}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-all duration-300",
                isSelected
                  ? "border-softgreen bg-softgreen/10 text-offwhite"
                  : "border-[var(--hairline)] bg-white/[0.02] text-offwhite/65 hover:border-softgreen/40 hover:text-offwhite",
              )}
            >
              <span>{option}</span>
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-300",
                  isSelected ? "border-softgreen bg-softgreen" : "border-[var(--hairline-strong)]",
                )}
                aria-hidden
              >
                {isSelected ? <Check className="size-3 text-midnight" /> : null}
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="text-xs text-softgreen">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
