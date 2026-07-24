# MAVARI Creative Studio

Production website and Sanity content platform for MAVARI Creative Studio.

## Requirements

- Node.js 20.9 or newer
- npm
- A Sanity project with staging and production datasets

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Add the Sanity project ID and any integration credentials required for the active feature.
3. Install dependencies with `npm install`.
4. Start the website with `npm run dev`.
5. Start Sanity Studio separately with `npm run sanity`.

## Quality checks

```text
npm run format:check
npm run lint
npm run typecheck
npm run build
```

The implementation architecture and design decisions live under `blueprints/`.
