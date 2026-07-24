# Sanity + integrations setup

The application runs from development fixtures (`src/data/content.ts` ->
`src/data/dev-fixtures.ts`) until these external services are configured. No
credentials are committed. Fill `.env.local` (copy from `.env.example`).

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

Then set `USING_DEV_FIXTURES = false` in `src/data/content.ts` and replace each
getter body with its query from `src/sanity/lib/queries.ts` (the schemas,
structure, client, and queries are already implemented).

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
