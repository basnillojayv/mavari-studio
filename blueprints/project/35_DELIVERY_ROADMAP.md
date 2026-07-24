# MAVARI Creative Studio

# Delivery Roadmap

**Document:** 35_DELIVERY_ROADMAP.md  
**Version:** 1.0  
**Status:** Approved planning baseline  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

The roadmap sequences foundations before pages, pages before polish, and operational readiness before launch. Dates are set by the owners; this document defines dependency order and exit criteria.

# 2. Objectives

- Reduce rework.
- Deliver reviewable vertical slices.
- Keep design fidelity, content, CMS, and engineering synchronized.
- Expose blockers early.

# 3. Phases

## Phase 0 — Repository and Decisions

Correct folders, preserve assets, establish CI, confirm domain/content facts, close export conflicts.

Exit: blueprints approved and repository builds.

## Phase 1 — Foundations

Fonts, tokens, layout primitives, shadcn behavior, accessibility baseline, Sanity project/schema, data layer.

Exit: component specimen and Studio validation pass.

## Phase 2 — Global Shell and Core Journeys

Header, footer, enquiry panel, home, work index/detail, contact, form pipeline.

Exit: primary user flow works with real/staging content.

## Phase 3 — Remaining Content

Studio, services, journal index/detail, testimonials, FAQs, SEO, previews.

Exit: all public routes content-complete.

## Phase 4 — Motion and Fidelity

Approved reveals, parallax, intro, hover behavior, responsive refinement, visual regression.

Exit: desktop/mobile comparisons approved, reduced motion complete.

## Phase 5 — Hardening and Launch

Performance, accessibility, security, analytics, monitoring, redirect/content checks, runbooks.

Exit: launch checklist and Definition of Done pass.

# 4. Dependencies

- Motion follows stable layout.
- SEO follows canonical content models/routes.
- Visual regression follows real fonts/assets.
- Performance budgets run before and after motion.
- Launch follows verified email, DNS, analytics, and CMS webhook paths.

# 5. Best Practices

- Demo an end-to-end slice each phase.
- Use staging content early.
- Track decisions, not just tasks.
- Keep “later” features outside phase-one scope.
- Re-estimate after content readiness is known.

# 6. Rules

- MUST complete foundations before duplicating page work.
- MUST use exit criteria.
- MUST NOT postpone accessibility, performance, or content until the final day.
- MUST NOT implement unspecified client portal/digital products in phase one.
- SHOULD prioritize the enquiry journey and work proof.

# 7. Examples

```text
Vertical slice:
Sanity project → typed query → project card → work index → detail route
→ metadata → visual/a11y test
```

# 8. Implementation Notes

- Track owners and dates in the chosen project tool, not duplicated in code.
- Treat content delivery as a dependency with explicit status.
- Maintain a risk register for mobile navigation, real imagery, legal copy, and domain/email setup.
- Review roadmap at phase boundaries.

# 9. Decision Log

## Decision 001 — Foundations-first

Page speed without system decisions produces rework.

## Decision 002 — Motion after layout

Animation must enhance final geometry, not mask instability.

## Decision 003 — Phase one remains a public studio platform

Portal, resources, and products remain future phases unless separately authorized.

# 10. Related Documents

- `01_PRODUCT_REQUIREMENTS.md`
- `02_SUCCESS_METRICS.md`
- `19_TECHNICAL_ARCHITECTURE.md`
- `28_TESTING_QA.md`
- `36_DEFINITION_OF_DONE.md`
- `38_LAUNCH_PLAN.md`
