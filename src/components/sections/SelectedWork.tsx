import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { liveProjects, projects } from "@/data/projects";

export function SelectedWork() {
  return (
    <Section id="work" tone="dark" ariaLabel="Selected work"
      meta={["LIVE IN PRODUCTION", "EU / CH HOSTED", "100% IP OWNERSHIP"]}
    >
      <SectionHeading
        eyebrow="Work"
        title="Two platforms running in production today"
        description="Both were built end to end by the same two people who would build yours."
      />

      <ul className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
        {liveProjects.map((project, index) => (
          <MotionReveal as="li" key={project.slug} delay={index * 0.08} className="min-w-0">
            <ProjectCard project={project} />
          </MotionReveal>
        ))}
      </ul>

      <MotionReveal delay={0.1} className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="group inline-flex min-h-11 items-center gap-2 border-b border-[var(--hairline-strong)] pb-1 text-sm font-medium text-offwhite transition-colors duration-300 hover:border-softgreen hover:text-softgreen"
        >
          View all work ({projects.length})
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </MotionReveal>
    </Section>
  );
}
