export const serviceOptions = [
  "Custom Website",
  "Custom Software",
  "AI Automation",
  "Full Product",
] as const;

export const budgetOptions = [
  "€5k – €15k",
  "€15k – €35k",
  "€35k – €75k",
  "€75k+",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 1–3 months",
  "This quarter",
  "Still exploring",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
export type BudgetOption = (typeof budgetOptions)[number];
export type TimelineOption = (typeof timelineOptions)[number];

export const timezoneCities: readonly { readonly city: string; readonly offset: string }[] = [
  { city: "Skopje", offset: "CET" },
  { city: "Zurich", offset: "CET" },
  { city: "Berlin", offset: "CET" },
];

export const contactCommitments: readonly { readonly label: string; readonly value: string }[] = [
  { label: "Response time", value: "Under 24 hours" },
  { label: "Core hours", value: "09:00–18:00 CET" },
  { label: "First call", value: "25 minutes, no pitch" },
  { label: "Languages", value: "English · German · Macedonian" },
];
