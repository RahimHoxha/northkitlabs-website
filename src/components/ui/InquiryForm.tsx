"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  budgetOptions,
  serviceOptions,
  timelineOptions,
  type BudgetOption,
  type ServiceOption,
  type TimelineOption,
} from "@/data/contact";
import { ToggleGroup } from "./ToggleGroup";
import { cn } from "@/lib/cn";

type FieldKey = "services" | "budget" | "timeline" | "name" | "email" | "brief";
type Errors = Partial<Record<FieldKey, string>>;
type Status = "idle" | "submitting" | "sent";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_EMAIL_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"];

const inputClass =
  "w-full rounded-lg border border-[var(--hairline)] bg-white/[0.02] px-3.5 py-3 text-base text-offwhite placeholder:text-slate/70 transition-colors duration-300 focus:border-softgreen focus:outline-none sm:py-2.5 sm:text-sm";

export function InquiryForm() {
  const [services, setServices] = useState<readonly ServiceOption[]>([]);
  const [budget, setBudget] = useState<BudgetOption | null>(null);
  const [timeline, setTimeline] = useState<TimelineOption | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const toggleService = (option: ServiceOption) => {
    setServices((current) =>
      current.includes(option)
        ? current.filter((entry) => entry !== option)
        : [...current, option],
    );
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (services.length === 0) next.services = "Pick at least one service.";
    if (!budget) next.budget = "Select a budget range.";
    if (!timeline) next.timeline = "Select a timeline.";
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Enter a valid email address.";
    } else if (FREE_EMAIL_DOMAINS.includes(email.trim().split("@")[1]?.toLowerCase() ?? "")) {
      next.email = "A work email helps us prepare properly.";
    }
    if (brief.trim().length < 20) next.brief = "A sentence or two about the project, please.";
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="flex min-h-[32rem] flex-col items-center justify-center gap-5 rounded-[var(--radius-frame)] border border-softgreen/30 bg-midnight-raised p-10 text-center"
      >
        <motion.span
          className="flex size-14 items-center justify-center rounded-full bg-softgreen text-midnight"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Check className="size-7" aria-hidden />
        </motion.span>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-display text-2xl font-semibold text-offwhite">
            Brief received, {name.trim().split(" ")[0]}
          </h3>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate">
            A senior engineer will read it and reply to{" "}
            <span className="text-offwhite">{email.trim()}</span> within one business day —
            usually the same afternoon in CET.
          </p>
        </div>

        <dl className="mt-2 grid w-full max-w-sm gap-2 border-t border-[var(--hairline)] pt-5 text-left">
          {[
            { label: "Services", value: services.join(", ") },
            { label: "Budget", value: budget ?? "" },
            { label: "Timeline", value: timeline ?? "" },
          ].map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4">
              <dt className="font-mono text-[10px] uppercase tracking-widest text-slate">
                {row.label}
              </dt>
              <dd className="text-right text-xs text-offwhite/80">{row.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-7 rounded-[var(--radius-frame)] border border-[var(--hairline)] bg-midnight-raised p-6 sm:p-8"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-xl font-semibold text-offwhite">Project inquiry</h2>
        <p className="text-sm text-slate">
          Four quick selections and a short brief. No forms sent to a CRM you never hear from.
        </p>
      </div>

      <ToggleGroup
        legend="Service needed"
        hint="select all that apply"
        options={serviceOptions}
        selected={services}
        onToggle={toggleService}
        error={errors.services}
      />

      <ToggleGroup
        legend="Estimated budget"
        options={budgetOptions}
        selected={budget ? [budget] : []}
        onToggle={(option) => setBudget((current) => (current === option ? null : option))}
        error={errors.budget}
        columns={4}
      />

      <ToggleGroup
        legend="Target timeline"
        options={timelineOptions}
        selected={timeline ? [timeline] : []}
        onToggle={(option) => setTimeline((current) => (current === option ? null : option))}
        error={errors.timeline}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            placeholder="Mara Kovač"
            className={cn(inputClass, errors.name && "border-softgreen")}
          />
        </Field>

        <Field label="Work email" error={errors.email}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="mara@company.com"
            className={cn(inputClass, errors.email && "border-softgreen")}
          />
        </Field>
      </div>

      <Field label="Company" hint="optional">
        <input
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          autoComplete="organization"
          placeholder="Company name"
          className={inputClass}
        />
      </Field>

      <Field label="Project brief" error={errors.brief}>
        <textarea
          value={brief}
          onChange={(event) => setBrief(event.target.value)}
          rows={5}
          placeholder="What is the process or product today, and what should be true after we are done?"
          className={cn(inputClass, "resize-y", errors.brief && "border-softgreen")}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-softgreen px-5 py-3 text-sm font-medium text-midnight transition-all duration-300 hover:bg-white active:scale-[0.99] disabled:opacity-70"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "submitting" ? (
            <motion.span
              key="submitting"
              className="inline-flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              className="inline-flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Send project brief
              <ArrowRight className="size-4" aria-hidden />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </form>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  readonly label: string;
  readonly hint?: string;
  readonly error?: string;
  readonly children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-offwhite">{label}</span>
        {hint ? <span className="font-mono text-[10px] text-slate">{hint}</span> : null}
      </span>
      {children}
      {error ? (
        <span role="alert" className="text-xs text-softgreen">
          {error}
        </span>
      ) : null}
    </label>
  );
}
