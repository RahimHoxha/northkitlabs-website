import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { engagements } from "@/data/engagements";
import { cn } from "@/lib/cn";

export function EngagementModels() {
  return (
    <Section id="engagements" tone="light" ariaLabel="Engagement models"
      meta={["FIXED QUOTE", "CET / UTC+1", "100% IP OWNERSHIP"]}
    >
      <SectionHeading
        eyebrow="Engagement models"
        title="Three ways to work with us"
        description="Pick the shape that matches your problem. All three end with working software and source code you own."
        tone="light"
      />

      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {engagements.map((engagement, index) => (
          <MotionReveal
            as="li"
            key={engagement.id}
            delay={index * 0.08}
          >
            <SpotlightCard
              tone="light"
              className={cn(
                "flex h-full flex-col gap-6 rounded-[var(--radius-card)] border bg-white p-7 transition-colors duration-300",
                engagement.featured
                  ? "border-midnight/30 hover:border-midnight"
                  : "border-[var(--hairline)] hover:border-midnight/25",
              )}
            >
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-semibold leading-tight text-midnight">
                  {engagement.name}
                </h3>
                {engagement.featured ? (
                  <span className="shrink-0 rounded-full bg-midnight px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-offwhite">
                    Most picked
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-relaxed text-slate-ink">{engagement.tagline}</p>
            </div>

            <dl className="flex flex-col gap-3 border-y border-[var(--hairline)] py-5">
              {[
                { label: "Best for", value: engagement.bestFor },
                { label: "Commitment", value: engagement.commitment },
                { label: "Billing", value: engagement.billing },
              ].map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-slate-ink">
                    {row.label}
                  </dt>
                  <dd className="text-right text-xs font-medium text-midnight">{row.value}</dd>
                </div>
              ))}
            </dl>

            <Stagger className="flex flex-1 flex-col gap-3">
              {engagement.includes.map((item) => (
                <StaggerItem
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-snug text-midnight/80"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[#4a8450]" aria-hidden />
                  {item}
                </StaggerItem>
              ))}
            </Stagger>

            <Button
              href="/contact"
              tone="light"
              variant={engagement.featured ? "primary" : "secondary"}
              className="w-full"
            >
              Discuss this model
            </Button>
            </SpotlightCard>
          </MotionReveal>
        ))}
      </ul>
    </Section>
  );
}
