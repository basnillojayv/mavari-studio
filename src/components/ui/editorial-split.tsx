import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * EditorialSplit - the asymmetric two-column ratios that define the exported
 * page compositions (blueprint 12 4). Collapses to a single column below `lg`
 * and preserves source order. `minmax(0, ...)` prevents grid overflow
 * (blueprint 12 10). Ratios are a closed set; do not invent new ones.
 */
const editorialSplitVariants = cva("grid items-start gap-[clamp(24px,4vw,48px)]", {
  variants: {
    ratio: {
      /** label rail / statement - manifesto, studio teaser */
      label: "lg:grid-cols-[minmax(0,220px)_2.4fr]",
      /** label rail / content - studio story */
      "label-content": "lg:grid-cols-[minmax(0,220px)_2.2fr]",
      /** media / description - work index */
      "media-desc": "lg:grid-cols-[1.4fr_minmax(0,0.9fr)]",
      /** feature media / copy - journal feature */
      feature: "lg:grid-cols-[1.4fr_minmax(0,1fr)]",
    },
  },
  defaultVariants: {
    ratio: "label",
  },
});

export type EditorialSplitProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof editorialSplitVariants>;

export const EditorialSplit = React.forwardRef<HTMLDivElement, EditorialSplitProps>(
  function EditorialSplit({ ratio, className, ...props }, ref) {
    return (
      <div ref={ref} className={cn(editorialSplitVariants({ ratio }), className)} {...props} />
    );
  },
);
