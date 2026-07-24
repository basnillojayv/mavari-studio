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
 *  - MIGRATED: projects audited from the founders' published portfolio sites.
 *    Their visuals and names are verified; founder/client/agency permissions
 *    still require final review before production publishing.
 *  - MOCK (prototype, NOT production-approved): journal entries taken from the
 *    Claude Design export. These must be replaced before launch (blueprint 10
 *    Decision 005, blueprint 15 sec 9).
 *
 * Non-ASCII characters use \u escapes so the source stays plain ASCII.
 * ============================================================================
 */

/* ------------------------------------------------------------------ projects */

/** Maps from Sanity `project` (blueprint 15 sec 4.1). */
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
  clientName?: string;
  projectUrl?: string;
  creditLine?: string;
  contribution?: string[];
  body?: ProjectBodyBlock[];
  gallery?: ProjectGalleryImage[];
}

export interface ProjectBodyBlock {
  _type: "block";
  _key: string;
  style: "normal" | "h2";
  markDefs: [];
  children: [
    {
      _type: "span";
      _key: string;
      text: string;
      marks: [];
    },
  ];
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  aspect?: "wide" | "tall" | "square";
}

function projectBlock(
  key: string,
  style: ProjectBodyBlock["style"],
  text: string,
): ProjectBodyBlock {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-span`, text, marks: [] }],
  };
}

export const projects: ProjectFixture[] = [
  {
    id: "fixture-project-1",
    slug: "harbor-institute",
    title: "Harbor Institute",
    titleLines: ["Harbor", "Institute"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "An education-focused website concept presented through a coordinated system of clear, structured desktop page layouts.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/harbor-institute.jpg",
    imageAlt: "Harbor Institute website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: ["Website design concept", "UI/UX direction", "Desktop page system"],
    body: [
      projectBlock("harbor-1", "h2", "A structured digital concept"),
      projectBlock(
        "harbor-2",
        "normal",
        "The founder portfolio presents Harbor Institute as a coordinated family of desktop pages. The work is led by clear content hierarchy, repeatable modules, and a restrained visual language suited to an education-focused organization.",
      ),
      projectBlock("harbor-3", "h2", "Designed as one system"),
      projectBlock(
        "harbor-4",
        "normal",
        "Rather than treating each screen as an isolated composition, the concept carries navigation, typography, image treatment, and section rhythm across the page set. That consistency is the central strength of the work shown.",
      ),
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/harbor-institute.jpg",
        alt: "Harbor Institute desktop website layouts arranged as a complete page system",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-2",
    slug: "people-for-housing",
    title: "People for Housing",
    titleLines: ["People for", "Housing"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A housing-focused website concept pairing direct public-service messaging with a structured, approachable interface.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/people-for-housing.jpg",
    imageAlt: "People for Housing website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: [
      "Website design concept",
      "Information hierarchy",
      "Responsive design direction",
    ],
    body: [
      projectBlock("housing-1", "h2", "Making public information easier to follow"),
      projectBlock(
        "housing-2",
        "normal",
        "People for Housing is presented as a civic-minded website concept with direct messaging, prominent action pathways, and an interface designed to make a complex public issue feel more approachable.",
      ),
      projectBlock("housing-3", "h2", "Clarity before decoration"),
      projectBlock(
        "housing-4",
        "normal",
        "The visible design work prioritizes readable sections, repeated content patterns, and a confident campaign voice. The result is a concept that communicates urgency without losing structure or usability.",
      ),
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/people-for-housing.jpg",
        alt: "People for Housing desktop website layouts showing campaign messaging and page structure",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-3",
    slug: "vietrise",
    title: "VietRISE",
    titleLines: ["VietRISE"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "A community-focused website production contribution supporting programs, campaigns, resources, events, and ways to act.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/vietrise.jpg",
    imageAlt: "VietRISE website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "VietRISE",
    projectUrl: "https://vietrise.org/",
    creditLine:
      "Founder portfolio contribution \u00b7 Lead creative: Jayvee \u00b7 Site managed by The Meraki Collective",
    contribution: [
      "Website production contribution",
      "WordPress and Elementor implementation",
      "Responsive page templates",
    ],
    body: [
      projectBlock("vietrise-1", "h2", "A digital home for public action"),
      projectBlock(
        "vietrise-2",
        "normal",
        "VietRISE organizes alongside working-class Vietnamese and immigrant communities in Orange County. Its website brings mission, programs, campaigns, events, resources, and participation pathways into one navigable public system.",
      ),
      projectBlock("vietrise-3", "h2", "Founder work, carried forward honestly"),
      projectBlock(
        "vietrise-4",
        "normal",
        "Jayvee's founder portfolio presents VietRISE as a website production project. MAVARI includes it as selected founder work, preserves the published site credit, and does not present the organization as a MAVARI client engagement.",
      ),
    ],
    gallery: [
      {
        src: "/projects/jayvee/websites/vietrise.jpg",
        alt: "VietRISE homepage with community imagery, programs, and calls to action",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-4",
    slug: "food-brand-social-refresh",
    title: "Food Brand Social Refresh",
    titleLines: ["Food Brand", "Social Refresh"],
    category: "Creative Marketing \u00b7 Social Media Management",
    year: "",
    summary:
      "An Instagram content refresh bringing a familiar food brand into a more cohesive direction aligned with its evolving business.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/pamela/food-brand-social-refresh-source.jpg",
    imageAlt: "A grid of coordinated food-brand Instagram graphics and promotional posts",
    leadCreative: "pamela",
    clientName: "Client name withheld",
    creditLine: "Selected founder work \u00b7 Lead creative: Pamela",
    contribution: ["Content direction", "Instagram visual system", "Canva graphic design"],
    body: [
      projectBlock("food-1", "h2", "Refreshing a familiar feed"),
      projectBlock(
        "food-2",
        "normal",
        "Pamela's source portfolio describes the work as a visual refresh for a well-loved brand moving in a new business direction. The selected posts bring promotions, products, and seasonal messages into a more recognizable Instagram presence.",
      ),
      projectBlock("food-3", "h2", "A system, not isolated posts"),
      projectBlock(
        "food-4",
        "normal",
        "The strongest through-line is consistency: repeated type treatments, a controlled colour palette, food-led photography, and flexible templates that let different messages still feel like one brand.",
      ),
    ],
    gallery: [
      {
        src: "/projects/pamela/food-brand-social-refresh-source.jpg",
        alt: "Food-brand social refresh showing coordinated Instagram posts",
        aspect: "wide",
      },
      {
        src: "/projects/pamela/sg-social-campaign-collection-source.jpg",
        alt: "Additional social campaign graphics created for a Singapore-based client",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-5",
    slug: "be-a-blessing-brand-identity",
    title: "Be a Blessing",
    titleLines: ["Be a", "Blessing"],
    category: "Brand Identity \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "A calm identity concept built around a leaf-and-bird mark, an earthy olive palette, and a restrained editorial mood board.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/pamela/be-a-blessing-brand-identity.jpg",
    imageAlt:
      "Be a Blessing brand identity board with logo, colour palette, typography, and mood board",
    leadCreative: "pamela",
    creditLine: "Selected founder work \u00b7 Lead creative: Pamela",
    contribution: ["Logo direction", "Colour palette", "Typography selection", "Mood board"],
    body: [
      projectBlock("blessing-1", "h2", "An identity built around calm growth"),
      projectBlock(
        "blessing-2",
        "normal",
        "The Be a Blessing concept combines a simple bird-and-leaf symbol with quiet typography and an olive-led palette. The visual direction is warm and reflective without becoming ornate.",
      ),
      projectBlock("blessing-3", "h2", "From mark to atmosphere"),
      projectBlock(
        "blessing-4",
        "normal",
        "The accompanying mood board extends the identity beyond the logo through natural textures, soft neutrals, deep greens, and editorial imagery. Together, the elements establish a coherent starting point for future brand applications.",
      ),
    ],
    gallery: [
      {
        src: "/projects/pamela/be-a-blessing-brand-identity.jpg",
        alt: "Be a Blessing logo applications, palette, typography, and visual mood board",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-6",
    slug: "occcopico",
    title: "OCCCOPICO",
    titleLines: ["OCCCOPICO"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A multi-page website design concept presented in Jayvee's founder portfolio and migrated with its original visual evidence.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/web-concepts/occcopico.jpg",
    imageAlt: "OCCCOPICO website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-7",
    slug: "sierra-lobo",
    title: "Sierra Lobo",
    titleLines: ["Sierra Lobo"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A multi-page website design concept presented in Jayvee's founder portfolio and migrated with its original visual evidence.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/web-concepts/sierra-lobo.jpg",
    imageAlt: "Sierra Lobo website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-8",
    slug: "lenahan-law",
    title: "Lenahan Law",
    titleLines: ["Lenahan", "Law"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A legal-sector website design concept presented in Jayvee's founder portfolio and preserved as selected founder work.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/web-concepts/lenahan-law.jpg",
    imageAlt: "Lenahan Law website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-9",
    slug: "regent",
    title: "Regent",
    titleLines: ["Regent"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A multi-page website design concept presented in Jayvee's founder portfolio and migrated with its original visual evidence.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/web-concepts/regent.jpg",
    imageAlt: "Regent website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-10",
    slug: "happening-now-with-hammer",
    title: "Happening Now with Hammer",
    titleLines: ["Happening Now", "with Hammer"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A media-focused website design concept presented in Jayvee's founder portfolio and preserved as selected founder work.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/web-concepts/happening-now-with-hammer.jpg",
    imageAlt: "Happening Now with Hammer website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-11",
    slug: "oc-mecca",
    title: "OC MECCA",
    titleLines: ["OC MECCA"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "A website production contribution for a multi-ethnic community collaborative, organizing programs, services, and resources.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/oc-mecca.jpg",
    imageAlt: "OC MECCA website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "OC MECCA",
    projectUrl: "https://ocmecca.org/",
    creditLine:
      "Founder portfolio contribution \u00b7 Lead creative: Jayvee \u00b7 Published site credits Excelsior Creative",
  },
  {
    id: "fixture-project-12",
    slug: "asian-american-museum-great-park",
    title: "Asian American Museum at Great Park",
    titleLines: ["Asian American Museum", "at Great Park"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "A museum website production contribution presenting vision, cultural pillars, events, media, and donation pathways.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/aa-museum-gp.jpg",
    imageAlt: "Asian American Museum at Great Park website homepage in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Asian American Museum at Great Park",
    projectUrl: "https://aamuseumgp.org/",
    creditLine:
      "Founder portfolio contribution \u00b7 Lead creative: Jayvee \u00b7 Published site credits Excelsior Creative",
  },
  {
    id: "fixture-project-13",
    slug: "strata-expanse",
    title: "Strata Expanse",
    titleLines: ["Strata", "Expanse"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Corporate website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/strata-expanse.jpg",
    imageAlt: "Strata Expanse website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Strata Expanse",
    projectUrl: "https://strataexpanse.com/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-14",
    slug: "anaheim-community-foundation",
    title: "Anaheim Community Foundation",
    titleLines: ["Anaheim Community", "Foundation"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Foundation website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/anaheim-community-foundation.jpg",
    imageAlt: "Anaheim Community Foundation website homepage in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Anaheim Community Foundation",
    projectUrl: "https://anaheimcf.org/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-15",
    slug: "devoted-to-design-foundation",
    title: "Devoted to Design Foundation",
    titleLines: ["Devoted to Design", "Foundation"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Foundation website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/devoted-to-design-foundation.jpg",
    imageAlt: "Devoted to Design Foundation website homepage in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Devoted to Design Foundation",
    projectUrl: "https://devotedtodesignfoundation.org/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-16",
    slug: "oc-fellows",
    title: "OC Fellows",
    titleLines: ["OC Fellows"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Nonprofit website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/oc-fellows.jpg",
    imageAlt: "OC Fellows website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "OC Fellows",
    projectUrl: "https://ocfellows.org/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-17",
    slug: "terrorism-law",
    title: "Terrorism Law",
    titleLines: ["Terrorism", "Law"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Legal-sector website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/terrorism-law.jpg",
    imageAlt: "Terrorism Law website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Terrorism Law",
    projectUrl: "https://terrorismlaw.com/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-18",
    slug: "susan-choi-law",
    title: "Susan Choi Law",
    titleLines: ["Susan Choi", "Law"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Legal-sector website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/susan-choi-law.jpg",
    imageAlt: "Susan Choi Law website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "Susan Choi Law",
    projectUrl: "https://susanchoi.law/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-19",
    slug: "mkc-law",
    title: "MKC Law",
    titleLines: ["MKC Law"],
    category: "Website Design \u00b7 Web Development",
    year: "",
    summary:
      "Legal-sector website production work presented in Jayvee's founder portfolio and migrated with the original site capture.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/websites/mkc-law.jpg",
    imageAlt: "MKC Law website homepage shown in a desktop browser capture",
    leadCreative: "jayvee",
    clientName: "MKC Law",
    projectUrl: "https://mkc-law.com/",
    creditLine: "Founder portfolio contribution \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-20",
    slug: "kaur-migration-social-campaigns",
    title: "Kaur Migration Social Campaigns",
    titleLines: ["Kaur Migration", "Social Campaigns"],
    category: "Creative Marketing \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "A coordinated collection of migration-services social graphics presented in Jayvee's founder portfolio across five campaign designs.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/social/kaur-migration-01.jpg",
    imageAlt: "Kaur Migration social media campaign design",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    gallery: [
      {
        src: "/projects/jayvee/social/kaur-migration-01.jpg",
        alt: "Kaur Migration social campaign design one",
        aspect: "wide",
      },
      {
        src: "/projects/jayvee/social/kaur-migration-02.jpg",
        alt: "Kaur Migration social campaign design two",
        aspect: "wide",
      },
      {
        src: "/projects/jayvee/social/kaur-migration-03.jpg",
        alt: "Kaur Migration social campaign design three",
        aspect: "wide",
      },
      {
        src: "/projects/jayvee/social/kaur-migration-04.jpg",
        alt: "Kaur Migration social campaign design four",
        aspect: "wide",
      },
      {
        src: "/projects/jayvee/social/kaur-migration-05.jpg",
        alt: "Kaur Migration social campaign design five",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-21",
    slug: "community-education-australia-social-design",
    title: "Community Education Australia",
    titleLines: ["Community Education", "Australia"],
    category: "Creative Marketing \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "A social campaign design for an education organization, migrated from Jayvee's founder portfolio with its original visual evidence.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/social/community-education-australia.jpg",
    imageAlt: "Community Education Australia social media campaign design",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-22",
    slug: "elite-training-institute-social-design",
    title: "Elite Training Institute",
    titleLines: ["Elite Training", "Institute"],
    category: "Creative Marketing \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "A social campaign design for a training organization, migrated from Jayvee's founder portfolio with its original visual evidence.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/jayvee/social/elite-training-institute.jpg",
    imageAlt: "Elite Training Institute social media campaign design",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
  },
  {
    id: "fixture-project-23",
    slug: "sg-social-campaign-collection",
    title: "Singapore Social Campaign Collection",
    titleLines: ["Singapore Social", "Campaign Collection"],
    category: "Social Media Management \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "A varied set of campaign graphics for a Singapore-based client, spanning recognition posts, events, education, and promotions.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/pamela/sg-social-campaign-collection-source.jpg",
    imageAlt: "A collection of social campaign graphics created for a Singapore-based client",
    leadCreative: "pamela",
    clientName: "Client name withheld",
    creditLine: "Selected founder work \u00b7 Lead creative: Pamela",
  },
  {
    id: "fixture-project-24",
    slug: "post-ads-collection",
    title: "Post Ads Collection",
    titleLines: ["Post Ads", "Collection"],
    category: "Creative Marketing \u00b7 Canva Graphic Design",
    year: "",
    summary:
      "Selected promotional graphics across wellness, beauty, coaching, real estate, food, retail, and personal-brand categories.",
    aspect: "wide",
    featured: false,
    imageSrc: "/projects/pamela/post-ads-collection-source.jpg",
    imageAlt: "A collection of promotional social graphics across several industries",
    leadCreative: "pamela",
    creditLine: "Selected founder work \u00b7 Lead creative: Pamela",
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
  instagramUrl?: string;
  instagramHandle?: string;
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
    instagramUrl: "https://www.instagram.com/jaiivii/",
    instagramHandle: "@jaiivii",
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
    instagramUrl: "https://www.instagram.com/pamsiepixie3o/",
    instagramHandle: "@pamsiepixie3o",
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
