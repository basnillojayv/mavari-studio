# MAVARI Creative Studio

# Repository Structure

**Document:** 21_REPOSITORY_STRUCTURE.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

The repository structure makes ownership, runtime boundaries, and source-of-truth documents obvious. It favors feature clarity over deep abstraction.

# 2. Objectives

- Make files predictable for humans and AI tools.
- Prevent duplicated utilities and components.
- Keep generated, public, server-only, and editorial code distinct.
- Preserve blueprints as implementation authority.

# 3. Target Structure

```text
blueprints/
public/
  brand/
  images/
src/
  app/
  components/
    ui/
    content/
    sections/
    site/
  data/
  lib/
  sanity/
    schemaTypes/
    queries/
  styles/
  types/
tests/
  e2e/
  visual/
scripts/
```

# 4. Naming

- React components: `PascalCase.tsx`
- utilities/data modules: `kebab-case.ts`
- routes: lowercase kebab-case
- schema names: camelCase API name
- constants: `SCREAMING_SNAKE_CASE`
- tests: colocated unit tests or mirrored e2e names

Index/barrel files are allowed only at stable package boundaries. Avoid barrels that hide cycles.

# 5. Blueprint Structure

Use the exact directories:

```text
product/
branding/
ux/
design-system/
cms/
development/
performance/
project/
ai/
```

Correct the existing `design system` and `performace` directory names during documentation integration.

# 6. Best Practices

- Keep one clear public export per module.
- Co-locate component-specific tests.
- Put generated Sanity types in a clearly marked generated file.
- Keep scripts idempotent.
- Add README files only where a folder’s purpose is not evident.

# 7. Rules

- MUST keep `sources/` reference material read-only where present.
- MUST NOT commit secrets, build output, or local Sanity data.
- MUST NOT create `utils.ts` dumping grounds.
- MUST NOT duplicate design tokens across files.
- SHOULD keep files under a readable scope and split by responsibility.

# 8. Examples

```text
src/components/sections/selected-work.tsx
src/data/projects.ts
src/sanity/queries/projects.ts
```

# 9. Implementation Notes

- Add path aliases such as `@/components`, `@/data`, and `@/lib`.
- Configure case-sensitive import checking in CI.
- Add CODEOWNERS only if team workflow needs it.
- Store ADRs or decision records under `blueprints/project/`.

# 10. Decision Log

## Decision 001 — Exact blueprint folder names

Hyphenated `design-system` and correctly spelled `performance` are canonical.

## Decision 002 — Layer-first component structure

It mirrors the component system without over-fragmenting by page.

# 11. Related Documents

- `19_TECHNICAL_ARCHITECTURE.md`
- `22_COMPONENT_IMPLEMENTATION.md`
- `34_GIT_CI_CD.md`
- `39_CLAUDE_CODE_WORKFLOW.md`
