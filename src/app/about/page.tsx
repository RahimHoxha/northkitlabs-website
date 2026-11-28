import type { Metadata } from "next";
import { ComplianceStandards } from "@/components/sections/ComplianceStandards";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DeliveryFramework } from "@/components/sections/DeliveryFramework";
import { PageHero } from "@/components/sections/PageHero";
import { StudioPhilosophy } from "@/components/sections/StudioPhilosophy";

export const metadata: Metadata = {
  title: "About: a senior-only software studio in Europe",
  description:
    "NorthKit Labs is a senior-only software studio working across Switzerland, the wider DACH region and the Balkans. GDPR by design, European cloud hosting in Frankfurt, Amsterdam and Zurich, and 100% client IP ownership.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About — A senior-only software studio in Europe | NorthKit Labs",
    description:
      "Why we built NorthKit Labs, the compliance standards we hold, and the framework we deliver on.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A small studio that scopes honestly and hands over clean work"
        description="We built NorthKit Labs to remove everything standing between a client and the people writing the code. What is left is two senior builders, weekly demos, and source code you own outright."
        badge="Working across CET from Skopje, Zurich and Berlin"
        stats={[
          { value: "100%", label: "senior-led delivery" },
          { value: "<24h", label: "response time" },
          { value: "3", label: "EU hosting regions" },
          { value: "100%", label: "code is yours" },
        ]}
      />
      <StudioPhilosophy />
      <ComplianceStandards />
      <DeliveryFramework />
      <CtaBanner />
    </>
  );
}
