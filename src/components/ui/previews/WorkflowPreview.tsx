"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, Database, Inbox, Send } from "lucide-react";
import { UiFrame } from "./UiFrame";
import { StatusDot } from "../StatusDot";

const nodes = [
  { id: "intake", label: "Inbound request", meta: "Webhook", icon: Inbox },
  { id: "classify", label: "AI classification", meta: "Agent", icon: Bot },
  { id: "enrich", label: "CRM enrichment", meta: "Postgres", icon: Database },
  { id: "respond", label: "Draft response", meta: "Email", icon: Send },
];

export function WorkflowPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <UiFrame
      label="pipelines/customer-inquiry.flow"
      trailing={<StatusDot label="Running" className="font-mono text-[10px] text-softgreen" />}
    >
      <div className="relative p-4 sm:p-5">
        <ol className="relative flex flex-col gap-2.5">
          {nodes.map((node, index) => (
            <li key={node.id} className="relative">
              <motion.div
                className="flex items-center gap-3 rounded-xl border border-[var(--hairline)] bg-white/[0.02] px-3 py-2.5"
                initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-softgreen/25 bg-softgreen/10 text-softgreen">
                  <node.icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-offwhite/85">
                    {node.label}
                  </span>
                  <span className="block font-mono text-[10px] text-slate">{node.meta}</span>
                </span>
                <span className="size-1.5 shrink-0 rounded-full bg-softgreen" />
              </motion.div>

              {index < nodes.length - 1 ? (
                <span
                  aria-hidden
                  className="relative mx-auto my-0.5 block h-3 w-px overflow-hidden bg-[var(--hairline-strong)]"
                >
                  {reduceMotion ? null : (
                    <span
                      className="absolute inset-x-0 h-2 bg-softgreen"
                      style={{
                        animation: `trace 1.6s linear ${index * 0.4}s infinite`,
                      }}
                    />
                  )}
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-4 flex items-center justify-between rounded-lg border border-[var(--hairline)] bg-midnight-sunken/70 px-3 py-2">
          <span className="font-mono text-[10px] text-slate">avg. handling time</span>
          <span className="font-display text-sm font-semibold text-softgreen">1.4s</span>
        </div>
      </div>
    </UiFrame>
  );
}
