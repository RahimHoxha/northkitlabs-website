import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Selected Work: European B2B software case studies",
  description:
    "Case studies from NorthKit Labs: EIS BEAR Solutions, a Swiss construction and real estate platform; ZeitroX, our workforce and time-tracking product; and MEKA, a retail storefront in development for North Macedonia.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    title: "Selected Work — European B2B software case studies | NorthKit Labs",
    description:
      "The platforms and products NorthKit Labs builds and runs for European businesses — live in production, or in active development.",
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="The platforms and products we build and run"
        description="The platforms and products we build and run for European businesses. Each one lists the problem we were handed, how we built it, and where it stands today."
        badge="Two delivery slots open for Q1"
        stats={[
          { value: "3", label: "featured builds" },
          { value: "2", label: "live in production" },
          { value: "100%", label: "code ownership" },
          { value: "EU / CH", label: "data stays here" },
        ]}
      />
      <WorkGallery />
      <CtaBanner />
    </>
  );
}
