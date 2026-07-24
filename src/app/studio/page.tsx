import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/sections/page-hero";
import { StudioStory } from "@/components/sections/studio-story";
import { ValuesGrid } from "@/components/sections/values-grid";
import { FoundersGrid } from "@/components/sections/founders-grid";
import { getFounders, getStudioContent } from "@/data/content";

export const metadata: Metadata = {
  title: "Studio",
  description: "One husband-and-wife creative studio, partnering with a handful of clients.",
};

/**
 * Studio - the exported Studio page (blueprint 12 sec 7.4), adapted for one
 * cohesive founders narrative: page hero, workspace media, story, values, and the
 * two founders with balanced importance. The export's fabricated stats band,
 * fictional team, and invented timeline are omitted (blueprint 10 Decision 005;
 * no fabricated history or statistics). Founder portraits are pending approved
 * photography (never stock or AI-generated).
 */
export default async function StudioPage() {
  const [{ story, values }, founders] = await Promise.all([getStudioContent(), getFounders()]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow="The Studio"
          title={
            <>
              A small studio,
              <br />
              <span className="text-slate italic">quietly ambitious.</span>
            </>
          }
        />
        {/* Full-width workspace media - placeholder until an approved image exists. */}
        <div className="h-[70svh] w-full bg-stone-300" role="presentation" />
        <StudioStory story={story} />
        <ValuesGrid values={values} />
        <FoundersGrid founders={founders} />
      </main>
      <SiteFooter />
    </>
  );
}
