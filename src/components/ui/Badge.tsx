import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  readonly children: ReactNode;
  readonly tone?: "dark" | "light";
  readonly className?: string;
};

export function Badge({ children, tone = "dark", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
        tone === "dark"
          ? "border-[var(--hairline)] bg-white/[0.03] text-offwhite/75"
          : "border-[var(--hairline)] bg-white text-slate-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
