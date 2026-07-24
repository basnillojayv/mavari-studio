import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * IconButton — square icon-only control (blueprint 11 §4.1). Visible glyph box
 * is 32/40/48px; the `.touch-target` helper guarantees a ≥44px effective hit
 * area. A `label` is required and becomes the accessible name. Provide a Lucide
 * icon (1.5 stroke, currentColor) as the child.
 */
const iconButtonVariants = cva(
  "touch-target inline-flex items-center justify-center rounded-none transition-colors duration-[var(--duration-fast)] ease-standard disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        ghost: "border border-transparent bg-transparent text-navy hover:bg-surface-sunken",
        outline: "border border-line-strong bg-transparent text-navy hover:border-navy",
        solid: "border border-navy bg-navy text-linen hover:bg-navy-800",
      },
      size: {
        sm: "size-8",
        md: "size-10",
        lg: "size-12",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "md",
    },
  },
);

export type IconButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> &
  VariantProps<typeof iconButtonVariants> & {
    /** Accessible name for the icon-only control (blueprint 11 §4.1). */
    label: string;
  };

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant, size, label, className, type, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      aria-label={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
});
