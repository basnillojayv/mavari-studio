import { defineField, defineType } from "sanity";

const commonHeroFields = [
  defineField({
    name: "eyebrow",
    type: "string",
    validation: (rule) => rule.required().max(48),
  }),
  defineField({
    name: "heroLines",
    title: "Hero line groups",
    type: "array",
    of: [{ type: "string" }],
    validation: (rule) => rule.required().min(1).max(3),
  }),
  defineField({
    name: "lead",
    type: "text",
    rows: 3,
    validation: (rule) => rule.max(240),
  }),
  defineField({ name: "seo", type: "seo" }),
];

export const homePage = defineType({
  name: "homePage",
  title: "Home",
  type: "document",
  fields: [
    ...commonHeroFields,
    defineField({
      name: "selectedProjects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: "journalPosts",
      title: "Journal teaser",
      type: "array",
      of: [{ type: "reference", to: [{ type: "journalPost" }] }],
      validation: (rule) => rule.max(3),
    }),
  ],
});

export const workIndexPage = defineType({
  name: "workIndexPage",
  title: "Work index",
  type: "document",
  fields: commonHeroFields,
});

export const studioPage = defineType({
  name: "studioPage",
  title: "Studio page",
  type: "document",
  fields: [
    ...commonHeroFields,
    defineField({
      name: "storyHeadingLines",
      title: "Story heading line groups",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.min(1).max(4),
    }),
    defineField({
      name: "storyBody",
      type: "portableBody",
    }),
    defineField({
      name: "founders",
      type: "array",
      of: [{ type: "reference", to: [{ type: "person" }] }],
      validation: (rule) => rule.max(2),
    }),
  ],
});

export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services page",
  type: "document",
  fields: [
    ...commonHeroFields,
    defineField({
      name: "engagementHeading",
      type: "string",
      validation: (rule) => rule.max(100),
    }),
  ],
});

export const journalIndexPage = defineType({
  name: "journalIndexPage",
  title: "Journal index",
  type: "document",
  fields: [
    ...commonHeroFields,
    defineField({
      name: "featuredPost",
      type: "reference",
      to: [{ type: "journalPost" }],
    }),
  ],
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    ...commonHeroFields,
    defineField({
      name: "responsePromise",
      type: "string",
      description: "Only publish a response time the founders can consistently meet.",
    }),
    defineField({
      name: "availability",
      type: "string",
    }),
  ],
});
