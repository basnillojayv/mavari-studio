# Known Pre-Deployment Blockers

**Status:** open
**Last updated:** 2026-07-24

Issues that MUST be resolved before this site is deployed to production. Do not
paper over the symptoms with placeholder pages or invented content; resolve the
underlying work. The canonical link destinations below are intentional and must
not be changed to avoid the temporary 404s.

## Blockers

### 0. Display font (Agatha) does not render; headings fall back to a serif

The Agatha heading face (`Fonts/agatha-serif-font/agatha.otf`) is Fontself Maker
output that Chrome's OpenType Sanitizer rejects; the browser then silently uses a
metrics-adjusted serif, so headings render as a generic serif rather than Agatha.
Rebuilding it into a clean WOFF2 (CFF desubroutinized, DSIG dropped) did not clear
it. Body/UI (Geist) is unaffected. Resolution: supply an OTS-clean, web-ready
Agatha (WOFF2/TTF), or run a proper CFF->glyf (TrueType outline) conversion via a
font compiler (e.g. fontmake), then re-verify in a browser. Until then every
page's headings show the fallback serif; this is a single centralized fix.

### 1. Primary route pages not implemented (currently 404)

Top-level routes still linked from the nav/CTAs but not yet built. `/` and `/work`
are implemented.

| Route       | Linked from                                       | Blueprint  |
| ----------- | ------------------------------------------------- | ---------- |
| `/studio`   | header/footer nav, "About the studio"             | 12 sec 7.4 |
| `/journal`  | header/footer nav, Journal cards, "Read all"      | 12 sec 7.6 |
| `/contact`  | header/footer nav, every "Start a project" action | 12 sec 7.7 |
| `/services` | Capabilities "Explore"                            | 12 sec 7.5 |

Detail routes are also pending: `/work/{slug}` (project cards) and `/journal/{slug}`
(blueprint 15 sec 6). Keep destinations as-is; build the routes before deployment.

### 2. Enquiry panel not implemented

The exported "Start a project" action opens a slide-in enquiry panel (blueprint
11 sec 5.3, `EnquiryPanel`) backed by the lead pipeline (blueprint 24). It is out
of the current scope, so every "Start a project" action links to `/contact`
instead. Build the panel (or the Contact route) before deployment.

## Content not production-approved (must be replaced before launch)

- **Development fixtures.** Selected Work, Testimonials, and the Journal teaser
  render mock content from `src/data/home-fixtures.ts` (the export's prototype
  data - "Nordstrom & Co.", "Elin Nordstrom", etc.). It is NOT real and must be
  replaced by Sanity queries in Sprint 3 (blueprint 15 secs 4.1 / 4.3 / 4.4;
  MUST NOT publish fictional case studies or testimonials).
- **Capabilities disciplines.** The four home capability groupings are the
  export's prototype buckets (blueprint 10 Decision 005), shown for layout only.
  The Services page uses the approved nine-service list (blueprint 12 sec 7.5).
- **Imagery is placeholder.** Selected Work and Journal media are the exported
  stone blocks, and the immersive band is a flat navy surface (no gradient, per
  blueprint 13 Decision 006) - all await Sanity images.
- **Omitted unverified data.** The exported footer "Stockholm - Est. 2026" and
  `hello@mavari.studio` are intentionally NOT shown; they must come from the
  Sanity `globalSettings` singleton once verified (blueprint 11 sec 5.2,
  blueprint 15 sec 5.1).

## Provisional, pending design approval

- **Mobile navigation.** The export has no authored mobile menu. Below `lg` the
  header uses a provisional accessible disclosure (blueprint 11 Decision 005):
  button semantics, `aria-expanded` / `aria-controls`, Escape-to-close, focus
  move-in and return, a simple focus trap, and body-scroll lock, with no
  speculative animation. It needs final design sign-off. It is also
  JS-dependent: with JavaScript disabled the mobile menu will not open (the
  desktop nav is CSS-visible without JS).

## Deferred exported motion (progressive enhancements, not yet built)

Implemented: scroll reveal (no-JS/reduced-motion safe), header scroll-solidify,
animated underline, and card hover-zoom. Not yet implemented: the intro curtain,
custom cursor, parallax, the scroll-progress bar, and per-line ("Lines") heading
reveals. All are optional enhancements (blueprint 13); the page is complete and
readable without them.

## Testing gaps

- **Automated accessibility and visual-regression testing are not wired**
  (blueprint 28). Verification to date is structural (headings, labels, roles,
  landmarks) plus the production build; axe and four-viewport
  (375 / 768 / 1280 / 1440) visual-regression coverage remain outstanding. This
  work does **not** claim automated axe or visual-regression coverage.

## Notes

- The hydration warning observed in dev (an `inject_newsvd` attribute on
  `<body>`) is injected by an external browser extension, not by the application;
  the server HTML is clean. React's hydration diagnostics are intentionally
  preserved (no `suppressHydrationWarning`) so genuine future mismatches stay
  visible.
