import type { MetadataRoute } from "next";

import { publicEnvironment } from "@/lib/env";
import { USING_DEV_FIXTURES } from "@/data/content";

/**
 * Robots (blueprint 20 sec 8, blueprint 25). Allow crawling of public routes;
 * disallow API handlers and the dev-only specimen route.
 */
export default function robots(): MetadataRoute.Robots {
  const base = publicEnvironment.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/specimen", ...(USING_DEV_FIXTURES ? ["/journal"] : [])],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
