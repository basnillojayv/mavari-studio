# MAVARI Creative Studio

# Performance Budgets

**Document:** 30_PERFORMANCE_BUDGETS.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Performance is part of the premium experience. Large typography, imagery, and motion must feel immediate and stable. Budgets apply to representative production data on mobile and desktop, not empty prototypes.

# 2. Objectives

- Achieve “good” Core Web Vitals at the 75th percentile.
- Keep first-load JavaScript small through server rendering and client islands.
- Prevent media, fonts, and motion from shifting content.
- Detect regressions before production.

# 3. User-Centric Budgets

| Metric |  Target |
| ------ | ------: |
| LCP    |  ≤ 2.5s |
| INP    | ≤ 200ms |
| CLS    |   ≤ 0.1 |
| TTFB   | ≤ 800ms |

Lab targets on a representative mobile profile:

| Budget                     |         Target |
| -------------------------- | -------------: |
| Lighthouse Performance     |           ≥ 90 |
| Total blocking time        |        ≤ 200ms |
| Initial route JS, gzip     | ≤ 170KB target |
| Initial critical CSS, gzip |  ≤ 35KB target |
| Above-fold image transfer  | ≤ 350KB target |
| Total initial transfer     |   ≤ 1MB target |

Budgets are guardrails; documented exceptions require measured justification.

# 4. Route Classes

- Home: most visual; strict media prioritization.
- Index pages: repeated images; aggressive lazy loading.
- Detail pages: Portable Text and galleries; reserve dimensions.
- Contact: interaction-sensitive; form code may load on intent.
- Studio preview: excluded from public performance scoring but still usable.

# 5. JavaScript Budget

- Server Components by default.
- Lazy-load motion features.
- Do not hydrate static cards/text.
- Load enquiry panel form code on intent where feasible.
- Keep analytics non-blocking.
- Avoid duplicate icon/component libraries.

# 6. Motion Budget

One shared scroll pipeline. No continuous work on coarse pointers/reduced motion. Avoid layout reads in loops. Remove temporary `will-change`. Keep intro independent of LCP.

# 7. Best Practices

- Measure production builds.
- Use real content and worst-case pages.
- Track bundle diffs in pull requests.
- Monitor field data after launch.
- Treat regression trends before absolute failures.

# 8. Rules

- MUST meet Core Web Vitals targets in field data where sample size allows.
- MUST reserve media geometry.
- MUST lazy-load below-fold media.
- MUST NOT ship the Claude export runtime/CDN Babel.
- MUST NOT make full pages client components for animation.
- MUST NOT block rendering on analytics or intro motion.
- SHOULD stay within transfer and JS targets.

# 9. Examples

```text
Performance regression decision:
+28KB JS for one decorative interaction → reject
+8KB JS for accessible dialog/form validation → measure and justify
```

# 10. Implementation Notes

- Use Vercel Speed Insights plus scheduled lab tests.
- Define Lighthouse CI thresholds and warn/fail policy.
- Record route-level bundle sizes at launch.
- Test cold cache, warm cache, and draft mode separately.
- Measure with the actual Agata and Geist font files.

# 11. Decision Log

## Decision 001 — Performance is a release gate

Premium visual design does not excuse avoidable latency.

## Decision 002 — Budgets are route-aware

Home and content indexes have different media profiles but share Web Vitals targets.

## Decision 003 — Intro cannot own LCP

The curtain is enhancement; core content renders beneath it.

# 12. Related Documents

- `13_ANIMATION_SYSTEM.md`
- `19_TECHNICAL_ARCHITECTURE.md`
- `28_TESTING_QA.md`
- `31_MEDIA_FONTS.md`
- `32_MONITORING_OBSERVABILITY.md`
- `36_DEFINITION_OF_DONE.md`
