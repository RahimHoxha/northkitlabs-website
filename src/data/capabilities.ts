import type { PreviewKind } from "./previews";

export type Capability = {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly idealFor: readonly string[];
  readonly timeline: { readonly range: string; readonly note: string };
  readonly preview: PreviewKind;
};

export const capabilities: readonly Capability[] = [
  {
    id: "custom-websites",
    eyebrow: "Capability 01",
    title: "Custom websites",
    summary:
      "Fast, high-craft websites that position ambitious firms as market leaders — and that your own team can update without calling us.",
    deliverables: [
      "A site your team updates without needing a developer",
      "Page building blocks that stay on brand whoever uses them",
      "Opens fast on a phone, on a weak connection",
      "Set up to be found on Google from day one",
      "Cookie and privacy handling that meets GDPR",
      "More than one language where you sell in more than one market",
    ],
    idealFor: [
      "Firms whose site undersells the quality of their work",
      "Teams who wait on a developer to change a single page",
      "Companies paying for visitors who leave before the page loads",
    ],
    timeline: { range: "4–6 weeks", note: "from kickoff to live" },
    preview: "webframe",
  },
  {
    id: "custom-software",
    eyebrow: "Capability 02",
    title: "Custom software solutions",
    summary:
      "Web apps, client portals and internal tools built around how your business actually works — and owned outright by you, not licensed back to you.",
    deliverables: [
      "Built around your real process, not a generic template",
      "Each person sees only what their role allows",
      "Connected to the systems you already run",
      "Checked automatically before every release",
      "Monitored, so problems reach us before they reach you",
      "Documentation your next team can pick up without us",
    ],
    idealFor: [
      "Operations running on spreadsheets and shared mailboxes",
      "Teams who have outgrown a tool that will not bend to them",
      "Businesses whose way of working no product off the shelf fits",
    ],
    timeline: { range: "8–12 weeks", note: "discovery to production" },
    preview: "dashboard",
  },
  {
    id: "ai-automation",
    eyebrow: "Capability 03",
    title: "AI workflow automation",
    summary:
      "Practical automation that removes repetitive work and connects the tools you already use. Measured against real numbers, kept inside Europe, with a person always in the loop.",
    deliverables: [
      "An honest count of how much of the work can be automated",
      "Automation that keeps running when something goes wrong",
      "Anything uncertain handed to a person, with the context attached",
      "Quality measured against real cases, not assumed",
      "Your data processed and stored inside Europe",
      "Every automated decision recorded and reviewable",
    ],
    idealFor: [
      "Teams absorbing hundreds of repetitive requests a week",
      "Paperwork that is still typed in by hand",
      "Companies that need automation without sending data to the US",
    ],
    timeline: { range: "3–6 weeks", note: "per automation sprint" },
    preview: "workflow",
  },
];
