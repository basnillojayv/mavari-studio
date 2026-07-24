import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Shared `portableBody` (blueprint 15 sec 3): paragraphs, H2/H3, blockquote,
 * strong/em, links, lists and images. H1, raw HTML, colour and font size are
 * intentionally disallowed.
 */
export const portableBody = defineType({
  name: "portableBody",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                type: "url",
                validation: (rule) =>
                  rule.uri({ scheme: ["http", "https", "mailto", "tel"] }).required(),
              }),
              defineField({ name: "openInNewTab", type: "boolean", initialValue: false }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({ type: "accessibleImage" }),
  ],
});
