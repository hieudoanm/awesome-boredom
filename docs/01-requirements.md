# 01 — Requirements

## Functional

- Canonical resource catalogue as structured data (CSV/JSON) in the repo
- README rendered from the same canonical data as the website
- Categorised directory with stable per-resource identifiers
- Featured collections grouping resources by theme
- Resource submission/correction flows through GitHub issue templates
- Link/metadata health automation flagging stale resources

## Non-functional

- Static everything: no backend, no database service, no runtime server
- Machine-readable exports reusable as a dataset
- Verifiable: metadata claims should trace to authoritative sources

## Platform

- pnpm workspace + Turborepo; Next.js static export on GitHub Pages
