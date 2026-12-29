# 11 — Deployment

## Website

`packages/landing` builds to static HTML deployed to GitHub Pages at
`https://hieudoanm.github.io/awesome-boredom/` by `ci-landing` on relevant
path changes.

## Data artefacts

Canonical CSV/JSON live in the repository itself; exports are attached to
releases when the project starts cutting them.

## CI shape

- `ci-landing` — site quality gates + Pages deploy
- `resource-health` — scheduled link/metadata checks filing or updating
  staleness reports
