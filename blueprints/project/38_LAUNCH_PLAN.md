# MAVARI Creative Studio

# Launch Plan

**Document:** 38_LAUNCH_PLAN.md  
**Version:** 1.0  
**Status:** Approved launch framework  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Launch is a controlled transition from approved staging to an observable, recoverable production site. It includes content freeze, technical checks, DNS/email verification, monitoring, and post-launch validation.

# 2. Objectives

- Launch without avoidable content, lead, SEO, or access failures.
- Establish a clear go/no-go decision.
- Make rollback immediate if critical paths fail.
- Capture a stable baseline.

# 3. Pre-Launch

- Definition of Done passed.
- Production content approved.
- Placeholder/fictitious export content scan clean.
- Redirects, sitemap, robots, canonical metadata checked.
- Accessibility and performance reports approved.
- Enquiry email domain and delivery tested.
- Analytics/consent tested.
- Webhook/revalidation and preview tested.
- Monitoring/alerts and runbooks active.
- DNS, domains, SSL, and account ownership confirmed.
- Latest known-good deployment and content backup identified.

# 4. Launch Window

- Declare content/code freeze.
- Record current DNS and deployment state.
- Deploy/promote production.
- Apply DNS changes if required.
- Verify TLS and canonical redirects.
- Run smoke suite.
- Submit/verify sitemap.
- Observe errors, Web Vitals, and enquiry delivery.

# 5. Smoke Tests

```text
Home loads and primary CTA works
Header/footer links work
Work and journal index/detail routes work
Contact validation and real controlled submission work
CMS publish updates the website
Preview shows drafts and exits safely
404/redirects behave correctly
Metadata/social image/robots are correct
Mobile menu (if approved) and keyboard navigation work
```

# 6. Go/No-Go

No-go:

- enquiry pipeline unavailable
- draft/private content exposed
- widespread 5xx or broken navigation
- severe accessibility blocker
- wrong domain/indexing behavior
- missing legal/privacy requirement

Non-critical cosmetic issues require an owner and a scheduled fix.

# 7. Post-Launch

First 24 hours: active monitoring and form delivery checks.  
First week: analytics sanity, 404s, search indexing, field performance, content corrections.  
30 days: launch retrospective and baseline review.

# 8. Best Practices

- Launch during an attended window.
- Avoid simultaneous major content and infrastructure changes.
- Keep communications concise and factual.
- Test rollback before it is needed.
- Preserve reports/screenshots as launch baseline.

# 9. Rules

- MUST have named go/no-go and rollback authority.
- MUST complete a controlled production enquiry.
- MUST monitor after deployment.
- MUST NOT launch with placeholder content.
- MUST NOT index staging/preview.
- MUST NOT change DNS without recording prior values.
- SHOULD keep launch scope frozen.

# 10. Examples

```text
Rollback trigger:
Three consecutive production enquiry failures or verified draft exposure
→ disable affected path / promote known-good deployment
→ rotate secrets if relevant
→ verify recovery
```

# 11. Implementation Notes

- Store exact operational contacts securely, not in public docs.
- Lower DNS TTL in advance only when migration requires it.
- Coordinate Resend/Sanity/Vercel domain configuration.
- Capture Lighthouse, axe, screenshots, and route manifest at launch.
- Record the production commit/deployment ID.

# 12. Decision Log

## Decision 001 — Enquiry is launch-critical

The website’s primary business conversion must be operational.

## Decision 002 — Attended launch

The small team must be available to verify and recover.

## Decision 003 — 30-day retrospective

Field data and real operations validate assumptions after launch.

# 13. Related Documents

- `25_SEO_METADATA.md`
- `30_PERFORMANCE_BUDGETS.md`
- `32_MONITORING_OBSERVABILITY.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
- `36_DEFINITION_OF_DONE.md`
- `37_OPERATIONS_MAINTENANCE.md`
