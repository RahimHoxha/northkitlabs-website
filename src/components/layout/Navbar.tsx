"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { moreNav, primaryNav } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-tone="dark"
      className={cn(
        "sticky top-0 z-50 bg-midnight/85 backdrop-blur-xl transition-colors duration-300",
        isScrolled ? "border-b border-[var(--hairline)]" : "border-b border-transparent",
      )}
    >
      <nav className="shell flex h-18 items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="shrink-0" aria-label="NorthKit Labs home">
          <Image
            src="/logos/northkit-horizontal-white.svg"
            alt="NorthKit Labs"
            width={2813}
            height={600}
            priority
            className="h-5 w-auto sm:h-6"
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-8">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "group relative py-1 text-sm transition-colors duration-300 hover:text-softgreen",
                    isActive(link.href) ? "text-softgreen" : "text-offwhite/80",
                  )}
                >
                  {link.label}
                  {isActive(link.href) ? (
                    <motion.span
                      aria-hidden
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-1 h-px bg-softgreen"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-softgreen/70 transition-transform duration-300 ease-[var(--ease-reveal)] group-hover:scale-x-100"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-offwhite/80 transition-all duration-300 hover:bg-white/[0.05] hover:text-softgreen">
              More
              <ChevronDown
                className="size-4 transition-transform duration-300 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ul className="absolute right-0 top-full z-50 mt-3 w-44 rounded-xl border border-[var(--hairline)] bg-midnight-raised p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.95)]">
              {moreNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-offwhite/75 transition-all duration-300 ease-[var(--ease-reveal)] hover:translate-x-1 hover:bg-white/[0.04] hover:text-softgreen"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[var(--hairline)] px-3 py-1.5 font-mono text-xs text-slate">
              EN
            </span>
            <Button href="/contact">Book a call</Button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          className="flex size-10 items-center justify-center rounded-full border border-[var(--hairline)] text-offwhite transition-colors duration-300 hover:border-softgreen hover:text-softgreen lg:hidden"
        >
          {isMenuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
        </button>
      </nav>

      {isMenuOpen ? (
        <div className="border-t border-[var(--hairline)] bg-midnight lg:hidden">
          <ul className="shell flex flex-col gap-1 py-4">
            {[...primaryNav, ...moreNav].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm transition-all duration-300 ease-[var(--ease-reveal)] hover:translate-x-1 hover:bg-white/[0.04] hover:text-softgreen",
                    isActive(link.href)
                      ? "bg-white/[0.04] text-softgreen"
                      : "text-offwhite/80",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button href="/contact" className="w-full">
                Book a call
              </Button>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
