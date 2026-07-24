# Known Pre-Deployment Blockers

**Status:** open
**Last updated:** 2026-07-24

Issues that MUST be resolved before this site is deployed to production. Do not
paper over the symptoms with placeholder pages or invented content; resolve the
underlying work. The canonical link destinations below are intentional and must
not be changed to avoid the temporary 404s.

## Blockers

### 1. `/contact` route not implemented (currently 404)

- **Referenced by:** the Home hero primary action "Start a project"
  (`src/components/sections/home-hero.tsx`), which links to the canonical
  `/contact` destination.
- **Also pending:** the exported "Start a project" enquiry panel
  (blueprint 11 sec 5.3, `EnquiryPanel`) is not built; the hero CTA links to
  `/contact` in the interim.
- **Impact:** activating the primary hero CTA currently 404s.
- **Resolution:** implement the Contact route (blueprint 12 sec 7.7) and/or the
  enquiry panel before deployment. Keep the destination as `/contact`.

### 2. `/work` route not implemented (currently 404)

- **Referenced by:** the Home hero secondary action "View the work", which links
  to the canonical `/work` destination.
- **Impact:** activating the secondary hero CTA currently 404s.
- **Resolution:** implement the Work route (blueprint 12 sec 7.3) before
  deployment. Keep the destination as `/work`.

## Related open items (pre-launch, not route-404 blockers)

- **Site header / mobile navigation:** the Claude Design export has no authored
  mobile-menu composition. Implementing the header responsively requires a design
  decision (blueprint 11, Decision 005) and must not be invented. The header is
  therefore not yet part of the public pages.
- **Automated accessibility and visual-regression testing:** axe and
  four-viewport (375 / 768 / 1280 / 1440) visual-regression checks are not yet
  wired (blueprint 28). Verification to date is structural only.

## Notes

- The hydration warning observed in dev (an `inject_newsvd` attribute on
  `<body>`) is injected by an external browser extension, not by the application;
  the server HTML is clean. React's hydration diagnostics are intentionally
  preserved (no `suppressHydrationWarning`) so genuine future mismatches stay
  visible.
