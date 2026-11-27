# Sheepdog

- Static export to GitHub Pages: no API routes, no server-only features.
- Flock logic lives in `src/lib/boids.ts` and must stay free of React/Pixi imports.
- Fast-changing state (positions) goes in refs, not React state.
- Load assets with `withBase()` from `src/lib/assets.ts`.
- All code, comments and UI text in English.

## Commands
- `npm run dev`: start the dev server
- `npm run build`: static export to `out/`
- `npm run lint`: run ESLint

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

