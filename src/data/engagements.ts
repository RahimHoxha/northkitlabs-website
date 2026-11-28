export type Engagement = {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly bestFor: string;
  readonly commitment: string;
  readonly billing: string;
  readonly includes: readonly string[];
  readonly featured: boolean;
};

export const engagements: readonly Engagement[] = [
  {
    id: "fixed-scope",
    name: "Fixed-Scope Product Build",
    tagline: "A defined outcome, a fixed price, a date you can plan around.",
    bestFor: "Owners and founders with one clear problem to solve",
    commitment: "6–12 weeks",
    billing: "Fixed price after discovery",
    includes: [
      "Paid discovery, ending in a written plan you keep either way",
      "Fixed quote before any code is written",
      "Weekly demo of working software",
      "Launch, documentation and full handover of the code",
      "30 days of post-launch support included",
    ],
    featured: true,
  },
  {
    id: "product-squad",
    name: "Dedicated Product Squad",
    tagline: "Two senior builders working to your priorities, month after month.",
    bestFor: "Teams building something continuously",
    commitment: "3 months minimum, rolling",
    billing: "Monthly retainer",
    includes: [
      "Two senior builders embedded in your team",
      "Your backlog, your meetings, our hands",
      "Shipped to your own systems continuously",
      "We own the technical direction, and budget time to keep it clean",
      "Priority response inside CET business hours",
    ],
    featured: false,
  },
  {
    id: "automation-sprint",
    name: "AI Automation Sprint",
    tagline: "Find the repetitive work, automate the largest piece, measure what it saved.",
    bestFor: "Teams checking whether automation pays back",
    commitment: "3–6 weeks",
    billing: "Fixed sprint fee",
    includes: [
      "An honest count of how much of the work can be automated",
      "One automation running in your real business, not a demo",
      "A measured quality baseline you can hold us to",
      "Your data processed and stored inside Europe",
      "Go/no-go recommendation with the numbers behind it",
    ],
    featured: false,
  },
];
