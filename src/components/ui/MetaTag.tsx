import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type MetaTagProps = {
  readonly children: ReactNode;
  readonly tone?: "dark" | "light";
  readonly className?: string;
};

export function MetaTag({ children, tone = "dark", className }: MetaTagProps) {
  return (
    <span
      className={cn(
        "font-mono text-[10px] uppercase tracking-[0.18em] tabular-nums",
        tone === "dark" ? "text-slate" : "text-slate-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function MetaRow({
  items,
  tone = "dark",
  className,
}: {
  readonly items: readonly string[];
  readonly tone?: "dark" | "light";
  readonly className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-2.5",
        tone === "dark" ? "border-[var(--grid-line)]" : "border-[var(--grid-line)]",
        className,
      )}
    >
      {items.map((item, index) => (
        <span key={item} className="inline-flex items-center gap-5">
          {index > 0 ? (
            <span aria-hidden className="h-2.5 w-px bg-[var(--grid-line)]" />
          ) : null}
          <MetaTag tone={tone}>{item}</MetaTag>
        </span>
      ))}
    </div>
  );
}
