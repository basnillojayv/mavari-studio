import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PRIMARY_NAV } from "@/components/site/nav";
import { Reveal } from "@/components/site/reveal";
import { PrivacyChoicesButton } from "@/components/site/consent-banner";

/**
 * SiteFooter - the exported global CTA footer (blueprint 11 sec 5.2): full navy
 * surface, large Agata call to action with a sand italic emphasis, an olive
 * (accent) action, the linen brand mark, and an on-dark hairline utility row.
 *
 * The exported "Stockholm - Est. 2026" location/date and the hello@mavari.studio
 * email are NOT reproduced: they are unverified and must come from the Sanity
 * globalSettings singleton (blueprint 11 sec 5.2, blueprint 15 sec 5.1). Only the
 * verified studio name and a factual copyright year are shown.
 */
export function SiteFooter() {
  return (
    <footer className="bg-surface-inverse text-text-on-dark px-[var(--layout-gutter)] pt-[clamp(80px,10vw,120px)] pb-14">
      <div className="mx-auto max-w-[var(--layout-container)]">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <Reveal>
            <Eyebrow tone="on-dark">Let&rsquo;s begin</Eyebrow>
            <h2 className="text-text-on-dark mt-[22px] text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.025em]">
              Let&rsquo;s build
              <br />
              <span className="text-sand italic">something lasting.</span>
            </h2>
            <div className="mt-[34px]">
              <Button asChild variant="accent" size="lg">
                <Link href="/contact">Start a project</Link>
              </Button>
            </div>
          </Reveal>
          <Image
            src="/brand/logo-icon-linen.png"
            alt=""
            aria-hidden
            width={240}
            height={300}
            className="h-[92px] w-auto opacity-80"
          />
        </div>

        <div className="border-line-on-dark mt-[90px] flex flex-wrap justify-between gap-[30px] border-t pt-[26px]">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <nav aria-label="Footer" className="flex flex-wrap gap-6">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mv-underline text-text-on-dark-muted text-xs tracking-wide"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Social media" className="flex flex-wrap gap-6">
              <a
                href="https://www.instagram.com/jaiivii/"
                target="_blank"
                rel="noreferrer"
                className="mv-underline text-text-on-dark-muted text-xs tracking-wide"
              >
                Jayvee on Instagram
              </a>
              <a
                href="https://www.instagram.com/pamsiepixie3o/"
                target="_blank"
                rel="noreferrer"
                className="mv-underline text-text-on-dark-muted text-xs tracking-wide"
              >
                Pamela on Instagram
              </a>
              <PrivacyChoicesButton />
            </nav>
          </div>
          <p className="text-text-on-dark-muted text-[11.5px] tracking-[0.14em] uppercase">
            &copy; 2026 MAVARI Creative Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
