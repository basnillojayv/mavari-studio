# MAVARI Creative Studio

# Security and Privacy

**Document:** 29_SECURITY_PRIVACY.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

MAVARI is a public marketing site with CMS preview, webhook, analytics, and enquiry surfaces. Security focuses on secret isolation, input validation, abuse resistance, dependency hygiene, and minimal personal data.

# 2. Objectives

- Protect CMS and email credentials.
- Prevent injection, forged webhooks, spam, and accidental draft exposure.
- Collect and retain the least personal data necessary.
- Make incident response practical.

# 3. Threat Boundaries

Untrusted:

- route params and query strings
- form bodies
- CMS rich text and external links
- webhook requests until verified
- browser storage
- third-party scripts

Trusted only after validation:

- parsed environment configuration
- signed Sanity webhook
- authenticated preview session
- server-side provider responses

# 4. Controls

- Zod validation and body-size limits
- HTML escaping/plain-text emails
- signed webhook verification with replay considerations
- Draft Mode authorization and secure cookies
- strict secret separation
- security headers and restrictive Content Security Policy
- rate limiting for enquiry/preview endpoints
- dependency and secret scanning
- no raw HTML from CMS

# 5. Privacy

- Publish a clear privacy notice.
- Document purposes, providers, retention, and contact route.
- Do not store enquiry briefs in analytics or logs.
- Minimize IP retention in custom systems.
- Define deletion handling for enquiries.
- Obtain necessary consent before optional analytics.

# 6. Best Practices

- Rotate compromised credentials immediately.
- Use separate staging/production secrets.
- Grant least-privilege Sanity tokens.
- Review third-party scripts quarterly.
- Keep backups and recovery instructions.

# 7. Rules

- MUST keep all secrets server-side.
- MUST verify webhook signatures before revalidation.
- MUST sanitize/escape user and CMS content at output boundaries.
- MUST protect preview routes.
- MUST NOT log form bodies, tokens, or cookies.
- MUST NOT use dangerously set HTML for ordinary CMS content.
- MUST NOT expose staging content to search engines.
- SHOULD use platform-managed HTTPS and secret storage.

# 8. Examples

```ts
const env = serverEnvSchema.parse({
  sanityToken: process.env.SANITY_API_READ_TOKEN,
  resendKey: process.env.RESEND_API_KEY,
});
```

# 9. Implementation Notes

- Configure CSP after inventorying required Vercel, Sanity, analytics, and image origins.
- Set `Referrer-Policy`, `X-Content-Type-Options`, and appropriate permissions policy.
- Avoid broad CORS.
- Add incident contacts and credential rotation steps to operations docs.
- Obtain legal review for jurisdiction-specific policy text; this blueprint is not legal advice.

# 10. Decision Log

## Decision 001 — Minimal personal-data footprint

The site processes enquiries but does not build a parallel lead database in phase one.

## Decision 002 — No raw CMS HTML

Portable Text renders through an allowlisted component map.

## Decision 003 — Provider scripts are conditional

Every third party requires a documented purpose and privacy review.

# 11. Related Documents

- `14_CMS_ARCHITECTURE.md`
- `18_QUERY_DATA_LAYER.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `27_ANALYTICS.md`
- `32_MONITORING_OBSERVABILITY.md`
- `33_ENVIRONMENTS_DEPLOYMENT.md`
