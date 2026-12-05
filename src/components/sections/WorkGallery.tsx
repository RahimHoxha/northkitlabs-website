"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FilterPills } from "@/components/ui/FilterPills";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { projectCategories, projects, type ProjectFilter } from "@/data/projects";

export function WorkGallery() {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visible =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <Section id="case-studies" tone="dark" spacing="continued" ariaLabel="Case studies">
      <MotionReveal className="flex flex-col gap-4">
        <FilterPills
          options={projectCategories}
          value={filter}
          onChange={setFilter}
          layoutId="work-filter-indicator"
          label="Filter case studies by category"
        />
        <p aria-live="polite" className="font-mono text-xs text-slate">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      </MotionReveal>

      <motion.ul layout className="mt-10 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              layout
              key={project.slug}
              className="min-w-0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
