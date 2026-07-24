import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Slot — minimal `asChild` primitive. Merges the slot's className, style, and
 * ref onto its single child so a styled control can render as a real link or
 * other element (blueprint 11 §7). Dependency-free stand-in for
 * @radix-ui/react-slot; child props win on conflict.
 */
export type SlotProps = React.HTMLAttributes<HTMLElement> & {
  children?: React.ReactNode;
};

type SlottableElement = React.ReactElement<
  React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }
>;

function composeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

export const Slot = React.forwardRef<HTMLElement, SlotProps>(function Slot(
  { children, className, style, ...slotProps },
  forwardedRef,
) {
  if (!React.isValidElement(children)) {
    return null;
  }

  const child = children as SlottableElement;
  const childProps = child.props;

  // Only compose a ref when one actually exists. Injecting a ref unconditionally
  // would pass it to a Client Component child (e.g. next/link) from a Server
  // Component, which React forbids.
  const composedRef =
    forwardedRef || childProps.ref ? composeRefs(forwardedRef, childProps.ref) : undefined;

  return React.cloneElement(child, {
    ...slotProps,
    ...childProps,
    className: cn(className, childProps.className),
    style: { ...style, ...childProps.style },
    ...(composedRef ? { ref: composedRef } : {}),
  });
});
