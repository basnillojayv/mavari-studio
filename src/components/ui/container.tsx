import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Container - horizontal measure + shared page gutter (blueprint 12 3).
 * Sizes map to the reconciled 1320 / 1180 / 760px hierarchy. Pair with
 * `Section` for full-bleed bands: `<Section><Container>...</Container></Section>`.
 */
const containerVariants = cva("mx-auto w-full px-[var(--layout-gutter)]", {
  variants: {
    size: {
      default: "max-w-[var(--layout-container)]",
      editorial: "max-w-[var(--layout-editorial)]",
      reading: "max-w-[var(--layout-reading)]",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type ContainerProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof containerVariants> & {
    as?: React.ElementType;
  };

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { as: Component = "div", size, className, ...props },
  ref,
) {
  return <Component ref={ref} className={cn(containerVariants({ size }), className)} {...props} />;
});
