"use client";

import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Error boundary (blueprint 20 sec 7): plain language, a recovery action, and no
 * stack data. `reset` re-renders the failed segment.
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content">
      <section className="flex min-h-[80svh] items-center pt-[clamp(120px,14vw,180px)] pb-[clamp(60px,7vw,110px)]">
        <Container>
          <Eyebrow tone="olive" rule>
            Something went wrong
          </Eyebrow>
          <h1 className="text-navy mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-none tracking-[-0.025em]">
            A quiet hiccup on our end.
          </h1>
          <p className="text-text-muted mt-[24px] max-w-[34em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.55]">
            Please try again. If it keeps happening, we would love to hear from you.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" onClick={reset}>
              Try again
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/">Return home</Link>
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
