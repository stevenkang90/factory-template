# Factory status — {{PROJECT_NAME}}

> **The 30-second dashboard.** Refreshed on every status update.
> History lives in [updates/](updates/) — this file is the current state only.
> If this file and the updates log disagree, the log is truth.
> Tools read this file: keep the fixed headings listed in
> [status-reporter.md](../agents/status-reporter.md#fixed-headings).

**Last updated**: {{YYYY-MM-DD HHMM}} by {{agent/human}}
**Phase**: {{intake | design | planning | building | verifying | reviewing | shipping}}
**Active intake source**: {{local | github | linear | plane}}

## Now

{{What is happening right now, in 1–3 sentences. e.g. "Wave 3 of 5 building: offline persistence (T-012) and sync conflict resolution (T-013) in parallel."}}

## Waves

| Wave | Scope | Status | Evidence |
|---|---|---|---|
| 1 | {{scaffold, navigation, auth}} | {{shipped/building/...}} | {{link to update or test run}} |
| 2 | {{...}} | {{...}} | {{...}} |

## Blocked

| Item | Why | Since | Waiting on |
|---|---|---|---|
| {{WI-042}} | {{brief reason}} | {{date}} | {{human decision / external dependency}} |

## Decisions needed from human

- [ ] {{Specific, answerable question — not a theme. e.g. "Approve plan v2 (3 waves, T-010..T-018)?"}}

## Recently shipped

- {{WI-0xx — one line, with link to its update file}}

## Next

{{What happens after the current work clears — so the human can anticipate.}}