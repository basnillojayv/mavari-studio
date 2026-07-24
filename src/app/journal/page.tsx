import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/sections/page-hero";
import { JournalFeature } from "@/components/sections/journal-feature";
import { JournalGrid } from "@/components/sections/journal-grid";
import { getFeaturedJournalPost, getJournalPosts } from "@/data/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on craft, restraint and building brands for the long term.",
};

/**
 * Journal - the exported Journal page (blueprint 12 sec 7.6): page hero, a large
 * feature split, then a responsive grid. Content is development-fixture metadata
 * (see src/data/dev-fixtures.ts); article bodies are authored in the CMS.
 */
export default async function JournalPage() {
  const [feature, allPosts] = await Promise.all([getFeaturedJournalPost(), getJournalPosts()]);
  const rest = allPosts.filter((post) => !post.featured);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow="Journal"
          title={
            <>
              Notes on craft
              <br />
              <span className="text-slate italic">and the long game.</span>
            </>
          }
        />
        {feature && <JournalFeature post={feature} />}
        <JournalGrid posts={rest} />
      </main>
      <SiteFooter />
    </>
  );
}
