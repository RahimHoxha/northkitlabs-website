import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type UiFrameProps = {
  readonly children: ReactNode;
  readonly label: string;
  readonly tone?: "dark" | "light";
  readonly className?: string;
  readonly trailing?: ReactNode;
};

export function UiFrame({ children, label, tone = "dark", className, trailing }: UiFrameProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-frame)] border backdrop-blur-sm",
        isDark
          ? "border-[var(--hairline)] bg-midnight-raised"
          : "border-[var(--hairline)] bg-white",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-4 py-3",
          isDark ? "border-[var(--hairline)]" : "border-[var(--hairline)]",
        )}
      >
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-slate/40" />
          <span className="size-2 rounded-full bg-slate/25" />
          <span className="size-2 rounded-full bg-slate/15" />
        </div>
        <p
          className={cn(
            "min-w-0 truncate font-mono text-[11px] tracking-tight",
            isDark ? "text-slate" : "text-slate-ink",
          )}
        >
          {label}
        </p>
        {trailing ? <div className="ml-auto shrink-0">{trailing}</div> : null}
      </div>
      {children}
    </div>
  );
}
