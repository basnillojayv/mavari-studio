# MAVARI Creative Studio

# Media and Fonts

**Document:** 31_MEDIA_FONTS.md  
**Version:** 1.0  
**Status:** Approved for implementation  
**Owner:** MAVARI Creative Studio  
**Last Updated:** 2026-07-24

---

# 1. Overview

Photography, project imagery, logos, and the Agata/Geist font system carry much of MAVARI’s visual identity. This document defines the asset pipeline that preserves quality, accessibility, and performance.

# 2. Objectives

- Serve sharp, correctly cropped imagery with stable layout.
- Preserve the finalized logo artwork.
- Self-host licensed fonts efficiently.
- Keep editor workflows simple.

# 3. Image Pipeline

Sanity images store asset, crop, hotspot, alt, caption, and credit. The view layer selects the documented aspect ratio and builds responsive URLs. Use `next/image` or the approved Sanity image integration with explicit `sizes`.

Priority is limited to the actual LCP image. Below-fold media is lazy.

# 4. Aspect and Sizes

Use the ratios in `12_LAYOUT_SYSTEM.md`. Example:

```tsx
sizes = "(max-width: 767px) 100vw, (max-width: 1279px) 60vw, 720px";
```

Do not request a 2000px asset for a 300px card. Preserve focal points at every crop.

# 5. Quality and Format

- Prefer AVIF/WebP through the delivery pipeline with a reliable fallback.
- Use visually tested quality, generally around 70–85 depending on content.
- Avoid upscaling source images.
- Strip unnecessary metadata while retaining required rights/credit records.
- Provide blur/neutral placeholders without shimmer.

# 6. Logo Assets

Use only supplied derivatives:

- navy icon/wordmark on light surfaces
- linen reversed icon/wordmark on navy
- transparent variants where documented

Never redraw, trace, stretch, skew, recolor beyond supplied variants, add effects, or crop into the mark. Minimum icon size is 24px; clear space equals the detached dot height.

# 7. Fonts

- Agata: one regular 400 OTF, display only.
- Geist: variable files are available; production may use the variable font for normal text if tested, or subset static weights actually needed.
- Use `next/font/local` and `font-display: swap`.
- Preload only critical faces/weights.
- Define reliable fallbacks and test layout shift.
- Preserve font licenses in the repository.

# 8. Best Practices

- Audit image rights before publish.
- Write alt text for purpose, not appearance alone.
- Use decorative empty alt only when adjacent text fully conveys the meaning.
- Test Agata line wrapping at every viewport.
- Use font subsetting only if license and tooling permit.

# 9. Rules

- MUST use supplied brand marks unchanged.
- MUST reserve image dimensions/aspect.
- MUST provide alt or decorative status.
- MUST self-host fonts.
- MUST NOT use external font CDNs.
- MUST NOT preload all image/font assets.
- MUST NOT ship editor-original full-resolution files directly.
- SHOULD use one optimized Geist variable font if it wins measured transfer/render tradeoffs.

# 10. Examples

```tsx
<Image
  src={image.url}
  alt={image.alt}
  width={image.width}
  height={image.height}
  sizes={PROJECT_CARD_SIZES}
/>
```

# 11. Implementation Notes

- Copy authorized font and logo assets from the export into production asset locations.
- Generate favicon/app icons from the supplied icon derivative without altering geometry.
- Add broken-alt and missing-dimension schema/query tests.
- Document maximum recommended upload dimensions and file size for editors.
- Measure synthetic italic rendering of Agata; do not substitute a different display font.

# 12. Decision Log

## Decision 001 — Supplied marks are immutable

The original artwork and prepared reversed variants are final.

## Decision 002 — Self-hosted fonts

Brand accuracy, privacy, and control outweigh CDN convenience.

## Decision 003 — CMS focal point controls crops

Components control ratios; editors control focal intent.

# 13. Related Documents

- `03_BRAND_GUIDELINES.md`
- `04_VISUAL_LANGUAGE.md`
- `10_DESIGN_TOKENS.md`
- `12_LAYOUT_SYSTEM.md`
- `15_CONTENT_MODELS.md`
- `30_PERFORMANCE_BUDGETS.md`
