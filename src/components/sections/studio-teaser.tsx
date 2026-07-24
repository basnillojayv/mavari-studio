import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * StudioTeaser - the exported studio teaser (blueprint 12 sec 7.2): label rail
 * plus statement and link. The exported "in Stockholm" location is dropped: it
 * is an unverified layout fixture (blueprint 10 Decision 005) and must come from
 * Sanity globalSettings, not be asserted here.
 */
export function StudioTeaser() {
  return (
    <section className="py-[clamp(90px,10vw,150px)]">
      <Container size="editorial">
        <EditorialSplit ratio="label">
          <Reveal>
            <Eyebrow number="06" rule>
              The Studio
            </Eyebrow>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-navy text-[clamp(1.8rem,3.4vw,3.1rem)] leading-[1.18] tracking-[-0.02em]">
                A small studio,
                <br />
                working with a handful of
                <br />
                <span className="text-text-faint">clients we believe in.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <Link
                href="/studio"
                className="mv-underline text-navy mt-[30px] inline-flex items-center gap-[9px] text-sm"
              >
                About the studio
                <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
        </EditorialSplit>
      </Container>
    </section>
  );
}
