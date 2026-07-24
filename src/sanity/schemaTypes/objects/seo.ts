import { defineField, defineType } from "sanity";

/** Shared `seo` object (blueprint 15 sec 3). */
export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta title",
      type: "string",
      description: "30-60 characters recommended.",
      validation: (rule) => rule.max(70),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description",
      type: "text",
      rows: 3,
      description: "120-160 characters recommended.",
      validation: (rule) => rule.max(180),
    }),
    defineField({
      name: "shareImage",
      title: "Share image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "canonicalUrl", title: "Canonical URL override", type: "url" }),
  ],
});
