# MAVARI Creative Studio

# Animation System

**Document:** 13_ANIMATION_SYSTEM.md  
**Version:** 1.2  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24  
**Source of Truth:** Claude Design `site.css`, `mavari-site.jsx`, motion guideline, and owner-selected The Bend Club interaction reference (behavior and pacing only)

---

# 1. Overview

Motion in MAVARI is quiet, cinematic, and subordinate to typography and content. The export uses motion to introduce hierarchy, reveal imagery, clarify state, and add gentle depth. It does not use bounce, elastic easing, decorative loops, or aggressive scale.

Production uses Framer Motion for React orchestration and CSS for simple state transitions. The rendered timings and trajectories must match the export.

# 2. Objectives

- Reproduce the export’s entrance, hover, panel, and scroll behavior.
- Keep motion performant and interruptible.
- Make reduced motion a first-class experience.
- Avoid cumulative delays and animation fatigue.
- Keep server-rendered content visible without JavaScript.

# 3. Motion Principles

1. Typography leads; motion reveals it.
2. Entrances decelerate gently.
3. State changes are faster than editorial entrances.
4. Movement follows reading order.
5. Images reveal once; UI remains responsive at all times.
6. Reduced motion shows the final state immediately.

# 4. Foundation Tokens

```ts
export const motion = {
  easeStandard: [0.4, 0, 0.2, 1],
  easeOut: [0.16, 1, 0.3, 1],
  durationFast: 0.16,
  durationBase: 0.28,
  durationSlow: 0.52,
} as const;
```

Use `easeOut` for entrances and reveals. Use `easeStandard` for stateful movement and color/border transitions.

# 5. Exported Motion Recipes

## 5.1 Intro Curtain

| Property         | Value                                  |
| ---------------- | -------------------------------------- |
| Surface          | full viewport navy                     |
| Mark             | linen icon, 88px high                  |
| Mark entrance    | opacity `0→1`, y `14→0`, `1000–1100ms` |
| Exit trigger     | approximately `900ms` after mount      |
| Curtain exit     | y `0→-101%`, `850ms`, ease-out         |
| Total lifecycle  | approximately `1850ms`                 |

Run once on every full document load, never on client-side route transitions, and never for reduced motion. The page content must exist underneath and remain accessible. Use the approved wordmark once; do not repeat its built-in “Creative Studio” line as a second text label.

## 5.2 Standard Reveal

```text
opacity: 0 → 1
translateY: 30px → 0
duration: 1000ms
easing: ease-out
trigger: element top enters 90% viewport threshold
repeat: once
```

Use for section labels, copy blocks, and grouped content. Do not apply to every small child.

## 5.3 Line Reveal

```text
wrapper: overflow hidden
inner y: 116% → 0
duration: 1050ms
easing: ease-out
stagger: 110ms per authored line
```

Use for display headings and editorial statements with intentionally authored line groups. Screen readers must receive one coherent heading, not fragmented repeated text.

## 5.4 Image Clip Reveal

```text
clip-path: inset(0 0 101% 0) → inset(0)
duration: 1200ms
easing: ease-out
repeat: once
```

Keep the image loaded independently of animation. A no-JavaScript or reduced-motion render displays the final image.

## 5.5 Initial Hero Sequence

The exported order is:

1. eyebrow line reveal, `80ms` base delay
2. hero display, `180–200ms` base delay with `110ms` line stagger
3. lead fade, around `700–900ms`
4. actions fade, around `1050ms`
5. scroll cue, around `1300ms`

Total delay should not grow when content gains lines. Interactive actions must be focusable immediately even if visually entering.

## 5.6 Parallax

Exported factors:

- home hero `0.10`
- immersive band `-0.12`
- studio media `-0.10`

Production limits the factor to `-0.14…0.14`, gates it to fine pointers and capable devices, and uses one shared requestAnimationFrame loop. Prefer Framer Motion scroll transforms that do not read layout every frame.

## 5.7 Image Hover

- image scale `1 → 1.045`
- `1100ms`
- ease-out
- overflow clipped

Apply only when the card is a link and the device supports hover. Do not enlarge on touch or keyboard focus; provide a separate visible focus state.

## 5.8 Underline and Arrow

- underline `scaleX(0→1)` from left in `400–450ms`
- arrow `translate(5px,-5px)` in `500ms`
- ease-out

The underline remains visible for active navigation. Focus-visible receives an equivalent persistent cue.

## 5.9 Sticky Header Transition

After approximately 60px scroll:

- background transparent → linen at 82%
- 12px blur and slight saturation
- bottom border transparent → hairline
- `500ms` standard easing

Do not animate layout height.

## 5.10 Scroll Progress

A fixed 2px olive rule at the viewport top scales on the X axis from 0 to 1. It may be omitted on short pages. Hide it for reduced motion if continuous movement is distracting.

## 5.11 Enquiry Panel

- scrim opacity `0→1`, `450ms`, standard easing
- panel x `40px→0`, `550ms`, ease-out
- close reverses without delaying focus restoration

The exported panel does not slide fully off-canvas; it uses a short settle. Preserve that restraint.

## 5.12 Dialog

Centered dialogs use a short opacity/y treatment within the base/slow durations. Do not add spring scale. Focus trapping and Escape behavior take precedence over visual completion.

## 5.13 Accordion

Plus icon rotates `0→45deg` over `280ms` standard easing. Content expands over `520ms` ease-out. Animate a measurable content variable or grid row; never a guessed fixed maximum height.

## 5.14 Custom Cursor

The export uses:

- 9px navy dot
- eased pointer following at factor `0.18`
- 52px olive-at-18% hover state
- multiply blend

This is optional progressive enhancement. It must be disabled for coarse pointers, reduced motion, forced colors, and any environment where it obscures the native cursor. The native cursor must never be hidden.

## 5.15 Scroll-emphasis statement

An editorial statement may progress from `0.16` opacity to full opacity word by word as the section travels from roughly 88% to 38% of the viewport. The accessible heading remains one coherent string. Without JavaScript and for reduced motion, every word is fully opaque.

## 5.16 Pinned case-study sequence

The three homepage case studies may form one pinned desktop stage over approximately `320svh`. Each step reveals the next image using a vertical clip-path and swaps the associated text with opacity and a short `translateY`. The stage is enabled only at `1024px` and above when reduced motion is not requested. Mobile, reduced-motion, and no-JavaScript experiences render the same projects as a complete vertical stack.

# 6. Page and Route Transitions

The export defines an initial intro but no route-transition choreography. Production must not invent full-page wipes or transition overlays.

For App Router navigation:

- keep the fixed header stable
- let the next page render normally
- reset or preserve scroll according to link intent
- run above-the-fold hero motion once on newly mounted route content only
- do not replay the intro curtain

# 7. Orchestration

Use one motion provider that exposes the user preference and shared variants. Section code may compose the approved recipes.

```tsx
const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};
```

Use `viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}` as the Framer Motion analogue of the export’s 90% viewport threshold.

# 8. Reduced Motion

When `prefers-reduced-motion: reduce` is active:

- skip the intro curtain
- render reveals, lines, and clips in final state
- disable parallax
- disable custom cursor
- remove smooth scrolling
- keep instant state feedback
- allow non-spatial color, underline, and focus changes with near-zero duration

The server-rendered initial state should be visible. Hydration must not briefly hide content before the preference is known.

# 9. Performance

- Animate `transform`, `opacity`, and the approved clip reveal only.
- Do not animate `top`, `left`, width, height, padding, or margins.
- Use one scroll source, not one listener per element.
- Avoid permanent `will-change`.
- Pause continuous effects when the document is hidden.
- Lazy-load Framer Motion features with `LazyMotion`.
- Do not block Largest Contentful Paint on intro animation.
- Do not animate layout around loaded media; reserve aspect ratio.

# 10. Best Practices

- Group siblings under one stagger controller.
- Keep buttons responsive during entrances.
- Use hover motion only where it communicates clickability.
- Test keyboard, touch, and reduced-motion paths separately.
- Prefer opacity-only fallback when clip-path performance is poor.
- Record motion in visual regression videos for key sections.

# 11. Rules

- MUST use the two exported easing curves.
- MUST honor reduced motion on first render.
- MUST use one-time viewport reveals.
- MUST keep custom cursor optional and preserve the native pointer.
- MUST NOT use bounce, spring, elastic, rotate-in, 3D flip, or looping decorative motion.
- MUST NOT invent route wipes.
- MUST NOT sequence critical information behind long delays.
- MUST NOT animate layout properties.
- SHOULD limit editorial reveal groups to roughly 1.2 seconds before all essential content is visible.

# 12. Examples

## Correct

```tsx
<motion.div
  variants={reveal}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
/>
```

## Incorrect

```tsx
<motion.div
  animate={{ rotate: 360, scale: [0.8, 1.1, 1] }}
  transition={{ type: "spring", repeat: Infinity }}
/>
```

# 13. Implementation Notes

- Put shared recipes in `src/lib/motion.ts`.
- Keep `Reveal`, `LineReveal`, `ImageReveal`, and `ParallaxMedia` as the only general motion wrappers.
- `LineReveal` requires a visually split representation plus a single accessible text node.
- Use Framer Motion’s `useReducedMotion`; pair it with CSS media queries for pre-hydration safety.
- Use `motion/react` APIs compatible with the installed Framer Motion version.
- Keep the intro in the root layout so it runs on a full load but does not replay during App Router navigation.

# 14. Decision Log

## Decision 001 — Export timings are preserved

Editorial reveals use the longer 1–1.2 second timings visible in the website, while component state changes use 160–520ms foundation tokens.

## Decision 002 — No invented route transition

The design export supplies an initial curtain only.

## Decision 003 — Motion is progressive enhancement

All content is meaningful and usable without the motion layer.

## Decision 004 — Custom cursor is optional

Its exported appearance is documented, but accessibility and device capability determine whether it runs.

## Decision 005 — Flat scrim replaces gradient overlay

The sole exported gradient conflicts with the system-wide no-gradient rule and is normalized to a flat scrim.

## Decision 006 — External interaction reference is adapted, not cloned

The owner selected The Bend Club for entrance and scroll pacing. MAVARI adopts the interaction principles—session entrance, word emphasis, pinned clip transitions, and staggered tiles—using MAVARI assets, type, colour, geometry, content, accessibility rules, and approved easing. No third-party copy, imagery, or source code is copied.

## Decision 007 — Entrance replays on full refresh

The owner expects the entrance to remain reviewable and visible. It therefore runs on every full page load or hard refresh, while remaining disabled for reduced motion and client-side route changes.

## Decision 008 — Entrance is shortened for repeat visits

The production timing is capped at roughly 1.85 seconds. This keeps the Bend Club-inspired sense of
occasion while reducing the delay before the already-rendered homepage becomes visible.

# 15. Related Documents

- `04_VISUAL_LANGUAGE.md`
- `09_UX_PRINCIPLES.md`
- `10_DESIGN_TOKENS.md`
- `11_COMPONENT_LIBRARY.md`
- `12_LAYOUT_SYSTEM.md`
- `26_ACCESSIBILITY.md`
- `28_TESTING_QA.md`
- `30_PERFORMANCE_BUDGETS.md`
