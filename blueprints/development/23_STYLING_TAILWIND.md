# MAVARI Creative Studio

# Styling and Tailwind

**Document:** 23_STYLING_TAILWIND.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Tailwind CSS v4 is the styling layer. CSS custom properties hold the design tokens; utilities compose approved patterns. Global CSS is reserved for tokens, font variables, resets, selection, focus defaults, and a few shared motion primitives.

# 2. Objectives

- Keep styles close to components without hard-coded drift.
- Preserve exact export formulas.
- Provide semantic colors and typography.
- Avoid a second component system in CSS.

# 3. Theme Contract

Define brand and semantic variables in `src/styles/tokens.css`, then expose them through Tailwind v4 `@theme`.

```css
@theme inline {
  --color-surface-page: var(--mv-surface-page);
  --color-text-body: var(--mv-text-body);
  --font-display: var(--font-agata);
  --font-interface: var(--font-geist);
}
```

Use a prefix such as `--mv-` for internal CSS variables if it prevents collision.

# 4. Global CSS Scope

Allowed:

- normalized box sizing and body defaults
- font smoothing
- selection colors
- default focus-visible outline
- reduced-motion baseline
- token definitions
- shared exported reveal helpers if CSS-driven

Page-specific layout belongs in React class lists or a colocated CSS module when utility expression becomes unreadable.

# 5. Arbitrary Values

Allowed only for exported values recorded in blueprints, such as:

```text
max-w-[1320px]
px-[clamp(20px,5vw,56px)]
text-[clamp(3.2rem,8.4vw,8.6rem)]
grid-cols-[minmax(0,220px)_2.4fr]
```

If the value repeats, promote it to a token or layout primitive.

# 6. Best Practices

- Use semantic utility names.
- Sort classes consistently with the formatter.
- Use `data-*` attributes for component states.
- Use CSS media queries for hover capability and reduced motion.
- Keep responsive overrides near the base rule.

# 7. Rules

- MUST source color, type, radius, shadow, and motion from tokens.
- MUST keep all headings on the display font.
- MUST NOT use raw approved hex values in components.
- MUST NOT use gradients.
- MUST NOT introduce large rounded utilities.
- MUST NOT use `@apply` to build opaque component classes.
- SHOULD promote repeated arbitrary formulas.

# 8. Examples

```tsx
<h1 className="font-display text-[clamp(3.2rem,8.4vw,8.6rem)] leading-[.98] tracking-[-.025em] text-navy">
```

# 9. Implementation Notes

- Add a check that scans component files for `#[0-9A-Fa-f]{6}`.
- Keep token names aligned with `10_DESIGN_TOKENS.md`.
- Use CSS logical properties where possible.
- Verify Tailwind v4 source detection includes Sanity/Studio components if styled together.
- Do not generate classes dynamically from CMS values.

# 10. Decision Log

## Decision 001 — CSS variables are canonical

Tailwind consumes them; it does not duplicate values in a legacy configuration.

## Decision 002 — Documented arbitrary values are acceptable

Fluid export formulas are preserved exactly.

## Decision 003 — No CMS-driven classes

Presentation remains controlled and build-safe.

# 11. Related Documents

- `10_DESIGN_TOKENS.md`
- `12_LAYOUT_SYSTEM.md`
- `13_ANIMATION_SYSTEM.md`
- `22_COMPONENT_IMPLEMENTATION.md`
- `30_PERFORMANCE_BUDGETS.md`
