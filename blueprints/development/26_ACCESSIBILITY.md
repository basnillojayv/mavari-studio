# MAVARI Creative Studio

# Accessibility

**Document:** 26_ACCESSIBILITY.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

MAVARI targets WCAG 2.2 AA. Accessibility is a design and engineering acceptance criterion, not a post-launch audit.

# 2. Objectives

- Make all content and actions perceivable, operable, understandable, and robust.
- Preserve the premium visual system at zoom, keyboard, touch, and reduced motion.
- Give editors safe content constraints.

# 3. Semantic Structure

- one H1 per page
- ordered heading levels
- landmarks for header, navigation, main, and footer
- lists for repeated navigation/content
- links for destinations; buttons for actions
- semantic figures, quotes, and form labels

# 4. Keyboard and Focus

- Skip link is first focusable item.
- Focus order follows DOM/reading order.
- All controls have a visible olive focus ring.
- Dialogs/sheets trap focus and restore it.
- Escape closes dismissible overlays.
- Tabs, accordions, menus, and tooltips follow established ARIA patterns.

# 5. Color and Type

Use verified contrast from `10_DESIGN_TOKENS.md`. Faint and sand colors are decorative/large only. Do not rely on color alone. Support 200% text zoom and 400% browser zoom without loss or horizontal page scrolling.

# 6. Motion and Media

- Honor reduced motion before hydration.
- Disable parallax, intro, and custom cursor.
- Provide useful alt text or mark decorative media.
- Do not autoplay sound/video.
- Captions/transcripts are required for future time-based media.

# 7. Forms

- Visible labels and instructions
- autocomplete where applicable
- programmatic required/invalid states
- descriptive errors connected to fields
- error summary when multiple fields fail
- status announcements for pending and success

# 8. Touch and Responsive

Interactive targets are at least 44×44 CSS px or have equivalent spacing. Content reflows at narrow widths. Hover-only information is forbidden.

# 9. Best Practices

- Test with keyboard only.
- Test VoiceOver/Safari and at least one additional screen reader/browser pair.
- Run automated axe checks, then manual checks.
- Use plain language for errors and actions.
- Include accessibility in CMS previews and editorial guidance.

# 10. Rules

- MUST meet WCAG 2.2 AA.
- MUST preserve visible focus.
- MUST provide reduced-motion behavior.
- MUST provide accessible names for icon controls.
- MUST NOT fragment heading text for screen readers during line reveals.
- MUST NOT hide native cursor.
- MUST NOT use sand/faint colors for normal body text.
- SHOULD use native elements before ARIA.

# 11. Examples

```tsx
<h1>
  <span aria-hidden>{/* animated visual lines */}</span>
  <span className="sr-only">A creative studio for the long term.</span>
</h1>
```

# 12. Implementation Notes

- Add `eslint-plugin-jsx-a11y` where compatible.
- Use axe in component and end-to-end tests.
- Test 375px, zoom, forced colors, dark/high contrast preferences where relevant.
- Keep an accessibility statement/contact path.
- Track known exceptions with owner and remediation date.

# 13. Decision Log

## Decision 001 — WCAG 2.2 AA

The current production target supersedes the export’s WCAG 2.1 reference.

## Decision 002 — Native cursor remains

The custom cursor is enhancement only.

## Decision 003 — Animated text has one accessible name

Visual line splitting must not degrade reading.

# 14. Related Documents

- `09_UX_PRINCIPLES.md`
- `10_DESIGN_TOKENS.md`
- `11_COMPONENT_LIBRARY.md`
- `13_ANIMATION_SYSTEM.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `28_TESTING_QA.md`
