import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Select - the exported form select (blueprint 11 sec 4.2): paper fill, square,
 * 15px text, with a quiet chevron. Native select for full keyboard support.
 */
export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, children, ...props },
  ref,
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          "border-line-strong bg-surface-paper font-interface text-navy ease-standard aria-[invalid=true]:border-navy w-full appearance-none rounded-none border px-4 py-3 pr-10 text-[15px] transition-colors duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={1.5}
        aria-hidden
        className="text-text-muted pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
      />
    </div>
  );
});
