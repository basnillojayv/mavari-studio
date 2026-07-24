import { defineField, defineType } from "sanity";

/**
 * Global settings singleton (blueprint 15 sec 5.1). The verified home for the
 * public email, location and response promise - do not hard-code Stockholm or
 * hello@mavari.studio unless entered and verified here.
 */
export const globalSettings = defineType({
  name: "globalSettings",
  title: "Global settings",
  type: "document",
  fields: [
    defineField({ name: "studioName", type: "string", initialValue: "MAVARI Creative Studio" }),
    defineField({ name: "legalName", type: "string" }),
    defineField({ name: "publicEmail", type: "string" }),
    defineField({ name: "publicPhone", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "timezone", type: "string" }),
    defineField({
      name: "socialProfiles",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "platform", type: "string" }),
            defineField({ name: "url", type: "url" }),
          ],
        },
      ],
    }),
    defineField({ name: "enquiryResponsePromise", type: "string" }),
    defineField({
      name: "availabilityStatus",
      type: "string",
      options: {
        list: [
          { title: "Open to enquiries", value: "open" },
          { title: "Waitlist", value: "waitlist" },
          { title: "Closed", value: "closed" },
        ],
      },
    }),
    defineField({ name: "defaultSeo", type: "seo" }),
    defineField({ name: "analyticsConsentRequired", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "studioName" } },
});
