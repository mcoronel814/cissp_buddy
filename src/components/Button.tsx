import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../lib/cn";

type Kind = "primary" | "ghost" | "danger";

const kinds: Record<Kind, string> = {
  primary: "bg-green text-on hover:opacity-90",
  ghost: "border border-line bg-panel text-text hover:border-cyan",
  danger: "border border-wrong bg-panel text-wrong hover:bg-[var(--bad-bg)]",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2 text-left text-sm leading-snug disabled:pointer-events-none disabled:opacity-40";

export function Button({
  kind = "ghost",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: Kind }) {
  return (
    <button className={cn(base, kinds[kind], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  to,
  kind = "ghost",
  className,
  children,
}: {
  to: string;
  kind?: Kind;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={cn(base, kinds[kind], className)}>
      {children}
    </Link>
  );
}
