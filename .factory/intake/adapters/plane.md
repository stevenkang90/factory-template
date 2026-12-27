# Adapter: Plane (self-hosted or cloud)

For teams that want a Linear-style tracker they **own**. Plane Community Edition
is self-hostable (Docker); Plane Cloud is the managed option. This is the
adapter to use when self-hosting is a requirement.

## Mapping

| Work-item field | Plane representation |
|---|---|
| `id` | Factory assigns `WI-NNN`; issue gets label `factory` + property or label for the WI id |
| `source.ref` | Plane issue sequence id within the project (e.g. `#12`) or identifier if enabled |
| `source.url` | Plane issue URL (`<base>/projects/<project-id>/issues/<issue-id>`) |
| `title`, `summary` | Issue name + description |
| `acceptance` | Description "Acceptance" section (parsed at intake) |
| `status` | Plane state groups/states: Backlog → Started → In Review → Done, plus Blocked (create a `Blocked` state if absent) |
| priority | Plane priority (P0–P3 map directly) |

## How work arrives

1. Issue created in Plane (human or via API).
2. Intake: fetch via Plane REST API → work item; post intake comment or bounce.
3. Planner links task briefs in the issue description.

## Status sync-back (supported)

On every status update:
- Transition the Plane issue state via the API.
- Post the condensed update as an issue activity/comment.

Plane REST API: `<base>/api/v1/` (versions may vary — check `<base>/api/v1/`
or the instance's API docs). Auth: API token in the `Authorization` header.

```bash
# List issues in a project
curl -H "Authorization: Bearer $PLANE_API_TOKEN" \
  "$PLANE_BASE/api/v1/projects/$PLANE_PROJECT_ID/issues/"

# Update state / add comment endpoints follow the same pattern —
# confirm exact routes against your instance's API version during tailoring.
```

## Setup (self-hosted)

1. Deploy Plane CE (Docker Compose is the documented path) — if you already
   have an instance (e.g. on TrueNAS), note the base URL here.
2. Create an API token: Plane settings → API Tokens (scope to the project).
3. Store as environment variables — never in the repo:
   - `PLANE_BASE` (e.g. `https://plane.example.internal`)
   - `PLANE_API_TOKEN`
   - `PLANE_PROJECT_ID`
4. Verify connectivity during tailoring:
   ```bash
   curl -sf -H "Authorization: Bearer $PLANE_API_TOKEN" "$PLANE_BASE/api/v1/" >/dev/null && echo OK
   ```
5. Create/confirm the workflow states in the mapping table exist in the project.

## Notes

- Self-hosted Plane versions vary; **verify the API routes during tailoring**
  and record the exact endpoints used here if they differ from the defaults.
- If the instance is on a private network (Tailscale, LAN), the agent runtime
  must have network access to it — confirm before marking this adapter active.
- Plane Cloud works identically; just use the cloud base URL.