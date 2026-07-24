import { defineField, defineType } from "sanity";

/**
 * Person / Profile (blueprint 15 sec 4.6). One reusable document for founders,
 * team members and journal authors, so future team members need no schema
 * redesign. Email is private and excluded from public projections. `kind`
 * separates founders from authors; `attributionKey` links founders to project
 * lead-creative attribution.
 */
export const person = defineType({
  name: "person",
  title: "Person / Profile",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required().min(2) }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kind",
      title: "Profile kind",
      type: "string",
      options: {
        list: [
          { title: "Founder", value: "founder" },
          { title: "Team", value: "team" },
          { title: "Author", value: "author" },
        ],
        layout: "radio",
      },
      initialValue: "author",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({
      name: "attributionKey",
      title: "Attribution key (founders)",
      type: "string",
      description: "Links a founder to project lead-creative attribution.",
      options: {
        list: [
          { title: "Jayvee", value: "jayvee" },
          { title: "Pamela", value: "pamela" },
        ],
      },
      hidden: ({ parent }) => parent?.kind !== "founder",
    }),
    defineField({
      name: "disciplines",
      title: "Disciplines",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "bio", title: "Biography", type: "text", rows: 4 }),
    defineField({ name: "portrait", title: "Portrait", type: "accessibleImage" }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "platform", type: "string" }),
            defineField({ name: "url", type: "url" }),
            defineField({ name: "handle", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "email",
      title: "Email (private)",
      type: "string",
      description: "Private. Excluded from public queries.",
    }),
    defineField({ name: "order", title: "Sort order", type: "number" }),
    defineField({ name: "active", title: "Active", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "portrait" } },
});
