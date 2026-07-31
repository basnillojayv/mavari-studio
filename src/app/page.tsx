import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HomeHero } from "@/components/sections/home-hero";
import { About } from "@/components/sections/about";
import { SelectedWork } from "@/components/sections/selected-work";
import { Capabilities } from "@/components/sections/capabilities";
import { Process } from "@/components/sections/process";
import { MediaBand } from "@/components/sections/media-band";
import { Testimonials } from "@/components/sections/testimonials";
import { StudioTeaser } from "@/components/sections/studio-teaser";
import {
  getFeaturedProjects,
  getPageContent,
  getStudioContent,
  getTestimonials,
} from "@/data/content";

/**
 * Home - the complete exported homepage composition (blueprint 12 sec 7.2), in
 * the exported section order. Some sections render development-fixture content
 * (Selected Case Studies, Testimonials, Journal - see src/data/dev-fixtures.ts), which
 * Sprint 3 replaces with Sanity queries without changing these components.
 */
export default async function HomePage() {
  const [hero, projects, testimonials, studio] = await Promise.all([
    getPageContent("homePage"),
    getFeaturedProjects(),
    getTestimonials(),
    getStudioContent(),
  ]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HomeHero content={hero} />
        <About story={studio.story} values={studio.values} />
        <SelectedWork projects={projects} />
        <Capabilities />
        <Process />
        <MediaBand />
        {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
        <StudioTeaser />
      </main>
      <SiteFooter />
    </>
  );
}
