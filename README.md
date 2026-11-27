# Sheepdog

Interactive animation: a dog guided by the pointer gathers a flock of sheep (boids-style behavior).

**Stack:** Next.js (static export), React, TypeScript, PixiJS 8 + @pixi/react, GitHub Actions.

## Run locally
    npm install
    npm run dev

## Architecture
- `src/lib/boids.ts`: pure flock logic, no React or Pixi.
- `src/components/Scene.tsx`: declarative Pixi scene; positions live in refs, not state.
- `src/components/Game.tsx`: React UI (settings, pause, reset) around the scene.
- `src/hooks/useReducedMotion.ts`: honors `prefers-reduced-motion`.

## Deployment
Push to `main`: GitHub Actions builds `out/` and publishes to GitHub Pages.