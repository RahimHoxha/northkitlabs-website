import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonTone = "dark" | "light";

type ButtonProps = {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly tone?: ButtonTone;
  readonly magnetic?: boolean;
  readonly className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-[var(--ease-reveal)]";

const styles: Record<ButtonTone, Record<ButtonVariant, string>> = {
  dark: {
    primary:
      "bg-softgreen text-midnight hover:bg-white shadow-[0_0_0_0_rgba(165,214,167,0.5)] hover:shadow-[0_10px_34px_-12px_rgba(165,214,167,0.7)]",
    secondary:
      "border border-[var(--hairline-strong)] text-offwhite hover:border-softgreen hover:text-softgreen",
    ghost: "text-offwhite/80 hover:text-softgreen",
  },
  light: {
    primary:
      "bg-midnight text-offwhite hover:bg-[#1c2029] shadow-[0_10px_30px_-18px_rgba(17,19,24,0.9)]",
    secondary:
      "border border-[var(--hairline-strong)] text-midnight hover:border-midnight",
    ghost: "text-slate-ink hover:text-midnight",
  },
};

export function Button({
  href,
  children,
  variant = "primary",
  tone = "dark",
  magnetic,
  className,
  ...rest
}: ButtonProps) {
  const link = (
    <Link href={href} className={cn(base, styles[tone][variant], className)} {...rest}>
      {children}
    </Link>
  );

  const shouldPull = magnetic ?? variant === "primary";
  if (!shouldPull) return link;

  return <Magnetic className="inline-flex">{link}</Magnetic>;
}
