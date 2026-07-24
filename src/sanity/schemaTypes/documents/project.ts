import { defineField, defineType } from "sanity";

import { LEAD_CREATIVE_OPTIONS } from "../constants";

/**
 * Project (blueprint 15 sec 4.1) with the approved attribution extension. Lead
 * creative stays visually secondary in the view layer. Migration metadata
 * (source, original URL, review + rights status) is internal and MUST be
 * excluded from public queries.
 */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "attribution", title: "Attribution" },
    { name: "migration", title: "Migration (internal)" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => rule.required().min(80).max(180),
    }),
    defineField({
      name: "heroImage",
      type: "accessibleImage",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "services",
      type: "array",
      group: "content",
      of: [{ type: "reference", to: [{ type: "service" }] }],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "year",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "clientName",
      title: "Client / organization name",
      type: "string",
      group: "content",
      description:
        "Optional public display name. Use “Client name withheld” when the source portfolio intentionally keeps it private.",
    }),
    defineField({
      name: "projectUrl",
      title: "Published project URL",
      type: "url",
      group: "content",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({ name: "featured", type: "boolean", group: "content", initialValue: false }),
    defineField({ name: "sortOrder", type: "number", group: "content" }),
    defineField({
      name: "status",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "Published", value: "published" },
          { title: "Archived", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", type: "portableBody", group: "content" }),
    defineField({
      name: "gallery",
      type: "array",
      group: "content",
      of: [{ type: "accessibleImage" }],
    }),
    defineField({
      name: "testimonial",
      type: "reference",
      group: "content",
      to: [{ type: "testimonial" }],
    }),

    // Attribution (public, secondary)
    defineField({
      name: "leadCreative",
      title: "Lead creative",
      type: "string",
      group: "attribution",
      options: { list: LEAD_CREATIVE_OPTIONS as unknown as { title: string; value: string }[] },
    }),
    defineField({
      name: "creditLine",
      title: "Public credit line",
      type: "string",
      group: "attribution",
      description:
        "Public-facing founder, collaborator, or agency credit. Preserve published credits for pre-MAVARI founder work.",
    }),
    defineField({
      name: "contribution",
      title: "Contribution",
      type: "array",
      group: "attribution",
      of: [{ type: "string" }],
      validation: (rule) => rule.unique(),
    }),

    // Migration metadata (internal only - exclude from public queries)
    defineField({
      name: "migrationSource",
      title: "Migration source",
      type: "string",
      group: "migration",
    }),
    defineField({
      name: "originalPortfolioUrl",
      title: "Original portfolio URL",
      type: "url",
      group: "migration",
    }),
    defineField({
      name: "contentReviewStatus",
      title: "Content review status",
      type: "string",
      group: "migration",
      options: {
        list: [
          { title: "Needs review", value: "needs-review" },
          { title: "Reviewed", value: "reviewed" },
        ],
      },
      initialValue: "needs-review",
    }),
    defineField({
      name: "assetRightsStatus",
      title: "Asset rights / permission",
      type: "string",
      group: "migration",
      options: {
        list: [
          { title: "Unconfirmed", value: "unconfirmed" },
          { title: "Confirmed", value: "confirmed" },
        ],
      },
      initialValue: "unconfirmed",
    }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { select: { title: "title", subtitle: "year", media: "heroImage" } },
});
