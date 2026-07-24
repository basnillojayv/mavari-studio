import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero, PageHeroLines } from "@/components/sections/page-hero";
import { ServicesList } from "@/components/sections/services-list";
import { EngagementBand } from "@/components/sections/engagement-band";
import { getEngagementModels, getPageContent, getServices } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Brand identity, websites, creative marketing and automation, held by one studio.",
};

/**
 * Services - the exported Services page (blueprint 12 sec 7.5): page hero, the
 * approved nine-service rows, and an inverse engagement-card band.
 */
export default async function ServicesPage() {
  const [hero, services, models] = await Promise.all([
    getPageContent("servicesPage"),
    getServices(),
    getEngagementModels(),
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
        <ServicesList services={services} />
        <EngagementBand models={models} />
      </main>
      <SiteFooter />
    </>
  );
}
