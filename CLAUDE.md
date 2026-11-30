# Project rules

## Git workflow

- Always commit and push straight to `master` (the default branch). Do not create feature branches or pull requests.
- Pushing to `master` deploys to production on Vercel, so run `npm run build` in `nextjs-portfolio` before every push and only push when it passes.

## Code conventions

- Animations: only use `motion` (import from `motion/react`), never `framer-motion`.

## Coding guidelines

Read the relevant guide in `docs/ai/` before working on that area:

- [General guidelines](docs/ai/00-general-guidelines.md)
- [Components](docs/ai/01-components.md)
- [Hooks](docs/ai/02-hooks.md)
- [Testing](docs/ai/03-testing.md)
- [Project planning](docs/ai/04-project-planning.md)
- [Next.js App Router](docs/ai/05-next-app-router.md)
- [Project examples](docs/ai/06-project-examples.md)
- [CSS-in-JavaScript](docs/ai/07-css-in-javascript.md)
- [Advanced React patterns](docs/ai/08-advanced-patterns.md)
- [Avoid deep nesting](docs/ai/09-avoid-deep-nesting.md)
