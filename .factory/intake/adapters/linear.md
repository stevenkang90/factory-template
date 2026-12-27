# Adapter: Linear (SaaS)

For teams using Linear as their tracker. **SaaS only — Linear does not offer
self-hosting.** If self-hosting is a requirement, use the [plane](plane.md)
adapter instead.

## Mapping

| Work-item field | Linear representation |
|---|---|
| `id` | Factory assigns `WI-NNN`; issue gets label `factory` + custom field or label for the WI id |
| `source.ref` | Linear issue identifier (`ENG-123`) |
| `source.url` | Linear issue URL |
| `title`, `summary` | Issue title + description |
| `acceptance` | Description "Acceptance" section (parsed at intake) |
| `status` | Linear workflow states: Backlog/Todo → In Progress → In Review → Done, plus `Blocked` |
| priority | Linear priority (0–4 maps to P0–P2 + backlog) |

## How work arrives

1. Issue created in Linear (human or via integration).
2. Intake: fetch via Linear API/MCP → work item; post intake comment or bounce.
3. Planner links task briefs; Linear issue gets the brief references in description.

## Status sync-back (supported)

On every status update:
- Transition the Linear issue state (Todo → In Progress → In Review → Done / Blocked).
- Post the condensed update as an issue comment.

Use the Linear GraphQL API (`https://api.linear.app/graphql`) or a Linear MCP
server if the agent harness has one. Auth: personal API key or OAuth, stored
outside the repo (env var / secret manager — never committed).

## Setup

1. Create a Linear API key (Settings → API → Personal API keys). Scope it to the team.
2. Store it as an environment variable (e.g. `LINEAR_API_KEY`) — never in the repo.
3. Record the team key (e.g. `ENG`) in `.factory/intake/README.md`.
4. Ensure workflow states exist for the mapping above; adjust the mapping table
   if the team's states differ.

## Notes

- Linear's API is rate-limited; batch status syncs where possible.
- If the team uses Linear projects/cycles, map cycles to waves in `specs/plan.md`
  for visibility — but the plan file remains the source of truth for ordering.