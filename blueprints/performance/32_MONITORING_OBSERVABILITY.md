# MAVARI Creative Studio

# Monitoring and Observability

**Document:** 32_MONITORING_OBSERVABILITY.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Monitoring should answer: Is the site reachable? Are pages fast? Are enquiries being delivered? Is publishing revalidating? Are client/server errors increasing? The system stays intentionally small and actionable.

# 2. Objectives

- Detect user-impacting failures quickly.
- Protect the enquiry and publishing pipelines.
- Track performance and error trends.
- Avoid logging personal content.

# 3. Signals

## Availability

- production home and contact checks
- representative project and journal route checks

## Application

- server/route errors
- 404 rate
- enquiry acceptance and provider delivery failure
- webhook signature/revalidation failure
- preview enable failure

## Performance

- Core Web Vitals
- route latency
- cache hit/revalidation trends where available

## Content

- broken internal links
- missing required metadata/images
- stale sitemap/robots anomalies

# 4. Alerting

Alert only when action is required. Suggested severity:

- Critical: site unavailable, sustained enquiry failure, secret compromise
- High: publishing/revalidation broken, widespread route errors
- Medium: performance regression, broken links, rising 404s
- Low: editorial/schema hygiene issue

Each alert has owner, channel, runbook link, and recovery condition.

# 5. Logging

Structured fields may include timestamp, environment, operation, route template, status, duration, request/correlation ID, provider message ID, and error class.

Never log email addresses, names, briefs, tokens, cookies, webhook bodies, or draft content.

# 6. Best Practices

- Prefer provider/platform telemetry before adding another vendor.
- Sample noisy success logs.
- Retain errors only as long as operationally necessary.
- Test alerts before launch.
- Review incidents for systemic fixes.

# 7. Rules

- MUST monitor enquiry and revalidation paths.
- MUST redact personal and secret data.
- MUST separate staging from production alerts.
- MUST NOT alert on every single client error.
- MUST NOT add session replay by default.
- SHOULD link alerts to a short runbook.

# 8. Examples

```json
{
  "operation": "enquiry.send",
  "environment": "production",
  "status": "failed",
  "provider": "resend",
  "requestId": "opaque-id"
}
```

# 9. Implementation Notes

- Use Vercel logs/analytics and provider delivery telemetry first.
- Add external uptime checks from more than one route.
- Create synthetic enquiry monitoring only with a clearly marked address and cleanup policy.
- Define error-rate thresholds after baseline traffic exists.
- Keep an incident log in project operations documentation.

# 10. Decision Log

## Decision 001 — Small actionable signal set

Observability exists to support decisions, not collect everything.

## Decision 002 — Personal content is never logged

Request IDs and provider IDs provide correlation.

## Decision 003 — Critical pipelines get explicit checks

Website availability alone cannot prove enquiries or publishing work.

# 11. Related Documents

- `24_FORMS_LEAD_PIPELINE.md`
- `27_ANALYTICS.md`
- `29_SECURITY_PRIVACY.md`
- `30_PERFORMANCE_BUDGETS.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
- `37_OPERATIONS_MAINTENANCE.md`
