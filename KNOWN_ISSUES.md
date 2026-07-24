# Known Issues & Pre-Launch Requirements

**Status:** open
**Last updated:** 2026-07-24
**Branch:** `sprint-2-design-foundation` (not merged, not deployed)

Everything not requiring unavailable external access has been implemented,
verified and committed. The items below need credentials, founder-approved
content, or a browser/CI environment before launch. Nothing is masked with
placeholder pages or invented content.

## 1. Missing credentials (code complete; supply env values - see docs/SANITY_SETUP.md)

- **Sanity** - schemas, Studio structure, client and typed GROQ queries are done;
  the site serves development fixtures until `NEXT_PUBLIC_SANITY_PROJECT_ID` +
  tokens are set and `USING_DEV_FIXTURES` is switched off in
  `src/data/content.ts`.
- **Resend** - the enquiry route and adapter are complete; without
  `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `RESEND_TO_EMAIL` submissions are
  accepted but not emailed (safe local behaviour). Needs a verified sending
  domain and an approved recipient before real delivery.
- **Analytics** - GA4 loads only in production with `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  and consent granted. A **consent UI** is still required before launch (consent
  currently defaults to denied). Vercel Analytics is a one-line add
  (`@vercel/analytics`).
- **Site URL** - set `NEXT_PUBLIC_SITE_URL` to the real origin for canonical
  URLs, sitemap and robots. No production domain is assumed.

## 2. Display font - temporary Google-font stand-in (Fraunces)

**Current state:** headings use **Fraunces** (Google Fonts), self-hosted by
`next/font/google` in `src/app/layout.tsx` on the `--font-agata` variable. This
is a deliberate temporary substitute: the Agatha web font did not render
reliably across browsers, and Fraunces is a warm old-style editorial serif in
the same spirit that renders dependably (self-hosted, no external request, no
OTS-sanitizer risk) and provides a true italic for the hero's one italic
display line. Every token, class and component is unchanged - only the family
behind `--font-agata` differs.

**Why Agatha was dropped for now:** the original `agatha.otf` (Fontself output)
has a CFF/DSIG structure browser sanitizers reject; the native TrueType
`agatha.ttf` -> WOFF2 conversion (`scripts/build-agatha-font.py`, output
`src/app/fonts/agata.woff2`) is valid but still did not render for the founder
in practice. The file and build script are retained for when the licence is
resolved.

**Before launch:** decide the final display face. If Agatha is chosen, the
supplied `iFonts-License.txt` says **"Demo for Personal Use"** - MAVARI is a
commercial site, so a proper web/commercial Agatha licence must be purchased and
the source replaced with the foundry copy before deploying it, then swap
`Fraunces(...)` back to the `localFont` import. If Fraunces stays, it is
OFL-licensed and free for commercial use (no action needed).

## 3. Content pending founder approval / migration

- **Testimonials removed.** The fabricated home testimonials (Elin Nordstrom /
  Johan Sandberg) are deleted; the section auto-hides while there are no
  consent-approved testimonials. Nothing fabricated is published.
- **Journal entries** remain development fixtures from the Claude export
  (`src/data/dev-fixtures.ts`), clearly marked not production; article bodies are
  CMS-authored.
- **Selected work** uses founder-portfolio source material, not fictional clients:
  verified Jayvee portfolio titles/images and one Pamela social-design collection.
  Dates, case-study narratives and client results remain pending founder approval.
- **Jayvee's portfolio** (17 real projects) is inventoried and mapped; each needs
  a founder-verified client/year/summary and confirmed asset rights before import.
  The source "10+ years of experience" claim is unverified - do not publish as-is.
- **Pamela's portfolio** public Canva payload has been inventoried (186 raster
  assets plus video variants). Confirm client permissions and provide original
  exports before individual pieces are promoted to production case studies.
- **Founder portraits** are migrated from the founders' public portfolios and
  rendered on the Studio page. Confirm these are the preferred final portraits
  before importing them into Sanity.
- **Contact response-time promise** ("two working days") is the export's copy;
  confirm and move it to Sanity `globalSettings`.
- **Journal imagery** remains a stone placeholder pending CMS assets. Founder
  portraits and selected project imagery are now present; the immersive band
  uses founder-portfolio work with a flat navy scrim (no gradient, Decision 006).
- **Privacy notice** is a draft describing actual data practices; needs legal
  review and the confirmed legal entity + retention periods.
- Unverified footer contact data (Stockholm, hello@mavari.studio) is intentionally
  omitted pending `globalSettings`.

## 4. Testing not fully executed here

- **Unit tests run and pass** (Vitest: enquiry schema + content access layer).
- **Playwright E2E, axe accessibility, and four-viewport visual-regression** specs
  are authored and typechecked but **not executed** in this environment (they need
  `npx playwright install` and a running server; visual baselines must be generated
  and reviewed in a consistent environment). No claim is made that axe or visual
  regression has passed. Accessibility to date is verified structurally + by the
  authored axe suite awaiting a run.

## 5. Provisional / deferred (documented, not blocking)

- **Mobile navigation** is a provisional accessible disclosure (the export has no
  authored mobile menu): button semantics, `aria-expanded`/`aria-controls`,
  Escape-to-close, focus move-in/return, focus trap, body-scroll lock, no
  speculative animation. Pending final design sign-off (blueprint 11 Decision 005).
  It is JS-dependent (no-JS mobile users cannot open it).
- **Enquiry slide-in panel** (blueprint 11 sec 5.3) is not built; all "Start a
  project" actions link to `/contact` (which exists).
- **Deferred exported motion**: intro curtain, custom cursor, parallax, and
  per-line heading reveals. Implemented: scroll reveal (no-JS/reduced-motion
  safe), staggered hero entrance (pure CSS), scroll-progress bar, header
  scroll-solidify, animated underline, and card hover-zoom.
- **Service detail routes** (`/services/[slug]`) are intentionally not built
  (blueprint 20 Decision 002 - no thin SEO pages).

## Notes

- The dev-only `inject_newsvd` hydration warning is injected by an external browser
  extension, not the app. `suppressHydrationWarning` is intentionally NOT used so
  genuine hydration problems stay visible.
- The in-memory enquiry rate limiter is best-effort; production needs a durable
  shared store (KV/Redis).
