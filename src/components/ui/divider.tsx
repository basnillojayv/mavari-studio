import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Divider — 1px hairline rule, the brand's primary compositional separator
 * (blueprint 11 §4.1). Decorative by default and hidden from assistive tech;
 * pass `decorative={false}` only when the rule conveys a meaningful thematic
 * break.
 */
const toneClasses = {
  hairline: "bg-line-hairline",
  soft: "bg-line-soft",
  strong: "bg-line-strong",
  navy: "bg-navy",
  "on-dark": "bg-line-on-dark",
} as const;

export type DividerProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: keyof typeof toneClasses;
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
};

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { tone = "hairline", orientation = "horizontal", decorative = true, className, ...props },
  ref,
) {
  const isVertical = orientation === "vertical";
  return (
    <div
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-hidden={decorative ? true : undefined}
      aria-orientation={!decorative && isVertical ? "vertical" : undefined}
      className={cn(
        "shrink-0",
        toneClasses[tone],
        isVertical ? "h-full w-px" : "h-px w-full",
        className,
      )}
      {...props}
    />
  );
});
