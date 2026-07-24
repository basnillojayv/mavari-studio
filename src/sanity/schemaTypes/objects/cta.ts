import { defineField, defineType } from "sanity";

/** Shared `cta` (blueprint 15 sec 3). Exactly one destination is validated. */
export const cta = defineType({
  name: "cta",
  title: "Call to action",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "linkType",
      title: "Link type",
      type: "string",
      options: { list: ["internal", "external"], layout: "radio" },
      initialValue: "internal",
    }),
    defineField({
      name: "internal",
      title: "Internal reference",
      type: "reference",
      to: [{ type: "project" }, { type: "service" }, { type: "journalPost" }],
      hidden: ({ parent }) => parent?.linkType !== "internal",
    }),
    defineField({
      name: "external",
      title: "External URL",
      type: "url",
      hidden: ({ parent }) => parent?.linkType !== "external",
    }),
    defineField({ name: "openInNewTab", type: "boolean", initialValue: false }),
  ],
  validation: (rule) =>
    rule.custom((value?: { linkType?: string; internal?: unknown; external?: unknown }) => {
      if (!value) return true;
      if (value.linkType === "internal" && !value.internal) return "Choose an internal reference.";
      if (value.linkType === "external" && !value.external) return "Enter an external URL.";
      return true;
    }),
});
