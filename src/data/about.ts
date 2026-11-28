import type { LucideIcon } from "lucide-react";
import { KeyRound, MessagesSquare, Server, ShieldCheck } from "lucide-react";

export type PhilosophyPoint = {
  readonly title: string;
  readonly body: string;
};

export const philosophy: readonly PhilosophyPoint[] = [
  {
    title: "Seniority is not a line item",
    body: "The people who scope your project are the people who build it. Nothing is translated into a brief and passed to someone junior, so nothing is lost between the conversation and the code.",
  },
  {
    title: "Design is how it works",
    body: "Interface decisions are business decisions. We design for the real working day: the awkward cases, the busy Tuesday, the colleague who opens the tool twice a month.",
  },
  {
    title: "A number has to move",
    body: "Every project starts by naming the number that justifies it: hours spent on admin, enquiries converted, time lost to downtime. If we cannot find one worth moving, we will say so before you spend anything.",
  },
  {
    title: "Built to run without us",
    body: "Clean code, real documentation, and source code that is yours from day one. A good handover means you could replace us tomorrow and nothing would break. That constraint keeps the work honest.",
  },
];

export type ComplianceCard = {
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly icon: LucideIcon;
  readonly details: readonly { readonly label: string; readonly value: string }[];
};

export const complianceCards: readonly ComplianceCard[] = [
  {
    eyebrow: "Privacy",
    title: "GDPR by design, not by disclaimer",
    body: "Data minimisation and lawful basis are decided during architecture, not retrofitted before launch. You get the data map as a deliverable.",
    icon: ShieldCheck,
    details: [
      { label: "Data map", value: "Delivered at architecture" },
      { label: "Processor agreements", value: "Signed before build" },
      { label: "Customer data requests", value: "Handled in the product" },
      { label: "How long data is kept", value: "Enforced automatically" },
    ],
  },
  {
    eyebrow: "Hosting",
    title: "European cloud, your choice of region",
    body: "We host in European regions by default, and can keep regulated work inside Switzerland or on your own servers.",
    icon: Server,
    details: [
      { label: "Frankfurt", value: "AWS · Hetzner · OVHcloud" },
      { label: "Amsterdam", value: "AWS" },
      { label: "Zurich", value: "Microsoft Azure, Swiss region" },
      { label: "Your own servers", value: "No internet link required" },
    ],
  },
  {
    eyebrow: "Ownership",
    title: "100% client IP and code ownership",
    body: "The source code sits in your company's own account from day one. There is no licence to renew, no platform you have to stay on, and nothing we can hold over you.",
    icon: KeyRound,
    details: [
      { label: "Source code", value: "Yours from day one" },
      { label: "Intellectual property", value: "Assigned in contract" },
      { label: "Tied to us afterwards", value: "No" },
      { label: "Hosting accounts", value: "In your name" },
    ],
  },
  {
    eyebrow: "Communication",
    title: "Direct senior contact across CET",
    body: "A shared channel with the engineers on your project. No ticket queue, no scheduled-call-only policy, and overlap with every market we serve.",
    icon: MessagesSquare,
    details: [
      { label: "Core hours", value: "09:00–18:00 CET" },
      { label: "Response time", value: "Under 24 hours" },
      { label: "Demo cadence", value: "Weekly, working software" },
      { label: "Languages", value: "English · German · Macedonian" },
    ],
  },
];

export type CapabilityPillar = {
  readonly label: string;
  readonly promise: string;
  readonly points: readonly string[];
};

export const capabilityPillars: readonly CapabilityPillar[] = [
  {
    label: "Cloud Reliability & EU Hosting",
    promise: "Your systems stay up, and your data stays in Europe.",
    points: [
      "Hosted in Frankfurt, Amsterdam or Zurich — your choice",
      "Monitored around the clock, with alerts before customers notice",
      "Backed up daily and restorable to a point in time",
      "Able to run on your own hardware where the rules require it",
    ],
  },
  {
    label: "Fast Mobile & Web Performance",
    promise: "Pages open instantly, on a phone, on a weak connection.",
    points: [
      "Built mobile-first, because that is where your customers are",
      "Speed treated as a budget we hold ourselves to, not an afterthought",
      "Found easily on Google through clean, well-structured pages",
      "Usable by everyone, including visitors using assistive technology",
    ],
  },
  {
    label: "Secure Integrations & Automation",
    promise: "Your existing tools talk to each other, safely.",
    points: [
      "Connects to the systems you already run, rather than replacing them",
      "Access controlled per person and per role",
      "Repetitive work handled automatically, with a person in the loop",
      "Every automated decision recorded and reviewable",
    ],
  },
];
