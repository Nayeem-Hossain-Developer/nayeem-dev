import type { ComponentProps, ElementType } from "react";

import { cn } from "@/lib/utils";

type GradientTextTag = "span" | "h1" | "h2" | "h3" | "h4" | "p" | "strong" | "em";

export function GradientText({
  className,
  as: Tag = "span",
  ...props
}: ComponentProps<"span"> & { as?: GradientTextTag }) {
  const Element = Tag as ElementType;

  return <Element className={cn("text-gradient", className)} {...props} />;
}
