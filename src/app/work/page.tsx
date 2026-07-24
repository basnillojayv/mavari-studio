import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero, PageHeroLines } from "@/components/sections/page-hero";
import { ProjectIndex } from "@/components/sections/project-index";
import { getPageContent, getProjects } from "@/data/content";

export const metadata: Metadata = {
  title: "Work",
  description: "A small, considered portfolio of long-term creative partnerships.",
};

/**
 * Work - the owner-approved Work page (blueprint 12 sec 7.3): page hero over a
 * responsive, filtered project tile index. Projects are verified founder-portfolio records;
 * attribution remains secondary and no pre-MAVARI organization is presented as
 * a MAVARI client (see docs/PORTFOLIO_MIGRATION.md).
 */
export default async function WorkPage() {
  const [hero, projects] = await Promise.all([getPageContent("workIndexPage"), getProjects()]);
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow={hero.eyebrow}
          titleClassName="text-[clamp(3rem,7vw,6.4rem)]"
          title={<PageHeroLines lines={hero.heroLines} />}
          lead={hero.lead}
        />
        <ProjectIndex projects={projects} />
      </main>
      <SiteFooter />
    </>
  );
}
