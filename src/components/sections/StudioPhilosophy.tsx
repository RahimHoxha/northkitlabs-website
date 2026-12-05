import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { StudioPreview } from "@/components/ui/previews/StudioPreview";
import { philosophy } from "@/data/about";

export function StudioPhilosophy() {
  return (
    <Section id="philosophy" tone="dark" ariaLabel="Studio philosophy">
      <div className="grid gap-14 [&>*]:min-w-0 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="flex flex-col gap-10">
          <MotionReveal>
            <p className="eyebrow text-softgreen">Why we built it</p>
            <h2 className="mt-4 max-w-[18ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.08] text-offwhite">
              Agencies sell layers. We sell the people doing the work.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-slate">
              NorthKit Labs started because the two things a client actually pays for —
              engineering judgement and product thinking — were the two things hardest to
              reach inside a traditional agency. Everything else was overhead dressed as
              process.
            </p>
          </MotionReveal>

          <dl className="grid gap-8 sm:grid-cols-2">
            {philosophy.map((point, index) => (
              <MotionReveal key={point.title} delay={index * 0.07}>
                <dt className="font-display text-lg font-medium text-offwhite">
                  {point.title}
                </dt>
                <dd className="mt-2.5 text-sm leading-relaxed text-slate">{point.body}</dd>
              </MotionReveal>
            ))}
          </dl>
        </div>

        <MotionReveal delay={0.12} distance={12} className="lg:sticky lg:top-28">
          <StudioPreview />
        </MotionReveal>
      </div>
    </Section>
  );
}
