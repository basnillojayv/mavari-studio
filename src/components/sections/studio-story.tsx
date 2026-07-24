import { Container } from "@/components/ui/container";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * StudioStory - the exported studio story composition (blueprint 12 sec 7.4):
 * a 220px label rail plus narrow prose. Editorial brand copy; no fabricated
 * history, statistics, or team.
 */
export function StudioStory({
  story,
}: {
  story: {
    eyebrow: string;
    headingLines: readonly string[];
    paragraphs: readonly string[];
  };
}) {
  return (
    <section className="py-[clamp(90px,10vw,140px)]">
      <Container size="editorial">
        <EditorialSplit ratio="label-content">
          <Reveal>
            <Eyebrow>{story.eyebrow}</Eyebrow>
          </Reveal>
          <div className="max-w-[34em]">
            <Reveal>
              <h2 className="font-display text-navy text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.22] tracking-[-0.02em]">
                {story.headingLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
            <Reveal delay={150} className="mt-[26px] space-y-4">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-text-muted text-[16px] leading-[1.7]">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </EditorialSplit>
      </Container>
    </section>
  );
}
