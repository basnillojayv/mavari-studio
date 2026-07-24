# MAVARI Creative Studio

# Environments and Deployment

**Document:** 33_ENVIRONMENTS_DEPLOYMENT.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Vercel hosts the website with local, preview, staging, and production contexts. Sanity datasets and third-party credentials must align with those contexts without leaking drafts or test data.

# 2. Objectives

- Make every deployment reproducible.
- Keep production isolated.
- Provide useful previews for code and content.
- Make rollback quick and understood.

# 3. Environment Matrix

| Environment | Website               | Sanity     | Email          | Analytics        | Indexing |
| ----------- | --------------------- | ---------- | -------------- | ---------------- | -------- |
| local       | localhost             | staging    | test/mock      | off              | no       |
| preview     | Vercel preview        | staging    | test/allowlist | off              | no       |
| staging     | stable staging domain | staging    | allowlist      | staging property | no       |
| production  | canonical domain      | production | live           | production       | yes      |

# 4. Configuration

Validate environment variables at startup. Separate public values from secrets. Expected groups:

- Sanity project/dataset/API version
- Sanity preview token/webhook secret
- Resend key/from/to
- canonical site URL
- analytics IDs/flags
- rate-limit provider values if used

# 5. Deployment Flow

```text
Pull request → checks → preview → design/content/QA approval
→ merge main → production deployment → smoke tests
→ observe → close release
```

Database/schema migrations and content changes have explicit ordering and rollback notes.

# 6. Rollback

- Website: promote the last known-good Vercel deployment.
- Content: republish known-good document/history or restore dataset backup.
- Secret: rotate, update environments, redeploy, invalidate compromised access.
- Schema: use forward-compatible migrations; do not rely on code rollback alone after destructive content migration.

# 7. Best Practices

- Protect production branch and environment.
- Use preview URLs for review.
- Keep staging representative but synthetic.
- Run smoke tests after deployment.
- Record domain, DNS, and provider ownership.

# 8. Rules

- MUST no-index preview/staging.
- MUST use separate staging and production datasets/credentials.
- MUST validate required variables.
- MUST NOT send test enquiries to real recipients.
- MUST NOT run destructive migrations during ordinary deploy.
- SHOULD retain a known-good rollback deployment.

# 9. Examples

```text
Production gate:
[x] CI green
[x] Preview approved
[x] Content/schema order confirmed
[x] Environment validation green
[x] Rollback target identified
```

# 10. Implementation Notes

- Configure exact allowed preview origins in Sanity.
- Use Vercel environment-scoped variables.
- Keep production domain redirects and `www` policy explicit.
- Verify Resend domain DNS before launch.
- Add deployment annotations to monitoring/analytics.

# 11. Decision Log

## Decision 001 — Stable staging environment

Content and integration review needs a predictable URL beyond per-PR previews.

## Decision 002 — Environment-aligned providers

No preview should accidentally use production content, mail recipients, or analytics.

## Decision 003 — Rollback is multi-system

Code rollback alone may not undo content/schema changes.

# 12. Related Documents

- `14_CMS_ARCHITECTURE.md`
- `19_TECHNICAL_ARCHITECTURE.md`
- `29_SECURITY_PRIVACY.md`
- `32_MONITORING_OBSERVABILITY.md`
- `34_GIT_CI_CD.md`
- `38_LAUNCH_PLAN.md`
