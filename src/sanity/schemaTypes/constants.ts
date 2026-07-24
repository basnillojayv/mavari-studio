/** Approved service scope (blueprint 15 sec 4.2, blueprint 39 sec 3). */
export const APPROVED_SERVICE_TITLES = [
  "Website Design",
  "Web Development",
  "Brand Identity",
  "Creative Marketing",
  "Social Media Management",
  "Instagram Management",
  "Canva Graphic Design",
  "GoHighLevel Automation",
  "Sanity CMS",
] as const;

/** Explicitly excluded from MAVARI services (blueprint 39 sec 3, blueprint 15 sec 4.2). */
export const REMOVED_SERVICE_TITLES = ["Photography", "Videography", "Travel"] as const;

/** Optional project lead-creative attribution (public labels). */
export const LEAD_CREATIVE_OPTIONS = [
  { title: "Jayvee", value: "jayvee" },
  { title: "Pamela", value: "pamela" },
  { title: "Collaboration", value: "collaboration" },
] as const;
