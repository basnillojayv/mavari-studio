import { defineField, defineType } from "sanity";

/** Footer singleton (blueprint 15 sec 5.3). */
export const footer = defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  fields: [
    defineField({ name: "ctaEyebrow", type: "string", initialValue: "Let's begin" }),
    defineField({
      name: "headingLines",
      title: "Heading line groups",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "action", type: "cta" }),
    defineField({
      name: "navigationGroups",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({
              name: "links",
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
        },
      ],
    }),
    defineField({
      name: "legalLinks",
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
    defineField({
      name: "copyrightPattern",
      type: "string",
      initialValue: "\u00a9 {year} MAVARI Creative Studio",
    }),
  ],
  preview: { select: {}, prepare: () => ({ title: "Footer" }) },
});
