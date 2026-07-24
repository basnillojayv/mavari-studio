# MAVARI Creative Studio

# Sanity Studio

**Document:** 16_SANITY_STUDIO.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Sanity Studio is the editorial workspace for MAVARI. It should feel clear and safe, not like a second website builder. The Studio structure must mirror how the founders think about pages, work, writing, services, and global content.

# 2. Objectives

- Make frequent tasks easy to find.
- Protect singletons and business-critical fields.
- Provide trustworthy previews and validation.
- Reduce accidental deletion, duplication, and inconsistent ordering.

# 3. Desk Structure

```text
Pages
  Home
  Work Index
  Studio
  Services
  Journal Index
  Contact
Content
  Projects
  Services
  Journal
  Testimonials
  FAQs
People & Taxonomy
  Authors
  Categories
Site Settings
  Global Settings
  Navigation
  Footer
```

Singletons open directly and cannot be duplicated or deleted through ordinary actions.

# 4. Editorial Experience

- Use previews with title, status, date, and image.
- Show validation errors before publish.
- Group long documents into Content, Media, Relationships, and SEO.
- Display order fields only where manual ordering matters.
- Add intent links from the website to the correct Studio document.
- Provide page previews at desktop and mobile widths.

# 5. Custom Inputs

Use custom inputs sparingly:

- character counter for hero and SEO fields
- accessible image input with decorative toggle/alt rule
- ordered reference list for homepage selections
- service-scope warning
- link input enforcing one destination

Do not theme the Studio to imitate the public site at the expense of usability.

# 6. Best Practices

- Keep descriptions short and action-oriented.
- Add initial values for common states.
- Provide filter views for drafts, scheduled items, missing SEO, and archived records.
- Keep publish actions consistent with roles.
- Test Studio keyboard navigation.

# 7. Rules

- MUST prevent singleton duplication.
- MUST show removed-service warnings.
- MUST keep secrets and form submissions out of Studio.
- MUST NOT expose raw layout or animation controls.
- MUST NOT use custom inputs when native Studio inputs are sufficient.
- SHOULD show document status and public route in previews.

# 8. Examples

```ts
S.listItem().title("Home").child(S.document().schemaType("homePage").documentId("homePage"));
```

# 9. Implementation Notes

- Place Structure Builder, document actions, badges, and presentation resolvers in separate modules.
- Disable duplicate/delete actions for singleton schema types.
- Add an “SEO incomplete” inspection view.
- Keep Studio deployment and website deployment independently recoverable.
- Document role changes and dataset access.

# 10. Decision Log

## Decision 001 — Workflow-first desk

The desk is grouped by editorial task, not alphabetically by schema type.

## Decision 002 — Minimal customization

Native Studio behavior is preferred unless a custom input prevents a real error.

## Decision 003 — Singletons are protected

Page and settings documents use stable IDs.

# 11. Related Documents

- `14_CMS_ARCHITECTURE.md`
- `15_CONTENT_MODELS.md`
- `17_CONTENT_WORKFLOWS.md`
- `18_QUERY_DATA_LAYER.md`
- `26_ACCESSIBILITY.md`
- `29_SECURITY_PRIVACY.md`
