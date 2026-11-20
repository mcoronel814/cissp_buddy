import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export function Panel({
  title,
  right,
  children,
  className,
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-sm border border-line bg-panel", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-line px-3 py-2 text-xs text-muted">
        <span className="flex min-w-0 items-center gap-2">
          <span className="h-3 w-0.5 shrink-0 bg-green" aria-hidden="true" />
          <span className="truncate">
            <span className="text-cyan">[</span> {title} <span className="text-cyan">]</span>
          </span>
        </span>
        {right ? <span className="shrink-0">{right}</span> : null}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}
