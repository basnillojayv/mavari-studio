import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Field - the exported form field wrapper (blueprint 11 sec 4.2): uppercase 12px
 * label, 10px label-to-control spacing, optional description and error message.
 * The consuming form wires the control's id / aria-invalid / aria-describedby to
 * `htmlFor`, `descriptionId` and `errorId` so errors are announced (not colour
 * alone; blueprint 26).
 */
export type FieldProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
  description?: string;
  descriptionId?: string;
  error?: string;
  errorId?: string;
  className?: string;
  children: React.ReactNode;
};

export function Field({
  label,
  htmlFor,
  required,
  description,
  descriptionId,
  error,
  errorId,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <label
        htmlFor={htmlFor}
        className="font-interface text-text-muted text-[12px] font-medium tracking-[0.1em] uppercase"
      >
        {label}
        {required && (
          <span aria-hidden className="text-olive">
            {" *"}
          </span>
        )}
      </label>
      {children}
      {description && (
        <p id={descriptionId} className="text-text-muted text-[12.5px]">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-navy text-[12.5px] font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
