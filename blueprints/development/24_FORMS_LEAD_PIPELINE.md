# MAVARI Creative Studio

# Forms and Lead Pipeline

**Document:** 24_FORMS_LEAD_PIPELINE.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

The contact page and global enquiry panel capture qualified project enquiries. React Hook Form manages client interaction, Zod defines the shared contract, a server route validates again, and Resend delivers transactional email.

# 2. Objectives

- Make enquiry simple, respectful, and reliable.
- Prevent spam and abuse without hostile friction.
- Protect personal data.
- Preserve input and communicate status clearly.

# 3. Form Fields

Required:

- name
- email
- project type/service interest
- project brief
- privacy acknowledgement

Optional:

- company
- website
- budget range if approved by founders
- timeline

Do not collect information without a clear use.

# 4. Submission Flow

```text
Client validation
→ POST same-origin route
→ content-type/body-size/rate checks
→ server Zod validation
→ honeypot/time-trap checks
→ Resend send
→ success response with request ID
→ accessible confirmation
```

No secrets or Resend calls run in the browser.

# 5. Email Contract

Send one internal notification with escaped/plain content and an optional confirmation to the enquirer only after copy and anti-abuse implications are approved. Set `replyTo` to the validated enquirer address; send from a verified MAVARI domain.

# 6. Error and Success States

- Inline errors attach to fields with `aria-describedby`.
- Summary focuses on submission failure when helpful.
- Pending disables duplicate submission and announces progress.
- Network/provider failure preserves all input and offers retry.
- Success uses the exported “Thank you” composition and the verified response promise from Global Settings.

# 7. Abuse Protection

- Same-origin checks
- reasonable body-size limit
- rate limiting by privacy-conscious key
- honeypot
- minimum completion time
- optional Turnstile only if abuse justifies it
- generic public errors; detailed server logs

# 8. Best Practices

- Use autocomplete tokens.
- Keep labels visible.
- Validate on blur/submit, not every keystroke.
- Accept international names and domains.
- Log delivery IDs, not full briefs.

# 9. Rules

- MUST validate on client and server from the same schema.
- MUST require privacy acknowledgement.
- MUST preserve entered data on failure.
- MUST NOT store enquiries in analytics or Sanity.
- MUST NOT reveal provider errors or rate-limit details.
- MUST NOT claim a response time not configured/operationally true.
- SHOULD minimize fields.

# 10. Examples

```ts
const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  service: z.enum(APPROVED_SERVICE_KEYS),
  brief: z.string().trim().min(30).max(5000),
  privacyAccepted: z.literal(true),
});
```

# 11. Implementation Notes

- Use a Server Action only if its operational behavior is tested equivalently; a route handler is easier to rate-limit and monitor explicitly.
- Escape user content in HTML email and always include a text version.
- Set strict timeouts around Resend.
- Add integration tests with the provider mocked.
- Publish privacy retention details before launch.

# 12. Decision Log

## Decision 001 — Resend is transactional only

Enquiries are not marketing subscriptions.

## Decision 002 — No default CMS storage

Personal briefs do not belong in the content system.

## Decision 003 — Progressive anti-spam

Invisible low-friction controls precede CAPTCHA.

# 13. Related Documents

- `08_USER_FLOWS.md`
- `11_COMPONENT_LIBRARY.md`
- `15_CONTENT_MODELS.md`
- `26_ACCESSIBILITY.md`
- `29_SECURITY_PRIVACY.md`
- `32_MONITORING_OBSERVABILITY.md`
