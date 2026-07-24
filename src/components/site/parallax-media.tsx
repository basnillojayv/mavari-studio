"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

function subscribeToMotionPreference(onStoreChange: () => void) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", onStoreChange);
  return () => preference.removeEventListener("change", onStoreChange);
}

function motionIsAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ParallaxMedia({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const target = React.useRef<HTMLDivElement>(null);
  const motionAllowed = React.useSyncExternalStore(
    subscribeToMotionPreference,
    motionIsAllowed,
    () => false,
  );
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <motion.div
      ref={target}
      className={cn("absolute inset-x-0 -inset-y-[6%]", className)}
      style={motionAllowed ? { y } : undefined}
    >
      {children}
    </motion.div>
  );
}
