import type { PreviewKind } from "./previews";

export type ProjectCategory = "Custom Software" | "Web Platforms";

export type ProjectStatus = {
  readonly label: string;
  readonly state: "live" | "in-development";
};

export type CaseStudySection = {
  readonly heading: string;
  readonly body: string;
  readonly points: readonly string[];
};

export type Project = {
  readonly slug: string;
  readonly title: string;
  readonly region: string;
  readonly category: ProjectCategory;
  readonly status: ProjectStatus;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly preview: PreviewKind;
  readonly liveUrl?: string;
  readonly problem: CaseStudySection;
  readonly architecture: CaseStudySection;
  readonly outcome: CaseStudySection;
  readonly seo: { readonly title: string; readonly description: string };
};

export const projects: readonly Project[] = [
  {
    slug: "eis-bear-solutions",
    title: "EIS BEAR Solutions",
    region: "Switzerland (CH)",
    category: "Web Platforms",
    status: { label: "Live • eis-bear.ch", state: "live" },
    summary:
      "Full custom web platform for a Swiss windows, facade, general contracting, and real estate company based in Trimbach, Switzerland.",
    highlights: [
      "Swiss-German localization",
      "Interactive multi-step Window Configurator (Fenster-Konfigurator)",
      "Interactive Swiss Canton service-area selector",
      "Integrated digital product catalog",
    ],
    preview: "configurator",
    liveUrl: "https://eis-bear.ch",
    problem: {
      heading: "Problem",
      body: "EIS BEAR Solutions operates four distinct business lines — windows, facade, general contracting and real estate — from Trimbach. A single web platform had to present all four to a Swiss-German speaking audience, and let visitors specify a window and check service coverage without picking up the phone.",
      points: [
        "Four business lines to present under one platform",
        "Swiss-German speaking audience across multiple cantons",
        "Window enquiries and service-area questions handled manually",
      ],
    },
    architecture: {
      heading: "Architecture",
      body: "A custom platform built around two interactive tools. The multi-step Fenster-Konfigurator walks a visitor through specifying a window, and the Swiss Canton selector makes the service area explorable rather than written out as a list. A digital product catalog is integrated into the same system, and the whole platform is localized for Swiss German.",
      points: [
        "Multi-step Window Configurator (Fenster-Konfigurator)",
        "Interactive Swiss Canton service-area selector",
        "Integrated digital product catalog",
        "Swiss-German localization throughout",
      ],
    },
    outcome: {
      heading: "Current status",
      body: "The platform is live at eis-bear.ch, serving as the company's web presence across all four business lines.",
      points: [
        "Live in production at eis-bear.ch",
        "Covers windows, facade, general contracting and real estate",
        "Window specification and canton coverage handled in-product",
      ],
    },
    seo: {
      title: "EIS BEAR Solutions: Swiss web platform with window configurator",
      description:
        "A full custom web platform built by NorthKit Labs for EIS BEAR Solutions, a Swiss windows, facade, general contracting and real estate company in Trimbach — featuring a multi-step Fenster-Konfigurator, an interactive Swiss Canton service-area selector and an integrated product catalog.",
    },
  },
  {
    slug: "zeitrox",
    title: "ZeitroX",
    region: "Switzerland & Europe (CH / EU)",
    category: "Custom Software",
    status: { label: "Live Product", state: "live" },
    summary:
      "A custom workforce, time-tracking, and operations software platform engineered by NorthKit Labs and actively used in production by Swiss clients including EIS BEAR Solutions.",
    highlights: [
      "Real-time shift & project tracking",
      "Team scheduling",
      "Role-based access control",
      "Structured operational reporting",
    ],
    preview: "zeitrox",
    problem: {
      heading: "Problem",
      body: "Workforce operations — who is on shift, which project their hours land against, and what that adds up to at the end of a period — needed to live in one system rather than across scheduling messages and separate timesheets.",
      points: [
        "Shift and project hours tracked outside a single system",
        "Scheduling separated from the record of work done",
        "Operational reporting assembled after the fact",
      ],
    },
    architecture: {
      heading: "Architecture",
      body: "One system covering the whole operation. Shift and project tracking run in real time, scheduling and the resulting time records share a single record, and each person sees only what their role allows. Structured reporting is built on the same data rather than exported out of it.",
      points: [
        "Real-time shift and project tracking",
        "Team scheduling on a shared operational model",
        "Role-based access control",
        "Structured operational reporting",
      ],
    },
    outcome: {
      heading: "Current status",
      body: "ZeitroX is a live product, actively used in production by Swiss clients including EIS BEAR Solutions.",
      points: [
        "Live and in production use",
        "Used by Swiss clients including EIS BEAR Solutions",
        "Engineered and maintained by NorthKit Labs",
      ],
    },
    seo: {
      title: "ZeitroX: custom workforce and time-tracking software",
      description:
        "ZeitroX is a custom workforce, time-tracking and operations platform engineered by NorthKit Labs — real-time shift and project tracking, team scheduling, role-based access control and structured operational reporting, in production with Swiss clients.",
    },
  },
  {
    slug: "meka",
    title: "MEKA",
    region: "North Macedonia (MK)",
    category: "Web Platforms",
    status: { label: "In Development", state: "in-development" },
    summary:
      "Modern digital storefront and product catalog experience currently in active development for a major retail store in North Macedonia.",
    highlights: [
      "High-speed product discovery",
      "Structured category filtering",
      "Mobile-first performance",
      "Streamlined customer inquiries",
    ],
    preview: "storefront",
    problem: {
      heading: "Problem",
      body: "A major retail store in North Macedonia needed a digital storefront where a large product range stays findable — on a phone first, and without the browsing experience collapsing as the catalog grows.",
      points: [
        "Large retail product range to keep findable",
        "Mobile-first audience",
        "Customer inquiries arriving without product context",
      ],
    },
    architecture: {
      heading: "Architecture",
      body: "A storefront and catalog experience engineered around product discovery: structured category filtering, a browsing path built for speed, and inquiry flows that carry the product context with them. Performance is treated as a mobile-first constraint rather than a desktop measurement.",
      points: [
        "High-speed product discovery",
        "Structured category filtering",
        "Mobile-first performance budget",
        "Streamlined customer inquiries",
      ],
    },
    outcome: {
      heading: "Current status",
      body: "MEKA is in active development. The storefront and catalog experience are being built now, ahead of launch.",
      points: [
        "In active development",
        "Storefront and catalog experience in build",
        "Launching for a major North Macedonian retailer",
      ],
    },
    seo: {
      title: "MEKA: digital storefront and product catalog in development",
      description:
        "MEKA is a modern digital storefront and product catalog experience in active development by NorthKit Labs for a major retail store in North Macedonia — built for high-speed product discovery, structured category filtering and mobile-first performance.",
    },
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
] as const;

export type ProjectFilter = (typeof projectCategories)[number];

export const liveProjects = projects.filter(
  (project) => project.status.state === "live",
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length] as Project;
}
