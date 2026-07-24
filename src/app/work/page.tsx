import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectIndex } from "@/components/sections/project-index";
import { getProjects } from "@/data/content";

export const metadata: Metadata = {
  title: "Work",
  description: "A small, considered portfolio of long-term creative partnerships.",
};

/**
 * Work - the exported Work page (blueprint 12 sec 7.3): page hero over an
 * alternating project index. Projects are development fixtures, not real
 * clients (see src/data/dev-fixtures.ts).
 */
export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow="Selected Work"
          titleClassName="text-[clamp(3rem,7vw,6.4rem)]"
          title={
            <>
              Work made
              <br />
              <span className="text-slate italic">to last.</span>
            </>
          }
          lead={
            <>
              A small, considered portfolio. We take on a handful of clients each year and stay with
              them &mdash; so the work compounds.
            </>
          }
        />
        <ProjectIndex projects={projects} />
      </main>
      <SiteFooter />
    </>
  );
}
