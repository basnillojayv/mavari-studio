# MAVARI Creative Studio

# SEO and Metadata

**Document:** 25_SEO_METADATA.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

SEO is built from clear information architecture, useful content, fast rendering, accurate metadata, and structured data. It is not a reason to duplicate thin service pages or use inflated copy.

# 2. Objectives

- Make every indexable route understandable to people and crawlers.
- Generate reliable canonical, social, robots, and structured data.
- Prevent draft, preview, and staging indexation.
- Preserve routes through redirects.

# 3. Metadata Rules

Every indexable page defines:

- unique title
- useful description
- canonical URL
- Open Graph/Twitter image and text
- robots directive
- language/locale

Global Settings provides fallback brand name, description, and image. Detail content overrides them.

# 4. Structured Data

Use only accurate schemas:

- `Organization` or `ProfessionalService` for MAVARI
- `WebSite`
- `BreadcrumbList`
- `Article` for journal entries
- `CreativeWork` or suitable project markup where facts support it
- `FAQPage` only when FAQs are visibly rendered and policy-eligible

Do not add rating, price, location, or founder data unless public and verified.

# 5. Technical SEO

- Generate sitemap from published canonical routes.
- Exclude drafts, archived records, previews, and no-index items.
- Disallow indexing on staging and preview deployments.
- Serve correct status codes.
- Maintain redirects for changed slugs.
- Use meaningful internal links and one H1.

# 6. Best Practices

- Write for intent, not keyword density.
- Keep link labels descriptive.
- Use original case studies and journal content.
- Audit duplicate titles/descriptions.
- Validate structured data in release checks.

# 7. Rules

- MUST use absolute canonical URLs.
- MUST no-index non-production environments.
- MUST keep metadata factual.
- MUST NOT publish thin pages for every tool/service phrase.
- MUST NOT use fictional export entities in structured data.
- MUST NOT place hidden FAQ or keyword text.
- SHOULD keep title around 30–60 and description around 120–160 characters.

# 8. Examples

```ts
return {
  title: project.seo.title ?? `${project.title} — MAVARI`,
  description: project.seo.description ?? project.summary,
  alternates: { canonical: `/work/${project.slug}` },
};
```

# 9. Implementation Notes

- Centralize `siteUrl` parsing.
- Escape JSON-LD safely and type schema objects.
- Add automated checks for canonical/robots/title on key routes.
- Verify social images at 1200×630.
- Submit sitemap to relevant search tools after launch.
- Root metadata supplies a generated 1200×630 Open Graph/Twitter image, app icon,
  and Apple icon from approved MAVARI colours and copy.
- Root JSON-LD uses `ProfessionalService`, the verified founders, supplied Instagram
  profiles, and approved service knowledge only. It omits address, reviews, price,
  telephone, and other unverified facts.
- Fixture Journal routes are no-index, disallowed in robots, and excluded from the
  sitemap until published Sanity articles replace them.

# 10. Decision Log

## Decision 001 — Content quality before route volume

Service detail pages ship only when substantive.

## Decision 002 — No unverified structured facts

Prototype content cannot enter metadata.

## Decision 003 — Environment index control

Only the production domain is indexable.

## Decision 004 — Fixture editorial content is not discoverable

The Journal implementation remains available for CMS work, but export-derived
mock articles cannot enter navigation, the sitemap, or search results.

# 11. Related Documents

- `07_INFORMATION_ARCHITECTURE.md`
- `15_CONTENT_MODELS.md`
- `18_QUERY_DATA_LAYER.md`
- `20_NEXTJS_APP_ROUTER.md`
- `30_PERFORMANCE_BUDGETS.md`
- `37_OPERATIONS_MAINTENANCE.md`
