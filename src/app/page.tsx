import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HomeHero } from "@/components/sections/home-hero";
import { Manifesto } from "@/components/sections/manifesto";
import { SelectedWork } from "@/components/sections/selected-work";
import { Capabilities } from "@/components/sections/capabilities";
import { Process } from "@/components/sections/process";
import { MediaBand } from "@/components/sections/media-band";
import { Testimonials } from "@/components/sections/testimonials";
import { JournalTeaser } from "@/components/sections/journal-teaser";
import { StudioTeaser } from "@/components/sections/studio-teaser";
import {
  getFeaturedProjects,
  getPageContent,
  getRecentJournalPosts,
  getTestimonials,
} from "@/data/content";

/**
 * Home - the complete exported homepage composition (blueprint 12 sec 7.2), in
 * the exported section order. Some sections render development-fixture content
 * (Selected Work, Testimonials, Journal - see src/data/dev-fixtures.ts), which
 * Sprint 3 replaces with Sanity queries without changing these components.
 */
export default async function HomePage() {
  const [hero, projects, testimonials, posts] = await Promise.all([
    getPageContent("homePage"),
    getFeaturedProjects(),
    getTestimonials(),
    getRecentJournalPosts(3),
  ]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HomeHero content={hero} />
        <Manifesto />
        <SelectedWork projects={projects} />
        <Capabilities />
        <Process />
        <MediaBand />
        {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
        <JournalTeaser posts={posts} />
        <StudioTeaser />
      </main>
      <SiteFooter />
    </>
  );
}
