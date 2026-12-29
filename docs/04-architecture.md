# 04 — Architecture

pnpm/turbo monorepo.

## Packages

- `packages/data` — canonical datasets (resources, collections) as CSV/JSON
  plus validation/export scripts
- `packages/landing` — Next.js static-export website rendering the dataset
  (home, collections, resources, news)
- `packages/apps/cross/tauri` — optional cross-platform shell (scaffolded,
  not yet active)

## Data flow

```
packages/data/*.csv/json ──► README (generated/curated sections)
                       └──► packages/landing (build-time import) ──► static HTML
```

The dataset is the single source of truth; README and website are views.

## Conventions

- No server runtime anywhere: the site is fully static
- Validation runs in CI: awesome-lint, dataset schema checks, site build
