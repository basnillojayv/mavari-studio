# MAVARI Creative Studio

# Query and Data Layer

**Document:** 18_QUERY_DATA_LAYER.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

The data layer is the typed boundary between Sanity documents and UI view models. Queries must return only what a route needs, resolve common references consistently, and attach cache tags that revalidation webhooks can target.

# 2. Objectives

- Eliminate ad hoc GROQ inside components.
- Keep payloads small and predictable.
- Produce generated types and stable view models.
- Handle drafts, missing optional content, and redirects safely.

# 3. Folder Contract

```text
src/sanity/
  client.ts
  image.ts
  live.ts
  queries/
  projections/
  types/
  presentation/
src/data/
  projects.ts
  services.ts
  journal.ts
  globals.ts
  pages.ts
```

`src/sanity` knows Sanity. `src/data` exposes application-facing functions and maps results into presentation models.

# 4. Query Rules

- Define queries with the supported typed query helper.
- Project explicit fields; never return entire documents.
- Filter `_id in path("drafts.**")` from public requests.
- Filter archived, inactive, future, and unconsented content.
- Coalesce only when the fallback is semantically safe.
- Resolve image metadata required for dimensions, crop, hotspot, blur, and alt.
- Use stable order plus `_id` as a final tiebreaker.

# 5. Core Functions

```ts
getGlobalSettings();
getNavigation();
getFooter();
getHomePage();
getProjects();
getFeaturedProjects((limit = 3));
getProjectBySlug(slug);
getServices();
getJournalPosts({ page, category });
getJournalPostBySlug(slug);
getTestimonials({ placement });
getFaqs({ placement, service });
```

Return `null` for a missing detail document and let the route call `notFound()`. Collection functions return empty arrays.

# 6. Caching

- Published content uses Next.js cache tags.
- Draft mode bypasses CDN/public caching.
- Global documents share `globals`.
- Detail routes include both collection and entity tags where appropriate.
- Do not use time-based revalidation as the primary publishing mechanism; webhooks are authoritative.

# 7. View Models

Map Sanity-specific shapes before rendering:

```ts
type ProjectCardView = {
  title: string;
  href: `/work/${string}`;
  summary: string;
  services: string[];
  year?: string;
  image: ImageView;
};
```

Components never receive `_id`, `_type`, raw reference objects, or query-specific optional chaos unless they genuinely need it.

# 8. Best Practices

- Co-locate a query with its result type and mapper.
- Test empty, draft, and maximum-length data.
- Centralize URL building.
- Include query names in error logs, not returned content.
- Use parallel server fetches for independent page regions.

# 9. Rules

- MUST keep GROQ out of React components.
- MUST use generated types or checked result contracts.
- MUST tag every cached content request.
- MUST sanitize/filter public states in the query.
- MUST NOT send read/write tokens to the browser.
- MUST NOT fetch unused Portable Text or image metadata.
- SHOULD map to view models before presentation.

# 10. Examples

```ts
export async function getProjectBySlug(slug: string) {
  const result = await sanityFetch({
    query: PROJECT_BY_SLUG_QUERY,
    params: { slug },
    tags: [`project:${slug}`, "projects"],
  });
  return result ? toProjectPage(result) : null;
}
```

# 11. Implementation Notes

- Validate route params before queries.
- Encode preview perspective in the shared fetch helper.
- Generate schema/query types in CI and fail on drift.
- Add contract tests for each mapper.
- Use `server-only` in modules that accept tokens.

# 12. Decision Log

## Decision 001 — View-model boundary

Presentation components do not understand Sanity internals.

## Decision 002 — Webhook-driven tags

Publishing invalidates only affected data.

## Decision 003 — Missing detail returns null

Route-level not-found behavior stays consistent.

# 13. Related Documents

- `14_CMS_ARCHITECTURE.md`
- `15_CONTENT_MODELS.md`
- `17_CONTENT_WORKFLOWS.md`
- `19_TECHNICAL_ARCHITECTURE.md`
- `20_NEXTJS_APP_ROUTER.md`
- `30_PERFORMANCE_BUDGETS.md`
