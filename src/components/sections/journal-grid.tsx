import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { JournalCard } from "@/components/content/journal-card";
import { type JournalPostFixture } from "@/data/content";

/**
 * JournalGrid - the exported responsive journal grid (blueprint 11 JournalGrid,
 * blueprint 12 sec 7.6): auto-fit minimum 260px cards under an "All writing"
 * section header.
 */
export function JournalGrid({ posts }: { posts: JournalPostFixture[] }) {
  return (
    <section className="pb-[clamp(90px,10vw,140px)]">
      <Container>
        <Reveal className="border-line-hairline mb-10 border-t pt-[30px]">
          <Eyebrow>All writing</Eyebrow>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[clamp(30px,4vw,50px)]">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 70}>
              <JournalCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
