# MAVARI Creative Studio

# CMS Architecture

**Document:** 14_CMS_ARCHITECTURE.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Sanity is the editorial source for projects, services, journal entries, testimonials, FAQs, authors, categories, navigation, footer, global settings, and page SEO. Next.js owns rendering, routing, interaction, and the design system. Content must move between the two through typed, explicit query/view-model boundaries.

# 2. Objectives

- Give non-developers safe control over real content.
- Keep layout and brand rules out of the CMS.
- Support drafts, previews, scheduled publishing, references, and asset metadata.
- Prevent broken routes and incomplete SEO.
- Keep queries small, cached, and type-safe.

# 3. System Boundaries

Sanity owns content facts and editorial relationships. It does not own:

- Tailwind classes
- spacing, color, or animation controls
- arbitrary component names
- raw HTML
- site secrets
- form submissions

Next.js owns presentation and maps CMS documents into approved components. Resend owns email delivery. Analytics providers own event storage.

# 4. Content Topology

Singletons:

- `globalSettings`
- `navigation`
- `footer`
- `homePage`
- `workIndexPage`
- `studioPage`
- `servicesPage`
- `journalIndexPage`
- `contactPage`

Collections:

- `project`
- `service`
- `journalPost`
- `testimonial`
- `faq`
- `author`
- `category`

Page singletons control authored headings and introductions while reusable collections provide repeated content.

# 5. Environments and Datasets

- Use separate `production` and `staging` datasets.
- Developer seed content belongs in staging.
- Never test destructive migrations on production.
- Dataset, project ID, API version, and Studio URL come from environment variables.
- Read operations use the public CDN where safe; draft preview uses an authenticated server-only token.

# 6. Editorial Roles

| Role          | Capability                              |
| ------------- | --------------------------------------- |
| Administrator | schema, users, datasets, publish/delete |
| Editor        | create, edit, publish content           |
| Contributor   | create/edit drafts, no publish          |
| Viewer        | read Studio content                     |

Use least privilege. Production write tokens must never reach the browser.

# 7. Preview Architecture

- Draft Mode is enabled by a signed server endpoint.
- Presentation/preview links resolve each document to its canonical route.
- Preview queries use `perspective: "previewDrafts"` and `useCdn: false`.
- Exiting preview clears Draft Mode.
- Preview banners are visible and excluded from screenshots/SEO.
- Never cache authenticated draft output publicly.

# 8. Publishing and Revalidation

Sanity webhooks call a signed Next.js revalidation endpoint. Map document types to tags:

```text
project       → project:<slug>, projects
service       → service:<slug>, services
journalPost   → journal:<slug>, journal
testimonial   → testimonials
faq           → faqs
globalSettings/navigation/footer → globals
```

Pages fetch with those tags. Webhooks validate signatures, reject unknown types, and log only non-sensitive metadata.

# 9. Best Practices

- Keep schemas modular and named consistently.
- Use references rather than duplicated author/category content.
- Use field groups for Content, Media, SEO, and Settings.
- Add previews for every document type.
- Use initial values for status and common defaults.
- Keep Portable Text blocks constrained to approved decorators/components.
- Back up the production dataset before structural migrations.

# 10. Rules

- MUST model content, not layout controls.
- MUST require slugs for routable documents.
- MUST store image alt text beside each meaningful image.
- MUST validate internal references.
- MUST use server-only tokens for drafts and webhooks.
- MUST NOT store form enquiries in Sanity by default.
- MUST NOT allow arbitrary HTML or arbitrary color values.
- MUST NOT let editors select animation types or spacing.
- SHOULD archive before deleting referenced content.

# 11. Examples

```ts
export const project = defineType({
  name: "project",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "media", title: "Media" },
    { name: "seo", title: "SEO" },
  ],
  fields: [/* defined in 15_CONTENT_MODELS.md */],
});
```

# 12. Implementation Notes

- Keep Studio under `src/sanity/` or a clearly isolated workspace.
- Pin an API version date and update it deliberately.
- Generate TypeScript types from schemas and GROQ queries in CI.
- Provide a structure builder that separates Pages, Content, Taxonomy, and Settings.
- Record schema migrations under `scripts/migrations/`.
- Add CORS only for known local, preview, and production origins.

# 13. Decision Log

## Decision 001 — Sanity is content-only

Visual composition remains fixed by blueprints 10–13.

## Decision 002 — Page copy uses singletons

This keeps authored hero/intro content editable without duplicating route documents.

## Decision 003 — Two datasets

Staging isolates seed, migration, and preview work from public content.

## Decision 004 — Tag-based revalidation

Targeted tags avoid broad cache purges.

# 14. Related Documents

- `15_CONTENT_MODELS.md`
- `16_SANITY_STUDIO.md`
- `17_CONTENT_WORKFLOWS.md`
- `18_QUERY_DATA_LAYER.md`
- `20_NEXTJS_APP_ROUTER.md`
- `25_SEO_METADATA.md`
- `29_SECURITY_PRIVACY.md`
