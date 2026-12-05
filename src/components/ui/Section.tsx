import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Crosshair } from "./Crosshair";
import { MetaRow } from "./MetaTag";

type SectionProps = {
  readonly id?: string;
  readonly children: ReactNode;
  readonly tone?: "dark" | "light";
  readonly spacing?: "default" | "continued";
  readonly meta?: readonly string[];
  readonly framed?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
};

const spacingClasses = {
  default: "py-20 lg:py-28",
  continued: "pb-20 lg:pb-28",
} as const;

export function Section({
  id,
  children,
  tone = "dark",
  spacing = "default",
  meta,
  framed = true,
  className,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      data-tone={tone}
      className={cn(
        "relative",
        spacingClasses[spacing],
        tone === "dark" ? "bg-midnight text-offwhite" : "bg-offwhite text-midnight",
        className,
      )}
    >
      <div className="shell">
        <div className={cn("relative", framed && "grid-frame px-4 sm:px-6 lg:px-10")}>
          {framed ? (
            <>
              <Crosshair tone={tone} className="-left-[5px] -top-[5px]" />
              <Crosshair tone={tone} className="-right-[5px] -top-[5px]" />
              <Crosshair tone={tone} className="-bottom-[5px] -left-[5px]" />
              <Crosshair tone={tone} className="-bottom-[5px] -right-[5px]" />
            </>
          ) : null}

          {meta ? <MetaRow items={meta} tone={tone} className="mb-12" /> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
