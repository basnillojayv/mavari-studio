import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Eyebrow — uppercase wide-tracked label above headings (blueprint 11 §4.1).
 * Geist 12px, 0.22em tracking, with an optional two-digit number and 28px lead
 * rule. The number and rule are decorative and hidden from assistive tech.
 */
const toneClasses = {
  muted: "text-text-muted",
  navy: "text-navy",
  olive: "text-olive",
  "on-dark": "text-text-on-dark-muted",
} as const;

export type EyebrowProps = React.HTMLAttributes<HTMLSpanElement> & {
  number?: string;
  rule?: boolean;
  tone?: keyof typeof toneClasses;
};

export const Eyebrow = React.forwardRef<HTMLSpanElement, EyebrowProps>(function Eyebrow(
  { number, rule = false, tone = "muted", className, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        "font-interface tracking-eyebrow inline-flex items-center gap-3.5 text-xs font-medium uppercase",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {number != null && (
        <span aria-hidden className="opacity-70">
          {number}
        </span>
      )}
      {rule && <span aria-hidden className="h-px w-7 bg-current opacity-50" />}
      {children}
    </span>
  );
});
