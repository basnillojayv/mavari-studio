# MAVARI Creative Studio

# Testing and Quality Assurance

**Document:** 28_TESTING_QA.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Testing protects the approved design, content contracts, critical enquiries, accessibility, and production reliability. Coverage is risk-based rather than percentage-driven.

# 2. Objectives

- Catch regressions before preview/production.
- Verify the Claude Design composition at key viewports.
- Prove forms, preview, revalidation, and metadata work.
- Keep the suite fast enough to run on every change.

# 3. Test Pyramid

## Unit

- Zod schemas
- view-model mappers
- URL/metadata helpers
- analytics parameter filtering
- motion preference utilities

## Component

- component variants/states
- keyboard/focus behavior
- forms and errors
- Portable Text renderers
- accessibility checks

## Integration

- Sanity fetch/cache helpers
- enquiry handler with mocked Resend
- signed revalidation
- preview enable/disable

## End-to-End

- primary navigation
- work/journal detail routes
- enquiry success/failure
- draft preview authorization
- 404 and redirects
- sitemap/robots

## Visual

All exported pages at `375×812`, `768×1024`, `1280×860`, and `1440×1000`, plus component states and reduced motion.

The initial committed baselines cover the highest-change surfaces: homepage
above the fold, Work hierarchy/filter rail, and the complete Studio founder-media
composition. Playwright stores separate Darwin snapshots for mobile, tablet,
desktop, wide, and reduced-motion projects.

# 4. Content Fixtures

Include:

- longest allowed headings
- missing optional images/relationships
- empty collections
- maximum service list
- special characters and diacritics
- archived/future/unconsented items
- portrait and wide images

# 5. Best Practices

- Test behavior, not private implementation.
- Mock network boundaries, not pure functions.
- Keep snapshots focused.
- Make visual baselines reviewer-approved.
- Reproduce every production bug with a test where practical.

# 6. Rules

- MUST pass typecheck, lint, unit/integration, and production build in CI.
- MUST test the enquiry route and revalidation signature.
- MUST run accessibility automation plus manual checks.
- MUST verify reduced motion.
- MUST NOT update visual baselines blindly.
- MUST NOT use fictional claims in public seed data.
- SHOULD keep end-to-end tests deterministic.

# 7. Examples

```text
Critical release journey:
Home → Work → Project → Start a project → validation → successful submission
```

# 8. Implementation Notes

- Use the repository’s chosen React test runner and Playwright for e2e/visual tests.
- Stub Sanity with typed fixtures.
- Run a small smoke set on every pull request and full visual suite on relevant changes.
- Store test artifacts for failed CI runs.
- Add link checking and Lighthouse/axe gates to preview QA.
- Treat Darwin baselines as locally approved. A Linux CI runner must create a
  separately reviewed platform baseline; never silently replace one platform
  with another.

# 9. Decision Log

## Decision 001 — Risk-based coverage

Critical business and design paths matter more than a global line percentage.

## Decision 002 — Visual tests are required

The design export is detailed enough that appearance is a functional contract.

## Decision 003 — Manual accessibility remains

Automation cannot prove keyboard, screen-reader, or motion quality alone.

## Decision 004 — Focused cross-viewport baselines ship first

Fifteen baselines cover three critical surfaces across five Playwright projects.
Add further routes when their real Sanity content stabilizes so snapshots protect
intentional design rather than temporary fixtures.

# 10. Related Documents

- `11_COMPONENT_LIBRARY.md`
- `12_LAYOUT_SYSTEM.md`
- `13_ANIMATION_SYSTEM.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `26_ACCESSIBILITY.md`
- `30_PERFORMANCE_BUDGETS.md`
- `36_DEFINITION_OF_DONE.md`
