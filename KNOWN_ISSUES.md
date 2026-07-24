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

## 2. Display font (Agatha) - rendering repaired; commercial licence required

The source `agatha.otf` is Fontself output. The first conversion retained the
source font's `OTTO` sfnt version while replacing its outlines with TrueType
`glyf` data, producing an internally inconsistent WOFF2 that browser sanitizers
rejected. `scripts/build-agatha-font.py` now writes the correct TrueType sfnt
version and validates the rebuilt tables. The resulting file is accepted by the
system TrueType parser. Hard-refresh once to clear the previously rejected font
from the browser cache.

The supplied `iFonts-License.txt` says **"Demo for Personal Use."** MAVARI is a
commercial business website, so the demo font must not be deployed to
production. Purchase the appropriate Agatha web/commercial licence and replace
the source file with the licensed foundry copy before launch.

## 3. Content pending founder approval / migration

- **Testimonials and journal entries** remain development fixtures from the
  Claude export (`src/data/dev-fixtures.ts`), clearly marked not production.
- **Selected work** now uses founder-portfolio source material rather than
  fictional clients: three verified Jayvee portfolio titles/images and one
  Pamela social-design collection. Dates, case-study narratives and client
  results remain pending founder approval.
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
- **Deferred exported motion**: intro curtain, custom cursor, parallax, scroll
  progress bar, and per-line heading reveals. Implemented: scroll reveal
  (no-JS/reduced-motion safe), header scroll-solidify, animated underline, card
  hover-zoom.
- **Service detail routes** (`/services/[slug]`) are intentionally not built
  (blueprint 20 Decision 002 - no thin SEO pages).

## Notes

- The dev-only `inject_newsvd` hydration warning is injected by an external browser
  extension, not the app. `suppressHydrationWarning` is intentionally NOT used so
  genuine hydration problems stay visible.
- The in-memory enquiry rate limiter is best-effort; production needs a durable
  shared store (KV/Redis).
