# MAVARI Creative Studio

# Layout System

**Document:** 12_LAYOUT_SYSTEM.md  
**Version:** 1.1  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24  
**Source of Truth:** Claude Design website UI kit

---

# 1. Overview

This document codifies the composition of the six exported website pages. The layout is editorial and asymmetric, governed by shared container edges, fluid gutters, narrow reading measures, large vertical intervals, hairline rules, and deliberate shifts between linen and navy.

It is not permission to generate new page layouts. Every production page must be assembled from the exported patterns described here.

# 2. Objectives

- Reproduce the export at desktop and translate it responsively without losing hierarchy.
- Give every page consistent horizontal anchors.
- Preserve generous whitespace on small screens.
- Define repeatable composition primitives for Sanity-driven content.
- Prevent arbitrary grids and spacing values.

# 3. Canvas and Containers

| Name                |                           Width | Evidence/use                       |
| ------------------- | ------------------------------: | ---------------------------------- |
| Viewport            |                           fluid | full-bleed surfaces and media      |
| Outer container     |                        `1320px` | header, hero, page indexes, footer |
| Editorial container |                        `1180px` | manifesto, studio story, timeline  |
| Quote container     |                        `1100px` | testimonial stack                  |
| Reading measure     | max `760px` / roughly `30–40em` | prose                              |

Use the same fluid gutter throughout:

```css
padding-inline: clamp(20px, 5vw, 56px);
```

The container width includes its internal gutters in the exported inline-style model. Production may implement a `Container` wrapper, but its rendered content edges must match the export.

# 4. Grid Model

The conceptual foundation is a 12-column grid. The export usually expresses it as ratios rather than literal 12-column spans.

| Export ratio                  | Interpretation                   | Use                      |
| ----------------------------- | -------------------------------- | ------------------------ |
| `220px / 2.4fr`               | label rail / statement           | manifesto, studio teaser |
| `220px / 2.2fr`               | label rail / content             | studio story             |
| `1.4fr / 0.9fr`               | media / description              | work index               |
| `1.4fr / 1fr`                 | feature media / copy             | journal feature          |
| `80px / 1.1fr / 1.3fr`        | index / service / deliverables   | services                 |
| `90px / 1fr / 1.05fr`         | index / step / explanation       | process                  |
| `70px / 1.1fr / 1.4fr / auto` | index / service / promise / link | home capabilities        |
| `140px / 1fr`                 | year / event                     | timeline                 |

Do not force every section into equal columns. Asymmetry is part of the source design.

# 5. Responsive Breakpoints

Use the exported breakpoints as implementation thresholds:

| Name  |  Minimum |
| ----- | -------: |
| `sm`  |  `640px` |
| `md`  |  `768px` |
| `lg`  | `1024px` |
| `xl`  | `1280px` |
| `2xl` | `1440px` |

Layout behavior:

- `<640px`: one column, shared 20px minimum gutter, actions may wrap or stack.
- `640–767px`: one column for dense editorial rows; two-column micro-grids only where content remains readable.
- `768–1023px`: two-column compositions may appear; reduce fixed label rails.
- `≥1024px`: use the exported desktop ratios.
- `≥1440px`: container remains capped; whitespace grows outside it.

The export is desktop-authored. Responsive changes must preserve content order, scale, and rhythm rather than shrink the desktop grid until it breaks.

# 6. Vertical Rhythm

## 6.1 Page Heroes

Inner pages:

```css
padding-block: clamp(150px, 16vw, 220px) clamp(40px, 6vw, 90px);
```

Home hero:

- minimum height `100svh`
- top `150px`
- bottom `90px`
- content vertically centered
- scroll cue 42px from bottom

Use `svh`/`dvh` fallbacks to avoid mobile browser chrome issues.

## 6.2 Sections

The recurring section formula is:

```css
padding-block: clamp(90px, 10vw, 140px);
```

Other exported bands use:

- compact: `clamp(60px, 7vw, 110px)`
- medium: `clamp(70px, 8vw, 110px)`
- immersive: `clamp(90px, 10vw, 150px)`

Use these formulas by section type. Do not replace them with a universal `py-24`.

# 7. Page Composition

## 7.1 Global Shell

```text
Fixed Header
Main
  Page-specific sections
Global CTA Footer
Enquiry Panel
Scroll Progress
```

The page background is linen. Full-bleed navy or sunken bands extend edge to edge; their content returns to a defined container.

## 7.2 Home

Order is fixed:

1. Home hero
2. Manifesto
3. Selected work
4. Capabilities
5. Process
6. Immersive media band
7. Testimonials
8. Studio teaser
9. Global CTA footer

The Journal teaser is included only when real, founder-approved posts are published from Sanity.
Development-fixture articles must not enter the public navigation or homepage.

## 7.3 Work

Page hero followed by a sticky top filter rail and a regular project tile grid. The filter choices are All Work, Case Studies, Websites, Brand Identity, and Marketing & Social. Evidence-backed case studies sort first and receive a visible badge; the remaining work forms the complete portfolio archive. Tiles use `4/3` media and flow as one column below `640px`, two columns from `640px`, and three columns from `1280px`. This owner-approved direction supersedes the exported alternating rows; it is not a masonry or bento layout.

## 7.4 Studio

Page hero, inverse founder-owned media composition, story composition, values grid, and balanced two-founder grid.

The media composition may use founder-owned couple, travel, architecture, and culture imagery to
show how life informs the work. Travel is context only and must never be represented as a service.
The fictional team, stats, and timeline from the export remain excluded.

## 7.5 Services

Page hero, editorial service rows, and inverse engagement-card band. Production content must represent the approved service list:

- Website Design
- Web Development
- Brand Identity
- Creative Marketing
- Social Media Management
- Instagram Management
- Canva Graphic Design
- GoHighLevel Automation
- Sanity CMS

Photography, videography, and travel must not appear as services.

## 7.6 Journal

Page hero, large feature story split, hairline section header, and responsive journal grid.

## 7.7 Contact

Auto-fit two-column split with a minimum column of 320px, `40–90px` gap, contact information grid, and bordered paper form.

# 8. Media Geometry

Approved ratios visible in the export:

| Ratio         | Use                                       |
| ------------- | ----------------------------------------- |
| `16/10`       | home selected work                        |
| `16/11`       | wide work index                           |
| `16/10`       | journal feature                           |
| `4/3`         | journal cards                             |
| `4/5`         | portraits and tall work                   |
| viewport band | studio hero `70vh`, immersive band `82vh` |

All media crops are square-cornered and use `object-fit: cover`. CMS editors choose focal points; components choose aspect ratios.

# 9. Alignment and Reading Rules

- Align major headings, rules, and media to shared container edges.
- Keep prose to approximately `30–40em`, never the full outer container.
- Use label rails to create editorial tension, not empty decorative columns.
- Place one dominant statement in each section.
- Use hairlines at the start/end of repeated rows.
- Center only testimonials, select CTA moments, and empty/success states.
- Preserve intentional line breaks in large display headings where the CMS model allows them.
- Avoid widows in large headings through authored line groups, not `<br>` inserted into arbitrary rich text.

# 10. Best Practices

- Use CSS Grid for editorial ratios and Flexbox for small alignment groups.
- Use `minmax(0, …)` to prevent overflow.
- Let `auto-fit` grids collapse naturally at the exported minimum card widths.
- Keep source order logical when visual order alternates.
- Test the longest real service/project titles, not just prototype copy.
- Reserve full-bleed bands for major rhythm changes.

# 11. Rules

- MUST use the `1320px`, `1180px`, and reading-width hierarchy.
- MUST preserve the shared `clamp(20px,5vw,56px)` page gutter.
- MUST use the documented section order for exported pages.
- MUST retain generous mobile spacing.
- MUST keep content source order accessible.
- MUST NOT invent masonry, bento, carousel, marquee, or dashboard layouts.
- MUST NOT turn every section into a centered single column.
- MUST NOT stretch prose beyond the reading measure.
- MUST NOT expose travel as a service.
- SHOULD use hairlines before adding surface elevation.

# 12. Examples

```tsx
<Container size="editorial">
  <div className="grid gap-[clamp(24px,4vw,48px)] lg:grid-cols-[minmax(0,220px)_2.4fr]">
    <Eyebrow>Our belief</Eyebrow>
    <DisplayStatement>…</DisplayStatement>
  </div>
</Container>
```

```css
.section {
  padding-block: clamp(5.625rem, 10vw, 8.75rem);
}
```

# 13. Implementation Notes

- Create `Container`, `Section`, `EditorialSplit`, and `EditorialRows` layout primitives; keep their variants closed.
- Tailwind arbitrary values are acceptable only when they encode an exported formula captured here.
- Use container queries only inside reusable composites; page layout follows viewport breakpoints.
- At 200% zoom, grids must reflow without horizontal scrolling.
- Replace `100vh` with resilient viewport units while preserving the full-screen feel.
- Add screenshots for every page at 375×812, 768×1024, 1280×860, and 1440×1000.

# 14. Decision Log

## Decision 001 — 1320px is canonical

The repeated website page value takes precedence over the conflicting 1240px token.

## Decision 002 — Desktop ratios are named composition patterns

They may collapse responsively but may not be replaced with unrelated arrangements.

## Decision 003 — Layout is authoritative; mock data is not

All fictional export entities remain placeholders.

## Decision 004 — Mobile preserves rhythm

Small screens receive one-column reflow and fluid type/space, not a compressed desktop canvas.

## Decision 005 — Approved services replace prototype buckets

The four prototype labels demonstrate row layout only. The production list comes from the approved business scope.

## Decision 006 — Work index changes to filtered tiles

Explicit owner direction on 2026-07-24 replaces the alternating `1.4fr / 0.9fr` Work rows with a regular, accessible tile grid and persistent filter rail. The homepage remains the editorial case-study experience.

## Decision 007 — Case studies are distinct from the archive

Explicit owner direction on 2026-07-25 adds a Case Studies filter and visible card badges. A project
qualifies only when it contains source-backed narrative content; visual work without adequate
evidence remains a catalog project.

## Decision 008 — Founder-owned imagery replaces unrelated studio media

The Studio media band uses approved images from the founders' public Instagram profiles. Locally
stored copies prevent expiring social-CDN URLs. Child-inclusive images are not published, and every
used image keeps an accurate subject/location description.

## Decision 009 — Fixture Journal content stays out of public discovery

Until Sanity contains real approved posts, Journal is removed from primary/footer navigation and
the homepage, excluded from the sitemap, and disallowed from indexing. The route remains available
for local content review and CMS implementation.

# 15. Related Documents

- `07_INFORMATION_ARCHITECTURE.md`
- `08_USER_FLOWS.md`
- `09_UX_PRINCIPLES.md`
- `10_DESIGN_TOKENS.md`
- `11_COMPONENT_LIBRARY.md`
- `13_ANIMATION_SYSTEM.md`
- `15_CONTENT_MODELS.md`
- `20_NEXTJS_APP_ROUTER.md`
- `26_ACCESSIBILITY.md`
