# Testing and Verification

## Current state

There is no automated test suite in this project (no Jest, Vitest or Playwright setup).
Changes are verified with type checking, linting, a production build and a manual check in the browser.

## Before every push

Run these in `nextjs-portfolio/`. All must pass, because a push to `master` deploys to production.

```bash
npx tsc --noEmit
```

```bash
npm run build
```

```bash
npx biome check app
```

- `npm run build` also runs the type check. If it fails, do not push.
- Biome currently reports existing errors. Do not add new ones: compare the error count before and after your change.
- `npm run lint` runs `biome check --write`, which rewrites files. Use `npx biome check app` when you only want to see the issues.

## Manual check

Start the site with `npm run dev` in `nextjs-portfolio/` and check the parts your change touches:

| Area | What to check |
| --- | --- |
| Home page `/` | Hero, About, Tech stack, Experience, Projects and Contact sections render and animate |
| Project detail `/projects/[slug]` | Content from Sanity loads, screenshots and links work |
| Resume download | `/api/resume?lang=english` and `/api/resume?lang=dutch` return a PDF |
| Retro theme | Toggle works, `.modern-only` elements are hidden, layout does not break |
| Mobile | Check below 1024px: Projects switches to the mobile card layout (`useMediaQuery("(min-width: 1024px)")`) |

## Environment

- Content comes from Sanity project `axkik9qd`, dataset `production` (see `app/sanity/client.ts`). No env var is needed to read it.
- The resume API needs `ANTHROPIC_API_KEY`. Without it, the resume route throws.
- PostHog analytics needs `NEXT_PUBLIC_POSTHOG_KEY`. Without it, the site still works.

## After a push

Vercel builds every push to `master`. Check that the production deployment reaches `READY` and that there are no new runtime errors in the Vercel dashboard.

## If automated tests are added later

Not set up yet. If tests are added, prefer Vitest with React Testing Library and jsdom: they work with the existing TypeScript and ESM setup without a Babel config. Put test files next to the code they test (`Component.test.tsx`) and add an `npm test` script.
