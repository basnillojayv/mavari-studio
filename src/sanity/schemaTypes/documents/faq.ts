import { defineField, defineType } from "sanity";

/** FAQ (blueprint 15 sec 4.5). Questions must be unique within a placement. */
export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "answer", type: "portableBody", validation: (rule) => rule.required() }),
    defineField({ name: "service", type: "reference", to: [{ type: "service" }] }),
    defineField({
      name: "placement",
      type: "string",
      options: {
        list: [
          { title: "Contact", value: "contact" },
          { title: "Services", value: "services" },
          { title: "General", value: "general" },
        ],
      },
      initialValue: "general",
    }),
    defineField({ name: "order", type: "number" }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "question", subtitle: "placement" } },
});
