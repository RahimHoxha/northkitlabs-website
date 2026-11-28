import type { ReactNode } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { StatusDot } from "@/components/ui/StatusDot";

type PageHeroProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
  readonly stats?: readonly { readonly value: string; readonly label: string }[];
  readonly children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  badge,
  stats,
  children,
}: PageHeroProps) {
  return (
    <section data-tone="dark" className="relative overflow-hidden bg-midnight">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] opacity-70"
        style={{
          background:
            "radial-gradient(55% 70% at 20% 0%, rgba(165,214,167,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="shell relative flex flex-col gap-7 py-20 lg:py-24">
        <MotionReveal distance={12}>
          <p className="eyebrow text-softgreen">{eyebrow}</p>
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <h1 className="max-w-[20ch] text-[clamp(2.3rem,5.2vw,3.9rem)] font-semibold leading-[1.04] text-offwhite">
            {title}
          </h1>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <p className="max-w-2xl text-lg leading-relaxed text-slate">{description}</p>
        </MotionReveal>

        {badge ? (
          <MotionReveal delay={0.14}>
            <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-white/[0.03] px-3.5 py-1.5 text-xs text-offwhite/80">
              <StatusDot />
              {badge}
            </span>
          </MotionReveal>
        ) : null}

        {stats ? (
          <MotionReveal delay={0.18}>
            <dl className="mt-2 grid max-w-2xl grid-cols-2 gap-6 border-t border-[var(--hairline)] pt-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-semibold text-softgreen">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-tight text-slate">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
        ) : null}

        {children ? <MotionReveal delay={0.22}>{children}</MotionReveal> : null}
      </div>
    </section>
  );
}
