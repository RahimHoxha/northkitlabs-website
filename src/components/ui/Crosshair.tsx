import { cn } from "@/lib/cn";

type CrosshairProps = {
  readonly className?: string;
  readonly tone?: "dark" | "light";
};

export function Crosshair({ className, tone = "dark" }: CrosshairProps) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute block size-2.5", className)}
    >
      <span
        className={cn(
          "absolute left-1/2 top-0 h-full w-px -translate-x-1/2",
          tone === "dark" ? "bg-slate/35" : "bg-midnight/20",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1/2 h-px w-full -translate-y-1/2",
          tone === "dark" ? "bg-slate/35" : "bg-midnight/20",
        )}
      />
    </span>
  );
}
