"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Reveal - the exported scroll reveal (site.css .reveal, blueprint 13 sec 5.2):
 * fade in with a 30px rise over 1s, once, when the element enters ~90% of the
 * viewport. Content is rendered visible; the hidden state is armed only after
 * mount, so it stays visible without JavaScript and honors reduced motion
 * (blueprint 13 sec 8). Pair with a below-the-fold placement so arming never
 * flashes already-painted content.
 */
export type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Stagger delay in milliseconds, e.g. index * 80 for a grid. */
  delay?: number;
};

export function Reveal({ delay = 0, className, style, children, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return; // stay in the visible final state
    }

    el.classList.add("is-armed");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("mv-reveal", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
