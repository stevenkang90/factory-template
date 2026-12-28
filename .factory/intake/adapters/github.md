# Adapter: GitHub (Issues + PRs)

For projects already living on GitHub. Issues are work items; PRs are the
build/review artifacts. Uses the `gh` CLI — no extra services.

## Mapping

| Work-item field | GitHub representation |
|---|---|
| `id` | Factory assigns `WI-NNN`; issue gets label `factory:wi-NNN` |
| `source.ref` | Issue number (`#123`) |
| `source.url` | Issue URL |
| `title`, `summary` | Issue title + body |
| `acceptance` | Issue body "Acceptance" section (parsed at intake) |
| `status` | Issue labels: `factory:queued` → `factory:designing` (UI only) → `factory:building` → `factory:verifying` → `factory:reviewing` → `factory:shipped` / `factory:blocked` |
| priority | Labels `factory:P0/P1/P2` |

## How work arrives

1. Issue opened (human or agent) with title, body, acceptance criteria.
2. Intake: parse the issue → work item; add `factory:wi-NNN` + status label; post a comment confirming intake (or bounce with questions if acceptance is thin).
3. Planner links the resulting task briefs to the issue.

## Status sync-back (supported)

On every status update:
- Update the issue's status label.
- Post the status update (condensed) as an issue comment.

```bash
gh issue edit 123 --remove-label "factory:building" --add-label "factory:verifying"
gh issue comment 123 --body "Wave 3 green: 12/12 tests passing. Evidence: ..."
```

## Setup

1. `gh auth login` (repo scope).
2. Create the label set once:
   ```bash
   for s in queued designing building verifying reviewing shipped blocked; do
     gh label create "factory:$s" --color 0e8a16 --description "Factory status: $s" 2>/dev/null || true
   done
   for p in P0 P1 P2; do
     gh label create "factory:$p" --color fbca04 --description "Priority $p" 2>/dev/null || true
   done
   ```
3. Record the repo in `.factory/intake/README.md`.

## Notes

- PRs reference work items in their body (`WI-042`, closes #123) so the trail
  runs issue → brief → branch → PR → merge.
- CI status is evidence for the verifier/reviewer, not a status source by
  itself — a green build is not a shipped change.