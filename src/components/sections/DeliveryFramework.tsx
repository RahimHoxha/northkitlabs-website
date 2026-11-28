import { Check } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilityPillars } from "@/data/about";
import { processSteps } from "@/data/process";

export function DeliveryFramework() {
  return (
    <Section id="delivery" tone="dark" ariaLabel="How we deliver"
      meta={["01 — 04", "EU-HOSTED", "SENIOR-LED"]}
    >
      <SectionHeading
        eyebrow="How we deliver"
        title="A four-step framework and the stack behind it"
        description="The same execution path on every engagement, run by the people who scoped it."
      />

      <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <MotionReveal
            as="li"
            key={step.step}
            delay={index * 0.08}
            className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--hairline)] bg-midnight-raised/60 p-6 transition-colors duration-300 hover:border-softgreen/40"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg border border-softgreen/25 bg-softgreen/10 font-mono text-xs font-semibold text-softgreen">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="eyebrow text-slate">{step.step}</span>
            </div>

            <h3 className="font-display text-xl font-semibold leading-tight text-offwhite">
              {step.title}
            </h3>

            <p className="text-sm leading-relaxed text-slate">{step.description}</p>

            <ul className="mt-auto flex flex-col gap-2 border-t border-[var(--hairline)] pt-4">
              {step.artifacts.map((artifact) => (
                <li key={artifact} className="flex items-center gap-2 text-xs text-offwhite/70">
                  <Check className="size-3.5 shrink-0 text-softgreen" aria-hidden />
                  {artifact}
                </li>
              ))}
            </ul>
          </MotionReveal>
        ))}
      </ol>

      <div className="mt-16">
        <MotionReveal>
          <h3 className="eyebrow text-softgreen">What that gives you</h3>
        </MotionReveal>

        <ul className="mt-6 grid gap-6 lg:grid-cols-3">
          {capabilityPillars.map((pillar, index) => (
            <MotionReveal as="li" key={pillar.label} delay={index * 0.08}>
              <SpotlightCard className="flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--hairline)] p-6 transition-colors duration-300 hover:border-softgreen/40">
                <p className="font-display text-base font-medium text-offwhite">
                  {pillar.label}
                </p>
                <p className="text-sm leading-relaxed text-softgreen">{pillar.promise}</p>
                <Stagger className="mt-auto flex flex-col gap-2.5 border-t border-[var(--hairline)] pt-4">
                  {pillar.points.map((point) => (
                    <StaggerItem
                      key={point}
                      className="flex gap-2.5 text-sm leading-snug text-slate before:mt-[0.45rem] before:size-1.5 before:shrink-0 before:rounded-full before:bg-softgreen"
                    >
                      {point}
                    </StaggerItem>
                  ))}
                </Stagger>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
