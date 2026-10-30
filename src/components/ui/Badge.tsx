import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type Tone = "default" | "accent" | "success";

const tones: Record<Tone, string> = {
  default: "border-white/10 bg-white/[0.05] text-muted",
  accent: "border-violet-400/30 bg-violet-500/10 text-violet-200",
  success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
