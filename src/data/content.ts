/**
 * Centralized content access layer (blueprint 18 query/data layer).
 *
 * Presentation components never import fixtures directly; pages call these
 * async getters and pass the results down as props. Today every getter returns
 * development fixtures (src/data/dev-fixtures.ts). When Sanity credentials are
 * configured (see .env.example and docs/SANITY_SETUP.md), each getter's body is
 * replaced by its typed GROQ query returning the same view-model shape, so no
 * component changes. Draft/archived/unconsented/future filtering lives here too.
 */
import * as fixtures from "@/data/dev-fixtures";

export type {
  ProjectFixture,
  TestimonialFixture,
  JournalPostFixture,
  ServiceContent,
  EngagementModel,
  FounderProfile,
} from "@/data/dev-fixtures";

/**
 * Whether interim development fixtures are served. Production must set this to
 * false once Sanity is wired (blueprint: production content comes from Sanity).
 */
export const USING_DEV_FIXTURES = true;

export async function getProjects() {
  return fixtures.projects;
}

export async function getFeaturedProjects() {
  return fixtures.projects.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string) {
  return fixtures.projects.find((project) => project.slug === slug) ?? null;
}

export async function getProjectSlugs() {
  return fixtures.projects.map((project) => project.slug);
}

export async function getTestimonials() {
  // Only consent-approved testimonials are ever returned (blueprint 15 Decision 003).
  return fixtures.testimonials.filter((testimonial) => testimonial.consent === "approved");
}

export async function getJournalPosts() {
  return fixtures.journalPosts;
}

export async function getFeaturedJournalPost() {
  return fixtures.journalPosts.find((post) => post.featured) ?? null;
}

export async function getRecentJournalPosts(limit: number) {
  return fixtures.journalPosts.slice(0, limit);
}

export async function getJournalPostBySlug(slug: string) {
  return fixtures.journalPosts.find((post) => post.slug === slug) ?? null;
}

export async function getJournalSlugs() {
  return fixtures.journalPosts.map((post) => post.slug);
}

export async function getServices() {
  return fixtures.services.filter((service) => service.active).sort((a, b) => a.order - b.order);
}

export async function getEngagementModels() {
  return fixtures.engagementModels;
}

export async function getFounders() {
  return fixtures.founders;
}

export async function getStudioContent() {
  return { story: fixtures.studioStory, values: fixtures.studioValues };
}
