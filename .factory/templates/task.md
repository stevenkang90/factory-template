# T-NNN — {{Task title}}

> One brief per task. A fresh agent must be able to execute this without
> asking questions — if it can't, the brief is incomplete.

- **Work item**: {{WI-NNN / source ref}}
- **Wave**: {{N}}
- **Depends on**: {{T-NNN or "—"}}
- **Status**: {{queued | building | verifying | reviewing | done | blocked}}

## Owned files

> File-disjoint within the wave. The implementer does not touch anything else.

- `{{path/glob}}`
- `{{path/glob}}`

## What & why

{{2–4 sentences: what to build and why it exists (link spec section).}}

Spec: `specs/spec.md#{{anchor}}`

## Acceptance criteria

> Checkable by running something. The verifier checks each one with evidence.

- [ ] {{criterion — e.g. "Tapping 'New trip' offline creates a trip persisted to local store; visible after relaunch"}}
- [ ] {{criterion}}

## Verification method

{{How the verifier proves it: which journey to run, on what target (simulator/device),
what to observe. e.g. "Boot iOS simulator, create trip in airplane mode, relaunch app, trip present."}}

## Constraints & patterns

- {{conventions to follow, e.g. "use existing `useDatabase` hook; no new deps"}}
- {{performance/budget notes if any}}

## Completion report

> Filled by the implementer.

- **Files changed**: {{list}}
- **Evidence**: {{test output summary, commands run}}
- **Deviations**: {{any departure from this brief, with reasons — or "none"}}
- **Noticed but untouched**: {{adjacent problems observed, reported not fixed}}
- **Blockers**: {{or "none"}}