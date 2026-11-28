import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ] as const satisfies readonly Omit<MetadataRoute.Sitemap[number], "lastModified">[];

  const staticRoutes: MetadataRoute.Sitemap = routes.map((entry) => ({
    ...entry,
    lastModified,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
