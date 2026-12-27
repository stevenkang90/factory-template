# Work intake

The factory core is source-agnostic: work arrives, gets normalized to the
[work-item schema](work-item.schema.md), and moves through the pipeline. Where
it came from only matters at the edges — intake and status sync-back.

## Active source

> **Tailoring note**: mark exactly one source as active.

- [ ] `local` — markdown files in `specs/` (default; zero infra)
- [ ] `github` — GitHub Issues/PRs
- [ ] `linear` — Linear (SaaS)
- [ ] `plane` — Plane (self-hosted or cloud)

**Active**: {{local | github | linear | plane}}

## Adapters

| Adapter | File | Self-hostable | Setup needed |
|---|---|---|---|
| local | [adapters/local.md](adapters/local.md) | n/a | none |
| github | [adapters/github.md](adapters/github.md) | no | `gh` CLI auth |
| linear | [adapters/linear.md](adapters/linear.md) | no (SaaS) | API key |
| plane | [adapters/plane.md](adapters/plane.md) | **yes** | base URL + API token |

## Rules

1. **One active source at a time.** Multiple sources are allowed only if one is
   designated master for status sync-back; the rest are read-only mirrors.
2. **Everything normalizes.** Whatever the source, the factory operates on the
   work-item schema. Adapters translate; the pipeline never branches on source.
3. **Status sync-back is mandatory where supported.** When the active adapter
   supports it (github/linear/plane), status updates posted to
   `.factory/status/updates/` are mirrored to the source so stakeholders who
   never open the repo see progress.
4. **Thin items bounce.** An item without clear acceptance criteria goes back to
   the requester with questions — the factory never builds the wrong thing.