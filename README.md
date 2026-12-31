# Factory Template

A tailorable AI software factory. Fork it, have an agent tailor it to your project, then run the build loop:

**spec → design → plan → build waves → verify → review → ship** — with status updates throughout and work intake from GitHub, Linear, Plane, or plain markdown.

The factory is not a product you install. It's a set of markdown contracts (constitution, agent briefs, gates, templates) that any coding agent can read and operate. Humans make the decisions; agents do the execution.

## Quickstart

1. **Fork or copy** this repo into your new project repo.
2. **Tailor it**: open an agent session and say *"Read `TAILORING.md` and tailor this factory for my project."* Provide your product spec (doc link, paste, or file).
3. **Review the tailored output**: constitution (`AGENTS.md`), agent briefs (`.factory/agents/`), and spec (`specs/spec.md`). Approve or amend.
4. **Run the loop**: designer mocks up any UI → **you approve** → planner drafts the plan → **you approve** → implementer runs waves → verifier proves it works → reviewer judges → **you ship**.

## Structure

```
.
├── AGENTS.md                  # Constitution: stack, rules, non-negotiables (agents read first)
├── CLAUDE.md                  # Pointer to AGENTS.md for Claude Code
├── TAILORING.md               # Instructions for the agent that adapts this template
├── .factory/
│   ├── FACTORY.md             # The pipeline contract: stages, gates, isolation, status duty
│   ├── EVIDENCE.md            # Evidence contract: stage handoffs, design gate, testing policy, stub data
│   ├── design/                # Design contract, AI tooling guide, mockup renderer
│   ├── agents/                # Role briefs: designer, planner, implementer, reviewer, verifier, status-reporter
│   ├── intake/                # Work intake: normalized schema + adapters (local/github/linear/plane)
│   ├── status/                # STATUS.md dashboard + append-only update log
│   ├── evidence/              # Verification reports + artifacts (screenshots, recordings, logs)
│   └── templates/             # spec, plan, task-brief, ADR, status-update templates
├── designs/                   # Design system + mockups and renders per work item
├── specs/
│   ├── spec.md                # Product spec — the source of truth for what we build
│   ├── plan.md                # Waves of file-disjoint tasks with acceptance criteria
│   └── tasks/                 # One brief per task (T-NNN-slug.md)
└── docs/
    └── decisions/             # Architecture Decision Records
```

## Principles

- **The spec is the source of truth.** Code that disagrees with the spec is a bug.
- **Humans decide** what to build, when it's done, and what ships. **Agents implement, test, review, and report.**
- **No code before an approved spec and plan.** This is the most important gate.
- **Designs before UI.** Web and mobile mockups are committed and approved before any UI code is written.
- **Every stage hands off with evidence.** No evidence, no handoff (`.factory/EVIDENCE.md`).
- **Every wave ends green and committed.** No exceptions.
- **Agents never approve their own work.** Review is independent of implementation.
- **Done means verified by running the product** — locally, against stub data — not just compiling.
- **Bounded loops**: max 3 review cycles per scope, then escalate to a human.
- **Status is always current.** `STATUS.md` answers "what's happening?" in 30 seconds.

## Evidence & testing

The factory is flexible about *how* tests are built and strict about *evidence at
every stage*. `.factory/EVIDENCE.md` defines:

- **Stage handoffs** — what evidence each stage must carry into the next.
- **A configurable testing policy** — unit, integration, component/snapshot, and
  E2E (Maestro/Detox) tiers, tuned per project during tailoring. A missing tier
  or a meaningless assertion is a review FAIL.
- **Local runs with stub data** — frontend work is verified by running the app
  against fixtures (never production data), with screenshots per state.
- **The design gate** — UI work requires approved designs before build; the
  verifier compares the running app with them, and snapshot baselines guard it
  afterwards (`.factory/design/README.md`).

## Work intake

The factory core is source-agnostic. Work arrives as a normalized **work item** (`.factory/intake/work-item.schema.md`) from whichever source you configure:

| Adapter | Best for | Self-hostable |
|---|---|---|
| `local` | Solo projects, zero infra | n/a (files in repo) |
| `github` | Projects already on GitHub | no |
| `linear` | Teams wanting a polished tracker | no (SaaS only) |
| `plane` | Teams wanting self-hosted tracking | **yes** (Plane CE) |

Enable adapters in `.factory/intake/README.md`. Status updates sync back to the source where the adapter supports it.

## Status updates

Every stage transition, blocker, and decision-needed event produces an append-only update in `.factory/status/updates/` and refreshes `.factory/status/STATUS.md`. Format: `.factory/status/templates/status-update.md`.