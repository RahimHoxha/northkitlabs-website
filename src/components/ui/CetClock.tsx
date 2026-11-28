"use client";

import { useEffect, useState } from "react";
import { timezoneCities } from "@/data/contact";
import { StatusDot } from "./StatusDot";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Zurich",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const hourFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Zurich",
  hour: "2-digit",
  weekday: "short",
  hour12: false,
});

function isWithinCoreHours(date: Date): boolean {
  const parts = hourFormatter.formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
  const isWeekday = !["Sat", "Sun"].includes(weekday);
  return isWeekday && hour >= 9 && hour < 18;
}

export function CetClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = now ? isWithinCoreHours(now) : false;

  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--hairline)] bg-white/[0.02] p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-slate">Availability</p>
        {now ? (
          <span className="inline-flex items-center gap-2 text-xs text-softgreen">
            <StatusDot />
            {open ? "In core hours" : "Outside core hours"}
          </span>
        ) : null}
      </div>

      <p className="font-display text-3xl font-semibold text-offwhite tabular-nums">
        {now ? formatter.format(now) : "--:--"}
        <span className="ml-2 font-sans text-sm font-normal text-slate">CET</span>
      </p>

      <ul className="flex flex-wrap gap-2 border-t border-[var(--hairline)] pt-4">
        {timezoneCities.map((entry) => (
          <li
            key={entry.city}
            className="rounded-full border border-[var(--hairline)] px-3 py-1 font-mono text-[11px] text-slate"
          >
            {entry.city}
          </li>
        ))}
      </ul>
    </div>
  );
}
