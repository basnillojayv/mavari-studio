import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Tag / Badge — small uppercase Geist label for category, meta, or status
 * (blueprint 11 §4.1). Non-interactive; never a primary action. Tags may be
 * pill-shaped; badges stay square.
 */
const tagVariants = cva(
  "inline-flex items-center whitespace-nowrap font-interface text-[0.6875rem] font-medium uppercase leading-none tracking-eyebrow px-[11px] py-[5px]",
  {
    variants: {
      variant: {
        quiet: "border border-line-soft bg-transparent text-text-muted",
        solid: "border border-navy bg-navy text-linen",
        sand: "border border-sand-300 bg-surface-sand text-navy",
        olive: "border border-olive-200 bg-transparent text-olive",
      },
      shape: {
        pill: "rounded-pill",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "quiet",
      shape: "pill",
    },
  },
);

export type TagProps = React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof tagVariants>;

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { variant, shape, className, ...props },
  ref,
) {
  return <span ref={ref} className={cn(tagVariants({ variant, shape }), className)} {...props} />;
});

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  Omit<VariantProps<typeof tagVariants>, "shape">;

/** Badge — the square-cornered variant of {@link Tag}. */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(tagVariants({ variant, shape: "square" }), className)}
      {...props}
    />
  );
});

export { tagVariants };
