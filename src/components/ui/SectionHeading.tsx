import { cn } from "@/lib/cn";
import { MaskedText } from "./MaskedText";
import { MotionReveal } from "./MotionReveal";

type SectionHeadingProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly titleLines?: readonly string[];
  readonly description?: string;
  readonly tone?: "dark" | "light";
  readonly align?: "center" | "left";
  readonly className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleLines,
  description,
  tone = "dark",
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCentered ? "mx-auto max-w-2xl text-center items-center" : "max-w-xl",
        className,
      )}
    >
      <MotionReveal distance={12}>
        <p
          className={cn(
            "eyebrow",
            tone === "dark" ? "text-softgreen" : "text-slate-ink",
          )}
        >
          {eyebrow}
        </p>
      </MotionReveal>
      <MaskedText
        as="h2"
        text={title}
        lines={titleLines}
        delay={0.04}
        step={titleLines ? 0.07 : 0.045}
        className={cn(
          "text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.08]",
          isCentered && !titleLines && "flex flex-wrap justify-center",
          tone === "dark" ? "text-offwhite" : "text-midnight",
        )}
      />
      {description ? (
        <MotionReveal delay={0.12}>
          <p
            className={cn(
              "text-base leading-relaxed",
              tone === "dark" ? "text-slate" : "text-slate-ink",
            )}
          >
            {description}
          </p>
        </MotionReveal>
      ) : null}
    </div>
  );
}
