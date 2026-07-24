/**
 * Primary navigation (blueprint 07 information architecture; exported header +
 * footer). Destinations are canonical; the /work, /studio, /journal and
 * /contact routes are tracked as pre-deployment blockers in KNOWN_ISSUES.md
 * until built. In production this comes from the Sanity `navigation` singleton
 * (blueprint 15 sec 5.2).
 */
export type NavItem = { label: string; href: string };

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];
