import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * About - the homepage studio introduction, between the hero and the case
 * studies. Renders the approved studio story and values (src/data/dev-fixtures
 * studioStory / studioValues); the fuller treatment stays on /studio, which this
 * links to. Left unnumbered so the home page's numbered run (01 Case Studies
 * through 05 The Studio) is unchanged - it takes the slot the Manifesto held.
 *
 * The values row staggers at 70ms per item, matching the reference site's
 * services grid.
 */
export function About({
  story,
  values,
}: {
  story: {
    eyebrow: string;
    headingLines: readonly string[];
    paragraphs: readonly string[];
  };
  values: { title: string; description: string }[];
}) {
  return (
    <section id="about" className="pt-[clamp(64px,7vw,100px)] pb-[clamp(90px,10vw,150px)]">
      <Container>
        <EditorialSplit ratio="label-content">
          <Reveal>
            <Eyebrow rule>{story.eyebrow}</Eyebrow>
          </Reveal>
          <div className="grid gap-[clamp(30px,4vw,56px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <div>
              <Reveal>
                {/* Sized so each approved heading line fits the column beside
                    the photo - larger and "husband-and-wife" breaks at its
                    hyphen, stranding "wife" on a line of its own. */}
                <h2 className="font-display text-navy text-[clamp(1.7rem,2.6vw,2.4rem)] leading-[1.2] tracking-[-0.02em]">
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
              <Reveal delay={250}>
                <Link
                  href="/studio"
                  className="mv-underline text-navy mt-8 inline-flex items-center gap-[9px] text-[13px]"
                >
                  More about the studio
                  <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>

            {/* Square box matches the source photo's 1:1 ratio, so nothing is
                cropped. Below the fold, so the JS-armed Reveal is safe here. */}
            <Reveal
              variant="scale"
              delay={120}
              className="mv-media bg-navy-800 relative aspect-square w-full overflow-hidden"
            >
              <Image
                src="/founders/instagram/couple.jpg"
                alt="Jayvee and Pamela, the two founders of MAVARI, walking together"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </EditorialSplit>

        {/* Fixed columns rather than auto-fit: six values auto-fit to 5 + 1 at
            desktop widths, orphaning the last one. */}
        <div className="mt-[clamp(52px,6vw,86px)] grid grid-cols-1 gap-x-[clamp(22px,3vw,40px)] gap-y-[clamp(26px,3vw,36px)] sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 70}
              className="border-line-hairline border-t pt-[18px]"
            >
              <div aria-hidden className="font-display text-sand-500 text-[16px]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-navy mt-2.5 mb-1.5 text-[1.4rem] leading-[1.1]">
                {value.title}
              </h3>
              <p className="text-text-muted text-[14px] leading-[1.55]">{value.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
