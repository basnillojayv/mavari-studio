# MAVARI Studio

# Information Architecture

**Document:** 07_INFORMATION_ARCHITECTURE.md  
**Version:** 1.0  
**Status:** Approved Foundation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026

---

# 1. Overview

## Purpose

This document defines the complete information architecture of the MAVARI Studio website.

It establishes:

- Website hierarchy
- Navigation structure
- Content organization
- User pathways
- CMS relationships
- Future scalability

The goal is to ensure every page has a clear purpose and every user can reach their destination with minimal friction.

---

# 2. Information Architecture Philosophy

The architecture follows one simple rule:

> Every page should answer a question.

Examples:

Who are you?

↓

Homepage

---

What have you built?

↓

Work

---

How do you work?

↓

Capabilities

---

Can I trust you?

↓

Studio

↓

Case Studies

↓

Journal

---

How do I contact you?

↓

Contact

---

# 3. Primary Navigation

Desktop Navigation

```
Logo

Work

Capabilities

Studio

Journal

Contact
```

---

## Logo

Always returns users to the homepage.

---

## Work

Purpose:

Show proof.

Contains:

- Featured Projects
- Case Studies

---

## Capabilities

Purpose:

Explain services.

Contains:

- Brand Identity
- Website Design
- Web Development
- Creative Marketing
- Social Media Management
- GoHighLevel Automation

---

## Studio

Purpose:

Build trust.

Contains:

- Story
- Values
- Process
- Team
- FAQ

---

## Journal

Purpose:

Education + SEO.

Contains:

- Articles
- Insights
- Inspiration

---

## Contact

Purpose:

Generate qualified leads.

---

# 4. Website Sitemap

```text
Home
│
├── Work
│     ├── All Projects
│     └── Individual Project
│
├── Capabilities
│     ├── Branding
│     ├── Website Design
│     ├── Development
│     ├── Creative Marketing
│     ├── Social Media
│     └── Automation
│
├── Studio
│     ├── Our Story
│     ├── Philosophy
│     ├── Process
│     ├── Values
│     └── FAQ
│
├── Journal
│     ├── Categories
│     └── Articles
│
└── Contact
```

---

# 5. Homepage Architecture

The homepage should not tell everything.

It should encourage exploration.

Flow:

Hero

↓

Featured Work

↓

Capabilities

↓

Studio Introduction

↓

Process

↓

Testimonials

↓

Latest Insights

↓

CTA

↓

Footer

---

# 6. Content Hierarchy

Level 1

Homepage

Purpose:

Entry point.

---

Level 2

Work

Capabilities

Studio

Journal

Contact

---

Level 3

Project Pages

Service Pages

Articles

---

# 7. Navigation Principles

Navigation should be:

- Simple
- Predictable
- Minimal
- Memorable

Avoid:

- Dropdown overload
- Deep nesting
- Hidden navigation

---

# 8. Footer Structure

Footer contains:

Studio

Capabilities

Work

Journal

Contact

Social Links

Copyright

---

# 9. CMS Content Relationships

Projects

↓

Reference

↓

Services

↓

Reference

↓

Testimonials

---

Articles

↓

Reference

↓

Categories

↓

Authors

---

Services

↓

Reference

↓

Projects

---

Testimonials

↓

Reference

↓

Projects

---

# 10. Search Strategy

Phase 1

No search.

---

Phase 2

Journal Search

---

Phase 3

Global Search

---

# 11. URL Structure

```
/

```

Homepage

```
/work

```

```
/work/project-name

```

```
/capabilities

```

```
/capabilities/web-design

```

```
/studio

```

```
/journal

```

```
/journal/article-name

```

```
/contact

```

---

# 12. SEO Architecture

Every page should target one primary intent.

Homepage

↓

Creative Studio

---

Work

↓

Portfolio

---

Capabilities

↓

Services

---

Journal

↓

Educational Content

---

Studio

↓

Trust

---

Contact

↓

Conversion

---

# 13. Future Expansion

Future pages:

Resources

Templates

Client Portal

Careers

Newsletter

Digital Products

Community

---

# 14. Mobile Navigation

Use:

Minimal slide-over menu.

Avoid:

Complex nested menus.

Maximum depth:

2 levels.

---

# 15. Breadcrumb Strategy

Only required for:

Projects

Journal Articles

Future Resources

---

# 16. Cross-Linking Strategy

Every page should encourage further exploration.

Example:

Project

↓

Related Service

↓

Journal Article

↓

Contact

---

# 17. Information Architecture Principles

✓ One primary purpose per page.

✓ No duplicate content.

✓ Shallow navigation.

✓ CMS-friendly.

✓ SEO-friendly.

✓ Future scalable.

---

# 18. Decision Log

Decision 001

Primary navigation limited to five core sections.

Reason:

Reduce cognitive load.

---

Decision 002

Projects and Journal receive equal architectural importance.

Reason:

Projects build trust.

Journal builds authority.

---

Decision 003

Capabilities are organized by outcomes rather than technologies.

Reason:

Clients search for solutions, not tools.

---

# Related Documents

- 01_PRODUCT_REQUIREMENTS.md
- 03_BRAND_GUIDELINES.md
- 08_USER_FLOWS.md
- 09_UX_PRINCIPLES.md
- 14_SANITY_ARCHITECTURE.md
- 16_CONTENT_MODEL.md
