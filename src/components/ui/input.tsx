import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Input - the exported form input (blueprint 11 sec 4.2): 15px text, square,
 * paper fill or underline-only, 1px soft/strong borders. Invalid state deepens
 * the border to navy; the error is conveyed by message + aria, not colour alone.
 */
const inputVariants = cva(
  "w-full rounded-none font-interface text-[15px] text-navy placeholder:text-text-muted transition-colors duration-[var(--duration-fast)] ease-standard disabled:cursor-not-allowed disabled:opacity-40",
  {
    variants: {
      variant: {
        box: "border border-line-strong bg-surface-paper px-4 py-3 aria-[invalid=true]:border-navy",
        line: "border-0 border-b border-line-strong bg-transparent px-0 py-2.5 aria-[invalid=true]:border-navy",
      },
    },
    defaultVariants: {
      variant: "box",
    },
  },
);

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof inputVariants>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { variant, className, type = "text", ...props },
  ref,
) {
  return (
    <input ref={ref} type={type} className={cn(inputVariants({ variant }), className)} {...props} />
  );
});
