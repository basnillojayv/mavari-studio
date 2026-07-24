/**
 * ============================================================================
 * DEVELOPMENT FIXTURE - NOT PRODUCTION-APPROVED CONTENT
 * ============================================================================
 *
 * This module is the single, clearly-named home for the Claude Design export's
 * MOCK content (projects, testimonials, journal posts). It exists only so the
 * exported Home compositions can render during development. None of the names,
 * quotes, companies, or posts below are real or approved; they must NOT ship to
 * production (blueprint 10 Decision 005, blueprint 15 sec 9 - MUST NOT publish
 * fictional case studies, testimonials, or team members).
 *
 * The exported project/testimonial names ("Nordstrom & Co.", "Atelier Nine",
 * "Elin Nordstrom", etc.) are prototype fixtures, not clients of the studio.
 *
 * Shapes are view models aligned to the planned Sanity schema (blueprint 15):
 * `project` (sec 4.1), `testimonial` (sec 4.4), `journalPost` (sec 4.3). In
 * Sprint 3 these arrays are replaced by typed GROQ queries + mappers that return
 * the same view-model shape, so the presentation components below do not change.
 *
 * Non-ASCII characters use \u escapes so the source file stays plain ASCII
 * while rendering correctly: \u00f6 renders as an o with diaeresis and
 * \u00b7 as a middle dot.
 * ============================================================================
 */

/** Home "Selected Work" card. Maps from Sanity `project` (blueprint 15 sec 4.1). */
export interface HomeProject {
  /** project._id */
  id: string;
  /** project.slug.current -> /work/{slug} once detail routes exist (blueprint 15 sec 6) */
  slug: string;
  /** Authored display line groups for the two-line title. */
  titleLines: string[];
  /** Accessible label for the title as a single string (screen readers, aria). */
  title: string;
  /** Derived from project.services[] titles, joined for display. */
  category: string;
  /** project.year */
  year: string;
  /** project.heroImage.alt - the image asset itself comes from Sanity later. */
  imageAlt: string;
}

/** Home testimonial. Maps from Sanity `testimonial` (blueprint 15 sec 4.4). */
export interface HomeTestimonial {
  /** testimonial._id */
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  /** Only consent === "approved" testimonials are ever returned publicly. */
  consent: "approved";
}

/** Home journal teaser card. Maps from Sanity `journalPost` (blueprint 15 sec 4.3). */
export interface HomeJournalPost {
  /** journalPost._id */
  id: string;
  /** journalPost.slug.current -> /journal/{slug} once detail routes exist. */
  slug: string;
  /** Display category, derived from journalPost.categories[]. */
  category: string;
  title: string;
  /** Display format label (e.g. "Essay", "Note"). */
  format: string;
  /** Computed reading time (blueprint 15 sec 4.3 - computed at query/build). */
  readingTimeMinutes: number;
  imageAlt: string;
}

/** Prototype projects (max 3 featured on the homepage - blueprint 15 sec 7). */
export const homeProjects: HomeProject[] = [
  {
    id: "fixture-project-1",
    slug: "nordstrom-and-co",
    titleLines: ["Nordstr\u00f6m", "& Co."],
    title: "Nordstr\u00f6m & Co.",
    category: "Branding \u00b7 Website",
    year: "2026",
    imageAlt: "",
  },
  {
    id: "fixture-project-2",
    slug: "atelier-nine",
    titleLines: ["Atelier", "Nine"],
    title: "Atelier Nine",
    category: "Automation",
    year: "2025",
    imageAlt: "",
  },
  {
    id: "fixture-project-3",
    slug: "form-and-field",
    titleLines: ["Form", "& Field"],
    title: "Form & Field",
    category: "Marketing",
    year: "2025",
    imageAlt: "",
  },
];

/** Prototype testimonials (consent-gated in production - blueprint 15 Decision 003). */
export const homeTestimonials: HomeTestimonial[] = [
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
export const homeJournalPosts: HomeJournalPost[] = [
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
