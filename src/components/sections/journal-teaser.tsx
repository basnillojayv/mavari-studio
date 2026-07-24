import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { JournalCard } from "@/components/content/journal-card";
import { type JournalPostFixture } from "@/data/content";

/**
 * JournalTeaser - the exported responsive three-card journal grid (blueprint 12
 * sec 7.2). Posts come from the development fixture (see src/data/dev-fixtures.ts)
 * and are NOT real; Sprint 3 replaces them with a Sanity query. Media is the
 * exported stone placeholder until cover images exist in the CMS.
 */
export function JournalTeaser({ posts }: { posts: JournalPostFixture[] }) {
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
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 80}>
              <JournalCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
