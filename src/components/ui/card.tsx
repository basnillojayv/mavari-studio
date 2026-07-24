import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Card — flat editorial surface defined by a hairline and/or soft shadow
 * (blueprint 11 §4.1). Every card is square (Decision 003); no colored accents
 * or heavy elevation. Use only for a real grouped unit — do not wrap every
 * section in a card.
 */
const cardVariants = cva("rounded-none", {
  variants: {
    variant: {
      outline: "border border-line-hairline bg-surface-paper",
      raised: "border border-line-hairline bg-surface-raised shadow-sm",
      flat: "border border-transparent bg-surface-sunken",
      inverse: "border border-navy bg-navy text-linen",
    },
    padding: {
      none: "p-0",
      sm: "p-5",
      md: "p-7",
      lg: "p-10",
    },
  },
  defaultVariants: {
    variant: "outline",
    padding: "lg",
  },
});

export type CardProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>;

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant, padding, className, ...props },
  ref,
) {
  return <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />;
});

export { cardVariants };
