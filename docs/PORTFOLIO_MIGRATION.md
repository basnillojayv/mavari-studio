# Founder Portfolio Migration Inventory

**Status:** public-asset audit complete for both founders; content approval and rights review pending
**Last updated:** 2026-07-24

Both founder portfolios are treated as **content sources only** - never visual
sources. The Claude Design export remains the sole visual source of truth. Work
belongs to the unified MAVARI portfolio and is organised by project / category /
service, not by founder. Optional `leadCreative` attribution (jayvee / pamela /
collaboration) stays visually secondary (schema: `project.leadCreative`).

**Nothing here has been imported to Sanity or published.** These projects replace
the fictional export fixtures (`src/data/dev-fixtures.ts`) only after (a) Sanity
credentials exist, (b) each project has founder-verified title/client/year/
summary, and (c) client permission and asset rights are confirmed
(`project.assetRightsStatus = confirmed`).

---

## 1. Jayvee Basnillo - https://jayvee-basnillo-portfolio.vercel.app

The source portfolio is already Sanity-backed (project `l2zrlhv6`); imagery is on
the Sanity CDN, so best-quality assets are available for migration.

### Projects found (17) - all "Web Design" unless noted

| Title                     | Category (as listed) | Suggested MAVARI service(s)     |
| ------------------------- | -------------------- | ------------------------------- |
| Harbor Institute          | Web Design           | Website Design, Web Development |
| People for Housing        | Web Design           | Website Design, Web Development |
| Happening Now with Hammer | Web Design           | Website Design                  |
| Regent                    | Web Design           | Website Design                  |
| OCCCOPICO                 | Web Design           | Website Design                  |
| Lenahan Law               | Web Design           | Website Design                  |
| Sierra Lobo               | Web Design           | Website Design                  |
| VietRise                  | Community            | Website Design                  |
| OC MECCA                  | Community            | Website Design                  |
| AA Museum GP              | Museum               | Website Design                  |
| Strata Expanse            | Corporate            | Website Design                  |
| Anaheim CF                | Foundation           | Website Design                  |
| Devoted to Design         | Foundation           | Website Design                  |
| OC Fellows                | Non-Profit           | Website Design                  |
| Terrorism Law             | Legal                | Website Design                  |
| Susan Choi Law            | Legal                | Website Design                  |
| MKC Law                   | Legal                | Website Design                  |

- **Lead creative:** `jayvee` (adjust to `collaboration` where Pamela contributed).
- **Assets:** logo, profile/designer photos, and 7 project showcase images on the
  Sanity CDN (`cdn.sanity.io/images/l2zrlhv6/...`), plus 10 WordPress mshot
  screenshots. Prefer the Sanity CDN originals; re-shoot/replace mshots.

### Skills / tools listed (source material for services + person disciplines)

WordPress, Elementor (+ Pro), Crocoblock (JetEngine/JetElements), Figma,
Photoshop, Illustrator, Canva, Adobe XD, HTML/CSS/JavaScript, GitHub, Vercel,
Next.js, Sanity, Payload CMS, AI tooling (ChatGPT, Cursor, Claude/Claude Code),
UX/UI, brand & visual design, logo/print/social design.

### Roles claimed (source): Graphic/Web Designer, WordPress Elementor Builder, AI Web Developer, Strategic Designer, Web Architect.

### Flags for founder review (do not publish as-is)

- **Missing per-project data:** client name, year, and a summary (80-180 chars)
  are absent for every project - required before publishing (blueprint 15 sec 4.1).
- **Experience claim:** the source bio states "10+ years of experience." This is
  an unverified capability/experience claim - confirm before any public copy uses
  it (the current MAVARI founder copy deliberately omits a year count).
- **Client permission / asset rights** are unconfirmed for all 17 projects.
- Some titles are ambiguous (e.g. "OCCCOPICO", "AA Museum GP") - confirm the
  correct public project name.

---

## 2. Pamela Basnillo - https://basnillopamela.my.canva.site/pamela-portfolio

The Canva bootstrap payload exposes 186 raster assets plus several video
variants. The audit recovered the public founder portrait and work samples
covering social graphics, food, beauty, wellness, events and brand campaigns.
The founder portrait is used by the local development fixture; the source
portfolio remains the canonical asset origin until the files are imported into
Sanity.

The portfolio describes Pamela as a Creative Marketing and Virtual Support
Strategist and lists social media management, strategy and content planning,
scheduling, caption writing, reporting, graphic design, social graphics,
carousel posts, brand assets, presentation decks, Airtable, ClickUp, Notion,
SOP creation, workflow organisation and project coordination.

One verified development entry, **Social Media Design Collection**, replaces a
fictional selected-work fixture. Its summary is adapted directly from the
portfolio's statement that the work spans food, beauty, wellness and marketing.
Client-specific names, years, outcomes and metrics remain intentionally absent.

### Flags for founder review

- Confirm which individual pieces may be published as named case studies.
- Provide preferred project/client titles, dates and short summaries.
- Confirm client permission and asset rights before any Sanity document is
  marked published.
- Provide original exports where available; Canva's public website assets are
  screen-quality derivatives rather than guaranteed source masters.

---

## 3. Migration plan

1. Enter Sanity credentials (`docs/SANITY_SETUP.md`).
2. Create the two founder `person` documents (kind = founder) with approved
   roles, disciplines, bios, and **approved photography** (never stock/AI).
3. For each verified project: create a `project` with services references, year,
   summary, hero image, `leadCreative`, `migrationSource`, `originalPortfolioUrl`,
   `contentReviewStatus = needs-review`, `assetRightsStatus = unconfirmed`.
4. Set `status = published` only once content is reviewed and rights confirmed.
5. Flip `USING_DEV_FIXTURES` off (src/data/content.ts) so the site reads Sanity;
   the fictional export fixtures then fall out of use.
6. De-duplicate any overlapping projects; keep one MAVARI project per engagement.

## 4. Excluded / not migrated

- The export's fictional projects (Nordstrom & Co., Atelier Nine, etc.) and
  testimonials - development fixtures only; never real MAVARI work.
- The "10+ years" experience line and any unverified client claims - pending
  founder confirmation.
- Unverified client names, dates, outcomes and metrics from either portfolio.
