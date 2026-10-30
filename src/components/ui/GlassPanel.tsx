import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function GlassPanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "glass-strong rounded-[var(--radius-card)] p-6 shadow-lift sm:p-8",
        className,
      )}
      {...props}
    />
  );
}
