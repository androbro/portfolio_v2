# Project rules

## Git workflow

- Always commit and push straight to `master` (the default branch). Do not create feature branches or pull requests.
- Pushing to `master` deploys to production on Vercel, so run `npm run build` in `nextjs-portfolio` before every push and only push when it passes.
