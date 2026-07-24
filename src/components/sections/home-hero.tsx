import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * HomeHero - the exported homepage hero (blueprint 12 sec 6.1 / 7.2): a
 * full-height linen band with a two-line Agata display (synthetic-italic slate
 * second line, the one approved italic display moment), a lead paragraph, two
 * actions, and a scroll cue. Copy is the approved brand statement and mirrors
 * the site metadata; no mock content, no asserted founding date.
 *
 * Rendered statically so content is visible without JavaScript; entrance motion
 * is a later progressive enhancement. Kept self-contained so Sprint 4 can add
 * the remaining Sanity-driven home sections beneath it without touching this.
 *
 * The actions link to /contact and /work, the canonical destinations; those
 * routes (and the exported "Start a project" enquiry panel) are not built yet.
 */
export function HomeHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-[var(--layout-gutter)] pt-[150px] pb-[90px]"
    >
      <div className="mx-auto w-full max-w-[var(--layout-container)]">
        <div className="max-w-[var(--layout-editorial)]">
          <Eyebrow tone="olive" rule className="mv-enter mb-8" style={{ animationDelay: "80ms" }}>
            Creative Studio
          </Eyebrow>
          <h1
            className="mv-enter text-navy m-0 text-[clamp(3.2rem,8.4vw,8.6rem)] leading-[0.98] tracking-[-0.025em]"
            style={{ animationDelay: "200ms" }}
          >
            A creative studio
            <br />
            <span className="text-slate italic">for the long term.</span>
          </h1>
          <div className="mt-12 flex flex-wrap items-end gap-11">
            <p
              className="mv-enter text-text-muted m-0 max-w-[30em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.55]"
              style={{ animationDelay: "700ms" }}
            >
              We help growing businesses build, market, and manage their digital presence &mdash;
              thoughtfully, and for years. Not a vendor. A partner.
            </p>
            <div className="mv-enter flex gap-3.5" style={{ animationDelay: "1050ms" }}>
              <Button asChild variant="primary" size="lg">
                <Link href="/contact">Start a project</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/work">View the work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="mv-enter text-text-faint tracking-eyebrow pointer-events-none absolute bottom-[42px] left-[var(--layout-gutter)] flex items-center gap-3 text-[11px] uppercase"
        style={{ animationDelay: "1300ms" }}
      >
        <span className="h-px w-[34px] bg-stone-500" />
        Scroll
      </div>
    </section>
  );
}
