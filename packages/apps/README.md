# packages/apps — Awesome Boredom applications

Installable application surfaces for Awesome Boredom. The directory currently
contains one cross-platform desktop app, built with Tauri, that packages four
curiosity machines for turning boredom into something to build, learn, search
or research.

The curated boredom list remains in the root [README](../../README.md); the
research website is implemented in [`packages/landing`](../landing/). This
directory is only for installable clients.

## Platforms

| Path                          | App                                                   | Status | Targets                  |
| ----------------------------- | ----------------------------------------------------- | ------ | ------------------------ |
| [`cross/tauri`](cross/tauri/) | Awesome Boredom desktop app — four curiosity machines | active | macOS, Windows and Linux |

The Tauri app includes:

- **Build Products** — 9,000 product prompts across 300 product niches
- **Develop Skills** — 8,997 skill prompts across 300 skill niches
- **Weird Search** — 367 unusual search queries
- **Deep Research** — 27,000 research topics across 900 niches

## Organisation

- [`cross/`](cross/) contains applications built from one codebase for several
  operating systems. Add future toolkits as sibling directories, for example
  `cross/<toolkit>/`.
- Future platform-specific clients should use explicit siblings such as
  `mobile/<platform>/` or `desktop/<toolkit>/`; do not place them under
  `cross/` unless one implementation produces multi-platform builds.
- Keep reusable interaction and data-shaping logic in shared modules within an
  app. If several apps need the same behavior, promote it to a shared package
  instead of copying it.

## Conventions

- Apps are workspace packages named `@awesome-boredom/*` with pinned
  dependencies and explicit `typecheck`, `lint` and `build` scripts.
- Where an app consumes the curated catalogue, it should consume generated data
  rather than maintaining a second hand-edited copy.
- Generated application bundles, installer artifacts and Rust build output are
  never committed.
- Icons and visual assets come from the canonical sources in
  [`assets/branding/`](../../assets/branding/); do not hand-edit generated
  icons or create one-off replacements.
- Clients must not add telemetry or analytics.
- User-visible interface changes in the Tauri app should refresh its committed
  screenshots with `pnpm e2e:screenshots`.

## Release flow

The Tauri app is validated and packaged by
[`ci-cross-tauri.yaml`](../../.github/workflows/ci-cross-tauri.yaml). Release
assets are published by [`ci-release.yaml`](../../.github/workflows/ci-release.yaml)
using the download table in [`RELEASE.md`](../../RELEASE.md). For a local build
and install, use [`scripts/install-local.sh`](../../scripts/install-local.sh).

## See also

- [`cross/README.md`](cross/README.md) — cross-platform implementation policy
- [`cross/tauri/README.md`](cross/tauri/README.md) — app-specific commands and
  structure
- [`docs/04-architecture.md`](../../docs/04-architecture.md) — repository
  architecture
- [`packages/landing/`](../landing/) — static research website
