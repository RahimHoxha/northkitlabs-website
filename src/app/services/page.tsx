import type { Metadata } from "next";
import { CapabilityDeepDive } from "@/components/sections/CapabilityDeepDive";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { PageHero } from "@/components/sections/PageHero";
import { capabilities } from "@/data/capabilities";

export const metadata: Metadata = {
  title: "Services: Custom software, web platforms and AI automation",
  description:
    "Three things we build: websites, business software and client portals, and practical workflow automation. Fixed quote before any code is written, and European hosting throughout.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Services — Custom software, web platforms and AI automation | NorthKit Labs",
    description:
      "What you get, who each service suits, and how long it realistically takes.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three things we build, by the same two people"
        description="The website that wins the enquiry, the software that runs the operation behind it, and the automation that stops your team retyping the same thing twice."
        badge="Fixed quote before any code is written"
        stats={[
          { value: "4–6", label: "weeks, website" },
          { value: "8–12", label: "weeks, software" },
          { value: "3–6", label: "weeks, automation" },
          { value: "0", label: "middlemen" },
        ]}
      />

      {capabilities.map((capability, index) => (
        <CapabilityDeepDive
          key={capability.id}
          capability={capability}
          tone={index % 2 === 0 ? "dark" : "light"}
          reversed={index % 2 === 1}
        />
      ))}

      <EngagementModels />
      <CtaBanner />
    </>
  );
}
