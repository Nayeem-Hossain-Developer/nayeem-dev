import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const accents = {
  violet: "from-violet-500/70 via-violet-400/30 to-transparent",
  cyan: "from-cyan-400/70 via-cyan-300/25 to-transparent",
  pink: "from-pink-400/70 via-pink-300/25 to-transparent",
  emerald: "from-emerald-400/70 via-emerald-300/25 to-transparent",
  amber: "from-amber-400/70 via-amber-300/25 to-transparent",
  indigo: "from-indigo-400/70 via-indigo-300/25 to-transparent",
} as const;

export type AccentName = keyof typeof accents;

export function AuroraCard({
  children,
  accent = "violet",
  className,
}: {
  children: ReactNode;
  accent?: AccentName;
  className?: string;
}) {
  return (
    <div className={cn("group relative isolate overflow-hidden", className)}>
      {/* Gradient border ring */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-card)] bg-gradient-to-br opacity-70 transition-opacity duration-500 group-hover:opacity-100",
          accents[accent],
        )}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-px -z-10 rounded-[calc(var(--radius-card)-1px)] bg-ink-900/85 backdrop-blur-xl"
      />
      {children}
    </div>
  );
}
