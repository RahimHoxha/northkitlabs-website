import { cn } from "@/lib/cn";

type StatusDotProps = {
  readonly className?: string;
  readonly label?: string;
};

export function StatusDot({ className, label }: StatusDotProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative flex size-2">
        <span
          className="absolute inline-flex size-2 rounded-full bg-softgreen"
          style={{ animation: "pulse-ring 2.4s cubic-bezier(0, 0, 0.2, 1) infinite" }}
        />
        <span className="relative inline-flex size-2 rounded-full bg-softgreen" />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}
