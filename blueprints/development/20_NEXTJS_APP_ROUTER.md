# MAVARI Creative Studio

# Next.js App Router

**Document:** 20_NEXTJS_APP_ROUTER.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This document defines the route, layout, rendering, metadata, error, and handler conventions for the Next.js 16 App Router implementation.

# 2. Objectives

- Match the approved information architecture.
- Keep routes server-rendered and cache-aware.
- Make errors, loading, preview, and not-found behavior intentional.
- Avoid route-specific duplication.

# 3. Route Map

```text
/
/work
/work/[slug]
/services
/services/[slug]        conditional on approved detail pages
/studio
/journal
/journal/[slug]
/contact
/privacy
/terms                  if required
/sitemap.xml
/robots.txt
/api/enquiry
/api/draft-mode/enable
/api/draft-mode/disable
/api/revalidate
```

# 4. Layouts

Root layout owns:

- local fonts and CSS variables
- global metadata fallbacks
- skip link
- header/footer
- analytics providers
- motion preference/provider where necessary

Page sections remain inside the page route. Do not place route-specific hero content in the root layout.

# 5. Server and Client Boundaries

Add `"use client"` only to the smallest file that needs state, browser APIs, or Framer Motion. Passing serializable props from Server Components is preferred to moving an entire section client-side.

# 6. Dynamic Routes

- Validate and normalize slugs.
- Generate static params for published detail pages when practical.
- Call `notFound()` on missing/archived content.
- Generate metadata from the same canonical data function as the page.
- Preserve previous slugs through redirects.

# 7. Loading and Error UI

Cached marketing pages should rarely show skeletons. If a dynamic boundary needs loading UI, use quiet structural placeholders matching the final geometry; no shimmer. Error UI uses plain language, a recovery action, and no stack data.

# 8. Best Practices

- Fetch independent data in parallel.
- Use route groups only for real layout/organizational boundaries.
- Keep handlers thin and delegate validation/business logic.
- Use `redirect`, `permanentRedirect`, and `notFound` rather than client effects.
- Generate `robots`, sitemap, and manifests through framework conventions.

# 9. Rules

- MUST keep one H1 per page.
- MUST define canonical metadata.
- MUST use framework navigation links.
- MUST NOT use client effects for initial data fetches.
- MUST NOT create duplicate `/about` and `/studio` concepts.
- MUST NOT expose preview drafts to public caches.
- SHOULD keep the global shell stable across navigation.

# 10. Examples

```tsx
export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectPageView project={project} />;
}
```

# 11. Implementation Notes

- Confirm exact Next.js 16 request API signatures against the installed version.
- Use route handlers for Resend, preview, and webhooks.
- Add segment-level error/not-found files where copy differs.
- Keep internal URLs lowercase and trailing-slash policy consistent.
- Avoid parallel/intercepting routes unless an approved experience requires them.

# 12. Decision Log

## Decision 001 — `/studio` is the about route

This matches the approved information architecture and export.

## Decision 002 — Service details are conditional

Do not create nine thin SEO pages unless content quality supports them.

## Decision 003 — No shimmer loaders

The brand’s quiet editorial language uses stable, non-animated placeholders.

# 13. Related Documents

- `07_INFORMATION_ARCHITECTURE.md`
- `12_LAYOUT_SYSTEM.md`
- `18_QUERY_DATA_LAYER.md`
- `19_TECHNICAL_ARCHITECTURE.md`
- `25_SEO_METADATA.md`
- `30_PERFORMANCE_BUDGETS.md`
