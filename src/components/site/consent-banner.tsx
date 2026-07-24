"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

const CONSENT_KEY = "mavari:analytics-consent";
const OPEN_EVENT = "mavari:open-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ConsentBanner({ enabled }: { enabled: boolean }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!enabled) return;
    const initial = window.setTimeout(
      () => setOpen(window.localStorage.getItem(CONSENT_KEY) === null),
      0,
    );
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, [enabled]);

  if (!enabled || !open) return null;

  const choose = (value: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, value);
    window.gtag?.("consent", "update", { analytics_storage: value });
    setOpen(false);
  };

  return (
    <aside
      aria-label="Analytics privacy choices"
      className="border-line-hairline bg-linen fixed right-4 bottom-4 left-4 z-[80] border p-5 shadow-[0_18px_60px_rgb(40_56_78_/_0.18)] md:right-6 md:left-auto md:max-w-[520px] md:p-7"
    >
      <p className="font-display text-navy text-[1.45rem]">Your privacy, clearly handled.</p>
      <p className="text-text-muted mt-3 text-[14px] leading-[1.6]">
        We use optional analytics to understand which pages help visitors. Necessary site features
        work either way. Read our{" "}
        <a href="/privacy" className="mv-underline text-navy">
          privacy notice
        </a>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="button" variant="primary" size="sm" onClick={() => choose("granted")}>
          Accept analytics
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={() => choose("denied")}>
          Necessary only
        </Button>
      </div>
    </aside>
  );
}

export function PrivacyChoicesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="mv-underline text-text-on-dark-muted text-xs tracking-wide"
    >
      Privacy choices
    </button>
  );
}
