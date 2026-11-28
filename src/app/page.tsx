import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { EuropeanMatrix } from "@/components/sections/EuropeanMatrix";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StudioIntro />
      <SelectedWork />
      <Services />
      <EuropeanMatrix />
      <Process />
      <Faq />
      <CtaBanner />
    </>
  );
}
