import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesList } from "@/components/sections/services-list";
import { EngagementBand } from "@/components/sections/engagement-band";
import { getEngagementModels, getServices } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Brand identity, websites, creative marketing and automation, held by one studio.",
};

/**
 * Services - the exported Services page (blueprint 12 sec 7.5): page hero, the
 * approved nine-service rows, and an inverse engagement-card band.
 */
export default async function ServicesPage() {
  const [services, models] = await Promise.all([getServices(), getEngagementModels()]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHero
          eyebrow="Services"
          title={
            <>
              What we do,
              <br />
              <span className="text-slate italic">and how we help.</span>
            </>
          }
          lead={
            <>
              Every discipline your brand needs, held by one team. We can lead a single piece of
              work &mdash; or become the creative partner behind everything you make.
            </>
          }
        />
        <ServicesList services={services} />
        <EngagementBand models={models} />
      </main>
      <SiteFooter />
    </>
  );
}
