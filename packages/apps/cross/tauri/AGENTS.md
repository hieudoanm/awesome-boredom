# Awesome Boredom Tauri app

React 19 + Vite + TypeScript + Tailwind CSS v4 + daisyUI 5 frontend with a
Tauri v2 shell. Four game modes share `src/components/BoredGame.tsx`; mode data
is normalized in `src/games.ts` from JSON files in `src/data/`.

## Validation

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm build
pnpm e2e
cd src-tauri && cargo check
```

## Conventions

- Arrow-function React components; explicit TypeScript types on exported data.
- Keep UI logic in components and pure data shaping in `src/games.ts`.
- Use daisyUI semantic tokens; the app theme is `boredom-dark` in `src/styles.css`.
- Do not edit generated app bundles in `dist/` or Rust build output in `src-tauri/target/`.
- Regenerate `screenshots/` with `pnpm e2e:screenshots` after user-visible UI changes.
