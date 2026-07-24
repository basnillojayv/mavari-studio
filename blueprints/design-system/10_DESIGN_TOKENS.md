# MAVARI Creative Studio

# Design Tokens

**Document:** 10_DESIGN_TOKENS.md  
**Version:** 2.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24  
**Source of Truth:** `MAVARI Design System.zip`

---

# 1. Overview

This document converts the Claude Design export into the canonical token contract for the production website. It replaces the generic earlier version of this file.

The export was audited across:

- `tokens/colors.css`
- `tokens/fonts.css`
- `tokens/typography.css`
- `tokens/spacing.css`
- `guidelines/developer-handoff.md`
- all 23 exported component primitives
- all six exported website pages
- the shared website experience layer

The exported mock content is not authoritative business content. Fictional locations, people, projects, dates, statistics, and service groupings must not enter production. The exported visual values and composition patterns are authoritative unless this document records an internal export conflict.

# 2. Objectives

- Give design and engineering one named vocabulary.
- Preserve the exact approved palette and brand typography.
- Replace one-off values with semantic tokens without changing the exported appearance.
- Make responsive behavior fluid and predictable.
- Enforce accessible foreground/background combinations.
- Keep Tailwind v4, component CSS, and motion code aligned.

# 3. Token Architecture

Use three layers:

1. **Reference tokens** contain raw brand values: `--color-navy-700`, `--space-6`.
2. **Semantic tokens** describe purpose: `--color-text-body`, `--color-surface-page`.
3. **Component tokens** exist only when a reusable component needs a stable alias: `--button-primary-bg`.

Components must consume semantic tokens. Reference tokens may be used in the theme definition and rare editorial art direction. Do not hard-code hex, RGB, font, shadow, easing, or repeated spacing values in components.

# 4. Color Tokens

## 4.1 Approved Brand Palette

| Token               | Name          |     Value | Primary role                 |
| ------------------- | ------------- | --------: | ---------------------------- |
| `--color-navy-700`  | Midnight Navy | `#28384E` | primary ink, inverse surface |
| `--color-slate-500` | Slate Blue    | `#44506A` | secondary display emphasis   |
| `--color-linen-100` | Soft Linen    | `#F7F4EE` | page surface                 |
| `--color-stone-400` | Warm Stone    | `#D9D0C4` | quiet neutral                |
| `--color-sand-400`  | Natural Sand  | `#D3B99D` | warm accent                  |
| `--color-olive-400` | Olive Accent  | `#66735F` | action/accent                |

These six values are brand constants. Changing them requires a brand decision, not a code refactor.

## 4.2 Exported Supporting Scale

| Token               |     Value | Use                     |
| ------------------- | --------: | ----------------------- |
| `--color-navy-900`  | `#1B2733` | deepest ink, scrim base |
| `--color-navy-800`  | `#22303F` | primary hover           |
| `--color-navy-600`  | `#33435C` | intermediate ink        |
| `--color-paper`     | `#FDFCFA` | form/card surface       |
| `--color-white`     | `#FFFFFF` | raised surface only     |
| `--color-linen-200` | `#F0EBE2` | sunken section          |
| `--color-stone-300` | `#E4DCD1` | hairline                |
| `--color-stone-500` | `#C4B8A8` | strong line             |
| `--color-sand-300`  | `#E3D2BE` | sand tint               |
| `--color-sand-500`  | `#BFA083` | small display index     |
| `--color-olive-300` | `#828E7C` | soft olive              |
| `--color-olive-200` | `#A7AFA1` | olive border/tint       |

`Burnished Clay #B08968` and `Deep Olive #4E5A48` appear in one specimen card but are absent from the token source and approved palette. They are not production tokens.

## 4.3 Semantic Color Contract

```css
:root {
  --color-text-strong: #1b2733;
  --color-text-body: #28384e;
  --color-text-muted: #5c6577;
  --color-text-faint: #8a8578;
  --color-text-on-dark: #f7f4ee;
  --color-text-on-dark-muted: #aeb4bf;

  --color-surface-page: #f7f4ee;
  --color-surface-paper: #fdfcfa;
  --color-surface-raised: #ffffff;
  --color-surface-sunken: #f0ebe2;
  --color-surface-inverse: #28384e;
  --color-surface-inverse-deep: #1b2733;
  --color-surface-sand: #f1e7da;

  --color-line-hairline: #e4dcd1;
  --color-line-soft: #d9d0c4;
  --color-line-strong: #c4b8a8;
  --color-line-on-dark: rgb(247 244 238 / 16%);

  --color-accent: #66735f;
  --color-accent-warm: #d3b99d;
  --color-focus-ring: rgb(102 115 95 / 45%);
}
```

## 4.4 Color Usage Rules

- The dominant light experience is linen with navy ink.
- Navy may become a full-width inverse section.
- Slate is for secondary display emphasis, especially an italic hero line.
- Olive is an action, focus, metadata, or small compositional accent.
- Sand is decorative or display-only; never small text.
- Stone defines structure, not hierarchy.
- Do not use gradients as a design treatment. If photography needs protection, use a single-color scrim.
- Do not add new brand colors through component variants.

Verified contrast ratios:

| Pair                  |     Ratio | Rule                                            |
| --------------------- | --------: | ----------------------------------------------- |
| Navy on Linen         | `10.83:1` | body and display                                |
| Slate on Linen        |  `7.35:1` | body and display                                |
| Muted on Linen        |  `5.34:1` | body and metadata                               |
| Olive on Linen        |  `4.57:1` | AA normal text; still reserve for accents/links |
| Linen on Olive        |  `4.57:1` | AA button copy                                  |
| On-dark muted on Navy |  `5.71:1` | inverse metadata                                |
| Faint on Linen        |  `3.35:1` | large/decorative text only                      |
| Sand on Linen         |  `1.71:1` | decorative only                                 |

# 5. Typography Tokens

## 5.1 Font Families

```css
--font-display: "Agata", "Times New Roman", serif;
--font-interface: "Geist", "Helvetica Neue", Arial, sans-serif;
```

- Agata is supplied as one regular `400` face. Use it for every visible heading, editorial statement, quote, display number, and brand-led title.
- Geist is supplied at `300`, `400`, `500`, `600`, and `700`. Use it for body, navigation, controls, metadata, labels, and captions.
- Italic display moments in the export use synthetic italic because no Agata italic file is supplied. Limit this to the established secondary hero line and equivalent editorial emphasis.

## 5.2 Exported Type Scale

| Token                |                      Value | Intended use           |
| -------------------- | -------------------------: | ---------------------- |
| `--type-display-2xl` | `clamp(4rem, 9vw, 7.5rem)` | immersive display      |
| `--type-display-xl`  |   `clamp(3rem, 6vw, 5rem)` | page hero              |
| `--type-display-lg`  |                  `3.25rem` | major section          |
| `--type-display-md`  |                   `2.5rem` | section heading        |
| `--type-display-sm`  |                     `2rem` | card/editorial heading |
| `--type-text-xl`     |                 `1.375rem` | subhead                |
| `--type-text-lg`     |                 `1.125rem` | lead                   |
| `--type-text-md`     |                     `1rem` | body                   |
| `--type-text-base`   |                `0.9375rem` | UI default             |
| `--type-text-sm`     |                `0.8125rem` | caption                |
| `--type-text-xs`     |                  `0.75rem` | label                  |

The website export contains larger page-specific fluid display formulas. These are composition tokens, not replacements for the foundational scale:

```css
--type-hero-home: clamp(3.2rem, 8.4vw, 8.6rem);
--type-hero-page: clamp(2.8rem, 6.4vw, 6rem);
--type-hero-work: clamp(3rem, 7vw, 6.4rem);
--type-section-display: clamp(2.2rem, 4vw, 3.6rem);
--type-lead-fluid: clamp(1rem, 1.4vw, 1.1875rem);
```

## 5.3 Line Height and Tracking

| Token                |     Value | Use               |
| -------------------- | --------: | ----------------- |
| `--leading-tight`    |    `1.04` | display           |
| `--leading-snug`     |     `1.2` | heading           |
| `--leading-normal`   |     `1.5` | UI/body           |
| `--leading-relaxed`  |     `1.7` | long-form body    |
| `--tracking-display` | `-0.02em` | Agata headings    |
| `--tracking-tight`   | `-0.01em` | large Geist       |
| `--tracking-normal`  |       `0` | body              |
| `--tracking-wide`    |  `0.08em` | compact metadata  |
| `--tracking-eyebrow` |  `0.22em` | uppercase eyebrow |

The page heroes use `-0.025em`; preserve that distinct composition value.

# 6. Spacing Tokens

The export describes an 8px base grid with a 4px half-step.

| Token        |   Value | Typical use        |
| ------------ | ------: | ------------------ |
| `--space-0`  |     `0` | reset              |
| `--space-1`  |   `4px` | optical adjustment |
| `--space-2`  |   `8px` | compact gap        |
| `--space-3`  |  `12px` | icon/text gap      |
| `--space-4`  |  `16px` | control/internal   |
| `--space-5`  |  `24px` | standard gap       |
| `--space-6`  |  `32px` | grouped content    |
| `--space-7`  |  `48px` | block separation   |
| `--space-8`  |  `64px` | large block        |
| `--space-9`  |  `96px` | section            |
| `--space-10` | `128px` | large section      |
| `--space-11` | `160px` | immersive section  |
| `--space-12` | `200px` | rare hero rhythm   |

Fluid section spacing visible in the pages may use `clamp()` between adjacent scale values, for example `clamp(90px, 10vw, 140px)`. Do not create arbitrary intermediate fixed values.

# 7. Layout Tokens

```css
--layout-container: 1320px;
--layout-editorial: 1180px;
--layout-reading: 760px;
--layout-gutter: clamp(20px, 5vw, 56px);
```

The source token declares `1240px` and `clamp(24px,5vw,80px)`, while every production-like website page and the developer handoff use a `1320px` outer container and `20–56px` gutters. Production follows the repeated page composition: `1320px` and `clamp(20px,5vw,56px)`.

# 8. Radius, Border, and Shadow Tokens

```css
--radius-none: 0;
--radius-xs: 2px;
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 14px;
--radius-pill: 999px;

--border-hairline: 1px;
--shadow-none: none;
--shadow-xs: 0 1px 2px rgb(40 56 78 / 5%);
--shadow-sm: 0 1px 3px rgb(40 56 78 / 6%), 0 1px 2px rgb(40 56 78 / 4%);
--shadow-md: 0 6px 20px -6px rgb(40 56 78 / 12%);
--shadow-lg: 0 24px 48px -12px rgb(40 56 78 / 16%);
```

Production surfaces, buttons, inputs, panels, and media are square. `--radius-pill` is limited to tags and toggles. Other radii remain available for non-surface optical needs but are not defaults. Shadows are exceptional; structure should come from whitespace and hairlines first.

# 9. Motion Tokens

```css
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--duration-fast: 160ms;
--duration-base: 280ms;
--duration-slow: 520ms;
```

Long editorial reveals use documented composition timings of `1000ms`, `1050ms`, and `1200ms`; they are animation recipes in `13_ANIMATION_SYSTEM.md`, not foundational interaction durations.

# 10. Best Practices

- Define the theme once in CSS and expose it through Tailwind v4 `@theme`.
- Prefer semantic utilities such as `bg-surface-page` over raw palette utilities.
- Preserve fluid type and space formulas from the exported page compositions.
- Load only the font files and weights used above the fold.
- Test token pairs in both light and inverse contexts.
- Keep decorative text colors out of semantic body styles.

# 11. Rules

- MUST use Agata for all headings and Geist for body/UI.
- MUST preserve the six approved brand values exactly.
- MUST use square corners for production surfaces and controls.
- MUST use visible focus treatment with the olive ring.
- MUST NOT use gradient fills, glassmorphism, saturated tech colors, or heavy elevation.
- MUST NOT treat exported mock copy or data as content truth.
- MUST NOT introduce an arbitrary token when an existing semantic token fits.
- SHOULD use hairlines as the primary structural separator.
- SHOULD keep the page approximately 70% linen/paper, 20% navy, and 10% combined accents.

# 12. Examples

## Correct

```tsx
<section className="bg-surface-page text-text-body">
  <p className="font-interface text-text-md text-text-muted leading-relaxed">
    Thoughtful digital work, built for the long term.
  </p>
</section>
```

## Incorrect

```tsx
<section className="bg-[#fafafa] text-[#222] rounded-3xl shadow-2xl">
```

This introduces unapproved colors, playful rounding, and heavy elevation.

# 13. Implementation Notes

- Store font files under `src/app/fonts/` or `public/fonts/`; use `next/font/local`.
- Expose Agata as `--font-agata` and Geist as `--font-geist`, then map the semantic aliases.
- In Tailwind v4, define theme variables in the global stylesheet rather than creating a legacy `tailwind.config.js` solely for tokens.
- Add a lint/search check for raw approved hex values outside the token source.
- Snapshot a token specimen route in development; do not ship it to search engines.
- The export’s contrast statements were recalculated for this document. Use the verified ratios here.

# 14. Decision Log

## Decision 001 — Export replaces generic tokens

The Claude Design export is the evidence source for this version. The former generic document is obsolete.

## Decision 002 — Website container wins the export conflict

Use `1320px` with `clamp(20px,5vw,56px)` because this is repeated across all six composed pages. `1240px` remains a prototype artifact.

## Decision 003 — Square production surfaces

The explicit radii guideline, developer handoff, and website all establish square geometry. The rounded `Card` primitive is normalized to radius zero.

## Decision 004 — Prototype-only colors excluded

Clay and deep olive specimen values are not part of the approved or tokenized palette and are excluded.

## Decision 005 — Mock content is non-authoritative

Stockholm, fictional team members, fictional work, statistics, dates, and the four prototype service buckets are layout fixtures only.

## Decision 006 — Gradient conflict resolved

The photography band’s gradient overlay conflicts with the export’s repeated no-gradient rule. Production uses a flat navy scrim when needed.

# 15. Related Documents

- `03_BRAND_GUIDELINES.md`
- `04_VISUAL_LANGUAGE.md`
- `09_UX_PRINCIPLES.md`
- `11_COMPONENT_LIBRARY.md`
- `12_LAYOUT_SYSTEM.md`
- `13_ANIMATION_SYSTEM.md`
- `23_STYLING_TAILWIND.md`
- `26_ACCESSIBILITY.md`
- `31_MEDIA_FONTS.md`
