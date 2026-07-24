# MAVARI Creative Studio

# Analytics

**Document:** 27_ANALYTICS.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Analytics measure whether visitors understand the studio, engage with relevant work/services, and start qualified conversations. Vercel Analytics provides lightweight product signals; Google Analytics is configured only with the required privacy and consent controls.

# 2. Objectives

- Connect metrics to `02_SUCCESS_METRICS.md`.
- Use a small, stable event vocabulary.
- Avoid collecting personal or sensitive content.
- Make reporting actionable for a founder-led studio.

# 3. Core Events

| Event            | Trigger                        | Allowed parameters         |
| ---------------- | ------------------------------ | -------------------------- |
| `cta_click`      | primary CTA                    | location, destination      |
| `project_view`   | project detail view            | project slug               |
| `service_view`   | service section/detail         | service key                |
| `journal_view`   | post view                      | post slug, category        |
| `enquiry_open`   | panel/contact intent           | location                   |
| `enquiry_submit` | successful accepted submission | form location, service key |
| `outbound_click` | approved external link         | destination host           |

Never send names, emails, company names, free-text briefs, full URLs with sensitive query strings, or Sanity draft IDs.

# 4. Conversions

Primary conversion: accepted enquiry submission.  
Secondary signals: contact intent, meaningful project/service engagement, and journal-to-service navigation.

Do not treat button clicks alone as leads.

# 5. Consent and Privacy

- Determine consent requirements for target jurisdictions before GA activation.
- Load optional analytics only after required consent.
- Keep consent state separate from marketing subscription.
- Document retention and deletion settings.
- Exclude internal/staging traffic where practical.
- Default `analytics_storage` to denied. Persist only `granted` or `denied` in
  local storage; never store form data in the consent record.
- Keep a persistent Privacy Choices control so a visitor can revise the decision.

# 6. Best Practices

- Centralize event names and typed parameters.
- Fire events after the action actually succeeds.
- Use route change tracking compatible with App Router.
- Review dashboards monthly and event taxonomy quarterly.
- Annotate launches/campaigns.

# 7. Rules

- MUST exclude personal data and form text.
- MUST document each event and owner.
- MUST no-op analytics in tests and preview.
- MUST NOT duplicate page views across providers.
- MUST NOT add heatmaps/session replay without a new privacy decision.
- SHOULD keep events under the defined taxonomy.

# 8. Examples

```ts
track("enquiry_submit", {
  form_location: "contact_page",
  service_key: values.service,
});
```

# 9. Implementation Notes

- Define a provider-agnostic `track()` wrapper.
- Validate event parameters in development.
- Add analytics debug mode without production console noise.
- Verify events in a staging property before production.
- Tie dashboard metrics back to documented success metrics.
- The production banner renders only when a GA measurement ID exists. It offers
  Accept Analytics and Necessary Only, links to the privacy notice, updates
  Google Consent Mode, and can be reopened from the footer.
- Vercel Analytics remains optional. Do not install it with `--force` while its
  optional Svelte/Vite peers conflict with the current Sanity toolchain.

# 10. Decision Log

## Decision 001 — Minimal event set

Fewer reliable events are preferred to exhaustive tracking.

## Decision 002 — Submission is the conversion

Opening a form is intent, not a completed lead.

## Decision 003 — No session replay by default

It is unnecessary for phase one and increases privacy risk.

## Decision 004 — Consent is denied by default

GA may load in production when configured, but analytics storage remains denied
until the visitor actively accepts it. Necessary-only use remains fully functional.

## Decision 005 — Dependency integrity before a second provider

Vercel Analytics is deferred until it resolves cleanly with the Sanity/Vite graph.
Ignoring peer conflicts for an optional second analytics provider is not justified.

# 11. Related Documents

- `02_SUCCESS_METRICS.md`
- `08_USER_FLOWS.md`
- `24_FORMS_LEAD_PIPELINE.md`
- `29_SECURITY_PRIVACY.md`
- `32_MONITORING_OBSERVABILITY.md`
