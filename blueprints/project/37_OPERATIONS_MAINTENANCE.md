# MAVARI Creative Studio

# Operations and Maintenance

**Document:** 37_OPERATIONS_MAINTENANCE.md  
**Version:** 1.0  
**Status:** Approved operational baseline  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

The website is a long-lived business system. Maintenance covers content quality, dependency updates, security, performance, analytics, backups, accounts, and incident learning.

# 2. Objectives

- Keep the site trustworthy and current.
- Prevent gradual design/content drift.
- Maintain recoverability.
- Give recurring work a clear cadence.

# 3. Cadence

## Weekly

- review enquiry delivery issues
- review critical errors/uptime
- verify scheduled/published content as needed

## Monthly

- analytics and conversion review
- broken links and 404s
- dependency/security review
- performance trend review
- content freshness spot check

## Quarterly

- full route/content/SEO audit
- accessibility regression sample
- provider/user access review
- backup/restore confidence review
- design-system drift audit
- success-metric review

## Annually

- domain/DNS/renewals
- legal/privacy review
- font/media license archive review
- vendor/cost/retention review
- roadmap and architecture review

# 4. Content Maintenance

Archive expired work carefully, refresh service descriptions, validate contact details, update redirects, and avoid publishing for cadence alone. Journal quality matters more than volume.

# 5. Technical Maintenance

- Apply security patches promptly.
- Batch routine upgrades with tests.
- Review major Next.js/React/Sanity upgrades as projects.
- Rotate secrets and remove former users.
- Keep runbooks and environment inventory current.

# 6. Incident Flow

```text
Detect → assess severity → contain → communicate → recover
→ verify → document → prevent recurrence
```

Critical issues include site outage, enquiry failure, draft exposure, credential compromise, or unlawful content/data exposure.

# 7. Best Practices

- Assign an owner for every recurring task.
- Keep a changelog/incident log.
- Test restore and rollback, not just backup creation.
- Review real field data.
- Retire unused integrations.

# 8. Rules

- MUST maintain provider/domain ownership records.
- MUST review access and secrets regularly.
- MUST verify backups before risky migrations.
- MUST NOT allow dependency upgrades to silently alter design.
- MUST NOT keep unused third-party scripts.
- SHOULD conduct quarterly design and content drift reviews.

# 9. Examples

```text
Quarterly drift audit:
- headings still Agata
- body/UI still Geist
- no new palette/radius/gradient
- section compositions remain approved
- services still match scope
```

# 10. Implementation Notes

- Keep runbooks near project docs.
- Configure renewal reminders with more than one owner.
- Export/backup Sanity production before migrations.
- Retain incident evidence without personal form content.
- Rebaseline performance only after an approved architectural change.

# 11. Decision Log

## Decision 001 — Quarterly drift audit

Long-term visual integrity requires active review.

## Decision 002 — Major upgrades are projects

Framework/CMS major changes receive planning, preview, and rollback work.

## Decision 003 — Recovery is tested

Untested backups and rollbacks are not operational safeguards.

# 12. Related Documents

- `02_SUCCESS_METRICS.md`
- `17_CONTENT_WORKFLOWS.md`
- `29_SECURITY_PRIVACY.md`
- `32_MONITORING_OBSERVABILITY.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
- `38_LAUNCH_PLAN.md`
