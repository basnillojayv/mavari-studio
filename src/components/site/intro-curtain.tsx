"use client";

import * as React from "react";
import Image from "next/image";

let visible = false;
let started = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function beginIntro() {
  if (started) return;
  started = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  visible = true;
  emitChange();
  window.setTimeout(() => {
    visible = false;
    emitChange();
  }, 1850);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.setTimeout(beginIntro, 0);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return visible;
}

/**
 * First-visit brand entrance (blueprint 13 sec 5.1). It arms immediately after
 * hydration so React's server markup stays stable, then runs once per full page
 * load. App Router navigation keeps this layout mounted, so the curtain does not
 * replay between routes. Core content remains rendered underneath.
 */
export function IntroCurtain() {
  const isVisible = React.useSyncExternalStore(subscribe, getSnapshot, () => false);
  if (!isVisible) return null;

  return (
    <div className="mv-intro-curtain" aria-hidden="true">
      <div className="mv-intro-curtain__identity">
        <Image
          src="/brand/logo-icon-linen.png"
          alt=""
          width={240}
          height={300}
          className="mv-intro-curtain__mark"
        />
        <span className="mv-intro-curtain__rule" />
        <Image
          src="/brand/wordmark-navy.png"
          alt=""
          width={530}
          height={175}
          className="mv-intro-curtain__wordmark"
        />
      </div>
    </div>
  );
}
