import { defineField, defineType } from "sanity";

/** Testimonial (blueprint 15 sec 4.4). Consent must be approved before public queries return it. */
export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "authorName", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "authorRole", type: "string" }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "project", type: "reference", to: [{ type: "project" }] }),
    defineField({
      name: "consentStatus",
      title: "Consent status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
        ],
        layout: "radio",
      },
      initialValue: "pending",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "authorName", subtitle: "company" } },
});
