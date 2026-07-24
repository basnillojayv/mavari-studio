# MAVARI Creative Studio

# AI Implementation Checklist

**Document:** 40_IMPLEMENTATION_CHECKLIST.md  
**Version:** 1.0  
**Status:** Approved execution checklist  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This is the repeatable checklist Claude Code or another coding agent follows for every implementation task. It turns the blueprint set into an execution discipline.

# 2. Objectives

- Make agent work consistent and verifiable.
- Prevent scope expansion and design invention.
- Protect existing work and content.
- Produce useful handoff evidence.

# 3. Before Work

- Restate the requested outcome.
- Read repository instructions.
- Inspect status and relevant files.
- Read all related blueprints.
- Identify the visual export evidence when UI is involved.
- Identify content, security, accessibility, performance, and migration risk.
- Record assumptions that could affect scope.

# 4. During Work

- Use existing tokens/components/layout patterns.
- Keep Server Components by default.
- Validate external input.
- Preserve semantic HTML and keyboard behavior.
- Use real typed fixtures, not fictional public content.
- Keep changes focused.
- Add/update tests with behavior.
- Update related documentation/decisions.

# 5. UI Verification

- compare 375, 768, 1280, and 1440 widths
- verify Agata/Geist
- verify colors, square corners, hairlines, spacing, and line breaks
- verify hover, focus, pressed, disabled, loading, error, success
- verify reduced motion and coarse pointer
- verify no layout shift/overflow

# 6. Data and CMS Verification

- query returns explicit fields
- generated type passes
- mapper handles missing optional values
- draft/archive/future/consent filters work
- cache tags and webhook mapping exist
- editor preview matches route

# 7. Form/Integration Verification

- shared Zod validation
- server-side validation and limits
- secrets remain server-only
- errors preserve data
- provider failure tested
- no personal data in logs/analytics

# 8. Before Handoff

- format/lint/typecheck/tests/build pass
- relevant visual/e2e/accessibility/performance checks pass
- inspect final diff for unrelated changes
- confirm no secrets/placeholders/console noise
- summarize outcome, files, tests, assumptions, and remaining decisions

# 9. Best Practices

- Use targeted inspection before broad refactors.
- Prefer completing one vertical slice.
- Provide concrete evidence.
- Stop when missing authority would change design or business scope.
- Distinguish blocker from optional improvement.

# 10. Rules

- MUST follow relevant numbered blueprints.
- MUST preserve uncommitted user work.
- MUST test in proportion to risk.
- MUST NOT silently resolve material design gaps.
- MUST NOT claim checks passed unless run.
- MUST NOT publish/deploy unless explicitly in scope.
- SHOULD leave a concise, actionable handoff.

# 11. Examples

```text
Handoff:
Implemented the exported Selected Work composition with Sanity data.
Verified: typecheck, component tests, Playwright at four viewports, axe.
Decision needed: none.
Known limitation: project imagery is staging placeholder content.
```

# 12. Implementation Notes

- Mirror this checklist in pull request templates where useful.
- Keep exact commands in repository-specific contributor docs once scripts exist.
- Agent-generated screenshots belong in test artifacts, not public assets.
- If a blueprint is outdated, update/approve it before coding against a new direction.

# 13. Decision Log

## Decision 001 — No unverified completion claims

The handoff distinguishes run checks from recommendations.

## Decision 002 — Design review uses fixed viewports

They correspond to the export and responsive contract.

## Decision 003 — Deployment is separate authority

Implementation completion does not imply permission to publish.

# 14. Related Documents

- `36_DEFINITION_OF_DONE.md`
- `39_CLAUDE_CODE_WORKFLOW.md`
- `28_TESTING_QA.md`
- `34_GIT_CI_CD.md`
- all task-relevant numbered blueprints
