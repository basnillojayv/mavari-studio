import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Checkbox - the exported 20px square control (blueprint 11 sec 4.2), navy when
 * checked. Native input for full keyboard/screen-reader operability; navy
 * accent colour for the check.
 */
export type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "border-line-strong size-5 shrink-0 rounded-none border accent-[var(--color-navy)] disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
});
