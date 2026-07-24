import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Section — full-bleed vertical rhythm + surface tone (blueprint 12 §6.2, §7.1).
 * Spacing variants encode the exported per-band clamp formulas; do not replace
 * them with a universal padding. Tone switches between the linen and navy
 * surfaces that drive the page's editorial rhythm. Content returns to a
 * `Container` for horizontal measure.
 */
const sectionVariants = cva("", {
  variants: {
    spacing: {
      default: "py-[clamp(90px,10vw,140px)]",
      compact: "py-[clamp(60px,7vw,110px)]",
      medium: "py-[clamp(70px,8vw,110px)]",
      immersive: "py-[clamp(90px,10vw,150px)]",
      none: "",
    },
    tone: {
      page: "bg-surface-page text-text-body",
      paper: "bg-surface-paper text-text-body",
      sunken: "bg-surface-sunken text-text-body",
      sand: "bg-surface-sand text-text-body",
      inverse: "bg-surface-inverse text-text-on-dark",
      "inverse-deep": "bg-surface-inverse-deep text-text-on-dark",
    },
  },
  defaultVariants: {
    spacing: "default",
    tone: "page",
  },
});

export type SectionProps = React.ComponentPropsWithoutRef<"section"> &
  VariantProps<typeof sectionVariants> & {
    as?: React.ElementType;
  };

export const Section = React.forwardRef<HTMLElement, SectionProps>(function Section(
  { as: Component = "section", spacing, tone, className, ...props },
  ref,
) {
  return (
    <Component ref={ref} className={cn(sectionVariants({ spacing, tone }), className)} {...props} />
  );
});
