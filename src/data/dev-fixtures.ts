/**
 * ============================================================================
 * DEVELOPMENT FIXTURE - NOT PRODUCTION-APPROVED CONTENT
 * ============================================================================
 *
 * Single, clearly-named home for the Claude Design export's MOCK content
 * (projects, testimonials, journal posts) used to render the exported pages
 * during development. None of the names, quotes, companies, or posts below are
 * real or approved; they must NOT ship to production (blueprint 10 Decision 005,
 * blueprint 15 sec 9 - MUST NOT publish fictional case studies, testimonials, or
 * team members).
 *
 * Shapes are view models aligned to the planned Sanity schema (blueprint 15):
 * `project` (sec 4.1), `testimonial` (sec 4.4), `journalPost` (sec 4.3). Sprint 3
 * replaces these arrays with typed GROQ queries + mappers that return the same
 * view-model shape, so the presentation components do not change.
 *
 * Non-ASCII characters use \u escapes so the source file stays plain ASCII while
 * rendering correctly.
 * ============================================================================
 */

/** Maps from Sanity `project` (blueprint 15 sec 4.1). */
export interface ProjectFixture {
  /** project._id */
  id: string;
  /** project.slug.current -> /work/{slug} once detail routes exist (blueprint 15 sec 6) */
  slug: string;
  /** Accessible single-string title (screen readers, aria, Work index). */
  title: string;
  /** Authored two-line display groups for the home Selected Work cards. */
  titleLines: string[];
  /** Derived from project.services[] titles, joined for display. */
  category: string;
  /** project.year */
  year: string;
  /** project.summary (80-180 chars in production). */
  summary: string;
  /** Exported media ratio for the Work index (blueprint 12 sec 7.3). */
  aspect: "wide" | "tall";
  /** project.featured - drives the homepage Selected Work subset. */
  featured: boolean;
  /** project.heroImage.alt - the image asset comes from Sanity later. */
  imageAlt: string;
}

/** Maps from Sanity `testimonial` (blueprint 15 sec 4.4). */
export interface TestimonialFixture {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  /** Only consent === "approved" testimonials are ever returned publicly. */
  consent: "approved";
}

/** Maps from Sanity `journalPost` (blueprint 15 sec 4.3). */
export interface JournalPostFixture {
  id: string;
  slug: string;
  category: string;
  title: string;
  format: string;
  readingTimeMinutes: number;
  imageAlt: string;
}

/** Prototype projects. The Work index shows all; the homepage shows featured. */
export const projects: ProjectFixture[] = [
  {
    id: "fixture-project-1",
    slug: "nordstrom-and-co",
    title: "Nordstr\u00f6m & Co.",
    titleLines: ["Nordstr\u00f6m", "& Co."],
    category: "Branding \u00b7 Website",
    year: "2026",
    summary: "A heritage furniture maker, reintroduced to a new generation.",
    aspect: "wide",
    featured: true,
    imageAlt: "",
  },
  {
    id: "fixture-project-2",
    slug: "atelier-nine",
    title: "Atelier Nine",
    titleLines: ["Atelier", "Nine"],
    category: "Automation \u00b7 Systems",
    year: "2025",
    summary: "Quiet operational tooling for a growing design practice.",
    aspect: "tall",
    featured: true,
    imageAlt: "",
  },
  {
    id: "fixture-project-3",
    slug: "form-and-field",
    title: "Form & Field",
    titleLines: ["Form", "& Field"],
    category: "Marketing \u00b7 Content",
    year: "2025",
    summary: "An editorial content engine for a landscape studio.",
    aspect: "tall",
    featured: true,
    imageAlt: "",
  },
  {
    id: "fixture-project-4",
    slug: "kinhouse",
    title: "Kinhouse",
    titleLines: ["Kinhouse"],
    category: "Branding \u00b7 Packaging",
    year: "2024",
    summary: "Warm, tactile identity for a small-batch homeware label.",
    aspect: "wide",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-project-5",
    slug: "meridian",
    title: "Meridian",
    titleLines: ["Meridian"],
    category: "Website \u00b7 Automation",
    year: "2024",
    summary: "A considered digital home for an architecture firm.",
    aspect: "tall",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-project-6",
    slug: "ore-coffee",
    title: "\u00d6re Coffee",
    titleLines: ["\u00d6re", "Coffee"],
    category: "Branding \u00b7 Marketing",
    year: "2023",
    summary: "Scandinavian calm for a specialty roaster.",
    aspect: "tall",
    featured: false,
    imageAlt: "",
  },
];

/** Homepage Selected Work subset (max 3 featured - blueprint 15 sec 7). */
export const featuredProjects: ProjectFixture[] = projects.filter((project) => project.featured);

/** Prototype testimonials (consent-gated in production - blueprint 15 Decision 003). */
export const testimonials: TestimonialFixture[] = [
  {
    id: "fixture-testimonial-1",
    quote: "They didn't build us a website. They built us a partner.",
    authorName: "Elin Nordstr\u00f6m",
    authorRole: "Founder",
    company: "Nordstr\u00f6m & Co.",
    consent: "approved",
  },
  {
    id: "fixture-testimonial-2",
    quote: "Calm, exact, and quietly ambitious. The work still feels new two years on.",
    authorName: "Johan Sandberg",
    authorRole: "CEO",
    company: "Atelier Nine",
    consent: "approved",
  },
];

/** Prototype journal posts (max 3 on the homepage - blueprint 15 sec 7). */
export const journalPosts: JournalPostFixture[] = [
  {
    id: "fixture-post-1",
    slug: "on-restraint-as-a-design-strategy",
    category: "Journal",
    title: "On restraint as a design strategy",
    format: "Essay",
    readingTimeMinutes: 6,
    imageAlt: "",
  },
  {
    id: "fixture-post-2",
    slug: "why-we-stay-the-case-for-long-term-partners",
    category: "Studio",
    title: "Why we stay: the case for long-term partners",
    format: "Note",
    readingTimeMinutes: 4,
    imageAlt: "",
  },
  {
    id: "fixture-post-3",
    slug: "type-as-architecture",
    category: "Craft",
    title: "Type as architecture",
    format: "Essay",
    readingTimeMinutes: 5,
    imageAlt: "",
  },
];
