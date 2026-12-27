# Plan — {{PROJECT_NAME}}

> Produced by the planner from an approved spec. **Human approval required
> before any implementation.** Task briefs live in `specs/tasks/`.

## Summary

{{2–3 sentences: how the spec decomposes, how many waves, expected shape.}}

## Risks & open questions

- {{risk / question — surface here, not buried in tasks}}

## Traceability

| Spec requirement | Tasks |
|---|---|
| F1 — {{feature}} | T-001, T-002 |
| F2 — {{feature}} | T-003 |
| NFR — {{requirement}} | T-004 |

> Every spec requirement maps to ≥1 task. Every task maps to ≥1 requirement.
> Orphans on either side are plan defects — fix before approval.

## Waves

> A wave is a batch of tasks with no unmet dependencies. Within a wave, tasks
> are **file-disjoint** (no two tasks own the same file) and may run in
> parallel. A wave ends green and committed.

### Wave 1 — {{scope name}}

**Goal**: {{what this wave proves/establishes, e.g. "scaffold + navigation shell — app boots to home"}}

| Task | Title | Owns (files) | Depends on |
|---|---|---|---|
| T-001 | {{title}} | {{src/app/**, ...}} | — |
| T-002 | {{title}} | {{src/nav/**, ...}} | — |

**Wave exit criteria**: {{e.g. app builds and boots to home screen on simulator; nav tests green}}

### Wave 2 — {{scope name}}

...

## Sequencing notes

{{Why this order. What could be parallelized further. What deliberately waits.}}

## Approval

- [ ] Human approved — {{name, date}} — {{or: changes requested, see notes}}