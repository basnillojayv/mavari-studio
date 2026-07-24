# MAVARI Creative Studio

# Component Library

**Document:** 11_COMPONENT_LIBRARY.md  
**Version:** 1.1  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24  
**Source of Truth:** `MAVARI Design System.zip`

---

# 1. Overview

This document translates the 23 primitives and the repeated page-level patterns in the Claude Design export into a production component system for Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, and Sanity.

The production library must reproduce the exported visual result while replacing prototype-only implementation details with accessible semantics, typed APIs, and server-first composition.

# 2. Objectives

- Preserve the exported component appearance and density.
- Avoid page-specific duplicates.
- Keep primitives composable and content-agnostic.
- Build accessibility into APIs and states.
- Separate Sanity data adapters from presentation.
- Establish a stable inventory Claude Code can implement without inventing UI.

# 3. Component Layers

| Layer     | Responsibility                 | Examples                     |
| --------- | ------------------------------ | ---------------------------- |
| Primitive | one interaction or visual role | Button, Input, Divider       |
| Composite | small reusable content pattern | ProjectCard, Testimonial     |
| Section   | exported page composition      | SelectedWork, ProcessSection |
| Shell     | global website behavior        | Header, Footer, EnquiryPanel |
| Adapter   | maps CMS data to view props    | ProjectCardFromSanity        |

Primitives and composites must not query Sanity. Sections may receive view models. Server components fetch and map content; client components are limited to actual interaction or motion boundaries.

# 4. Exported Primitive Inventory

## 4.1 Core

### Button

Variants:

- `primary`: navy fill, linen text, navy border
- `secondary`: transparent, navy text, strong hairline
- `ghost`: transparent with transparent border
- `accent`: olive fill, linen text, olive border

Sizes:

| Size | Padding     | Type   |
| ---- | ----------- | ------ |
| `sm` | `8px 16px`  | `13px` |
| `md` | `12px 24px` | `15px` |
| `lg` | `16px 34px` | `16px` |

All buttons are square, Geist medium, `0.02em` tracking, and at least 44px high on touch layouts. Use a real link when navigation is the outcome.

### IconButton

Exported dimensions are `32`, `40`, and `48px`. Production enforces a 44px effective hit area even when the visible glyph is smaller. Every icon-only control requires an accessible name.

### Tag and Badge

Small uppercase Geist labels. Tags may be pill-shaped; badges remain square in the export. Variants are quiet, navy, sand, and olive. They communicate category/status, never primary action.

### Card

Variants are outline, raised, flat, and inverse with padding `0`, `20`, `28`, or `40px`. Production corrects the prototype radius conflict: every card is square. Use cards only when content is a real grouped unit; do not wrap every section in a card.

### Divider

A 1px rule with hairline, soft, strong, navy, or on-dark tone. Dividers are a primary editorial composition tool and must not be announced by screen readers unless they convey a meaningful thematic break.

### Eyebrow

Uppercase Geist `12px`, medium, `0.22em` tracking, optional two-digit number and 28px lead rule. Tones: muted, navy, olive, on-dark.

## 4.2 Forms

### Field, Input, Textarea, Select

The export uses:

- uppercase `12px` labels
- 10px label-to-control spacing
- paper fill or underline-only input
- 15px input text
- 1px soft/strong borders
- square corners
- 24px vertical gaps between fields

Production adds description, error, required, disabled, success, and pending states without changing the base geometry.

### Checkbox

20px square visible control with navy checked state. Production uses an SVG check, not the export’s Unicode glyph, and keeps the native input operable and focusable.

## 4.3 Navigation

### Breadcrumb

Uppercase `12px`, `0.1em` tracking, slash separators, muted ancestors, navy current page. Render an ordered list inside a labelled navigation region and include breadcrumb structured data where appropriate.

### Tabs

28px horizontal gap, hairline baseline, 14px bottom padding, active 1px navy rule. Implement roving keyboard focus and the ARIA tabs pattern only when content switches in place; use ordinary links for route filters.

### Pagination

36px visual controls in the export; production provides a 44px target. Current page uses navy fill. Prefer URL-backed pagination and server-rendered links.

## 4.4 Content

### ProjectCard

Image, optional Agata index, Agata title, and uppercase category/year metadata. Base media ratio is `4/3`; exported project lists also use `16/10`, `16/11`, and `4/5` through explicit variants.

### JournalCard

`4/3` media, olive category, Agata title, muted reading metadata. The exported `BlogCard` is named `JournalCard` in production to match information architecture.

### Stat

Fluid Agata value with uppercase Geist label. Use only for verified content; never ship prototype statistics.

### Testimonial

Centered Agata quote and uppercase attribution. Use semantic `figure`, `blockquote`, and `figcaption`. Decorative quotation marks are hidden from assistive technology.

### Accordion

Hairline rows, Agata trigger, olive plus icon rotating 45 degrees. Production uses the shadcn/Radix accordion for keyboard and screen-reader behavior. Animate measured grid rows or the Radix content variable, not an arbitrary `max-height: 400px`.

## 4.5 Feedback and Overlay

### Alert

Paper surface, hairline, compact dot/icon, title, and body. The prototype’s colored left border conflicts with the stated “no colored left-border accents” rule; production uses the status dot/icon and neutral border.

### Tooltip

Navy surface and linen `12px` text. Must work on keyboard focus and never contain essential information.

### EmptyState

Centered, dashed strong border, 48px icon region, Agata title, restrained body, optional action.

### Dialog

The exported modal is a centered paper panel up to `520px`, with navy scrim at 44% and 3px blur. Production uses shadcn/Radix Dialog for focus trapping, Escape, labelling, and restoration.

# 5. Website Shell Components

## 5.1 Header

- Fixed at the top with `z-index: 40`.
- Inner maximum width `1320px`.
- Padding `22px` vertically and shared page gutters horizontally.
- Wordmark height `25px` (owner-approved 30% increase from the exported `19px`).
- Geist navigation `13.5px` with fluid `18–34px` gaps.
- After 60px scroll: linen at 82% opacity, 12px blur, subtle saturation, and hairline bottom border.
- Desktop action: primary small “Start a project”.

The export does not provide a mobile menu design. Production must preserve the same wordmark, navigation hierarchy, action priority, square geometry, and surface treatment; the exact mobile disclosure pattern requires a design approval before implementation.

## 5.2 Footer

- Full navy surface.
- `80–120px` top space and `56px` bottom space.
- Large Agata CTA, sand italic emphasis, olive action.
- Linen icon around `92px`.
- Footer utility row separated by on-dark hairline.

Do not use exported Stockholm/address/email content unless verified in Global Settings.

## 5.3 EnquiryPanel

- Right-side panel, `480px`, maximum `92vw`.
- Paper surface and `24–46px` horizontal padding.
- Navy scrim at 44% with 3px blur.
- 550ms ease-out transform and 450ms scrim fade.
- Includes enquiry form and success state.

Use Dialog semantics even though the composition is a sheet. Lock body scroll, trap focus, close on Escape, and return focus to the trigger.

## 5.4 Experience Utilities

- `ScrollProgress`
- `Reveal`
- `LineReveal`
- `ImageReveal`
- `ParallaxMedia`
- optional fine-pointer custom cursor

These follow `13_ANIMATION_SYSTEM.md` and are client-only islands.

# 6. Exported Section Inventory

Implement these compositions; do not invent alternative layouts:

| Section             | Evidence                                                    |
| ------------------- | ----------------------------------------------------------- |
| HomeHero            | full viewport, large two-line display, lead and two actions |
| Manifesto           | 220px label rail plus 2.4fr statement                       |
| SelectedWork        | three-case-study pinned editorial sequence                   |
| CapabilitiesList    | numbered four-column editorial rows                         |
| ProcessSection      | navy four-step three-column rows                            |
| ImmersiveMediaBand  | 82vh full-width media with flat scrim and display line      |
| TestimonialsSection | centered narrow quote stack                                 |
| JournalTeaser       | responsive three-card grid                                  |
| StudioTeaser        | label rail plus statement/link                              |
| PageHero            | eyebrow, two-line display, optional lead                    |
| ProjectIndex        | regular responsive tile grid with a top filter bar          |
| StudioStory         | 220px label rail plus narrow prose                          |
| StatsBand           | inverse responsive stat grid                                |
| ValuesGrid          | auto-fit minimum 240px                                      |
| TeamGrid            | auto-fit minimum 220px and `4/5` portraits                  |
| Timeline            | 140px year rail plus content                                |
| ServicesList        | `80px / 1.1fr / 1.3fr` rows                                 |
| EngagementCards     | inverse auto-fit minimum 260px                              |
| JournalFeature      | `1.4fr / 1fr` media/content                                 |
| JournalGrid         | auto-fit minimum 260px                                      |
| ContactSplit        | auto-fit minimum 320px plus bordered form panel             |

# 7. Component API Rules

- Use discriminated unions for mutually exclusive variants.
- Forward refs for interactive primitives.
- Accept `className`, not arbitrary untyped `style`, in production APIs.
- Use `asChild` for polymorphism where shadcn/Radix provides it.
- Keep content props serializable across server/client boundaries.
- Expose media aspect as a controlled union: `landscape`, `wide`, `portrait`, `editorial`.
- Never accept raw color or radius props.
- Keep animation opt-in at section/composite level, not primitive level.

# 8. Best Practices

- Start from shadcn/ui behavior and replace visual classes with MAVARI tokens.
- Default to server components.
- Keep one component per file with colocated tests and stories/specimens.
- Render Sanity Portable Text through a controlled component map.
- Use `next/image` for all CMS images.
- Use Lucide at `1.5` stroke width and `currentColor`.
- Make loading, empty, error, and success states part of the component definition.

# 9. Rules

- MUST reproduce exported geometry, hierarchy, and density.
- MUST use semantic HTML and visible focus states.
- MUST keep buttons, fields, cards, dialogs, and media square.
- MUST make every touch target at least 44×44px.
- MUST NOT copy inline-style prototype components into production.
- MUST NOT query CMS data from primitives.
- MUST NOT expose fictional export content.
- MUST NOT add carousels, floating blobs, glass cards, marquees, or decorative UI not present in the export.
- SHOULD use native navigation links for route changes.
- SHOULD keep one visually dominant action per view.

# 10. Examples

```tsx
type ProjectCardProps = {
  href: string;
  title: string;
  category: string;
  year?: string;
  image: SanityImageSource;
  imageAlt: string;
  index?: string;
  aspect?: "landscape" | "wide" | "portrait" | "editorial";
};
```

```tsx
<Button asChild variant="primary" size="lg">
  <Link href="/contact">Start a project</Link>
</Button>
```

Do not use `<Button onClick={() => router.push(...)}` for ordinary navigation.

# 11. Implementation Notes

- Suggested folders: `src/components/ui`, `src/components/content`, `src/components/sections`, and `src/components/site`.
- shadcn primitives likely required: Button, Dialog, Sheet, Accordion, Tooltip, Form, Input, Textarea, Select, Checkbox.
- Use React Hook Form and Zod only for interactive forms.
- Build a development-only component specimen page before assembling pages.
- Add visual regression states at 375px, 768px, 1280px, and 1440px.
- The mobile header is the only major responsive component not explicitly designed in the export; block final implementation pending a constrained design decision.

# 12. Decision Log

## Decision 001 — 23 primitives retained

All exported primitives are represented, with production names aligned to site language.

## Decision 002 — Accessibility behavior may change; appearance may not

Radix/shadcn replaces prototype mechanics where needed while preserving the approved visual result.

## Decision 003 — Cards are square

The single rounded primitive is treated as an export inconsistency because the guideline and website repeatedly require square surfaces.

## Decision 004 — Prototype content is excluded

Component examples use neutral typed data; fictional names, projects, locations, and metrics are not defaults.

## Decision 005 — Mobile navigation requires approval

The export has no authored mobile menu composition. Engineering must not invent one silently.

## Decision 006 — Work tiles and homepage case-study stage are owner-approved

The owner explicitly replaced the alternating Work index with a filterable tile grid and requested the three homepage projects to read as case studies. The implementation keeps square geometry, hairlines, approved ratios, and accessible source order.

# 13. Related Documents

- `10_DESIGN_TOKENS.md`
- `12_LAYOUT_SYSTEM.md`
- `13_ANIMATION_SYSTEM.md`
- `15_CONTENT_MODELS.md`
- `22_COMPONENT_IMPLEMENTATION.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `26_ACCESSIBILITY.md`
- `28_TESTING_QA.md`
