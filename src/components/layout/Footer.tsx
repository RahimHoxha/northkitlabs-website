import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { footerNav, legalNav } from "@/data/navigation";
import { site } from "@/data/site";

const socialIcons = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Facebook: Facebook,
  YouTube: Youtube,
} as const;

export function Footer() {
  return (
    <footer data-tone="dark" className="border-t border-[var(--hairline)] bg-midnight">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-8">
            <Link href="/" aria-label="NorthKit Labs home" className="w-fit">
              <Image
                src="/logos/northkit-horizontal-white.svg"
                alt="NorthKit Labs"
                width={2813}
                height={600}
                className="h-6 w-auto"
              />
            </Link>

            <div className="flex flex-col gap-6 text-sm">
              <div>
                <p className="font-medium text-offwhite">Address</p>
                <address className="mt-1 not-italic text-slate">
                  {site.address.street}, {site.address.postalCode} {site.address.city},{" "}
                  {site.address.country}
                </address>
              </div>

              <div>
                <p className="font-medium text-offwhite">Contact</p>
                <div className="mt-1 flex flex-col gap-1">
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="w-fit text-slate underline underline-offset-4 transition-colors duration-300 hover:text-softgreen"
                  >
                    {site.phone}
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="w-fit text-slate underline underline-offset-4 transition-colors duration-300 hover:text-softgreen"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            <ul className="flex items-center gap-4">
              {site.social.map((channel) => {
                const Icon = socialIcons[channel.label as keyof typeof socialIcons];
                if (!Icon) return null;
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={channel.label}
                      className="flex size-9 items-center justify-center rounded-full border border-[var(--hairline)] text-offwhite/70 transition-colors duration-300 hover:border-softgreen hover:text-softgreen"
                    >
                      <Icon className="size-4" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="eyebrow text-slate">{group.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-offwhite/85 transition-colors duration-300 hover:text-softgreen"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--hairline)] pt-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NorthKit Labs. All rights reserved.</p>
          <ul className="flex flex-wrap gap-6">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="underline underline-offset-4 transition-colors duration-300 hover:text-softgreen"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
