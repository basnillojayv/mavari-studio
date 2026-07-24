# MAVARI Creative Studio

# Definition of Done

**Document:** 36_DEFINITION_OF_DONE.md  
**Version:** 1.0  
**Status:** Approved release standard  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

“Done” means integrated, reviewed, tested, documented, observable, and safe to release—not merely coded.

# 2. Objectives

- Create one completion standard.
- Prevent hidden accessibility, content, performance, or operational debt.
- Make AI-generated implementation subject to the same bar.

# 3. Feature-Level Done

- Acceptance criteria satisfied.
- Visuals match the relevant blueprint/export at target viewports.
- Responsive, keyboard, touch, and reduced-motion states work.
- Loading, empty, error, disabled, and success states are handled.
- Types, tests, lint, and build pass.
- No secrets, placeholder claims, or console errors.
- Documentation/decision logs updated.
- Preview reviewed by an owner.

# 4. Content-Level Done

- Copy approved and factual.
- Media licensed, optimized, and described.
- References/links valid.
- SEO fields/canonical route complete.
- Consent verified for testimonial/client content.
- Mobile and desktop preview checked.

# 5. Release-Level Done

- All public routes and redirects pass.
- Enquiry delivery verified.
- CMS preview and revalidation verified.
- WCAG 2.2 AA audit has no unowned critical issue.
- Core Web Vitals/lab budgets pass or exception is approved.
- Analytics respects consent and sends no personal data.
- Monitoring and rollback tested.
- Legal/privacy copy approved.
- Production smoke test complete.

# 6. Best Practices

- Attach evidence, not “works for me”.
- Keep exceptions time-bound with owner.
- Automate objective checks.
- Use real content for final review.
- Reopen work when production verification fails.

# 7. Rules

- MUST meet all applicable checklists.
- MUST record approved exceptions.
- MUST NOT mark placeholder content as complete.
- MUST NOT skip visual or accessibility review for AI-generated code.
- MUST NOT close release work before smoke verification.
- SHOULD include screenshots/test links in review.

# 8. Examples

```text
Exception:
Journal image payload exceeds route budget by 40KB.
Owner: …
Reason: …
Expiry/remediation: …
Approval: …
```

# 9. Implementation Notes

- Convert objective items into CI and pull request templates.
- Maintain a release checklist in version control.
- Keep owners and dates in the project tracker.
- Review this definition after the first production release.

# 10. Decision Log

## Decision 001 — Evidence-based completion

Review artifacts and checks are part of the deliverable.

## Decision 002 — Exceptions expire

An exception is tracked debt, not a permanent silent waiver.

## Decision 003 — Production verification closes release

Deployment success alone is insufficient.

# 11. Related Documents

- `28_TESTING_QA.md`
- `30_PERFORMANCE_BUDGETS.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
- `34_GIT_CI_CD.md`
- `38_LAUNCH_PLAN.md`
- `40_IMPLEMENTATION_CHECKLIST.md`
