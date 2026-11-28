"use client";

import { Check } from "lucide-react";
import { useRef } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessRail } from "@/components/ui/ProcessRail";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { processSteps } from "@/data/process";

export function Process() {
  const stepsRef = useRef<HTMLOListElement>(null);

  return (
    <Section id="process" tone="dark" ariaLabel="Our process"
      meta={["01 — 04", "FIXED SCOPE", "WEEKLY DEMOS", "CET / UTC+1"]}
    >
      <SectionHeading
        eyebrow="Process"
        title="Four steps from idea to launch"
        description="A clear path from first call to final handoff, with no surprises."
      />

      <div className="mt-14">
        <ProcessRail target={stepsRef} count={processSteps.length} />
      </div>

      <ol ref={stepsRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <MotionReveal as="li" key={step.step} delay={index * 0.08}>
            <SpotlightCard className="flex h-full flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--hairline)] bg-midnight-raised/60 p-6 transition-colors duration-300 hover:border-softgreen/40">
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

              <Stagger className="mt-auto flex flex-col gap-2 border-t border-[var(--hairline)] pt-4">
                {step.artifacts.map((artifact) => (
                  <StaggerItem
                    key={artifact}
                    className="flex items-center gap-2 text-xs text-offwhite/70"
                  >
                    <Check className="size-3.5 shrink-0 text-softgreen" aria-hidden />
                    {artifact}
                  </StaggerItem>
                ))}
              </Stagger>
            </SpotlightCard>
          </MotionReveal>
        ))}
      </ol>
    </Section>
  );
}
