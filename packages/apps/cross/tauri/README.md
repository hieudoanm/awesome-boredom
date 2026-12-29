# Awesome Boredom — Tauri

A single cross-platform Tauri app that consolidates four Omni mini-apps:

- **Build Products** — 9,000 product ideas across 300 product types
- **Develop Skills** — 8,997 skill prompts across 300 skill types
- **Weird Search** — 367 odd search queries
- **Deep Research** — 27,000 research topics across 900 niches

Each mode keeps the original grouped picker, slot-machine roll animation,
Google-search landing action, AI prompt guide, and spin video recorder.

## Commands

```bash
pnpm install
pnpm dev          # Vite dev server on port 1420
pnpm build        # TypeScript + production web build to dist/
pnpm typecheck
pnpm lint
pnpm e2e          # build + Playwright smoke test against dist/
pnpm e2e:screenshots # build + regenerate screenshots/
pnpm tauri:dev    # run in the Tauri desktop shell
pnpm tauri:build  # package desktop bundles
```

Playwright requires a local Chromium install once: `pnpm exec playwright install chromium`.

Rust shell checks:

```bash
cd src-tauri
cargo check
cargo clippy --all-targets -- -D warnings
```

## Structure

- `src/App.tsx` — mode switcher and hash-based navigation
- `src/games.ts` — shared data normalization and the four game configs
- `src/components/BoredGame.tsx` — shared game shell
- `src/components/` — picker, reel, recorder, and how-to modal
- `src/data/*.json` — data copied from the Omni mini-apps
- `src/data/how-to/` — AI prompt guides copied from the Omni mini-apps
- `src-tauri/` — Tauri v2 desktop shell
- `e2e/` — Playwright production-build smoke test and screenshot capture
- `screenshots/` — generated 16:9 PNGs of all modes and key interactions
