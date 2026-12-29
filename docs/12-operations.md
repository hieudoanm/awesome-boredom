# 12 — Operations

## Recurring tasks

- Triage resource submissions/corrections from issue templates
- Act on resource-health staleness reports: fix or remove dead links
- Keep dependency pins current via the weekly Renovate batch

## CI/CD

Path-filtered workflows: site changes trigger `ci-landing` only; dataset
edits validate through schema checks. No release pipeline until artefacts
exist.

## Security posture

- Nothing to attack: static site, no user data, no backend
- `SECURITY.md` governs vulnerability reporting
