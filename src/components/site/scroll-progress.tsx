"use client";

import * as React from "react";

/**
 * ScrollProgress - the exported fixed 2px olive rule at the top of the viewport,
 * scaling on the X axis from 0 to 1 (blueprint 13 sec 5.10). Transform-only, one
 * rAF-gated scroll source; hidden for reduced motion.
 */
export function ScrollProgress() {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bar = ref.current;
    if (!bar) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        bar.style.transform = `scaleX(${progress})`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <div ref={ref} aria-hidden className="mv-scroll-progress" />;
}
