import { defineField, defineType } from "sanity";

import { REMOVED_SERVICE_TITLES } from "../constants";

/** Service (blueprint 15 sec 4.2). Scope is controlled: removed offerings are rejected. */
export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) =>
        rule.required().custom((title) => {
          if (
            typeof title === "string" &&
            (REMOVED_SERVICE_TITLES as readonly string[]).includes(title)
          ) {
            return "This offering is intentionally excluded from MAVARI services.";
          }
          return true;
        }),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortDescription",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({ name: "longDescription", type: "portableBody" }),
    defineField({
      name: "deliverables",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.min(1),
    }),
    defineField({ name: "processNote", type: "text", rows: 3 }),
    defineField({
      name: "relatedProjects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
    }),
    defineField({ name: "enquiryPrompt", type: "string" }),
    defineField({ name: "order", type: "number", validation: (rule) => rule.required() }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
    defineField({ name: "seo", type: "seo" }),
  ],
  orderings: [{ name: "order", title: "Order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "shortDescription" } },
});
