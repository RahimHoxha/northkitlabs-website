export type ProcessStep = {
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly artifacts: readonly string[];
};

export const processSteps: readonly ProcessStep[] = [
  {
    step: "Step 1",
    title: "Discovery and audit",
    description:
      "We listen, ask questions, and map your workflows to find the real bottlenecks.",
    artifacts: ["Workflow map", "Bottleneck audit", "Success metrics"],
  },
  {
    step: "Step 2",
    title: "Architecture and fixed proposal",
    description:
      "You get a clear technical plan and a fixed price before we write any code.",
    artifacts: ["System architecture", "Fixed quote", "Delivery timeline"],
  },
  {
    step: "Step 3",
    title: "Iterative build and weekly demos",
    description:
      "We build in short cycles and show you working software every week.",
    artifacts: ["Weekly demo", "Staging environment", "Review notes"],
  },
  {
    step: "Step 4",
    title: "Launch, handoff, and support",
    description:
      "We deploy, document, and hand over the keys. Then we stay for support.",
    artifacts: ["Source code handed over", "Documentation", "Support window"],
  },
];
