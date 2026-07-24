import type { Metadata } from "next";
import Image from "next/image";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero, PageHeroLines } from "@/components/sections/page-hero";
import { StudioStory } from "@/components/sections/studio-story";
import { ValuesGrid } from "@/components/sections/values-grid";
import { FoundersGrid } from "@/components/sections/founders-grid";
import { getFounders, getPageContent, getStudioContent } from "@/data/content";

export const metadata: Metadata = {
  title: "Studio",
  description: "One husband-and-wife creative studio, partnering with a handful of clients.",
};

/**
 * Studio - the exported Studio page (blueprint 12 sec 7.4), adapted for one
 * cohesive founders narrative: page hero, workspace media, story, values, and the
 * two founders with balanced importance. The export's fabricated stats band,
 * fictional team, and invented timeline are omitted (blueprint 10 Decision 005;
 * no fabricated history or statistics). Founder-owned portraits are presented
 * through the centralized content layer and will move to Sanity in production.
 */
export default async function StudioPage() {
  const [hero, { story, values }, founders] = await Promise.all([
    getPageContent("studioPage"),
    getStudioContent(),
    getFounders(),
  ]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow={hero.eyebrow}
          title={<PageHeroLines lines={hero.heroLines} />}
          lead={hero.lead}
        />
        <div className="relative h-[70svh] w-full overflow-hidden bg-stone-300" role="presentation">
          <Image
            src="/projects/jayvee/happening-now-with-hammer.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </div>
        <StudioStory story={story} />
        <ValuesGrid values={values} />
        <FoundersGrid founders={founders} />
      </main>
      <SiteFooter />
    </>
  );
}
