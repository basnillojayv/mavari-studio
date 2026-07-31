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
  process?: ProjectProcessStep[];
  outcomes?: string[];
  gallery?: ProjectGalleryImage[];
}

export interface ProjectProcessStep {
  number: string;
  title: string;
  description: string;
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

function caseStudyBody(
  prefix: string,
  sections: readonly { heading: string; copy: string }[],
): ProjectBodyBlock[] {
  return sections.flatMap((section, index) => [
    projectBlock(`${prefix}-${index + 1}-heading`, "h2", section.heading),
    projectBlock(`${prefix}-${index + 1}-copy`, "normal", section.copy),
  ]);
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
    body: caseStudyBody("harbor", [
      {
        heading: "A structured digital concept",
        copy: "The founder portfolio presents Harbor Institute as a coordinated family of desktop pages. The work is led by clear content hierarchy, repeatable modules, and a restrained visual language suited to an education-focused organization.",
      },
      {
        heading: "The communication challenge",
        copy: "Education websites often need to serve several audiences at once while keeping programs, institutional information, and next steps easy to find. The visible concept answers that complexity with deliberate grouping and a calm reading rhythm rather than a dense directory of links.",
      },
      {
        heading: "Designed as one system",
        copy: "Navigation, typography, image treatment, and section spacing repeat across the page family. Treating those decisions as reusable rules gives the concept consistency while leaving enough flexibility for different kinds of content.",
      },
      {
        heading: "From hierarchy to interface",
        copy: "The page set moves from broad institutional messaging into clearer content modules and action paths. Large editorial headings establish orientation, supporting copy answers the next likely question, and repeated interface patterns reduce the amount a visitor must relearn from page to page.",
      },
      {
        heading: "What we carry forward",
        copy: "Harbor Institute demonstrates the value of designing the content model and the visual system together. It is a useful foundation for the way MAVARI approaches information-rich websites: clarify the story first, then build an interface that makes that story easier to use.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Frame",
        description: "Map the audiences, decisions, and content groups the website must support.",
      },
      {
        number: "02",
        title: "Structure",
        description:
          "Turn the content hierarchy into a page family with repeatable sections and clear pathways.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "Build the typography, image treatment, spacing, and components as one visual system.",
      },
      {
        number: "04",
        title: "Refine",
        description:
          "Review the complete page set for rhythm, consistency, and ease of navigation.",
      },
    ],
    outcomes: [
      "A coordinated multi-page interface",
      "Clearer information hierarchy",
      "Reusable patterns for future content",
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
    body: caseStudyBody("housing", [
      {
        heading: "Making public information easier to follow",
        copy: "People for Housing is presented as a civic-minded website concept with direct messaging, prominent action pathways, and an interface designed to make a complex public issue feel more approachable.",
      },
      {
        heading: "The communication challenge",
        copy: "Housing advocacy has to balance urgency, context, and practical participation. The concept needs to help a first-time visitor understand the issue quickly without reducing it to a slogan or burying the next action beneath long-form information.",
      },
      {
        heading: "Clarity before decoration",
        copy: "Readable sections, repeated content patterns, and a confident campaign voice do most of the work. Strong headings create a path through the page, while supporting modules give evidence and participation options room to breathe.",
      },
      {
        heading: "Designing the action pathway",
        copy: "Calls to learn, support, and participate are treated as part of the information architecture rather than decoration added at the end. This makes the interface feel purposeful and gives the campaign several ways to meet visitors at different levels of readiness.",
      },
      {
        heading: "A system built for public communication",
        copy: "The result is a visual direction that can hold changing campaign content without losing its voice. It reflects MAVARI's approach to mission-led work: communicate the stakes clearly, respect the audience's attention, and make the next step visible.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Listen",
        description:
          "Define the public question, intended audiences, and actions the campaign needs to support.",
      },
      {
        number: "02",
        title: "Prioritize",
        description:
          "Separate essential messages from supporting context and organize them into a clear journey.",
      },
      {
        number: "03",
        title: "Prototype",
        description:
          "Test page hierarchy, calls to action, and campaign modules before polishing the visual layer.",
      },
      {
        number: "04",
        title: "Systemize",
        description:
          "Create reusable patterns so new updates remain consistent and easy to publish.",
      },
    ],
    outcomes: [
      "Direct campaign messaging",
      "Visible participation pathways",
      "A flexible public-information system",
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
    featured: true,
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
    body: caseStudyBody("vietrise", [
      {
        heading: "A digital home for public action",
        copy: "VietRISE organizes alongside working-class Vietnamese and immigrant communities in Orange County. Its website brings mission, programs, campaigns, events, resources, and participation pathways into one navigable public system.",
      },
      {
        heading: "Serving information and momentum",
        copy: "A community organization website must explain the work, document what is happening now, and help people move from awareness to participation. The production challenge is keeping those layers connected while allowing staff to update timely content without rebuilding pages.",
      },
      {
        heading: "Reusable production patterns",
        copy: "The implementation uses repeatable page sections for programs, events, resources, and calls to action. That approach keeps the public experience coherent and gives the organization practical structures for publishing new work over time.",
      },
      {
        heading: "Responsive delivery",
        copy: "Page templates and content modules were translated into a responsive WordPress and Elementor build. The focus of the production contribution was preserving hierarchy across screen sizes while keeping the editing experience approachable for the team managing the site.",
      },
      {
        heading: "Founder work, carried forward honestly",
        copy: "Jayvee's founder portfolio presents VietRISE as a website production project. MAVARI includes it as selected founder work, preserves the published site credit, and does not present the organization as a MAVARI client engagement.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Audit",
        description:
          "Review the approved layouts, content types, and publishing needs before production begins.",
      },
      {
        number: "02",
        title: "Model",
        description:
          "Translate recurring content into reusable sections and manageable page templates.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Implement responsive layouts in WordPress and Elementor with consistent behavior.",
      },
      {
        number: "04",
        title: "Verify",
        description:
          "Check content flow, responsive states, links, and editor usability across the site.",
      },
    ],
    outcomes: [
      "Responsive page templates",
      "Reusable publishing sections",
      "A connected path from mission to participation",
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
    body: caseStudyBody("food", [
      {
        heading: "Refreshing a familiar feed",
        copy: "Pamela's source portfolio describes the work as a visual refresh for a well-loved brand moving in a new business direction. The selected posts bring promotions, products, and seasonal messages into a more recognizable Instagram presence.",
      },
      {
        heading: "The content challenge",
        copy: "Food content changes quickly, but the brand still needs to be identifiable from one post to the next. The refresh had to accommodate products, offers, announcements, and seasonal moments without allowing the feed to become a collection of unrelated graphics.",
      },
      {
        heading: "A system, not isolated posts",
        copy: "Repeated type treatments, a controlled colour palette, food-led photography, and flexible templates create the visual through-line. Each post can carry a different message while still belonging to the same recognizable family.",
      },
      {
        heading: "Planning for a living channel",
        copy: "The design direction considers how content appears in the grid as well as how an individual post performs on its own. A small set of layout modes creates variation, while consistent hierarchy helps offers and product messages remain immediately legible.",
      },
      {
        heading: "Creative marketing with continuity",
        copy: "The selected work demonstrates Pamela's strength in turning ongoing marketing needs into a manageable visual system. It is the same principle MAVARI brings to social retainers: plan the message, design for repetition, and protect recognition over time.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Review",
        description:
          "Audit the existing feed, recurring content needs, and visual cues audiences already recognize.",
      },
      {
        number: "02",
        title: "Plan",
        description:
          "Build content pillars and a practical posting rhythm around business priorities.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "Create a flexible Canva system with repeatable hierarchy, imagery, and brand treatments.",
      },
      {
        number: "04",
        title: "Evolve",
        description:
          "Review the grid as content is published and refine the system without losing continuity.",
      },
    ],
    outcomes: [
      "A more cohesive Instagram presence",
      "Flexible Canva templates",
      "Consistent hierarchy across campaign types",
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
    featured: true,
    imageSrc: "/projects/pamela/be-a-blessing-brand-identity.jpg",
    imageAlt:
      "Be a Blessing brand identity board with logo, colour palette, typography, and mood board",
    leadCreative: "pamela",
    creditLine: "Selected founder work \u00b7 Lead creative: Pamela",
    contribution: ["Logo direction", "Colour palette", "Typography selection", "Mood board"],
    body: caseStudyBody("blessing", [
      {
        heading: "An identity built around calm growth",
        copy: "The Be a Blessing concept combines a simple bird-and-leaf symbol with quiet typography and an olive-led palette. The visual direction is warm and reflective without becoming ornate.",
      },
      {
        heading: "Finding the right emotional register",
        copy: "The identity needed to feel hopeful and gentle while remaining clear enough to work beyond a single logo lockup. The concept avoids decorative excess and instead uses a small number of recognizable elements to create warmth.",
      },
      {
        heading: "From mark to atmosphere",
        copy: "Natural textures, soft neutrals, deep greens, and editorial imagery extend the identity into a broader visual world. The mood board establishes how the brand can feel across photography and communications, not only how the logo appears.",
      },
      {
        heading: "Building a practical foundation",
        copy: "The mark, palette, and typography are designed to work as a simple toolkit. Each element has a clear role, which makes the system easier to apply consistently as new touchpoints are introduced.",
      },
      {
        heading: "A restrained starting point",
        copy: "The concept demonstrates how a small identity system can hold a distinct point of view. MAVARI carries that discipline into brand work by defining the emotional direction first and then giving every visual choice a purpose.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Discover",
        description:
          "Clarify the brand's values, audience, tone, and the feeling it should leave behind.",
      },
      {
        number: "02",
        title: "Explore",
        description:
          "Develop visual territories through references, language, marks, and colour relationships.",
      },
      {
        number: "03",
        title: "Resolve",
        description:
          "Refine the strongest direction into a coherent logo, palette, typography, and image language.",
      },
      {
        number: "04",
        title: "Equip",
        description:
          "Organize the approved elements into a practical foundation for consistent future use.",
      },
    ],
    outcomes: [
      "A distinctive bird-and-leaf mark",
      "A restrained olive-led palette",
      "A coherent visual foundation",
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
      "A community-centered website concept translating faith, justice, programs, and measurable impact into a confident public narrative.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/occcopico.jpg",
    imageAlt: "OCCCOPICO website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: [
      "Website design concept",
      "Information architecture",
      "Program and impact storytelling",
    ],
    body: caseStudyBody("occcopico", [
      {
        heading: "Building belonging into the interface",
        copy: "The OCCCOPICO concept brings a community organization's faith-rooted mission, advocacy work, programs, and public impact into one connected website. The visual evidence shows a design centered on people rather than institutional language.",
      },
      {
        heading: "The communication challenge",
        copy: "The organization needs to explain who it serves, how change happens, and where a visitor can participate. Those stories carry different levels of detail, so the interface must provide immediate orientation while still making room for programs, statistics, and community voices.",
      },
      {
        heading: "A visual language of participation",
        copy: "Large documentary images establish community presence, while deep blue and warm orange create a clear hierarchy for messages and actions. Rounded image windows and program cards soften the institutional structure and keep the experience approachable.",
      },
      {
        heading: "Organizing impact without losing humanity",
        copy: "The page moves from mission to belonging, then into evidence and program pathways. Quantitative impact is presented alongside real community photography so the numbers support the story instead of replacing it.",
      },
      {
        heading: "A system ready for ongoing organizing",
        copy: "The concept demonstrates how one modular page system can support changing programs and campaigns. It reflects MAVARI's approach to community work: begin with the people, clarify the action, and design a structure that can keep growing.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Listen",
        description:
          "Identify the communities, messages, and participation paths the site must represent.",
      },
      {
        number: "02",
        title: "Map",
        description:
          "Connect mission, impact, programs, and calls to action into a clear public journey.",
      },
      {
        number: "03",
        title: "Humanize",
        description:
          "Pair documentary imagery and accessible language with a confident visual hierarchy.",
      },
      {
        number: "04",
        title: "Systemize",
        description:
          "Build repeatable modules that can support new programs, stories, and campaigns.",
      },
    ],
    outcomes: [
      "A people-first community narrative",
      "Clear program pathways",
      "Impact content connected to action",
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/occcopico.jpg",
        alt: "OCCCOPICO community website concept showing mission, programs, impact, and calls to action",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-7",
    slug: "sierra-lobo",
    title: "Sierra Lobo",
    titleLines: ["Sierra Lobo"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "An aerospace and defense website concept balancing technical authority, organizational history, capabilities, and industry insight.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/sierra-lobo.jpg",
    imageAlt: "Sierra Lobo website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: [
      "Website design concept",
      "Capability architecture",
      "Editorial technology narrative",
    ],
    body: caseStudyBody("sierra", [
      {
        heading: "Engineering authority without visual noise",
        copy: "The Sierra Lobo concept presents aerospace, defense, research, and engineering capabilities through a restrained interface that feels technically credible. Deep space imagery provides context while disciplined typography keeps the content precise.",
      },
      {
        heading: "The information challenge",
        copy: "A technical organization must communicate specialist capabilities to several audiences without turning the homepage into a specification sheet. The design needs to establish trust quickly, explain services clearly, and give the company's history and achievements appropriate weight.",
      },
      {
        heading: "A hierarchy built around capabilities",
        copy: "Testing, engineering services, and research are separated into strong entry points near the top of the experience. The concept then alternates dark immersive imagery with light evidence sections, creating a rhythm between vision, capability, and proof.",
      },
      {
        heading: "Making scale legible",
        copy: "A focused at-a-glance section turns organizational milestones into readable anchors. News and insights extend that credibility by showing the work as active and evolving rather than relying on a single heritage statement.",
      },
      {
        heading: "A precise editorial system",
        copy: "The result is a concept where technical content remains approachable without becoming generic. It shows how MAVARI uses contrast, pacing, and repeatable modules to help complex organizations explain what they do with confidence.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Decode",
        description:
          "Translate specialist services and audience needs into a clear communication hierarchy.",
      },
      {
        number: "02",
        title: "Architect",
        description:
          "Organize capabilities, history, proof points, and insights into distinct content systems.",
      },
      {
        number: "03",
        title: "Direct",
        description:
          "Create an image and typography language that feels advanced, credible, and restrained.",
      },
      {
        number: "04",
        title: "Stress-test",
        description:
          "Review dense technical content at page and component level for clarity and consistency.",
      },
    ],
    outcomes: [
      "Clear technical capability pathways",
      "A credible aerospace visual direction",
      "Balanced heritage and current insight",
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/sierra-lobo.jpg",
        alt: "Sierra Lobo aerospace website concept showing capabilities, history, and industry insights",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-8",
    slug: "lenahan-law",
    title: "Lenahan Law",
    titleLines: ["Lenahan", "Law"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A high-stakes legal website concept combining a personal firm story, practice-area clarity, attorney credibility, and direct consultation paths.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/lenahan-law.jpg",
    imageAlt: "Lenahan Law website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: [
      "Website design concept",
      "Legal-services information hierarchy",
      "Conversion and trust design",
    ],
    body: caseStudyBody("lenahan", [
      {
        heading: "Designing for an important decision",
        copy: "The Lenahan Law concept is built around a direct promise: serious cases deserve focused attention. The interface combines a personal founder presence with clear practice areas, team information, testimonials, and consultation pathways.",
      },
      {
        heading: "The trust challenge",
        copy: "A visitor may arrive while dealing with a difficult and unfamiliar situation. The website must communicate expertise without becoming cold, and it must make the next step obvious without turning every section into an aggressive sales message.",
      },
      {
        heading: "A measured visual tone",
        copy: "Dark navy, warm bronze, editorial serif typography, and portrait-led imagery create gravity. Video and long-form firm content add a more personal layer, giving visitors multiple ways to understand the people behind the practice.",
      },
      {
        heading: "Proof placed in context",
        copy: "Practice areas, attorney profiles, client voices, and case-result evidence appear as separate but connected systems. This keeps supporting proof scannable and prevents any one trust signal from carrying the full communication burden.",
      },
      {
        heading: "Clarity under pressure",
        copy: "The concept demonstrates how legal content can feel authoritative and human at the same time. MAVARI carries that principle into service websites by designing the emotional journey and the practical decision path together.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Understand",
        description:
          "Map the visitor's questions, emotional context, and the evidence needed to establish trust.",
      },
      {
        number: "02",
        title: "Prioritize",
        description:
          "Arrange practice areas, firm story, attorney profiles, proof, and contact pathways by urgency.",
      },
      {
        number: "03",
        title: "Compose",
        description:
          "Balance editorial authority with personal imagery and concise calls to action.",
      },
      {
        number: "04",
        title: "Verify",
        description:
          "Review every page for readability, trust signals, and an unambiguous next step.",
      },
    ],
    outcomes: [
      "A clearer consultation pathway",
      "Connected attorney and practice-area stories",
      "A credible, human legal presence",
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/lenahan-law.jpg",
        alt: "Lenahan Law website concept showing firm story, practice areas, team, and client proof",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-9",
    slug: "regent",
    title: "Regent",
    titleLines: ["Regent"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A property and association management website concept making a broad service offer feel organized, established, and easy to navigate.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/regent.jpg",
    imageAlt: "Regent website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: ["Website design concept", "Service architecture", "Lead-generation interface"],
    body: caseStudyBody("regent", [
      {
        heading: "Turning service breadth into clarity",
        copy: "The Regent concept organizes association management, financial services, escrow and transfer support, and emergency vendor coordination within one coherent public experience. The design positions longevity and practical support as the central story.",
      },
      {
        heading: "The service challenge",
        copy: "Property-management audiences arrive with different needs: some are comparing providers, some require immediate support, and others need an existing-client pathway. The interface has to separate those journeys without fragmenting the brand.",
      },
      {
        heading: "A homepage with clear routes",
        copy: "A portal link, proposal action, service cards, and contact modules each serve a distinct intent. Strong navy framing and bright blue accents make those actions visible, while residential imagery keeps the offer connected to the communities being managed.",
      },
      {
        heading: "Trust through useful detail",
        copy: "Service descriptions, experience indicators, client voices, community involvement, FAQs, and enquiry content answer progressively deeper questions. The page gives visitors enough evidence to continue without forcing every detail into the opening screen.",
      },
      {
        heading: "An established brand made easier to use",
        copy: "The concept shows how information architecture can make a mature service business feel more accessible. MAVARI approaches broad offers the same way: identify the journeys first, then create a visual system that makes each one easy to enter.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Segment",
        description:
          "Define the needs of prospects, homeowners, board members, and existing clients.",
      },
      {
        number: "02",
        title: "Route",
        description:
          "Design clear paths to services, support, portal access, proposals, and general enquiries.",
      },
      {
        number: "03",
        title: "Unify",
        description:
          "Bring service detail and trust content into one confident visual and component system.",
      },
      {
        number: "04",
        title: "Simplify",
        description:
          "Review the experience for duplicated choices, unclear labels, and unnecessary friction.",
      },
    ],
    outcomes: [
      "Clear routes for distinct audiences",
      "A structured service overview",
      "Trust content integrated throughout the journey",
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/regent.jpg",
        alt: "Regent association management website concept showing services, trust content, FAQ, and enquiry pathways",
        aspect: "wide",
      },
    ],
  },
  {
    id: "fixture-project-10",
    slug: "happening-now-with-hammer",
    title: "Happening Now with Hammer",
    titleLines: ["Happening Now", "with Hammer"],
    category: "Website Design \u00b7 UI/UX",
    year: "",
    summary:
      "A media and podcast website concept giving episodes, personalities, studio services, partnerships, and enquiries one energetic visual home.",
    aspect: "wide",
    featured: true,
    imageSrc: "/projects/jayvee/web-concepts/happening-now-with-hammer.jpg",
    imageAlt: "Happening Now with Hammer website design presented across desktop layouts",
    leadCreative: "jayvee",
    creditLine: "Selected founder work \u00b7 Lead creative: Jayvee",
    contribution: [
      "Website design concept",
      "Media content architecture",
      "Episode and studio storytelling",
    ],
    body: caseStudyBody("hammer", [
      {
        heading: "A digital stage for an active show",
        copy: "Happening Now with Hammer brings recent episodes, a recognizable cast, studio services, partner visibility, and contact information into a single dark, energetic experience. The concept treats the personalities and video content as the heart of the brand.",
      },
      {
        heading: "The media challenge",
        copy: "A show website has to help returning viewers reach new episodes quickly while giving first-time visitors enough context to understand the format, cast, and wider production offer. Partner recognition also needs space without interrupting the audience journey.",
      },
      {
        heading: "A visual language with broadcast energy",
        copy: "Black, violet, magenta, and bright accent color create a high-contrast stage for thumbnails and portraits. Oversized type and curved color fields keep the layouts active, while repeated content frames prevent the experience from becoming visually chaotic.",
      },
      {
        heading: "Content organized around viewing",
        copy: "Recent episodes appear early, followed by partner proof, cast profiles, studio context, and contact. That sequence answers the immediate reason to visit first, then opens pathways for viewers, collaborators, and potential studio clients.",
      },
      {
        heading: "A system that can keep publishing",
        copy: "The concept demonstrates the importance of designing media templates around a recurring release rhythm. MAVARI uses the same approach for content-led brands: create recognizable formats, make publishing repeatable, and leave space for the personality that makes the channel distinct.",
      },
    ]),
    process: [
      {
        number: "01",
        title: "Program",
        description:
          "Define the recurring content types, audience entry points, and publishing rhythm.",
      },
      {
        number: "02",
        title: "Sequence",
        description:
          "Order episodes, cast, partnerships, studio information, and enquiries by visitor intent.",
      },
      {
        number: "03",
        title: "Energize",
        description:
          "Create a bold visual system that supports video and personality without overpowering them.",
      },
      {
        number: "04",
        title: "Template",
        description:
          "Build repeatable content patterns so every new episode strengthens the same brand system.",
      },
    ],
    outcomes: [
      "Episodes prioritized for returning viewers",
      "Clear cast and studio narratives",
      "A repeatable media publishing system",
    ],
    gallery: [
      {
        src: "/projects/jayvee/web-concepts/happening-now-with-hammer.jpg",
        alt: "Happening Now with Hammer media website concept showing episodes, partners, cast, studio, and contact",
        aspect: "wide",
      },
    ],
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
