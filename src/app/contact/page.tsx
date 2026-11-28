import type { Metadata } from "next";
import { ContactSplit } from "@/components/sections/ContactSplit";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Contact: start a custom software or AI automation project",
  description:
    "Send a project brief to NorthKit Labs and a senior engineer replies within one business day. Book a 25-minute discovery call in CET, from Skopje, Zurich or Berlin.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact — Start a custom software or AI automation project | NorthKit Labs",
    description:
      "Tell us what you need, your budget range and your timeline. A senior engineer reads every brief and replies within one business day.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what should be true six months from now"
        description="Scope the project in under two minutes. The more concrete your brief, the more useful our first reply: we answer with an opinion, not a calendar link."
        badge="Replies within one business day, CET"
      />
      <ContactSplit />
    </>
  );
}
