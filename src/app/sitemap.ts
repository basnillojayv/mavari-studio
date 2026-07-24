import type { MetadataRoute } from "next";

import { publicEnvironment } from "@/lib/env";
import { getJournalSlugs, getProjectSlugs } from "@/data/content";

/**
 * Dynamic sitemap (blueprint 20 sec 8, blueprint 25). Static marketing routes
 * plus project and journal detail routes. The dev-only /specimen route and API
 * handlers are excluded.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = publicEnvironment.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const lastModified = new Date();

  const staticPaths = ["", "/work", "/services", "/studio", "/journal", "/contact", "/privacy"];
  const [projectSlugs, journalSlugs] = await Promise.all([getProjectSlugs(), getJournalSlugs()]);

  return [
    ...staticPaths.map((path) => ({ url: `${base}${path}`, lastModified })),
    ...projectSlugs.map((slug) => ({ url: `${base}/work/${slug}`, lastModified })),
    ...journalSlugs.map((slug) => ({ url: `${base}/journal/${slug}`, lastModified })),
  ];
}
