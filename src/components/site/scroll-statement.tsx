"use client";

import * as React from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

import { cn } from "@/lib/utils";

export function ScrollStatement({ text, className }: { text: string; className?: string }) {
  const target = React.useRef<HTMLHeadingElement>(null);
  const armed = React.useRef(false);
  const words = React.useMemo(() => text.split(/\s+/), [text]);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 88%", "end 38%"],
  });

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    armed.current = true;
    target.current
      ?.querySelectorAll<HTMLElement>("[data-scroll-word]")
      .forEach((word) => word.classList.add("is-pending"));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!armed.current) return;
    const activeWords = Math.min(words.length, Math.ceil(progress * words.length));
    target.current
      ?.querySelectorAll<HTMLElement>("[data-scroll-word]")
      .forEach((word, index) => word.classList.toggle("is-pending", index >= activeWords));
  });

  return (
    <h2 ref={target} className={cn("mv-scroll-statement", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} data-scroll-word className="mv-scroll-statement__word">
            {word}{" "}
          </span>
        ))}
      </span>
    </h2>
  );
}
