"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UiFrame } from "./UiFrame";

const codeLines = [
  { indent: 0, tokens: [["export const ", "key"], ["delivery", "fn"], [" = {", "plain"]] },
  { indent: 1, tokens: [["team", "prop"], [": ", "plain"], ['"senior-only"', "string"], [",", "plain"]] },
  { indent: 1, tokens: [["handoffs", "prop"], [": ", "plain"], ["0", "number"], [",", "plain"]] },
  { indent: 1, tokens: [["ownership", "prop"], [": ", "plain"], ['"client"', "string"], [",", "plain"]] },
  { indent: 1, tokens: [["cadence", "prop"], [": ", "plain"], ['"weekly-demo"', "string"], [",", "plain"]] },
  { indent: 0, tokens: [["} as const;", "plain"]] },
] as const;

const tokenClass: Record<string, string> = {
  key: "text-softgreen",
  fn: "text-offwhite",
  prop: "text-offwhite/80",
  string: "text-softgreen/80",
  number: "text-softgreen/80",
  plain: "text-slate",
};

export function StudioPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      <UiFrame label="src/delivery.config.ts">
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[11px] leading-relaxed sm:text-xs">
          <code>
            {codeLines.map((line, lineIndex) => (
              <motion.span
                key={lineIndex}
                className="block whitespace-pre"
                initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: lineIndex * 0.06 }}
              >
                <span className="mr-4 select-none text-slate/40">
                  {String(lineIndex + 1).padStart(2, "0")}
                </span>
                {"  ".repeat(line.indent)}
                {line.tokens.map(([text, kind], tokenIndex) => (
                  <span key={tokenIndex} className={tokenClass[kind]}>
                    {text}
                  </span>
                ))}
              </motion.span>
            ))}
          </code>
        </pre>
      </UiFrame>

      <div className="grid grid-cols-3 gap-3">
        {[
          { value: "8–12", label: "weeks to launch" },
          { value: "2", label: "senior builders" },
          { value: "0", label: "middlemen" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[var(--hairline)] bg-midnight-raised px-4 py-3 transition-colors duration-300 hover:border-softgreen/40"
          >
            <p className="font-display text-xl font-semibold text-softgreen">{stat.value}</p>
            <p className="mt-1 text-[11px] leading-tight text-slate">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
