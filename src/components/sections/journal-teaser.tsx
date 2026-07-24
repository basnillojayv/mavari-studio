import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { homeJournalPosts } from "@/data/home-fixtures";

/**
 * JournalTeaser - the exported responsive three-card journal grid (blueprint 12
 * sec 7.2). Posts come from the development fixture (see src/data/home-fixtures.ts)
 * and are NOT real; Sprint 3 replaces them with a Sanity query. Cards link to the
 * /journal index (canonical) until per-post routes exist. Media is the exported
 * stone placeholder until cover images exist in the CMS.
 */
export function JournalTeaser() {
  return (
    <section className="py-[clamp(60px,7vw,110px)]">
      <Container>
        <Reveal className="border-line-hairline mb-[40px] flex items-baseline justify-between border-b pb-[22px]">
          <Eyebrow number="05" rule>
            From the Journal
          </Eyebrow>
          <Link href="/journal" className="mv-underline text-text-muted text-[13px]">
            Read all
          </Link>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[clamp(24px,3vw,40px)]">
          {homeJournalPosts.map((post, index) => (
            <Reveal key={post.id} delay={index * 80}>
              <Link href="/journal" className="mv-card block">
                <div className="mv-media mb-[18px] aspect-[4/3] w-full">
                  <div className="h-full w-full bg-stone-300" />
                </div>
                <div className="text-olive text-[11px] tracking-[0.16em] uppercase">
                  {post.category}
                </div>
                <h3 className="font-display text-navy my-2 text-[clamp(1.3rem,1.8vw,1.7rem)] leading-[1.15]">
                  {post.title}
                </h3>
                <div className="text-text-muted text-[12.5px]">
                  {post.format} <span aria-hidden>&middot;</span> {post.readingTimeMinutes} min
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
