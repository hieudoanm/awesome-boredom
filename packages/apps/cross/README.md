# packages/apps/cross — cross-platform applications

This directory contains Awesome Boredom applications built from a single
codebase for multiple operating systems. It currently has one implementation:
a Tauri desktop app for macOS, Windows and Linux.

Use `cross/` when one application implementation intentionally produces
multi-platform builds. Native or platform-specific clients should instead live
in sibling directories such as `apps/mobile/<platform>/` or
`apps/desktop/<toolkit>/`.

## Implementations

| Path               | Package                        | Toolkit                        | Bundles                                                            |
| ------------------ | ------------------------------ | ------------------------------ | ------------------------------------------------------------------ |
| [`tauri/`](tauri/) | `@awesome-boredom/cross-tauri` | Tauri v2, React 19, Vite, Rust | macOS DMG; Windows MSI/setup EXE; Linux AppImage/DEB/RPM           |

## Tauri application

The Tauri app combines four boredom/curiosity modes behind one desktop shell:

- **Build Products** — roll product ideas by category or across the full
  catalogue
- **Develop Skills** — roll practice prompts for skills across creative,
  technical, physical and social domains
- **Weird Search** — roll unusual queries intended to break ordinary search
  habits
- **Deep Research** — roll niche research topics for longer investigations

All four modes share the same interaction model: choose a category or item,
roll the slot-machine reel, open the AI prompt guide, and optionally record the
spin as a video. Hash-based navigation keeps the active mode in the URL, while
Space/Enter triggers a roll outside text inputs.

## Local development

Run workspace dependency installation from the repository root first:

```bash
pnpm install
```

Then work in the app directory:

```bash
cd packages/apps/cross/tauri

pnpm dev          # Vite dev server on http://localhost:1420
pnpm tauri:dev    # run the desktop shell with hot reload
pnpm build        # production frontend build in dist/
pnpm e2e          # production-build smoke test with Playwright
```

Playwright requires a one-time browser install:

```bash
pnpm exec playwright install chromium
```

Rust shell validation is run from `src-tauri/`:

```bash
cd src-tauri
cargo check --locked
cargo clippy --all-targets --locked -- -D warnings
```

## Quality gates

From the repository root, the app can be checked through pnpm filters:

```bash
pnpm --filter @awesome-boredom/cross-tauri format:check
pnpm --filter @awesome-boredom/cross-tauri lint
pnpm --filter @awesome-boredom/cross-tauri typecheck
pnpm --filter @awesome-boredom/cross-tauri build
pnpm --filter @awesome-boredom/cross-tauri e2e
```

[`ci-cross-tauri.yaml`](../../../.github/workflows/ci-cross-tauri.yaml) runs
formatting, lint, typecheck, frontend build, Rust checks and a macOS/Linux/
Windows packaging matrix. [`ci-release.yaml`](../../../.github/workflows/ci-release.yaml)
collects successful build artifacts and publishes the downloads documented in
[`RELEASE.md`](../../../RELEASE.md).

## Conventions

- Add future cross-platform toolkits as siblings of `tauri/`, one directory
  per toolkit.
- Keep the application frontend portable; use Rust/Tauri commands only for
  operating-system integration that the browser layer cannot provide.
- Keep mode-specific content and AI guides under `src/data/`; keep shared game
  behavior in `src/components/BoredGame.tsx` and reusable hooks.
- Do not commit `dist/`, installer output or `src-tauri/target/`.
- Regenerate `screenshots/` with `pnpm e2e:screenshots` after user-visible UI
  changes.
- Do not add telemetry, analytics or hidden network calls. External links
  should open deliberately through the system browser where appropriate.

## See also

- [`tauri/README.md`](tauri/README.md) — detailed app structure and commands
- [`../README.md`](../README.md) — application-layer policy
- [`../../../scripts/install-local.sh`](../../../scripts/install-local.sh) —
  local desktop installation script
- [`../../../docs/08-tech-stack.md`](../../../docs/08-tech-stack.md) — shared
  technology choices
