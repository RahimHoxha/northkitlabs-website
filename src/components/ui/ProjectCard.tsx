import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "./Badge";
import { SpotlightCard } from "./SpotlightCard";
import { StatusDot } from "./StatusDot";
import { ProjectPreview } from "./previews/ProjectPreview";
import { cn } from "@/lib/cn";

export function ProjectCard({ project }: { readonly project: Project }) {
  return (
    <SpotlightCard className="group h-full rounded-[var(--radius-card)] border border-[var(--hairline)] bg-midnight-raised/60 transition-all duration-300 ease-[var(--ease-reveal)] hover:-translate-y-1 hover:border-softgreen/40 hover:shadow-[0_28px_70px_-46px_rgba(165,214,167,0.3)] active:scale-[0.995]">
      <Link
        href={`/work/${project.slug}`}
        className="flex h-full flex-col rounded-[var(--radius-card)]"
      >
        <div className="p-2.5 sm:p-4">
          <ProjectPreview kind={project.preview} autoplay={false} />
        </div>

        <div className="flex flex-1 flex-col gap-4 px-4 pb-5 sm:px-6 sm:pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-softgreen/30 bg-softgreen/10 text-softgreen">
              {project.region}
            </Badge>
            <Badge>{project.category}</Badge>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-display text-lg font-semibold text-offwhite sm:text-xl">
              {project.title}
            </h3>
            <span
              className={cn(
                "inline-flex w-fit items-center gap-2 font-mono text-[11px]",
                project.status.state === "live" ? "text-softgreen" : "text-slate",
              )}
            >
              {project.status.state === "live" ? (
                <StatusDot />
              ) : (
                <span className="size-1.5 rounded-full bg-slate" aria-hidden />
              )}
              {project.status.label}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-slate">{project.summary}</p>

          <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-offwhite transition-colors duration-300 group-hover:text-softgreen">
            Read case study
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </SpotlightCard>
  );
}
