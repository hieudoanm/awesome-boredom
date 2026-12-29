# 06 — API specification

No network API. The public contract is the dataset itself:

## Exports

- `resources.csv` — canonical row-per-resource table
- `collections.json` — collection definitions
- Derived JSON artefacts for the website, generated at build time

## Consuming the data

Downstream users read the CSV/JSON directly from the repository or the
published release artefacts; schemas follow the data-model doc. Columns are
additive-only within a major version: new columns may appear, existing ones
keep their meaning.
