"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import type { PreviewProps } from "./types";
import { UiFrame } from "./UiFrame";
import { cn } from "@/lib/cn";

const categories = ["Алати", "Градежни", "Бои", "Електро", "Градина"] as const;

const catalog: Record<string, readonly { readonly name: string; readonly meta: string }[]> = {
  Алати: [
    { name: "Ударна дупчалка", meta: "12 модели" },
    { name: "Сет одвртки", meta: "34 модели" },
    { name: "Аголна брусилка", meta: "9 модели" },
    { name: "Мерни ленти", meta: "17 модели" },
  ],
  Градежни: [
    { name: "Цемент 25кг", meta: "6 модели" },
    { name: "Изолација", meta: "21 модели" },
    { name: "Гипс плочи", meta: "14 модели" },
    { name: "Арматура", meta: "8 модели" },
  ],
  Бои: [
    { name: "Фасадна боја", meta: "28 модели" },
    { name: "Внатрешна боја", meta: "41 модели" },
    { name: "Лак за дрво", meta: "11 модели" },
    { name: "Четки и валјаци", meta: "36 модели" },
  ],
  Електро: [
    { name: "Кабли", meta: "52 модели" },
    { name: "Прекинувачи", meta: "19 модели" },
    { name: "ЛЕД расвета", meta: "47 модели" },
    { name: "Осигурувачи", meta: "15 модели" },
  ],
  Градина: [
    { name: "Косилки", meta: "7 модели" },
    { name: "Црева за вода", meta: "13 модели" },
    { name: "Градинарски алат", meta: "26 модели" },
    { name: "Саксии", meta: "31 модели" },
  ],
};

const CYCLE_MS = 2800;

export function StorefrontPreview({ autoplay = true }: PreviewProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || !autoplay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % categories.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, autoplay]);

  const active = categories[activeIndex] ?? categories[0];
  const products = catalog[active] ?? [];

  return (
    <UiFrame
      label="meka.mk/katalog"
      trailing={
        <span className="inline-flex items-center gap-1.5 rounded-full border border-softgreen/30 bg-softgreen/10 px-2.5 py-0.5 font-mono text-[10px] text-softgreen">
          <span className="size-1.5 rounded-full bg-softgreen" aria-hidden />
          In Development
        </span>
      }
    >
      <div className="grid gap-3.5 p-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--hairline)] bg-white/[0.02] px-3 py-2">
          <Search className="size-3.5 shrink-0 text-softgreen" aria-hidden />
          <span className="text-xs text-offwhite/55">Пребарај производи</span>
          <SlidersHorizontal className="ml-auto size-3.5 shrink-0 text-slate" aria-hidden />
        </div>

        <ul className="flex gap-1.5 overflow-hidden">
          {categories.map((category, index) => (
            <li key={category} className="relative">
              <span
                className={cn(
                  "relative block rounded-full px-3 py-1.5 text-[11px] transition-colors duration-300",
                  index === activeIndex ? "text-midnight" : "text-slate",
                )}
              >
                {index === activeIndex ? (
                  <motion.span
                    layoutId="storefront-tab"
                    className="absolute inset-0 rounded-full bg-softgreen"
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
                <span className="relative">{category}</span>
              </span>
            </li>
          ))}
        </ul>

        <AnimatePresence mode="wait">
          <motion.ul
            key={active}
            className="grid grid-cols-2 gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {products.map((product, index) => (
              <motion.li
                key={product.name}
                className="overflow-hidden rounded-lg border border-[var(--hairline)] bg-white/[0.015]"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <span
                  className="flex h-12 items-center justify-center border-b border-[var(--hairline)] bg-midnight-sunken/70"
                  aria-hidden
                >
                  <span className="h-5 w-10 rounded-sm bg-slate/20" />
                </span>
                <span className="block px-2.5 py-2">
                  <span className="block truncate text-[11px] text-offwhite/85">
                    {product.name}
                  </span>
                  <span className="block font-mono text-[9px] text-slate">{product.meta}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </UiFrame>
  );
}
