"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button - quiet, architectural, square (blueprint 11 sec 4.1,
 * developer-handoff sec 4). Geist medium, 0.02em tracking, olive focus ring
 * inherited from the base layer, and a 44px minimum height on coarse pointers.
 * Use `asChild` to render a real link for navigation rather than an onClick
 * handler; Radix Slot merges className, refs, events, and a11y attributes onto
 * the child.
 */
const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2.5 rounded-none font-interface text-base font-medium leading-none tracking-[0.02em] transition-colors duration-[var(--duration-fast)] ease-standard disabled:pointer-events-none disabled:opacity-40 [@media(pointer:coarse)]:min-h-11",
  {
    variants: {
      variant: {
        primary: "border border-navy bg-navy text-linen hover:bg-navy-800",
        secondary: "border border-line-strong bg-transparent text-navy hover:border-navy",
        ghost: "border border-transparent bg-transparent text-navy hover:bg-surface-sunken",
        accent:
          "border border-olive bg-olive text-linen hover:bg-[color-mix(in_srgb,var(--color-olive)_92%,var(--color-navy-900))]",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-[34px] py-4 text-md",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { asChild = false, variant, size, fullWidth, className, type, ...props },
  ref,
) {
  const Comp: React.ElementType = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...(asChild ? {} : { type: type ?? "button" })}
      {...props}
    />
  );
});

export { buttonVariants };
