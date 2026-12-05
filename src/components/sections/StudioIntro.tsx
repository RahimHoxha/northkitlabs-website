import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { StudioPreview } from "@/components/ui/previews/StudioPreview";
import { studioHighlights } from "@/data/studio";

export function StudioIntro() {
  return (
    <Section id="studio" tone="dark" ariaLabel="About the studio">
      <div className="grid gap-14 [&>*]:min-w-0 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <MotionReveal distance={12}>
            <p className="eyebrow text-softgreen">Studio</p>
          </MotionReveal>

          <MotionReveal delay={0.06}>
            <h2 className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.08] text-offwhite">
              A studio built around engineering rigor and practical business impact.
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <p className="max-w-xl leading-relaxed text-slate">
              NorthKit Labs replaces bloated agencies with direct senior execution. You work
              with the engineers and designers building your product—no middlemen, no
              handoffs, just clean code and measurable results.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.14}>
            <dl className="mt-2 grid gap-8 sm:grid-cols-2">
              {studioHighlights.map((highlight) => (
                <div key={highlight.title}>
                  <dt className="font-display text-lg font-medium text-offwhite">
                    {highlight.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate">
                    {highlight.description}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>

          <MotionReveal delay={0.18}>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Button href="/about" variant="secondary">
                About us
              </Button>
              <Button href="#process" variant="ghost">
                Our process
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </MotionReveal>
        </div>

        <MotionReveal delay={0.12} distance={12}>
          <StudioPreview />
        </MotionReveal>
      </div>
    </Section>
  );
}
