export type RegionRow = {
  readonly label: string;
  readonly value: string;
  readonly note: string;
};

export type Region = {
  readonly id: string;
  readonly name: string;
  readonly codes: readonly string[];
  readonly summary: string;
  readonly rows: readonly RegionRow[];
};

export const regions: readonly Region[] = [
  {
    id: "dach",
    name: "DACH",
    codes: ["CH", "DE", "AT"],
    summary:
      "Our home market. Swiss data can stay in Switzerland, and German and Austrian work sits in EU regions.",
    rows: [
      {
        label: "Data residency",
        value: "Zurich · Frankfurt",
        note: "Swiss region for CH clients, German region for DE and AT",
      },
      {
        label: "Data protection",
        value: "GDPR · Swiss FADP",
        note: "GDPR in DE and AT; the revised Swiss FADP for CH",
      },
      {
        label: "Working-hour overlap",
        value: "100% · CET",
        note: "Same time zone — a full working day in common",
      },
      {
        label: "Delivery",
        value: "Direct senior",
        note: "German and English, no account managers in between",
      },
    ],
  },
  {
    id: "nordics",
    name: "Nordics",
    codes: ["SE", "NO", "DK"],
    summary:
      "EU and EEA markets served from European regions, with a working day that lines up exactly with ours.",
    rows: [
      {
        label: "Data residency",
        value: "Frankfurt · Amsterdam",
        note: "EU regions; we can pin a single region per client",
      },
      {
        label: "Data protection",
        value: "GDPR · EEA",
        note: "GDPR in SE and DK; applied through the EEA agreement in NO",
      },
      {
        label: "Working-hour overlap",
        value: "100% · CET",
        note: "Same time zone — a full working day in common",
      },
      {
        label: "Delivery",
        value: "Direct senior",
        note: "English, with weekly demos of working software",
      },
    ],
  },
  {
    id: "adriatic",
    name: "Adriatic & Balkans",
    codes: ["SI", "HR", "MK"],
    summary:
      "EU members served under GDPR, and North Macedonia under its aligned national law — with people on the ground.",
    rows: [
      {
        label: "Data residency",
        value: "Frankfurt · Amsterdam",
        note: "EU regions by default for every client in the region",
      },
      {
        label: "Data protection",
        value: "GDPR · aligned law",
        note: "GDPR in SI and HR; North Macedonia's law is aligned to it",
      },
      {
        label: "Working-hour overlap",
        value: "100% · CET",
        note: "Same time zone — a full working day in common",
      },
      {
        label: "Delivery",
        value: "Direct senior · on site",
        note: "Reachable in person from Skopje; English and Macedonian",
      },
    ],
  },
];
