import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero, PageHeroLines } from "@/components/sections/page-hero";
import { JournalFeature } from "@/components/sections/journal-feature";
import { JournalGrid } from "@/components/sections/journal-grid";
import { getFeaturedJournalPost, getJournalPosts, getPageContent } from "@/data/content";
import { USING_DEV_FIXTURES } from "@/data/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on craft, restraint and building brands for the long term.",
  robots: USING_DEV_FIXTURES ? { index: false, follow: false } : undefined,
};

/**
 * Journal - the exported Journal page (blueprint 12 sec 7.6): page hero, a large
 * feature split, then a responsive grid. Content is development-fixture metadata
 * (see src/data/dev-fixtures.ts); article bodies are authored in the CMS.
 */
export default async function JournalPage() {
  const [hero, feature, allPosts] = await Promise.all([
    getPageContent("journalIndexPage"),
    getFeaturedJournalPost(),
    getJournalPosts(),
  ]);
  const rest = allPosts.filter((post) => !post.featured);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow={hero.eyebrow}
          title={<PageHeroLines lines={hero.heroLines} />}
          lead={hero.lead}
        />
        {feature && <JournalFeature post={feature} />}
        <JournalGrid posts={rest} />
      </main>
      <SiteFooter />
    </>
  );
}
