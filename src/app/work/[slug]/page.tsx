import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { StatusDot } from "@/components/ui/StatusDot";
import { ProjectPreview } from "@/components/ui/previews/ProjectPreview";
import { JsonLd } from "@/components/seo/JsonLd";
import { getNextProject, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type PageProps = { readonly params: Promise<{ readonly slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = `/work/${project.slug}`;

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.seo.title} | ${site.name}`,
      description: project.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: project.seo.title,
      description: project.seo.description,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const isLive = project.status.state === "live";

  return (
    <>
      <section data-tone="dark" className="relative overflow-hidden bg-midnight">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] opacity-70"
          style={{
            background:
              "radial-gradient(55% 70% at 20% 0%, rgba(165,214,167,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="shell relative grid gap-12 [&>*]:min-w-0 py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-20">
          <div className="flex flex-col gap-6">
            <MotionReveal distance={12}>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-slate transition-colors duration-300 hover:text-softgreen"
              >
                <ArrowLeft className="size-4" aria-hidden />
                All work
              </Link>
            </MotionReveal>

            <MotionReveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-softgreen/30 bg-softgreen/10 text-softgreen">
                  {project.region}
                </Badge>
                <Badge>{project.category}</Badge>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.09}>
              <h1 className="text-[clamp(2.3rem,5.2vw,3.7rem)] font-semibold leading-[1.04] text-offwhite">
                {project.title}
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.13}>
              <span
                className={cn(
                  "inline-flex w-fit items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs",
                  isLive
                    ? "border-softgreen/30 bg-softgreen/10 text-softgreen"
                    : "border-[var(--hairline)] text-slate",
                )}
              >
                {isLive ? (
                  <StatusDot />
                ) : (
                  <span className="size-1.5 rounded-full bg-slate" aria-hidden />
                )}
                {project.status.label}
              </span>
            </MotionReveal>

            <MotionReveal delay={0.17}>
              <p className="max-w-xl text-lg leading-relaxed text-slate">{project.summary}</p>
            </MotionReveal>

            {project.liveUrl ? (
              <MotionReveal delay={0.21}>
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-fit"
                >
                  Visit {project.liveUrl.replace("https://", "")}
                  <ArrowUpRight className="size-4" aria-hidden />
                </Button>
              </MotionReveal>
            ) : null}
          </div>

          <MotionReveal delay={0.14} distance={12}>
            <ProjectPreview kind={project.preview} />
          </MotionReveal>
        </div>
      </section>

      <Section tone="dark" ariaLabel={`${project.title} highlights`} spacing="continued">
        <div className="rounded-[var(--radius-frame)] border border-[var(--hairline)] p-6 sm:p-8">
          <p className="eyebrow text-softgreen">Highlights</p>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2" delay={0.05}>
            {project.highlights.map((highlight) => (
              <StaggerItem
                key={highlight}
                className="flex items-start gap-3 text-sm leading-snug text-offwhite/85"
              >
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-softgreen"
                  aria-hidden
                />
                {highlight}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section tone="light" ariaLabel={`${project.title} case study`}>
        <div className="mx-auto flex max-w-3xl flex-col gap-14">
          {[project.problem, project.architecture, project.outcome].map((part, index) => (
            <MotionReveal key={part.heading} delay={index * 0.05}>
              <section className="grid gap-4 sm:grid-cols-[9rem_1fr]">
                <h2 className="eyebrow text-slate-ink">{part.heading}</h2>
                <div className="flex flex-col gap-4">
                  <p className="leading-relaxed text-midnight/85">{part.body}</p>
                  <Stagger className="flex flex-col gap-2.5">
                    {part.points.map((point) => (
                      <StaggerItem
                        key={point}
                        className="flex gap-3 text-sm text-slate-ink before:mt-[0.45rem] before:size-1.5 before:shrink-0 before:rounded-full before:bg-midnight"
                      >
                        {point}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </section>
            </MotionReveal>
          ))}

        </div>
      </Section>

      <Section tone="dark" ariaLabel="Next project">
        <MotionReveal>
          <SpotlightCard className="rounded-[var(--radius-frame)] border border-[var(--hairline)] bg-midnight-raised/60 transition-all duration-300 ease-[var(--ease-reveal)] hover:-translate-y-1 hover:border-softgreen/40 hover:shadow-[0_32px_80px_-48px_rgba(165,214,167,0.3)]">
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col gap-6 rounded-[var(--radius-frame)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
            >
              <div className="flex flex-col gap-3">
                <p className="eyebrow text-slate">Next project</p>
                <p className="font-display text-[clamp(1.6rem,3.4vw,2.3rem)] font-semibold leading-tight text-offwhite transition-colors duration-300 group-hover:text-softgreen">
                  {next.title}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-softgreen/30 bg-softgreen/10 text-softgreen">
                    {next.region}
                  </Badge>
                  <Badge>{next.category}</Badge>
                </div>
              </div>

              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] text-offwhite transition-all duration-300 group-hover:border-softgreen group-hover:text-softgreen">
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          </SpotlightCard>
        </MotionReveal>
      </Section>

      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          headline: project.seo.title,
          description: project.seo.description,
          url: `${site.url}/work/${project.slug}`,
          ...(project.liveUrl ? { sameAs: [project.liveUrl] } : {}),
          creator: { "@id": `${site.url}/#organization` },
          about: project.category,
          locationCreated: { "@type": "Place", name: project.region },
        }}
      />
    </>
  );
}
