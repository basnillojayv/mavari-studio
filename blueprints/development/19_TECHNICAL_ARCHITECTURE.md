# MAVARI Creative Studio

# Technical Architecture

**Document:** 19_TECHNICAL_ARCHITECTURE.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

MAVARI is a server-first Next.js 16 application deployed to Vercel, with Sanity as the content source, Resend for transactional email, and minimal client-side islands for forms and motion.

# 2. Objectives

- Deliver an editorial, animated site without sacrificing performance or accessibility.
- Keep business content separate from presentation.
- Make boundaries understandable to humans and coding agents.
- Support preview, revalidation, analytics, and long-term maintenance.

# 3. Runtime Topology

```text
Visitor
  → Vercel edge/CDN
  → Next.js App Router
      → cached Sanity reads
      → server-rendered React
      → small client islands
  → Resend API for validated enquiries
  → Analytics after consent/configuration

Sanity Studio
  → publish webhook
  → signed revalidation endpoint
  → cache tags invalidated
```

# 4. Architectural Layers

- `app`: routes, metadata, layouts, handlers
- `components`: UI, content, sections, site shell
- `data`: application-facing content functions
- `sanity`: schema/client/query internals
- `lib`: validation, email, analytics, motion, utilities
- `styles`: tokens and global CSS

Dependencies flow inward toward stable contracts. Components do not import route handlers; primitives do not import data.

# 5. Rendering Strategy

- Server Components are default.
- Static/cached rendering for public marketing content.
- Draft preview is dynamic and authenticated.
- Client Components exist for forms, dialogs/sheets, menu state, and motion.
- Route handlers process webhooks, preview, and enquiry submissions.

# 6. Failure Boundaries

- Route-level `not-found` for missing content.
- Segment error boundary for recoverable route errors.
- Global error boundary for catastrophic rendering failures.
- Empty states for optional collections.
- Form errors never erase input.
- Sanity outage may serve cached content; it must not produce a blank site.

# 7. Best Practices

- Pin dependencies and review upgrades deliberately.
- Keep public configuration separate from secrets.
- Prefer platform primitives over custom infrastructure.
- Log correlation IDs and operation names.
- Write ADRs for changes to boundaries, vendors, or data ownership.

# 8. Rules

- MUST use Server Components by default.
- MUST validate every external input.
- MUST keep tokens and CMS write credentials server-only.
- MUST use typed boundaries between layers.
- MUST NOT turn the site into a client-rendered SPA.
- MUST NOT fetch Sanity directly from visual components.
- SHOULD degrade gracefully when optional services fail.

# 9. Examples

```text
app/work/[slug]/page.tsx
  → data/projects.getProjectBySlug()
  → ProjectPageView
  → project sections
```

# 10. Implementation Notes

- Enable strict TypeScript.
- Use `server-only` for secret-bearing modules.
- Centralize runtime environment parsing.
- Maintain an architecture test or lint rule for forbidden imports.
- Keep Studio deployable independently if embedded in the repository.

# 11. Decision Log

## Decision 001 — Server-first

Public content ships as HTML; hydration is reserved for interaction.

## Decision 002 — Managed services

Vercel, Sanity, and Resend minimize custom operational burden.

## Decision 003 — Layered data boundary

Sanity-specific data does not leak into primitives.

# 12. Related Documents

- `18_QUERY_DATA_LAYER.md`
- `20_NEXTJS_APP_ROUTER.md`
- `21_REPOSITORY_STRUCTURE.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `29_SECURITY_PRIVACY.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
