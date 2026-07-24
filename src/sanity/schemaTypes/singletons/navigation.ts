import { defineField, defineType } from "sanity";

/** Navigation singleton (blueprint 15 sec 5.2). Primary links limited to the approved IA. */
export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "primaryLinks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "href", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        },
      ],
      validation: (rule) => rule.max(6),
    }),
    defineField({ name: "ctaLabel", type: "string", initialValue: "Start a project" }),
    defineField({ name: "ctaHref", type: "string", initialValue: "/contact" }),
    defineField({
      name: "utilityLinks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" }),
          ],
        },
      ],
    }),
  ],
  preview: { select: {}, prepare: () => ({ title: "Navigation" }) },
});
