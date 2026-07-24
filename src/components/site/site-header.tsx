"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { PRIMARY_NAV } from "@/components/site/nav";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "site-mobile-menu";

/**
 * SiteHeader - the exported fixed header (blueprint 11 sec 5.1): navy wordmark,
 * primary nav, and a small "Start a project" action. After ~60px of scroll it
 * settles to translucent linen with a blur and a hairline bottom border
 * (blueprint 13 sec 5.9); layout height never animates.
 *
 * The export has no authored mobile menu, so below `lg` the nav collapses to a
 * PROVISIONAL accessible disclosure (blueprint 11 Decision 005): real button
 * semantics, aria-expanded / aria-controls, Escape-to-close, focus move-in and
 * return, a simple focus trap, and body-scroll lock. No speculative animation
 * or decoration - it shows and hides. Pending final design approval.
 */
export function SiteHeader() {
  const [solid, setSolid] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Solidify on scroll (single rAF-gated listener).
  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSolid(window.scrollY > 60));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Move focus into the panel on open, lock body scroll, restore focus on close.
  React.useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = panelRef.current?.querySelector<HTMLElement>("a[href], button");
    firstLink?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = React.useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = panelRef.current?.querySelectorAll<HTMLElement>("a[href], button");
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      className={cn(
        "ease-standard fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-[var(--duration-slow)]",
        solid
          ? "border-line-hairline border-b bg-[rgb(247_244_238_/_0.82)] backdrop-blur-[12px] backdrop-saturate-[1.1]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[var(--layout-container)] items-center gap-7 px-[var(--layout-gutter)] py-[22px]">
        <Link href="/" aria-label="MAVARI Creative Studio" className="shrink-0">
          <Image
            src="/brand/wordmark-navy.png"
            alt="MAVARI"
            width={530}
            height={175}
            priority
            className="h-[19px] w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-[clamp(18px,2.4vw,34px)] lg:flex"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mv-underline font-interface text-navy text-[13.5px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button asChild variant="primary" size="sm">
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>

        {/* Mobile disclosure trigger */}
        <IconButton
          ref={toggleRef}
          label={open ? "Close menu" : "Open menu"}
          variant="ghost"
          aria-expanded={open}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setOpen((value) => !value)}
          className="ml-auto lg:hidden"
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </IconButton>
      </div>

      {/* Mobile disclosure panel (provisional; no animation) */}
      <div
        id={MOBILE_MENU_ID}
        ref={panelRef}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        className="border-line-hairline bg-surface-paper border-t px-[var(--layout-gutter)] py-6 lg:hidden"
      >
        <nav aria-label="Primary" className="flex flex-col">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="border-line-hairline font-interface text-navy border-b py-4 text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="pt-6">
          <Button asChild variant="primary" size="lg" fullWidth onClick={close}>
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
