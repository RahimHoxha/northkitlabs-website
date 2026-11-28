import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { complianceCards } from "@/data/about";

export function ComplianceStandards() {
  return (
    <Section id="standards" tone="light" ariaLabel="European engineering and compliance standards"
      meta={["GDPR BY DESIGN", "EU / CH HOSTED", "100% IP OWNERSHIP"]}
    >
      <SectionHeading
        eyebrow="Standards"
        title="European engineering and compliance standards"
        description="The commitments below are written into how we architect, host and hand over every project."
        tone="light"
      />

      <ul className="mt-14 grid gap-6 lg:grid-cols-2">
        {complianceCards.map((card, index) => (
          <MotionReveal
            as="li"
            key={card.title}
            delay={index * 0.07}
            className="group"
          >
            <SpotlightCard
              tone="light"
              className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--hairline)] bg-white transition-colors duration-300 hover:border-midnight/25"
            >
            <div className="flex flex-col gap-4 p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg border border-[var(--hairline)] bg-offwhite text-midnight">
                  <card.icon className="size-4" aria-hidden />
                </span>
                <p className="eyebrow text-slate-ink">{card.eyebrow}</p>
              </div>

              <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-midnight">
                {card.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-ink">{card.body}</p>
            </div>

            <dl className="mt-auto border-t border-[var(--hairline)] bg-offwhite/70">
              {card.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] px-7 py-3 last:border-b-0"
                >
                  <dt className="text-xs text-slate-ink">{detail.label}</dt>
                  <dd className="text-right font-mono text-xs font-medium text-midnight">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
            </SpotlightCard>
          </MotionReveal>
        ))}
      </ul>
    </Section>
  );
}
