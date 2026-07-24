import { Container } from "@/components/ui/container";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * Manifesto - the exported belief statement (blueprint 12 sec 7.2): a 220px
 * label rail against a 2.4fr editorial statement. Brand copy, no mock content.
 */
export function Manifesto() {
  return (
    <section className="pt-[60px] pb-[clamp(90px,10vw,150px)]">
      <Container size="editorial">
        <EditorialSplit ratio="label">
          <Reveal>
            <Eyebrow>Our belief</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="text-navy text-[clamp(1.7rem,3.4vw,3.1rem)] leading-[1.18] tracking-[-0.02em]">
              The best brands are not delivered
              <br />
              and forgotten. They are tended &mdash;
              <br />
              <span className="text-text-faint">quietly, and over years. We build to stay.</span>
            </h2>
          </Reveal>
        </EditorialSplit>
      </Container>
    </section>
  );
}
