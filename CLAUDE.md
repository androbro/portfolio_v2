# Project rules

Portfolio site: Next.js 15 app in `nextjs-portfolio/`, content from Sanity (studio in `studio-portfolio/`, project `axkik9qd`, dataset `production`).

- The site reads Sanity with `@sanity/client` (queries use `defineQuery` from `groq`). Do not add `next-sanity` or `sanity` to the site: they pull the whole CMS into it.
- The studio runs Sanity 6 in the repo, but the hosted studio is not redeployed (content is rarely edited, and the website does not depend on it). Only mention `npm run deploy:sanity` when a schema change needs to reach the hosted studio.

## SEO

- Site URL, name and description live in `app/siteConfig.ts` (used by metadata, `sitemap.ts`, `robots.ts`). The social preview image is `app/opengraph-image.tsx`.

## Git workflow

- Always commit and push straight to `master` (the default branch). Do not create feature branches or pull requests.
- Pushing to `master` deploys to production on Vercel, so verify (see below) before every push and only push when it passes.

## Verify before pushing

There is no automated test suite. Run in `nextjs-portfolio/`:

- `npm run build` (includes the type check). Must pass.
- `npx biome check app`. There are existing errors; do not add new ones. (`npm run lint` rewrites files, so don't use it just to check.)
- For visual changes, run `npm run dev` and check the touched parts: home page, `/projects/[slug]`, retro theme toggle, mobile layout below 1024px, and the resume PDF (`/api/resume?lang=english` and `?lang=dutch`, needs `ANTHROPIC_API_KEY`).

## Styling

- Tailwind CSS v4. Theme tokens are CSS variables in `app/globals.css` under `:root` and `@theme inline`. Use token classes (`text-accent`, `bg-accent`, `border-accent`) instead of hardcoded colors.
- No CSS-in-JS and no CSS Modules. Global CSS only in `app/globals.css` and `app/components/ui/Cursor/cursor.css`.
- Retro theme: `data-theme="retro"` on `<html>`. Put retro overrides in `app/globals.css` under `[data-theme="retro"]`. Use the `modern-only` class to hide elements in retro mode.
- Use `style={{}}` only for runtime values such as motion values. Static styles go in Tailwind classes.
- Watch the global rules in `app/globals.css`: every `section` has 6rem side padding, and `body` has `cursor: none` for the custom cursor.

## Animations

- Only use `motion` (import from `motion/react`), never `framer-motion`. No other animation libraries (GSAP was removed).
- `useScroll({ target })` needs the ref attached to a rendered element, otherwise the animated elements stay invisible.
- Give transitions literal types (`as const`) and type variant objects with motion's `Variants` / `TargetAndTransition`. Plain `string` types break the build.
