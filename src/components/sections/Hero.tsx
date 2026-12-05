import { ArrowRight } from "lucide-react";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Button } from "@/components/ui/Button";
import { Entrance, EntranceItem } from "@/components/ui/Entrance";
import { MaskedText } from "@/components/ui/MaskedText";
import { MetaRow } from "@/components/ui/MetaTag";
import { StatusDot } from "@/components/ui/StatusDot";
import { HeroPipelineParallax } from "@/components/ui/previews/HeroPipelineParallax";

const stats = [
  { value: "8–12", label: "weeks to launch" },
  { value: "100%", label: "code ownership" },
  { value: "EU / CH", label: "data residency" },
];

export function Hero() {
  return (
    <section data-tone="dark" className="relative overflow-hidden bg-midnight">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] opacity-70"
        style={{
          background:
            "radial-gradient(60% 70% at 18% 0%, rgba(165,214,167,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="shell relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <Entrance className="flex flex-col gap-7" step={0}>
          <EntranceItem distance={12} delay={0}>
            <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-white/[0.03] px-3.5 py-1.5 text-xs text-offwhite/80">
              <StatusDot />
              Taking on new European builds for Q1
            </span>
          </EntranceItem>

          <MaskedText
            as="h1"
            animateOnMount
            delay={0.1}
            step={0.07}
            text="We build the custom software and AI systems your business runs on"
            lines={[
              "We build the custom software",
              "and AI systems your",
              "business runs on",
            ]}
            className="max-w-[20ch] text-[clamp(2.4rem,5.6vw,4.3rem)] font-semibold leading-[1.04] text-offwhite"
          />

          <EntranceItem delay={0.2}>
            <p className="max-w-xl text-lg leading-relaxed text-slate">
              From brand websites to custom web applications and workflow automation, built
              for clarity, speed and a long working life.
            </p>
          </EntranceItem>

          <EntranceItem delay={0.3}>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact">
                Book a Discovery Call
                <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button href="#work" variant="secondary">
                Explore Selected Work
              </Button>
            </div>
          </EntranceItem>

          <EntranceItem delay={0.4}>
            <dl className="mt-2 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--hairline)] pt-6 sm:gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-xl font-semibold text-softgreen sm:text-2xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-tight text-slate">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </EntranceItem>
        </Entrance>

        <Entrance className="relative">
          <AmbientGlow className="pointer-events-none absolute -inset-16 -z-10" />
          <EntranceItem distance={12} delay={0.3}>
            <HeroPipelineParallax />
          </EntranceItem>
          <EntranceItem distance={8} delay={0.42}>
            <MetaRow
              className="mt-5 border-b-0"
              items={["CET / UTC+1", "EU-HOSTED", "100% IP OWNERSHIP", "01 — 04"]}
            />
          </EntranceItem>
        </Entrance>
      </div>
    </section>
  );
}
