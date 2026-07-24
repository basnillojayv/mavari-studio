# MAVARI Creative Studio

# Content Workflows

**Document:** 17_CONTENT_WORKFLOWS.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This document defines how content moves from idea to public, how updates are reviewed, and how old content is retired. The goal is a calm, auditable process suitable for a small founder-led studio.

# 2. Objectives

- Protect quality without creating bureaucracy.
- Ensure copy, facts, media, accessibility, and SEO are reviewed.
- Keep draft and public states unambiguous.
- Make urgent corrections safe.

# 3. Standard Lifecycle

```text
Brief → Draft → Editorial review → Visual preview → Fact/consent check
→ SEO/accessibility check → Publish/schedule → Verify → Maintain/archive
```

# 4. Content Checklists

## Project

- Client permission confirmed.
- Service references are accurate.
- Summary and body follow tone guidance.
- Images are licensed, optimized, and have alt text.
- Results are sourced and not overstated.
- Related testimonial has approved consent.

## Journal

- Author and categories assigned.
- Claims and outbound links checked.
- Cover image and alt text complete.
- Excerpt and SEO are distinct and useful.
- Publish date and related content reviewed.

## Service

- Matches the approved service scope.
- Deliverables are concrete.
- No photography, videography, or travel offering.
- Related work exists or section degrades gracefully.

# 5. Publishing Rules

- At least one founder/editor reviews public content.
- Preview the canonical route before publish.
- Verify webhook revalidation after publish.
- Check the live page, metadata, structured data, and primary links.
- Record major copy/positioning changes in the decision log.

# 6. Corrections and Archiving

Small typo: correct, publish, verify.  
Material claim or pricing change: review and record.  
Expired content: archive rather than delete when referenced.  
Changed slug: create redirect before publish.  
Legal/privacy issue: unpublish immediately, then investigate.

# 7. Best Practices

- Batch routine publishing.
- Keep one canonical owner per content item.
- Use comments/tasks for unresolved facts.
- Review evergreen content quarterly.
- Back up before migrations or bulk changes.

# 8. Rules

- MUST verify consent, facts, and media rights.
- MUST preview at mobile and desktop.
- MUST create redirects for changed public slugs.
- MUST NOT publish placeholder or fictional export content.
- MUST NOT use AI-generated claims without human verification.
- SHOULD archive instead of delete.

# 9. Examples

```text
Journal ready:
[x] Copy approved
[x] Author/category assigned
[x] Alt text complete
[x] Links checked
[x] SEO preview checked
[x] Mobile/desktop preview checked
```

# 10. Implementation Notes

- Add saved Studio filters for “Ready for review” and “Missing required media”.
- Use scheduled publishing only with a documented owner and verification window.
- Keep a lightweight release/content log under project documentation.
- Define webhook alerts for repeated revalidation failures.

# 11. Decision Log

## Decision 001 — One-reviewer minimum

A small studio still requires a second look before public release.

## Decision 002 — Archive over deletion

References and route history are preserved.

## Decision 003 — Live verification is part of publishing

Publish is not complete until the public route is checked.

# 12. Related Documents

- `05_COPYWRITING_GUIDELINES.md`
- `06_TONE_OF_VOICE.md`
- `14_CMS_ARCHITECTURE.md`
- `15_CONTENT_MODELS.md`
- `25_SEO_METADATA.md`
- `36_DEFINITION_OF_DONE.md`
