import { describe, expect, it } from "vitest";

import {
  getFeaturedProjects,
  getJournalSlugs,
  getPageContent,
  getProjectBySlug,
  getProjects,
  getProjectSlugs,
  getServices,
  getTestimonials,
} from "@/data/content";
import { APPROVED_SERVICE_TITLES } from "@/sanity/schemaTypes/constants";

describe("content access layer", () => {
  it("returns exactly the approved nine services", async () => {
    const titles = (await getServices()).map((service) => service.title).sort();
    expect(titles).toEqual([...APPROVED_SERVICE_TITLES].sort());
  });

  it("never exposes photography, videography or travel as services", async () => {
    const joined = (await getServices()).map((service) => service.title.toLowerCase()).join(" ");
    expect(joined).not.toMatch(/photograph|videograph|travel/);
  });

  it("returns ten featured projects for the homepage scroll story", async () => {
    const featured = await getFeaturedProjects();
    expect(featured.length).toBe(10);
    // The homepage flip book pages through case studies, so every featured
    // project must have an authored case study behind its "read more" link.
    expect(featured.every((project) => project.body?.length)).toBe(true);
  });

  it("returns the complete categorized founder portfolio", async () => {
    const projects = await getProjects();
    expect(projects).toHaveLength(24);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(24);
    expect(projects.every((project) => project.category.length > 0)).toBe(true);
    expect(projects.some((project) => project.leadCreative === "jayvee")).toBe(true);
    expect(projects.some((project) => project.leadCreative === "pamela")).toBe(true);
  });

  it("publishes ten evidence-based case studies without invented result fields", async () => {
    const caseStudies = (await getProjects()).filter(
      (project) => project.body && project.body.length > 0,
    );
    expect(caseStudies).toHaveLength(10);
    expect(caseStudies.every((project) => project.contribution?.length)).toBe(true);
    // Each case study carries the method and outcome content the detail page
    // renders as its "How we made it" and "What it produced" sections.
    expect(caseStudies.every((project) => project.process?.length)).toBe(true);
    expect(caseStudies.every((project) => project.outcomes?.length)).toBe(true);
  });

  it("only returns consent-approved testimonials", async () => {
    const testimonials = await getTestimonials();
    expect(testimonials.every((testimonial) => testimonial.consent === "approved")).toBe(true);
  });

  it("resolves a known project slug and returns null for an unknown one", async () => {
    expect(await getProjectBySlug("harbor-institute")).not.toBeNull();
    expect(await getProjectBySlug("does-not-exist")).toBeNull();
  });

  it("exposes every migrated project slug for static generation", async () => {
    expect(await getProjectSlugs()).toHaveLength(24);
  });

  it("exposes journal slugs for static generation", async () => {
    expect((await getJournalSlugs()).length).toBeGreaterThan(0);
  });

  it("returns approved page copy while the Sanity singleton is not configured", async () => {
    const home = await getPageContent("homePage");
    expect(home.heroLines).toEqual(["A creative studio", "for the long term."]);
    expect(home.lead).toContain("Not a vendor. A partner.");
  });
});
