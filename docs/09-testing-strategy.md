# 09 — Testing strategy

## Data validation

- Schema checks on the canonical CSV/JSON: required columns, controlled
  vocabularies, stable ids, no duplicates
- awesome-lint over the README in CI
- Resource-health workflow probes URLs on a schedule

## Website

- Vitest unit/component tests in the landing package with the fleet's
  coverage gates (90% thresholds)
- Static export must build cleanly — the build is itself the integration test

## Gates

`pnpm lint` + `pnpm typecheck` + `pnpm test` + `pnpm build` green; husky +
lint-staged + commitlint locally.
