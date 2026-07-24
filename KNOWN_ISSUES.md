# Known Issues & Pre-Launch Requirements

**Status:** open
**Last updated:** 2026-07-25
**Branch:** `sprint-2-design-foundation` (not merged, not deployed)

Everything not requiring unavailable external access has been implemented and
verified locally. The items below need credentials, founder-approved
content, or a browser/CI environment before launch. Nothing is masked with
placeholder pages or invented content.

## 1. Missing credentials (code complete; supply env values - see docs/SANITY_SETUP.md)

- **Sanity** - schemas, protected page singletons, Studio structure, published
  content/page-copy queries, draft mode, image projections, cache tags, and the
  revalidation webhook are wired. The site serves approved development content
  until `NEXT_PUBLIC_SANITY_PROJECT_ID` is set; no source-code switch is
  required. Schema extraction/type generation cannot run until that project ID
  exists. Draft preview additionally requires the server-only read and preview
  tokens.
- **Resend** - the enquiry route and adapter are complete; without
  `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `RESEND_TO_EMAIL` submissions are
  accepted but not emailed (safe local behaviour). Needs a verified sending
  domain and an approved recipient before real delivery.
- **Analytics** - GA4 loads only in production with `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  and consent granted. The consent banner, Necessary Only option, persisted
  preference, consent-mode updates, privacy notice link, and footer re-open
  control are implemented. Supply the measurement ID to activate them.
  `@vercel/analytics` is not installed: both current and 1.x releases trigger an
  existing optional Svelte/Vite peer-resolution conflict with the Sanity toolchain.
  Do not use `--force`; revisit after the Sanity/Vite dependency graph is updated.
- **Site URL** - set `NEXT_PUBLIC_SITE_URL` to the real origin for canonical
  URLs, sitemap and robots. No production domain is assumed.

## 2. Display font - correct face restored; commercial licence required

**Current state:** headings use the approved Agatha/Agata display face through
`next/font/local`. The browser asset is a structurally valid TrueType WOFF2 built
from the supplied native `agatha.ttf`; the original Fontself OTF is not used
because its CFF/DSIG structure is rejected by browser sanitizers. Fraunces has
been removed because substituting the approved brand typeface is not an
implementation decision.

**Before launch:** the supplied `iFonts-License.txt` says **"Demo for Personal
Use"**. MAVARI is a commercial site, so purchase the appropriate commercial
webfont licence and replace the review source before deployment. Keep the same
`--font-agata` integration so no component or token changes are needed.

## 3. Content pending founder approval / migration

- **Testimonials removed.** The fabricated home testimonials (Elin Nordstrom /
  Johan Sandberg) are deleted; the section auto-hides while there are no
  consent-approved testimonials. Nothing fabricated is published.
- **Journal entries** remain development fixtures from the Claude export
  (`src/data/dev-fixtures.ts`). Until Sanity supplies real posts, Journal is
  removed from primary/footer navigation and the homepage, excluded from the
  sitemap, and disallowed from indexing. The route remains available for local
  CMS/content review.
- **Selected work** now uses 24 categorized founder-portfolio project groups:
  Jayvee's 17 website/design records, three social-design groups, and four Pamela
  marketing/identity groups. Five have source-backed in-depth case studies.
- **Jayvee's portfolio** is inventoried and mapped with original design boards,
  live-site captures, project URLs, and published agency credits where visible.
  Confirm client/year data, precise contribution scope, and asset rights before
  Sanity publication. The source "10+ years of experience" claim remains
  unverified and is not published.
- **Pamela's portfolio** is represented through the food-brand refresh,
  Singapore campaign collection, post-ad collection, and Be a Blessing identity.
  Confirm client permissions and replace screen-quality Canva captures with
  original exports before production publication.
- **Founder imagery** now includes three owner-supplied public Instagram images
  from Jayvee and Pamela's profiles, stored locally rather than hotlinked. They
  form the Studio media composition with source notes and accurate alt text;
  child-inclusive images were intentionally excluded. Provide original,
  higher-resolution exports before final production image QA. Confirm the two
  portfolio portraits are still the preferred founder portraits before Sanity import.
- **Video** is not copied from Instagram's streamed/CDN delivery. Supply original
  MP4/WebM files plus poster frames and captions/transcripts for any video that
  should be published; this avoids expiring URLs and inaccessible autoplay media.
- **Contact response-time promise** ("two working days") is the export's copy;
  confirm and move it to Sanity `globalSettings`.
- **Journal imagery** remains a stone placeholder inside the non-indexed local
  Journal preview pending real CMS assets. Founder portraits, Studio imagery,
  and project imagery are present; the immersive band uses founder-portfolio work
  with a flat navy scrim (no gradient, Decision 006).
- **Privacy notice** is a draft describing actual data practices; needs legal
  review and the confirmed legal entity + retention periods.
- Unverified footer contact data (Stockholm, hello@mavari.studio) is intentionally
  omitted pending `globalSettings`.

## 4. Verification status

- **Static and production checks pass:** Prettier, ESLint (zero warnings),
  TypeScript, and the Next.js production build (50 generated routes/assets).
- **Unit tests pass:** 16 Vitest checks for enquiry validation and content access.
- **Playwright E2E and axe pass:** 85 tests across 375, 768, 1280, 1440, and
  reduced-motion projects. The suite covers every primary route, a representative
  case study, the five-item Case Studies filter, keyboard navigation, the contact
  flow, route navigation, and WCAG A/AA axe scans.
- **Visual regression passes:** 15 approved Darwin baselines cover the homepage,
  Work hierarchy, and Studio founder-media composition at all five configured
  projects. Re-baseline deliberately if CI uses Linux; never auto-approve diffs.
- **Visual review completed** for the shortened entrance, larger header logo,
  Work filters/badges, homepage, and Studio composition at desktop and mobile.

## 5. Provisional / deferred (documented, not blocking)

- **Mobile navigation** is a provisional accessible disclosure (the export has no
  authored mobile menu): button semantics, `aria-expanded`/`aria-controls`,
  Escape-to-close, focus move-in/return, focus trap, body-scroll lock, no
  speculative animation. Pending final design sign-off (blueprint 11 Decision 005).
  It is JS-dependent (no-JS mobile users cannot open it).
- **Enquiry slide-in panel** (blueprint 11 sec 5.3) is not built; all "Start a
  project" actions link to `/contact` (which exists).
- **Implemented motion:** the 1.85-second full-load intro curtain, reduced-motion
  bypass, hero entrance, scroll reveal, scroll-progress bar, header
  scroll-solidify, animated underline, card hover-zoom, scroll-emphasis statement,
  pinned desktop case-study sequence, and bounded parallax media.
- **Custom cursor** remains optional and intentionally deferred; the native cursor
  is never hidden.
- **Service detail routes** (`/services/[slug]`) are intentionally not built
  (blueprint 20 Decision 002 - no thin SEO pages).

## Notes

- The dev-only `inject_newsvd` hydration warning is injected by an external browser
  extension, not the app. `suppressHydrationWarning` is intentionally NOT used so
  genuine hydration problems stay visible.
- The in-memory enquiry rate limiter is best-effort; production needs a durable
  shared store (KV/Redis).
- Lighthouse/real-user performance budgets and error monitoring still require a
  production or preview deployment URL. They cannot be meaningfully finalized on
  fixture content and localhost alone.
