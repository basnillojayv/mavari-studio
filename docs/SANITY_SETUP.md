# Sanity + integrations setup

The application runs from development fixtures (`src/data/content.ts` ->
`src/data/dev-fixtures.ts`) until a Sanity project ID is configured. Supplying
the project ID activates the published CMS queries automatically. No credentials
are committed. Fill `.env.local` (copy from `.env.example`).

## 1. Sanity (content)

Required environment values:

| Variable                         | Where it comes from                    |
| -------------------------------- | -------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project (manage.sanity.io)      |
| `NEXT_PUBLIC_SANITY_DATASET`     | e.g. `production` (defaults `staging`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | date string, e.g. `2026-07-24`         |
| `SANITY_API_READ_TOKEN`          | Viewer token (draft/preview reads)     |
| `SANITY_REVALIDATE_SECRET`       | your choice; also set on the webhook   |
| `SANITY_PREVIEW_SECRET`          | your choice                            |

Steps:

```bash
# 1. Create/choose a Sanity project and note its ID + dataset.
# 2. Put the values above in .env.local.
# 3. Run the Studio locally:
npm run sanity            # http://localhost:3333
# 4. Generate typed query results after any schema change:
npm run sanity:typegen
```

The content getters, image projections, cache tags, page singletons, draft-mode
routes, and revalidation handler are already wired.

Configure a Sanity webhook for `POST /api/revalidate` with:

- header `x-sanity-secret` matching `SANITY_REVALIDATE_SECRET`
- a JSON projection containing `_type` and `slug`

Draft preview enables through
`/api/draft-mode/enable?secret=...&redirect=/target-route` and disables through
`/api/draft-mode/disable`. Preview reads require `SANITY_API_READ_TOKEN`; public
queries never receive that token.

## 2. Resend (enquiry email)

| Variable            | Notes                                   |
| ------------------- | --------------------------------------- |
| `RESEND_API_KEY`    | resend.com API key                      |
| `RESEND_FROM_EMAIL` | address on a **verified** MAVARI domain |
| `RESEND_TO_EMAIL`   | internal recipient for enquiries        |

Without these the enquiry route accepts submissions and returns success WITHOUT
sending email (safe local behaviour) and logs no personal data. Do not send test
messages to unapproved recipients.

## 3. Analytics (optional, consent-gated)

| Variable                        | Notes                              |
| ------------------------------- | ---------------------------------- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (production) |

Google Analytics only loads in production, with a measurement ID present, after
consent. Vercel Analytics is enabled via the `@vercel/analytics` component.

## 4. Site URL

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, the sitemap and robots. Set it to
the deployed origin in production (no production domain is assumed here).
