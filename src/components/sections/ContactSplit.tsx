import { ArrowRight, CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CetClock } from "@/components/ui/CetClock";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { contactCommitments } from "@/data/contact";
import { site } from "@/data/site";

export function ContactSplit() {
  return (
    <section data-tone="dark" className="relative bg-midnight" aria-label="Contact NorthKit Labs">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-offwhite lg:block"
      />

      <div className="shell relative grid gap-12 py-20 lg:grid-cols-2 lg:gap-0 lg:py-24">
        <div className="flex flex-col gap-8 lg:pr-14">
          <MotionReveal>
            <p className="eyebrow text-softgreen">Direct line</p>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.08] text-offwhite">
              Talk to the engineers, not a sales desk.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-slate">
              Send the brief on the right, or reach us directly. Either way a senior engineer
              reads it — there is nobody else here to pass it to.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.07}>
            <ul className="flex flex-col gap-3">
              {[
                { icon: Mail, label: site.email, href: `mailto:${site.email}` },
                { icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
              ].map((entry) => (
                <li key={entry.label}>
                  <a
                    href={entry.href}
                    className="group flex items-center gap-3 rounded-[var(--radius-card)] border border-[var(--hairline)] px-4 py-3.5 transition-colors duration-300 hover:border-softgreen/50"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-softgreen/25 bg-softgreen/10 text-softgreen">
                      <entry.icon className="size-4" aria-hidden />
                    </span>
                    <span className="text-sm text-offwhite/85 transition-colors duration-300 group-hover:text-softgreen">
                      {entry.label}
                    </span>
                    <ArrowRight
                      className="ml-auto size-4 text-slate transition-transform duration-300 group-hover:translate-x-1 group-hover:text-softgreen"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}

              <li className="flex items-center gap-3 rounded-[var(--radius-card)] border border-[var(--hairline)] px-4 py-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline)] bg-white/[0.03] text-slate">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <address className="not-italic text-sm text-slate">
                  {site.address.street}, {site.address.postalCode} {site.address.city},{" "}
                  {site.address.country}
                </address>
              </li>
            </ul>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <CetClock />
          </MotionReveal>

          <MotionReveal delay={0.16}>
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-softgreen/30 bg-softgreen/[0.07] p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-softgreen text-midnight">
                  <CalendarDays className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-lg font-semibold text-offwhite">
                    Book a 25-min discovery call
                  </h3>
                  <p className="text-sm leading-relaxed text-slate">
                    A short call to understand the problem and tell you honestly whether we are
                    the right studio for it. No deck, no pitch.
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${site.email}?subject=Discovery%20call`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-softgreen px-5 py-2.5 text-sm font-medium text-midnight transition-colors duration-300 hover:bg-white"
              >
                Request a slot
                <ArrowRight className="size-4" aria-hidden />
              </a>

              <dl className="mt-5 grid gap-2 border-t border-softgreen/20 pt-4">
                {contactCommitments.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate">
                      <Clock className="size-3" aria-hidden />
                      {row.label}
                    </dt>
                    <dd className="text-right text-xs text-offwhite/80">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </MotionReveal>
        </div>

        <MotionReveal delay={0.1} distance={12} className="lg:pl-14">
          <InquiryForm />
        </MotionReveal>
      </div>
    </section>
  );
}
