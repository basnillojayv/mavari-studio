# MAVARI Creative Studio

# Claude Code Workflow and Context

**Document:** 39_CLAUDE_CODE_WORKFLOW.md  
**Version:** 1.0  
**Status:** Approved agent context  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This document gives coding agents the non-negotiable context needed before changing MAVARI. It does not replace the detailed blueprints.

# 2. Objectives

- Prevent hallucinated layouts, services, claims, and technology.
- Direct agents to the correct source of truth.
- Keep changes scoped, tested, and reviewable.
- Preserve the founders’ long-term brand intent.

# 3. Project Truth

MAVARI is a premium husband-and-wife creative agency. Faith influences internal values but is not used as marketing. Travel informs creative perspective but is not a service. The name derives from the founders’ children and has no public meaning.

Approved services are exactly:

- Website Design
- Web Development
- Brand Identity
- Creative Marketing
- Social Media Management
- Instagram Management
- Canva Graphic Design
- GoHighLevel Automation
- Sanity CMS

Photography, videography, and travel are excluded.

# 4. Design Truth

- Claude Design export is the visual source.
- Agata for all headings; Geist for body/UI.
- Approved palette is documented in `10_DESIGN_TOKENS.md`.
- Layouts and animation recipes are fixed by `12` and `13`.
- Square surfaces, restrained hairlines, no decorative gradients.
- Mock Stockholm/team/project/stat content is never production truth.

# 5. Technical Truth

Next.js 16 App Router, React 19, TypeScript, Tailwind v4, Framer Motion, Sanity, shadcn/ui, React Hook Form, Zod, Vercel, Resend, Google Analytics, Vercel Analytics.

Server Components are default. CMS data passes through typed queries and view models.

# 6. Source Priority

1. explicit current owner instruction
2. approved blueprint decision
3. Claude Design export for visual evidence
4. existing production code/tests
5. reasonable implementation convention

If sources conflict, stop and record the conflict; do not silently invent.

# 7. Best Practices

- Read the relevant blueprint before editing.
- Inspect current code and working-tree changes.
- Make the smallest complete change.
- Validate with targeted tests and visual evidence.
- Update decision logs when making a lasting choice.

# 8. Rules

- MUST preserve user changes.
- MUST cite the blueprint governing a change.
- MUST ask for a design decision when the export is silent and the choice materially changes appearance.
- MUST NOT invent case studies, testimonials, founders, addresses, statistics, or service scope.
- MUST NOT replace Agata/Geist or alter the logo.
- MUST NOT add trendy UI patterns.
- MUST NOT edit source/reference assets destructively.
- SHOULD leave the repository passing checks.

# 9. Examples

```text
Request: “Add a carousel to featured work.”
Response: identify that the approved export uses alternating editorial rows;
do not implement the carousel without explicit design authorization.
```

# 10. Implementation Notes

- Link this file from root `AGENTS.md`/`CLAUDE.md` without duplicating all content.
- Keep the root agent file short and route tasks to numbered blueprints.
- Include repository commands only after the actual package scripts exist.
- Never place secrets or private founder details in AI context.

# 11. Decision Log

## Decision 001 — Blueprint routing over giant prompt

Agents read the relevant authoritative document instead of relying on a stale monolith.

## Decision 002 — Mock export content is explicitly unsafe

Visual fixtures are a known hallucination risk.

## Decision 003 — Material design gaps require owners

Agents may solve implementation details, not create new art direction.

# 12. Related Documents

- `00_PROJECT_OVERVIEW.md`
- `01_PRODUCT_REQUIREMENTS.md`
- `10_DESIGN_TOKENS.md`
- `11_COMPONENT_LIBRARY.md`
- `12_LAYOUT_SYSTEM.md`
- `13_ANIMATION_SYSTEM.md`
- `40_IMPLEMENTATION_CHECKLIST.md`
