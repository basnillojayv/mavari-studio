import { defineField, defineType } from "sanity";

/** Shared `accessibleImage` object (blueprint 15 sec 3). Alt required unless decorative. */
export const accessibleImage = defineType({
  name: "accessibleImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe the image. Required unless it is decorative.",
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { decorative?: boolean } | undefined;
          if (!parent?.decorative && !alt) {
            return "Alt text is required unless the image is marked decorative.";
          }
          return true;
        }),
    }),
    defineField({
      name: "decorative",
      title: "Decorative (no alt needed)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
    defineField({ name: "credit", title: "Credit", type: "string" }),
  ],
});
