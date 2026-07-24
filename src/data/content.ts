/**
 * Centralized content access layer (blueprint 18).
 *
 * Components receive stable view models and never import Sanity or development
 * fixtures directly. Supplying NEXT_PUBLIC_SANITY_PROJECT_ID activates the live,
 * published Sanity path automatically. Without it, local development and CI use
 * the clearly labelled fixtures.
 */
import * as fixtures from "@/data/dev-fixtures";
import { publicEnvironment } from "@/lib/env";
import { sanityFetch } from "@/sanity/lib/client";
import {
  allProjectsQuery,
  featuredJournalPostQuery,
  featuredProjectsQuery,
  foundersQuery,
  journalPostBySlugQuery,
  journalPostsQuery,
  journalSlugsQuery,
  projectBySlugQuery,
  projectSlugsQuery,
  pageContentQuery,
  servicesQuery,
  testimonialsQuery,
} from "@/sanity/lib/queries";

export type {
  ProjectFixture,
  ProjectBodyBlock,
  ProjectGalleryImage,
  TestimonialFixture,
  JournalPostFixture,
  ServiceContent,
  EngagementModel,
  FounderProfile,
  PageContent,
  PageContentKey,
} from "@/data/dev-fixtures";

import type {
  FounderProfile,
  JournalPostFixture,
  PageContent,
  PageContentKey,
  ProjectFixture,
  ServiceContent,
  TestimonialFixture,
} from "@/data/dev-fixtures";

/**
 * A configuration fact, not a manual feature flag. Production activates Sanity
 * by supplying its public project ID; no source edit or risky switch is needed.
 */
export const USING_DEV_FIXTURES = !publicEnvironment.NEXT_PUBLIC_SANITY_PROJECT_ID;

export async function getPageContent(key: PageContentKey): Promise<PageContent> {
  if (USING_DEV_FIXTURES) return fixtures.pageContent[key];
  const content = await sanityFetch<PageContent | null>({
    query: pageContentQuery,
    params: { id: key },
    tags: ["globals"],
  });
  return content ?? fixtures.pageContent[key];
}

export async function getProjects(): Promise<ProjectFixture[]> {
  if (USING_DEV_FIXTURES) return fixtures.projects;
  return sanityFetch<ProjectFixture[]>({
    query: allProjectsQuery,
    tags: ["projects"],
  });
}

export async function getFeaturedProjects(): Promise<ProjectFixture[]> {
  if (USING_DEV_FIXTURES) return fixtures.projects.filter((project) => project.featured);
  return sanityFetch<ProjectFixture[]>({
    query: featuredProjectsQuery,
    tags: ["projects"],
  });
}

export async function getProjectBySlug(slug: string): Promise<ProjectFixture | null> {
  if (USING_DEV_FIXTURES) {
    return fixtures.projects.find((project) => project.slug === slug) ?? null;
  }
  return sanityFetch<ProjectFixture | null>({
    query: projectBySlugQuery,
    params: { slug },
    tags: ["projects", `project:${slug}`],
  });
}

export async function getProjectSlugs(): Promise<string[]> {
  if (USING_DEV_FIXTURES) return fixtures.projects.map((project) => project.slug);
  return sanityFetch<string[]>({
    query: projectSlugsQuery,
    tags: ["projects"],
  });
}

export async function getTestimonials(): Promise<TestimonialFixture[]> {
  if (USING_DEV_FIXTURES) {
    return fixtures.testimonials.filter((testimonial) => testimonial.consent === "approved");
  }
  return sanityFetch<TestimonialFixture[]>({
    query: testimonialsQuery,
    tags: ["testimonials"],
  });
}

export async function getJournalPosts(): Promise<JournalPostFixture[]> {
  if (USING_DEV_FIXTURES) return fixtures.journalPosts;
  return sanityFetch<JournalPostFixture[]>({
    query: journalPostsQuery,
    tags: ["journal"],
  });
}

export async function getFeaturedJournalPost(): Promise<JournalPostFixture | null> {
  if (USING_DEV_FIXTURES) {
    return fixtures.journalPosts.find((post) => post.featured) ?? null;
  }
  return sanityFetch<JournalPostFixture | null>({
    query: featuredJournalPostQuery,
    tags: ["journal"],
  });
}

export async function getRecentJournalPosts(limit: number): Promise<JournalPostFixture[]> {
  const posts = await getJournalPosts();
  return posts.slice(0, limit);
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPostFixture | null> {
  if (USING_DEV_FIXTURES) {
    return fixtures.journalPosts.find((post) => post.slug === slug) ?? null;
  }
  return sanityFetch<JournalPostFixture | null>({
    query: journalPostBySlugQuery,
    params: { slug },
    tags: ["journal", `journal:${slug}`],
  });
}

export async function getJournalSlugs(): Promise<string[]> {
  if (USING_DEV_FIXTURES) return fixtures.journalPosts.map((post) => post.slug);
  return sanityFetch<string[]>({
    query: journalSlugsQuery,
    tags: ["journal"],
  });
}

export async function getServices(): Promise<ServiceContent[]> {
  if (USING_DEV_FIXTURES) {
    return fixtures.services.filter((service) => service.active).sort((a, b) => a.order - b.order);
  }
  return sanityFetch<ServiceContent[]>({
    query: servicesQuery,
    tags: ["services"],
  });
}

export async function getEngagementModels() {
  return fixtures.engagementModels;
}

export async function getFounders(): Promise<FounderProfile[]> {
  if (USING_DEV_FIXTURES) return fixtures.founders;
  return sanityFetch<FounderProfile[]>({
    query: foundersQuery,
    tags: ["people"],
  });
}

export async function getStudioContent() {
  return { story: fixtures.studioStory, values: fixtures.studioValues };
}
