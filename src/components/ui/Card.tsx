import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-[var(--radius-card)] shadow-lift transition-all duration-500",
        className,
      )}
      {...props}
    />
  );
}
