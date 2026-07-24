/**
 * ============================================================================
 * DEVELOPMENT FIXTURES + APPROVED CONTENT (single data module)
 * ============================================================================
 *
 * The one place mock and interim content lives, shaped to the planned Sanity
 * response models (blueprint 15) so Sprint 3 swaps GROQ queries in behind the
 * access layer (src/data/content.ts) without changing any component.
 *
 * Two kinds of content live here, clearly labelled:
 *  - APPROVED: services, engagement models, founders, studio story/values.
 *    Real, on-brand content adapted to MAVARI's editorial tone. Not fabricated.
 *  - MOCK (prototype, NOT production-approved): projects, testimonials, journal
 *    entries taken from the Claude Design export. These must be replaced by
 *    verified content (Sanity / founder-portfolio migration) before launch
 *    (blueprint 10 Decision 005, blueprint 15 sec 9).
 *
 * Non-ASCII characters use \u escapes so the source stays plain ASCII.
 * ============================================================================
 */

/* ------------------------------------------------------------------ projects */

/** Maps from Sanity `project` (blueprint 15 sec 4.1). MOCK until migration. */
export interface ProjectFixture {
  id: string;
  slug: string;
  title: string;
  titleLines: string[];
  category: string;
  year: string;
  summary: string;
  aspect: "wide" | "tall";
  featured: boolean;
  imageSrc: string;
  imageAlt: string;
  /** Optional attribution (blueprint project model extension). */
  leadCreative?: "jayvee" | "pamela" | "collaboration";
}

export const projects: ProjectFixture[] = [
  {
    id: "fixture-project-1",
    slug: "harbor-institute",
    title: "Harbor Institute",
    titleLines: ["Harbor", "Institute"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary: "Website design work presented in Jayvee's founder portfolio.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/harbor-institute.jpg",
    imageAlt: "Harbor Institute website design presented across desktop layouts",
    leadCreative: "jayvee",
  },
  {
    id: "fixture-project-2",
    slug: "people-for-housing",
    title: "People for Housing",
    titleLines: ["People for", "Housing"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary: "Website design work presented in Jayvee's founder portfolio.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/people-for-housing.jpg",
    imageAlt: "People for Housing website design presented across desktop layouts",
    leadCreative: "jayvee",
  },
  {
    id: "fixture-project-3",
    slug: "social-media-design-collection",
    title: "Social Media Design Collection",
    titleLines: ["Social Media", "Design Collection"],
    category: "Creative Marketing \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "Selected social media graphics for businesses and brands across food, beauty, wellness, and marketing.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/pamela/social-media-design.jpg",
    imageAlt: "A social media campaign design featuring food photography and editorial typography",
    leadCreative: "pamela",
  },
  {
    id: "fixture-project-4",
    slug: "happening-now-with-hammer",
    title: "Happening Now with Hammer",
    titleLines: ["Happening Now", "with Hammer"],
    category: "Website Design",
    year: "",
    summary: "Website design work presented in Jayvee's founder portfolio.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/happening-now-with-hammer.jpg",
    imageAlt: "Happening Now with Hammer website design presented across desktop layouts",
    leadCreative: "jayvee",
  },
];

/* -------------------------------------------------------------- testimonials */

/** Maps from Sanity `testimonial` (blueprint 15 sec 4.4). MOCK. */
export interface TestimonialFixture {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  consent: "approved";
}

/**
 * Empty until real, consent-approved testimonials exist. The exported fictional
 * quotes (Elin Nordstrom, Johan Sandberg) are removed - never publish fabricated
 * testimonials (blueprint 15 sec 9). The home page hides the section while empty.
 */
export const testimonials: TestimonialFixture[] = [];

/* ------------------------------------------------------------------- journal */

/** Maps from Sanity `journalPost` (blueprint 15 sec 4.3). MOCK metadata. */
export interface JournalPostFixture {
  id: string;
  slug: string;
  category: string;
  title: string;
  format: string;
  readingTimeMinutes: number;
  year: string;
  excerpt: string;
  featured: boolean;
  imageSrc?: string;
  imageAlt: string;
}

export const journalPosts: JournalPostFixture[] = [
  {
    id: "fixture-post-1",
    slug: "on-restraint-as-a-design-strategy",
    category: "Journal",
    title: "On restraint as a design strategy",
    format: "Essay",
    readingTimeMinutes: 6,
    year: "2026",
    excerpt: "Why doing less is the hardest, and most valuable, discipline a studio can practise.",
    featured: true,
    imageAlt: "",
  },
  {
    id: "fixture-post-2",
    slug: "why-we-stay-the-case-for-long-term-partners",
    category: "Studio",
    title: "Why we stay: the case for long-term partners",
    format: "Note",
    readingTimeMinutes: 4,
    year: "2026",
    excerpt: "A brand is tended, not delivered. A note on staying past the launch.",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-post-3",
    slug: "type-as-architecture",
    category: "Craft",
    title: "Type as architecture",
    format: "Essay",
    readingTimeMinutes: 5,
    year: "2025",
    excerpt: "How typography carries the structure, rhythm and weight of a brand.",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-post-4",
    slug: "designing-the-quiet-parts",
    category: "Process",
    title: "Designing the quiet parts",
    format: "Note",
    readingTimeMinutes: 3,
    year: "2025",
    excerpt: "The empty states, the transitions, the details no one is meant to notice.",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-post-5",
    slug: "a-palette-drawn-from-nature",
    category: "Colour",
    title: "A palette drawn from nature",
    format: "Essay",
    readingTimeMinutes: 4,
    year: "2025",
    excerpt: "Linen, navy, sand and olive - where the MAVARI palette comes from.",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-post-6",
    slug: "movement-you-feel-not-see",
    category: "Motion",
    title: "Movement you feel, not see",
    format: "Note",
    readingTimeMinutes: 3,
    year: "2024",
    excerpt: "Motion as a quiet servant of hierarchy, never a decoration.",
    featured: false,
    imageAlt: "",
  },
  {
    id: "fixture-post-7",
    slug: "notes-from-a-slow-year",
    category: "Studio",
    title: "Notes from a slow year",
    format: "Essay",
    readingTimeMinutes: 7,
    year: "2024",
    excerpt: "On working slowly, with a handful of clients, and why it compounds.",
    featured: false,
    imageAlt: "",
  },
];

/* ------------------------------------------- page copy (APPROVED) --------- */

export interface PageContent {
  eyebrow: string;
  heroLines: string[];
  lead?: string;
  responsePromise?: string;
  availability?: string;
}

export type PageContentKey =
  "homePage" | "workIndexPage" | "studioPage" | "servicesPage" | "journalIndexPage" | "contactPage";

/**
 * Approved route copy used until the matching Sanity singleton is populated.
 * The CMS changes words and selected references; the exported composition stays
 * fixed in code.
 */
export const pageContent: Record<PageContentKey, PageContent> = {
  homePage: {
    eyebrow: "Creative Studio",
    heroLines: ["A creative studio", "for the long term."],
    lead: "We help growing businesses build, market, and manage their digital presence — thoughtfully, and for years. Not a vendor. A partner.",
  },
  workIndexPage: {
    eyebrow: "Selected Work",
    heroLines: ["Work made", "to last."],
    lead: "A small, considered portfolio. We take on a handful of clients each year and stay with them — so the work compounds.",
  },
  studioPage: {
    eyebrow: "The Studio",
    heroLines: ["A small studio,", "quietly ambitious."],
  },
  servicesPage: {
    eyebrow: "Services",
    heroLines: ["What we do,", "and how we help."],
    lead: "Every discipline your brand needs, held by one team. We can lead a single piece of work — or become the creative partner behind everything you make.",
  },
  journalIndexPage: {
    eyebrow: "Journal",
    heroLines: ["Notes on craft", "and the long game."],
  },
  contactPage: {
    eyebrow: "Contact",
    heroLines: ["Let’s start", "a conversation."],
    lead: "We take on a handful of new partners each year. Tell us what you’re building — we reply to every enquiry within two working days.",
    responsePromise: "Within two working days",
    availability: "A handful of new partners each year",
  },
};

/* --------------------------------------------------- services (APPROVED) --- */

/**
 * Maps from Sanity `service` (blueprint 15 sec 4.2). APPROVED nine-service list
 * (blueprint 12 sec 7.5). Deliverables are descriptive scope, not claims.
 */
export interface ServiceContent {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  deliverables: string[];
  order: number;
  active: true;
}

export const services: ServiceContent[] = [
  {
    id: "service-website-design",
    slug: "website-design",
    title: "Website Design",
    shortDescription: "Considered, editorial websites designed to last a decade.",
    deliverables: ["Art direction", "Responsive layouts", "Design systems", "Prototypes"],
    order: 1,
    active: true,
  },
  {
    id: "service-web-development",
    slug: "web-development",
    title: "Web Development",
    shortDescription: "Fast, accessible builds on a modern, maintainable stack.",
    deliverables: ["Next.js builds", "CMS integration", "Performance & SEO", "Ongoing care"],
    order: 2,
    active: true,
  },
  {
    id: "service-brand-identity",
    slug: "brand-identity",
    title: "Brand Identity",
    shortDescription: "Identities built to last, with room to grow.",
    deliverables: ["Strategy & positioning", "Logo systems", "Guidelines", "Rollout"],
    order: 3,
    active: true,
  },
  {
    id: "service-creative-marketing",
    slug: "creative-marketing",
    title: "Creative Marketing",
    shortDescription: "Quiet, editorial campaigns that earn attention.",
    deliverables: ["Content & editorial", "Campaigns", "Email", "Landing pages"],
    order: 4,
    active: true,
  },
  {
    id: "service-social-media-management",
    slug: "social-media-management",
    title: "Social Media Management",
    shortDescription: "A consistent, on-brand presence, tended over time.",
    deliverables: ["Content planning", "Scheduling", "Community", "Reporting"],
    order: 5,
    active: true,
  },
  {
    id: "service-instagram-management",
    slug: "instagram-management",
    title: "Instagram Management",
    shortDescription: "A considered Instagram presence, handled end to end.",
    deliverables: ["Grid design", "Reels & stories", "Captions", "Growth care"],
    order: 6,
    active: true,
  },
  {
    id: "service-canva-graphic-design",
    slug: "canva-graphic-design",
    title: "Canva Graphic Design",
    shortDescription: "On-brand graphics and templates your team can reuse.",
    deliverables: ["Templates", "Social graphics", "Print collateral", "Brand kits"],
    order: 7,
    active: true,
  },
  {
    id: "service-gohighlevel-automation",
    slug: "gohighlevel-automation",
    title: "GoHighLevel Automation",
    shortDescription: "Smart systems that do the quiet, repetitive work.",
    deliverables: ["Workflow design", "Integrations", "Pipelines", "Maintenance"],
    order: 8,
    active: true,
  },
  {
    id: "service-sanity-cms",
    slug: "sanity-cms",
    title: "Sanity CMS",
    shortDescription: "Editable, structured content without the mess.",
    deliverables: ["Schema design", "Studio setup", "Query layer", "Editor training"],
    order: 9,
    active: true,
  },
];

/* ------------------------------------------- engagement models (APPROVED) -- */

export interface EngagementModel {
  id: string;
  title: string;
  description: string;
  items: string[];
  highlighted: boolean;
}

export const engagementModels: EngagementModel[] = [
  {
    id: "engagement-project",
    title: "Project",
    description: "For a defined piece of work.",
    items: ["Fixed scope & timeline", "One discipline", "Full handover", "30-day support"],
    highlighted: false,
  },
  {
    id: "engagement-partner",
    title: "Partner",
    description: "For the long term.",
    items: ["Rolling engagement", "All disciplines", "Priority studio time", "Quarterly planning"],
    highlighted: true,
  },
  {
    id: "engagement-advisory",
    title: "Advisory",
    description: "For teams who build in-house.",
    items: ["Monthly guidance", "Design reviews", "Systems & tokens", "On-call studio"],
    highlighted: false,
  },
];

/* --------------------------------------------------- founders (APPROVED) --- */

/**
 * Founder profiles (blueprint 15 sec 4.6 person/author). Roles and disciplines
 * are approved source material adapted to MAVARI's editorial tone; no
 * exaggeration. Portraits require approved founder photography (pending) - never
 * stock or AI-generated. Attribution keys match the project `leadCreative` field.
 */
export interface FounderProfile {
  id: string;
  attributionKey: "jayvee" | "pamela";
  name: string;
  role: string;
  disciplines: string[];
  bio: string;
  portraitSrc: string;
  portraitAlt: string;
}

export const founders: FounderProfile[] = [
  {
    id: "founder-jayvee",
    attributionKey: "jayvee",
    name: "Jayvee Basnillo",
    role: "Co-Founder & Creative Director",
    disciplines: [
      "Website Design",
      "UI/UX",
      "Frontend Development",
      "Brand Identity",
      "Sanity CMS",
    ],
    bio: "Jayvee leads design and build - brand identity, websites, and the systems that hold them together, from first sketch to a maintainable, accessible product.",
    portraitSrc: "/founders/jayvee-basnillo.png",
    portraitAlt: "Portrait of Jayvee Basnillo",
  },
  {
    id: "founder-pamela",
    attributionKey: "pamela",
    name: "Pamela Basnillo",
    role: "Co-Founder & Creative Marketing",
    disciplines: [
      "Creative Marketing",
      "Social Media Management",
      "Instagram Management",
      "Canva Graphic Design",
      "Content Planning",
    ],
    bio: "Pamela leads marketing and story - campaigns, social, and the everyday presence that keeps a brand alive and speaking clearly to the people it is for.",
    portraitSrc: "/founders/pamela-basnillo.jpg",
    portraitAlt: "Portrait of Pamela Basnillo",
  },
];

/* --------------------------------------------- studio story + values ------- */

/** Studio narrative (APPROVED editorial brand copy; no fabricated facts). */
export const studioStory = {
  eyebrow: "Our story",
  headingLines: [
    "MAVARI is one husband-and-wife",
    "studio, with two complementary",
    "hands on every brand.",
  ],
  faintLastLine: false,
  paragraphs: [
    "MAVARI is a boutique creative studio that helps growing businesses build, market, and manage their digital presence - and then stays to tend it. We are not a vendor delivering files, but a creative partner invested in the long arc of a brand.",
    "We work slowly and with care, with a handful of clients we believe in, in a way that looks inevitable - timeless rather than trendy, useful as well as beautiful. Our faith shapes how we work: with honesty, patience, and genuine care for the people we partner with.",
  ],
} as const;

/** Studio values (APPROVED editorial values from the export). */
export const studioValues: { title: string; description: string }[] = [
  { title: "Craft", description: "Every detail is visible, because it is." },
  { title: "Partnership", description: "We invest in relationships before projects." },
  { title: "Clarity", description: "We remove until only the essential remains." },
  { title: "Warmth", description: "Human, considered, and generous." },
  { title: "Longevity", description: "We design for years, not seasons." },
  { title: "Restraint", description: "We do less, but better." },
];
