# Adapter: local (markdown in repo)

The default. Work items are markdown files in `specs/tasks/`; no external
service, no infra, works offline. Best for solo projects and for the factory
itself dogfooding.

## Mapping

| Work-item field | Local representation |
|---|---|
| `id` | Task brief filename: `specs/tasks/T-NNN-<slug>.md` |
| `title`, `summary` | Brief header sections |
| `acceptance` | "Acceptance criteria" section of the brief |
| `status` | Tracked in `.factory/status/STATUS.md` (single source: the dashboard) |
| `source.url` | n/a — the file **is** the source of truth |

## How work arrives

1. Human (or planner) writes a brief from `.factory/templates/task.md` into `specs/tasks/`.
2. Planner folds it into a wave in `specs/plan.md`.
3. Implementer picks it up.

## Status sync-back

None needed — `STATUS.md` and the updates log **are** the status system.
No external stakeholders to notify beyond repo readers.

## Setup

Nothing. If this adapter is active, delete the "Active" checkboxes for other
adapters in `.factory/intake/README.md` and note the choice.

## When to outgrow this

- More than one human contributor needs visibility → `github`
- A tracker with states/assignees/roadmaps is wanted → `linear` or `plane`