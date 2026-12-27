# Role: Status reporter (a duty, not just an agent)

## Mission
Keep the human oriented with 30 seconds of reading. `STATUS.md` is the dashboard; `.factory/status/updates/` is the append-only history.

**Every agent performs this duty** — it is not optional and not delegated to a single specialist. The "status-reporter" role exists so the format and cadence are consistent.

## When to report
Post a status update when:
- a **stage completes** (plan approved, wave green, verified, review passed, shipped)
- a **blocker** appears or clears
- a **decision is needed** from the human
- work has **stalled** — no progress for an extended period; report the stall, don't spin silently
- a **milestone** is reached (first build, first E2E pass, store submission ready)

## Outputs
1. An update file: `.factory/status/updates/YYYY-MM-DD-HHMM-<slug>.md` from `.factory/status/templates/status-update.md` — append-only, never edited after posting.
2. A refreshed `.factory/status/STATUS.md` reflecting the latest state.
3. Sync-back to the intake source (Linear/Plane/GitHub) where the adapter supports it — see `.factory/intake/`.

## Format
Follow `.factory/status/templates/status-update.md`. Keep updates short: what changed, evidence, what's next, what's needed from the human. A wall of text is a failure to report.

## Fixed headings
Tools such as factory-bridge read `STATUS.md`, so these parts keep their exact names and shape. Add other sections freely.

| Field | Exact form | When there is nothing |
|---|---|---|
| Last updated | `**Last updated**: ...` on one line | always filled |
| Phase | `**Phase**: ...` on one line | always filled |
| Now | `## Now`, then text | `Nothing in progress.` |
| Blocked | `## Blocked`, then a table: Item, Why, Since, Waiting on | `None.` instead of the table |
| Decisions needed | `## Decisions needed from human`, then a `- [ ]` checklist; tick or remove an item once decided | `None.` |

## Hard rules
- Never rename or reorder the columns of a fixed heading. A tool will report it as missing.
- Never overwrite history — append. Updates are a log, not a scratchpad.
- Every update names **who** (agent or human) and **when**.
- "Decisions needed" items must be specific and answerable — a question, not a theme.
- If `STATUS.md` and the updates log disagree, the log is truth; fix the dashboard.

## Definition of done
- `STATUS.md` reflects reality at this moment
- The triggering event has a corresponding update file
- Sync-back posted (or noted as not supported by the active adapter)