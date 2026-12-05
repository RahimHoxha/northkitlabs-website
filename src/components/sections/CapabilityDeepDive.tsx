import { Check, Clock, Target } from "lucide-react";
import type { Capability } from "@/data/capabilities";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { ProjectPreview } from "@/components/ui/previews/ProjectPreview";
import { cn } from "@/lib/cn";

type CapabilityDeepDiveProps = {
  readonly capability: Capability;
  readonly tone: "dark" | "light";
  readonly reversed: boolean;
};

export function CapabilityDeepDive({
  capability,
  tone,
  reversed,
}: CapabilityDeepDiveProps) {
  const isDark = tone === "dark";

  return (
    <Section id={capability.id} tone={tone} ariaLabel={capability.title}>
      <div className="grid gap-12 [&>*]:min-w-0 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className={cn("flex flex-col gap-6", reversed && "lg:order-2")}>
          <MotionReveal distance={12}>
            <p className={cn("eyebrow", isDark ? "text-softgreen" : "text-slate-ink")}>
              {capability.eyebrow}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.05}>
            <h2
              className={cn(
                "text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.08]",
                isDark ? "text-offwhite" : "text-midnight",
              )}
            >
              {capability.title}
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.09}>
            <p
              className={cn(
                "max-w-xl leading-relaxed",
                isDark ? "text-slate" : "text-slate-ink",
              )}
            >
              {capability.summary}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.13}>
            <div
              className={cn(
                "flex w-fit items-center gap-3 rounded-full border px-4 py-2",
                isDark ? "border-softgreen/30 bg-softgreen/10" : "border-[var(--hairline)] bg-white",
              )}
            >
              <Clock
                className={cn("size-4", isDark ? "text-softgreen" : "text-midnight")}
                aria-hidden
              />
              <span
                className={cn(
                  "font-display text-sm font-semibold",
                  isDark ? "text-softgreen" : "text-midnight",
                )}
              >
                {capability.timeline.range}
              </span>
              <span className={cn("text-xs", isDark ? "text-slate" : "text-slate-ink")}>
                {capability.timeline.note}
              </span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.17}>
            <div className="mt-2">
              <h3
                className={cn(
                  "eyebrow mb-4",
                  isDark ? "text-offwhite/70" : "text-slate-ink",
                )}
              >
                What you get
              </h3>
              <Stagger className="grid gap-2.5 sm:grid-cols-2">
                {capability.deliverables.map((item) => (
                  <StaggerItem
                    key={item}
                    className={cn(
                      "flex items-start gap-2.5 text-sm leading-snug",
                      isDark ? "text-offwhite/80" : "text-midnight/80",
                    )}
                  >
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        isDark ? "text-softgreen" : "text-[#4a8450]",
                      )}
                      aria-hidden
                    />
                    {item}
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </MotionReveal>
        </div>

        <div className={cn("flex flex-col gap-6", reversed && "lg:order-1")}>
          <MotionReveal delay={0.1} distance={12}>
            <div
              className={cn(
                "rounded-[var(--radius-frame)] border p-5 sm:p-6",
                isDark
                  ? "border-[var(--hairline)] bg-midnight-raised/50"
                  : "border-[var(--hairline)] bg-midnight shadow-[0_40px_90px_-60px_rgba(17,19,24,0.7)]",
              )}
            >
              <ProjectPreview kind={capability.preview} />
            </div>
          </MotionReveal>

          <MotionReveal delay={0.16}>
            <div
              className={cn(
                "rounded-[var(--radius-card)] border p-6",
                isDark ? "border-[var(--hairline)]" : "border-[var(--hairline)] bg-white",
              )}
            >
              <div className="flex items-center gap-2.5">
                <Target
                  className={cn("size-4", isDark ? "text-softgreen" : "text-midnight")}
                  aria-hidden
                />
                <h3 className={cn("eyebrow", isDark ? "text-offwhite/70" : "text-slate-ink")}>
                  Ideal for
                </h3>
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {capability.idealFor.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "flex gap-2.5 text-sm leading-snug before:mt-1.5 before:size-1.5 before:shrink-0 before:rounded-full",
                      isDark
                        ? "text-slate before:bg-softgreen"
                        : "text-slate-ink before:bg-midnight",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </Section>
  );
}
