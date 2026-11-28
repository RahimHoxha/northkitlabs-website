export type StudioHighlight = {
  readonly title: string;
  readonly description: string;
};

export const studioHighlights: readonly StudioHighlight[] = [
  {
    title: "Senior only",
    description:
      "The same senior people scope your project, build it and hand it over.",
  },
  {
    title: "No bloat",
    description: "Two people, no account managers. You pay for the work, not the overhead.",
  },
];

export type PipelineStage = {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly detail: string;
  readonly meta: string;
  readonly deliverables: readonly string[];
  readonly status: { readonly label: string; readonly value: string };
};

export const pipelineStages: readonly PipelineStage[] = [
  {
    id: "scope",
    index: "01",
    title: "Scope & Audit",
    detail:
      "We map how the work runs today, name the number that has to move, and agree what is out of scope.",
    meta: "Discovery",
    deliverables: [
      "Workflow map of the current process",
      "The metric the project is judged on",
      "Written scope, with exclusions stated",
    ],
    status: { label: "Typical duration", value: "1–2 weeks" },
  },
  {
    id: "architecture",
    index: "02",
    title: "System Architecture",
    detail:
      "We design the system, decide what can be automated, and quote a fixed price before any code is written.",
    meta: "Blueprint",
    deliverables: [
      "System and data design you keep either way",
      "Hosting region chosen with you",
      "Fixed quote and delivery date",
    ],
    status: { label: "Price after this step", value: "Fixed" },
  },
  {
    id: "engineering",
    index: "03",
    title: "Engineering & QA",
    detail:
      "We build in weekly cycles, show you working software each cycle, and test every release before it ships.",
    meta: "Delivery",
    deliverables: [
      "Working software demonstrated weekly",
      "Automated checks before each release",
      "A staging environment you can try",
    ],
    status: { label: "Demo cadence", value: "Weekly" },
  },
  {
    id: "handover",
    index: "04",
    title: "Handover & Ownership",
    detail:
      "We deploy, document, and hand over the source code. You could replace us the next day and nothing would break.",
    meta: "Ownership",
    deliverables: [
      "Source code in your own account",
      "Documentation written for your next team",
      "Support window after launch",
    ],
    status: { label: "Code ownership", value: "100% yours" },
  },
];
