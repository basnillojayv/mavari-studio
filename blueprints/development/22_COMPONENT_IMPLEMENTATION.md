# MAVARI Creative Studio

# Component Implementation

**Document:** 22_COMPONENT_IMPLEMENTATION.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This document governs how the approved component inventory is translated into production React and shadcn/ui code.

# 2. Objectives

- Preserve the exported appearance.
- Reuse behavior without creating a generic design framework.
- Keep types, semantics, tests, and variants explicit.
- Limit client JavaScript.

# 3. Build Order

1. tokens and fonts
2. layout primitives
3. core and form primitives
4. navigation/overlay behavior
5. content composites
6. site shell
7. exported sections
8. pages

# 4. Variant Strategy

Use `class-variance-authority` for closed visual variants. Variants must be listed in `11_COMPONENT_LIBRARY.md`; adding one requires a design decision.

```ts
const buttonVariants = cva(base, {
  variants: {
    variant: { primary, secondary, ghost, accent },
    size: { sm, md, lg },
  },
});
```

# 5. Server/Client Rules

Static primitives and content components remain Server Component-compatible. Client wrappers own:

- Dialog/Sheet open state
- form state
- Accordion/Tabs behavior
- motion/viewport observers
- mobile menu state after approval

# 6. States

Every interactive component defines:

- rest
- hover where supported
- active/pressed
- focus-visible
- disabled
- pending where applicable
- invalid/error where applicable

Focus uses the soft olive ring. Disabled opacity is 0.4. Press may settle by 1px but must not use aggressive scale.

# 7. Best Practices

- Compose shadcn/Radix behavior rather than forking internals.
- Forward refs and preserve native attributes.
- Use semantic props before escape-hatch classes.
- Add accessible names at the call site.
- Keep visual content out of pseudo-elements when it matters.

# 8. Rules

- MUST implement the inventory in `11_COMPONENT_LIBRARY.md`.
- MUST preserve square form language.
- MUST keep route navigation as links.
- MUST NOT accept raw hex/color props.
- MUST NOT use arbitrary inline styles in production components.
- MUST NOT make whole pages client components for motion.
- SHOULD expose slots/children before highly specific content props.

# 9. Examples

```tsx
<IconButton aria-label="Close enquiry">
  <X aria-hidden strokeWidth={1.5} />
</IconButton>
```

# 10. Implementation Notes

- Add Storybook only if it will be maintained; otherwise use a development specimen route.
- Test ref forwarding and polymorphic links.
- Keep icon stroke at 1.5 and size controlled by component.
- Add axe checks to interactive primitive tests.
- Do not copy the export’s inline JSX implementation directly.

# 11. Decision Log

## Decision 001 — Closed variants

The library stays brand-specific instead of becoming an unbounded toolkit.

## Decision 002 — shadcn/Radix for behavior

Accessible mechanics are reused while visuals follow MAVARI.

## Decision 003 — Client islands

Interactivity does not force server-renderable content into the client.

# 12. Related Documents

- `10_DESIGN_TOKENS.md`
- `11_COMPONENT_LIBRARY.md`
- `13_ANIMATION_SYSTEM.md`
- `21_REPOSITORY_STRUCTURE.md`
- `26_ACCESSIBILITY.md`
- `28_TESTING_QA.md`
