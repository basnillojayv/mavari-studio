import Link from "next/link";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Not found (blueprint 20 sec 7): plain language and a clear recovery action, in
 * the studio's editorial voice.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="flex min-h-[70svh] items-center pt-[clamp(150px,16vw,220px)] pb-[clamp(60px,7vw,110px)]">
          <Container>
            <Eyebrow tone="olive" rule>
              404
            </Eyebrow>
            <h1 className="text-navy mt-6 text-[clamp(2.8rem,6.4vw,6rem)] leading-none tracking-[-0.025em]">
              This page isn&rsquo;t here.
            </h1>
            <p className="text-text-muted mt-[30px] max-w-[34em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.55]">
              The page you were looking for may have moved. Let us point you back to something
              useful.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="primary" size="lg">
                <Link href="/">Return home</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/work">View the work</Link>
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
