# Work item schema

The normalized shape every intake source is translated into. The pipeline
operates only on this shape — adapters translate, the factory never branches
on source.

```yaml
id: WI-042                      # factory-assigned, stable across sources
title: "Offline mode for trip logging"
source:
  type: linear                  # local | github | linear | plane
  ref: "ENG-123"                # native id (issue number, identifier, uuid)
  url: "https://linear.app/..." # link back to the source of truth
summary: >
  One paragraph: what, for whom, why. Taken from the requester's words,
  not rewritten — intent survives intake.
acceptance:
  - "Trip created offline persists and syncs when connectivity returns"
  - "Conflict between offline edit and server version resolved per spec §4.2"
constraints:
  - "Must not regress existing sync tests"
  - "No new dependencies without an ADR"
status: queued                  # queued | planned | building | verifying | reviewing | shipped | blocked
priority: P1                    # P0 (now) | P1 (next) | P2 (backlog)
links:
  spec: "specs/spec.md#offline-mode"
  designs: ["https://figma.example.com/..."]   # REQUIRED when the item involves UI — no design, the item bounces back
  tasks: ["specs/tasks/T-012-offline-persistence.md"]
  updates: [".factory/status/updates/2026-12-27-0915-wave-3-green.md"]
  evidence: [".factory/evidence/WI-042/"]       # filled as the pipeline produces artifacts
```

## Rules

- `id` is factory-assigned and never reused. Source `ref`/`url` always preserved.
- `acceptance` entries must be **checkable by running something** — a test, a
  user journey, a measured behavior. "Works well" is not an acceptance criterion.
- Items involving UI must carry `links.designs` — the factory asks for designs
  **up front**, it does not invent UI (`.factory/EVIDENCE.md`).
- `status` transitions follow the pipeline stages in `.factory/FACTORY.md`. Each
  transition carries the evidence bundle defined in `.factory/EVIDENCE.md`.
- An item with empty or vague `acceptance` **bounces back** with questions.
  The factory does not guess intent.