export type ServicePreviewKind = "webframe" | "dashboard" | "workflow";

export type Service = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly preview: ServicePreviewKind;
  readonly capabilities: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "custom-websites",
    title: "Custom websites",
    description:
      "Websites that open fast, read clearly, and sell the quality of your work. Your team updates the content without calling a developer.",
    preview: "webframe",
    capabilities: ["Fast on mobile", "You edit the content", "Found on Google"],
  },
  {
    id: "custom-software",
    title: "Custom software solutions",
    description:
      "Web apps, client portals and internal tools shaped around the way your business already works, not around a product you have to bend to.",
    preview: "dashboard",
    capabilities: ["Client portals", "Internal tools", "Fits your process"],
  },
  {
    id: "ai-automation",
    title: "AI workflow automation",
    description:
      "Automation that takes the repetitive work off your team and connects the tools you already run. We measure what it saved.",
    preview: "workflow",
    capabilities: ["Repetitive work removed", "Connects your tools", "Measured results"],
  },
];
