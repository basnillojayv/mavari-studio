# MAVARI Creative Studio

# Content Models

**Document:** 15_CONTENT_MODELS.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

This document defines the production Sanity schema contract. Field names are API-facing and stable; labels and descriptions may evolve without renaming stored fields.

# 2. Objectives

- Represent the approved information architecture.
- Make incomplete or misleading documents hard to publish.
- Support SEO, previews, references, and accessible media.
- Reuse objects without creating unbounded page builders.

# 3. Shared Objects

## `seo`

| Field             | Type    | Rule                         |
| ----------------- | ------- | ---------------------------- |
| `metaTitle`       | string  | 30–60 characters recommended |
| `metaDescription` | text    | 120–160 recommended          |
| `shareImage`      | image   | 1200×630 crop, alt required  |
| `noIndex`         | boolean | default false                |
| `canonicalUrl`    | url     | optional external override   |

## `accessibleImage`

`asset` (required image), `alt` (required unless decorative), `decorative` (boolean), `caption`, `credit`, `hotspot`, and `crop`.

## `portableBody`

Allow paragraphs, H2, H3, blockquote, strong, emphasis, links, lists, image, pull quote, and approved callout. Disallow H1, raw HTML, color, font size, and arbitrary embeds.

## `cta`

`label`, link type (`internal` or `external`), internal reference, external URL, and `openInNewTab`. Validate exactly one destination.

# 4. Collection Schemas

## 4.1 `project`

Required:

- `title`
- `slug`
- `summary`
- `heroImage`
- `services[]` references
- `year`
- `featured`
- `status`: `draft`, `published`, or `archived`
- `body`
- `seo`

Optional:

- client name
- location
- project URL
- gallery
- testimonial reference
- credits
- results
- sort order

Rules:

- Slug is unique.
- Summary is 80–180 characters.
- Hero alt text is required.
- `featured` projects require a sort order.
- Never invent results; outcome metrics must have a source note.

## 4.2 `service`

Required:

- `title`
- `slug`
- `shortDescription`
- `longDescription`
- `deliverables[]`
- `order`
- `active`
- `seo`

Allowed service records:

1. Website Design
2. Web Development
3. Brand Identity
4. Creative Marketing
5. Social Media Management
6. Instagram Management
7. Canva Graphic Design
8. GoHighLevel Automation
9. Sanity CMS

Photography, videography, and travel are forbidden as active services.

Optional fields include process note, related projects, FAQs, and enquiry prompt. Editors may revise copy but may not create a new service without an owner decision.

## 4.3 `journalPost`

Required:

- `title`
- `slug`
- `excerpt`
- `coverImage`
- `author` reference
- `categories[]` references
- `publishedAt`
- `body`
- computed reading time at query/build layer
- `seo`

Optional: featured flag, related projects, related posts, updated date. A scheduled future `publishedAt` does not make a post public until the publishing workflow confirms it.

## 4.4 `testimonial`

Fields: `quote`, `authorName`, `authorRole`, `company`, optional project reference, consent status, featured flag, and order.

Quote and attribution are required. Consent must be `approved` before public queries return the item.

## 4.5 `faq`

Fields: `question`, `answer`, optional service reference, page placement, order, and active flag. Answer uses constrained Portable Text. Questions must be unique within a placement.

## 4.6 `author`

Fields: name, slug, role, biography, portrait, social links, and active flag. Email is private and excluded from public projections.

## 4.7 `category`

Fields: title, slug, description, and order. Categories apply to journal posts; services use references rather than category strings.

# 5. Singleton Schemas

## 5.1 `globalSettings`

- studio name
- legal name
- public email
- public phone if used
- timezone
- social profiles
- default SEO
- default share image
- enquiry response promise
- availability status
- analytics consent configuration

Do not hard-code a Stockholm location or `hello@mavari.studio` unless verified here.

## 5.2 `navigation`

Primary links, CTA label/destination, optional utility links. Limit primary navigation to the approved top-level architecture.

## 5.3 `footer`

CTA eyebrow, heading line groups, action, navigation groups, contact display, social links, legal links, and copyright pattern.

## 5.4 Page Singletons

Each page singleton contains only the authored fields used by its exported composition:

- eyebrow
- hero line groups
- lead
- section introductions
- selected references/order
- page SEO

Do not use a free-form section builder in phase one.

# 6. Slugs and Routes

```text
project      /work/{slug}
journalPost  /journal/{slug}
service      /services/{slug} (only if service detail routes are approved)
author       no public route in phase one unless required
category     /journal/category/{slug} only if indexed archives are approved
```

Slug changes require redirect capture. Store previous slugs or write redirect records before publish.

# 7. Validation Rules

- Trim all titles and reject blank strings.
- Reject duplicate order values where order is user-visible.
- Validate external URLs as HTTPS, except intentional local development.
- Enforce alt text unless `decorative` is true.
- Limit arrays to the layout capacity where relevant: featured projects 3, homepage journal posts 3.
- Require SEO fallback fields through Global Settings.
- Hide draft, archived, inactive, unconsented, and future content from public queries.

# 8. Best Practices

- Add field descriptions that explain editorial intent.
- Use references for canonical data.
- Show character counts for constrained copy.
- Group related fields.
- Define useful document previews.
- Seed only neutral, clearly marked placeholder content.

# 9. Rules

- MUST keep field API names in English and camelCase.
- MUST use two-digit display numbering in the view layer, not stored strings.
- MUST store explicit image alt text.
- MUST validate services against approved scope.
- MUST NOT store Tailwind classes, animation variants, or raw HTML.
- MUST NOT publish fictional case studies, testimonials, metrics, or team members.
- MUST NOT add generic page-builder blocks in phase one.

# 10. Examples

```ts
validation: (rule) =>
  rule.custom((service) => {
    if (service?.active && REMOVED_SERVICES.includes(service.title)) {
      return "This offering is intentionally excluded from MAVARI services.";
    }
    return true;
  });
```

# 11. Implementation Notes

- Centralize reusable objects under `src/sanity/schemaTypes/objects`.
- Export schema constants for allowed service names and placements.
- Use a slug uniqueness check across draft and published pairs.
- Generate query types after schema changes.
- Add fixtures covering maximum text lengths and missing optional data.

# 12. Decision Log

## Decision 001 — No phase-one page builder

The Claude Design compositions are fixed and must not be diluted by arbitrary sections.

## Decision 002 — Approved services are controlled

Editors manage copy and order, but scope changes require a business decision.

## Decision 003 — Consent gates testimonials

Only approved testimonials enter public queries.

## Decision 004 — Content numbering is presentational

The view derives `01`, `02`, and so on from ordered results.

# 13. Related Documents

- `07_INFORMATION_ARCHITECTURE.md`
- `12_LAYOUT_SYSTEM.md`
- `14_CMS_ARCHITECTURE.md`
- `16_SANITY_STUDIO.md`
- `17_CONTENT_WORKFLOWS.md`
- `18_QUERY_DATA_LAYER.md`
- `25_SEO_METADATA.md`
