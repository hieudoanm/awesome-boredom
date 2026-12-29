# 05 — Data model

## Resource

One row per resource:

- `id` — stable slug, never reused
- `title`, `url`, `description`
- `category` — one of the fixed category set (research, books & papers,
  media, tools & instruments, organisations, people)
- `type` — book, paper, scale, talk, podcast, course, software, …
- optional metadata: `year`, `authors`, `license`, `access` (free/paid)

## Collection

Named themed grouping referencing resource ids, with a one-line summary —
rendered as collection pages and README featured collections.

## Invariants

- ids are stable; renaming a resource never changes its id
- every URL is expected to pass the resource-health check
- categories are a controlled vocabulary — new categories require a data
  schema edit, not just a new string
