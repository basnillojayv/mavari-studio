import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Textarea - the exported form textarea (blueprint 11 sec 4.2): paper fill,
 * square, 15px text. Invalid state deepens the border to navy.
 */
export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, rows = 4, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        "border-line-strong bg-surface-paper font-interface text-navy placeholder:text-text-faint ease-standard aria-[invalid=true]:border-navy w-full resize-y rounded-none border px-4 py-3 text-[15px] transition-colors duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
});
