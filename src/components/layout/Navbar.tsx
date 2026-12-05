"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { moreNav, primaryNav } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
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

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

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
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          className="flex size-10 items-center justify-center rounded-full border border-[var(--hairline)] text-offwhite transition-colors duration-300 hover:border-softgreen hover:text-softgreen lg:hidden"
        >
          {isMenuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {isMenuOpen ? (
          <motion.div
            key="mobile-nav"
            id="mobile-nav"
            className="overflow-hidden border-t border-[var(--hairline)] bg-midnight lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <ul className="shell flex max-h-[calc(100dvh-5.5rem)] flex-col gap-1 overflow-y-auto py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {[...primaryNav, ...moreNav].map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: reduceMotion ? 0 : 0.06 + index * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-3 text-sm transition-all duration-300 ease-[var(--ease-reveal)] active:bg-white/[0.07] hover:translate-x-1 hover:bg-white/[0.04] hover:text-softgreen",
                      isActive(link.href)
                        ? "bg-white/[0.04] text-softgreen"
                        : "text-offwhite/80",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-2">
                <Button href="/contact" magnetic={false} className="w-full py-3">
                  Book a call
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
