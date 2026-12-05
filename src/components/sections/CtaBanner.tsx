import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { StatusDot } from "@/components/ui/StatusDot";
import { BookingPreview } from "@/components/ui/previews/BookingPreview";
import { site } from "@/data/site";

export function CtaBanner() {
  return (
    <Section id="contact" tone="dark" ariaLabel="Start a project">
      <div className="group relative overflow-hidden rounded-[var(--radius-frame)] border border-[var(--hairline)] bg-midnight-sunken px-6 py-14 transition-all duration-300 ease-[var(--ease-reveal)] hover:-translate-y-1 hover:border-softgreen/35 hover:shadow-[0_32px_80px_-48px_rgba(165,214,167,0.35)] sm:px-10 lg:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 80% at 80% 0%, rgba(165,214,167,0.14) 0%, transparent 70%)",
          }}
        />

        <div className="relative grid items-center gap-12 [&>*]:min-w-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-6">
            <MotionReveal distance={12}>
              <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--hairline)] px-3.5 py-1.5 text-xs text-offwhite/80">
                <StatusDot />
                Usually replies within one business day
              </span>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <h2 className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.08] text-offwhite">
                Have a product idea or operational bottleneck?
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <p className="max-w-lg leading-relaxed text-slate">
                Let&apos;s build the solution. Book a call and we&apos;ll map the first step.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/contact">
                  Book a call
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button href={`mailto:${site.email}`} variant="secondary">
                  Contact
                </Button>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.12} distance={12}>
            <BookingPreview />
          </MotionReveal>
        </div>
      </div>
    </Section>
  );
}
