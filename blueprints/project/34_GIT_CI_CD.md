# MAVARI Creative Studio

# Git and CI/CD

**Document:** 34_GIT_CI_CD.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

GitHub is the code record. Changes move through small branches, reviewed pull requests, automated checks, Vercel previews, and protected production deployment.

# 2. Objectives

- Keep changes reviewable and reversible.
- Enforce type, quality, test, build, and security checks.
- Tie design changes to blueprints.
- Avoid long-lived branch drift.

# 3. Branching

- `main` is deployable and protected.
- Use short-lived branches: `feat/`, `fix/`, `docs/`, `chore/`.
- Rebase/update before final merge according to repository policy.
- Prefer squash merge for a clean change-level history unless preserving commits adds value.

# 4. Pull Request Contract

Include:

- outcome and scope
- blueprint/issue links
- screenshots at relevant viewports for UI changes
- testing performed
- accessibility/performance impact
- content/schema migration notes
- rollback considerations

# 5. Required Checks

```text
format/lint
typecheck
unit/component tests
integration tests
production build
Sanity type generation drift
critical e2e smoke
dependency/secret scanning
visual checks when UI changes
```

# 6. Releases

Production deploys from `main`. Use version tags/releases when meaningful milestones need a durable record. Urgent fixes still pass the smallest safe check set and receive post-incident follow-up.

# 7. Best Practices

- Keep PRs focused.
- Review generated changes separately.
- Use conventional, imperative commit subjects.
- Resolve review threads explicitly.
- Delete merged branches.

# 8. Rules

- MUST keep `main` green and protected.
- MUST review visual changes against the export and blueprints.
- MUST NOT commit secrets or bypass failed required checks without documented emergency authority.
- MUST NOT combine unrelated refactors with urgent fixes.
- SHOULD use preview deployment as the review artifact.

# 9. Examples

```text
feat(work): add Sanity-backed project index
fix(contact): preserve form values after provider timeout
docs(design-system): record 1320px container decision
```

# 10. Implementation Notes

- Configure Dependabot or equivalent with controlled cadence.
- Cache dependencies safely in CI.
- Store failed Playwright screenshots/traces as artifacts.
- Require approval for production environment if the team prefers a manual gate.
- Add CODEOWNERS later only if ownership becomes non-obvious.

# 11. Decision Log

## Decision 001 — Trunk-based workflow

Short branches suit the small team and Vercel preview model.

## Decision 002 — Visual evidence in PRs

The design is a production contract, not subjective polish.

## Decision 003 — Generated type drift fails CI

Schema/query changes must update their checked contracts.

# 12. Related Documents

- `21_REPOSITORY_STRUCTURE.md`
- `28_TESTING_QA.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
- `36_DEFINITION_OF_DONE.md`
- `39_CLAUDE_CODE_WORKFLOW.md`
