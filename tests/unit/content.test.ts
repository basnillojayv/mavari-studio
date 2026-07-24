import { describe, expect, it } from "vitest";

import {
  getFeaturedProjects,
  getJournalSlugs,
  getProjectBySlug,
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

  it("returns three featured projects for the homepage", async () => {
    expect((await getFeaturedProjects()).length).toBe(3);
  });

  it("only returns consent-approved testimonials", async () => {
    const testimonials = await getTestimonials();
    expect(testimonials.every((testimonial) => testimonial.consent === "approved")).toBe(true);
  });

  it("resolves a known project slug and returns null for an unknown one", async () => {
    expect(await getProjectBySlug("nordstrom-and-co")).not.toBeNull();
    expect(await getProjectBySlug("does-not-exist")).toBeNull();
  });

  it("exposes journal slugs for static generation", async () => {
    expect((await getJournalSlugs()).length).toBeGreaterThan(0);
  });
});
