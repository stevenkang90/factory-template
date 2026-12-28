# Factory contract

The pipeline every change moves through. Read `AGENTS.md` (constitution) first; this file defines how work flows.

```
Intake → Design (UI) → Plan → Build (waves) → Verify → Review → Ship → Report
   ▲                                                                      │
   └─────────────────────── feedback / new work ──────────────────────────┘
```

## Stages

### 1. Intake
Work arrives from the configured source (`.factory/intake/`) or directly as a markdown file in `specs/tasks/`. Every item is normalized to the work-item schema (`.factory/intake/work-item.schema.md`) before the factory acts on it.

**Exit condition**: work item has clear acceptance criteria — and, whether UI is involved and on which platforms. Thin items go back for clarification. UI items without an approved design go to Design; the rest go to Plan.

### 2. Design (UI work only)
The **designer** agent produces mockups for web and mobile under `designs/`, rendered to PNG (`.factory/design/README.md`). Designs the human already has are committed there too.

**Human gate: designs are approved before planning finishes.** The factory may propose UI; it never builds UI that a human has not approved.

**Exit condition**: `manifest.json` is `approved`, and every platform × state × theme has a render.

### 3. Plan
The **planner** agent turns approved specs into `specs/plan.md`: waves of file-disjoint tasks, each with acceptance criteria, required test tiers, and a verification method. Task briefs live in `specs/tasks/`. UI tasks link their approved design.

**Human gate: the plan is approved before any code is written.** This is the single most important gate in the factory. For UI work, design approval is part of this gate — no approved design, no UI task in the plan.

### 4. Build
The **implementer** agent executes tasks wave by wave. Within a wave, tasks are file-disjoint and may run in parallel (isolated worktrees/sandboxes). Each task ends with: code + tests + a completion report citing evidence per required test tier (`.factory/EVIDENCE.md`). UI tasks are run locally against stub data and screenshotted.

**Exit condition per wave**: all tests green, evidence cited, one commit per wave. Failures are triaged before the next wave.

### 5. Verify
The **verifier** agent proves the change works **by running the product** — building it, exercising the user journeys from the acceptance criteria on the real target with stub data, running the configured test tiers (unit → integration → snapshot → E2E), and recording evidence (logs, screenshots, recordings) under `.factory/evidence/`. For UI, each screen is compared side by side with the approved render, and snapshot baselines are recorded or checked. Compiling is not verifying.

**Exit condition**: verification report with evidence for every acceptance criterion, and results for every test tier the plan required.

### 6. Review
The **reviewer** agent independently judges the diff against the spec, acceptance criteria, and (for UI) the approved design. The reviewer sees the pushed branch, not the implementer's reasoning. Findings cite evidence; the reviewer never fixes code. A missing test tier or an assertion that proves nothing is a FAIL.

**Bounded loop**: max 3 review cycles per scope. Cycle 3 failure escalates to the human with all evidence — it does not loop again.

### 7. Ship
A human approves merges to main, deploys, and store releases. Agents prepare (clean branch, green CI, review verdicts, verification evidence); the human decides.

### 8. Report
The **status-reporter** duty (every agent, actually) keeps `.factory/status/STATUS.md` current and appends updates to `.factory/status/updates/` at every stage transition, blocker, and decision-needed event. Where the intake adapter supports sync-back, updates are posted to the source too.

**Exit condition**: a human reading `STATUS.md` knows what's happening in 30 seconds.

## Gates summary

| Gate | Who | When |
|---|---|---|
| Spec approved | Human | Before planning |
| Designs approved (UI work) | Human | End of Design; before the plan containing UI tasks is approved |
| New or changed snapshot baselines | Human | At merge |
| Plan approved | Human | Before build |
| Wave green + evidence cited | Automatic (tests) | End of every wave |
| Review passed | Reviewer agent | Per scope, ≤3 cycles |
| Merge to main | Human | Per review pass (or batched, by policy) |
| Deploy / store release | Human | Always |

## Handoffs & evidence

Every stage transition is a **handoff that carries evidence** — the contract is
defined in `.factory/EVIDENCE.md`. A stage without its evidence bundle is not
done, and the next stage does not start on vibes. The testing policy (which
tiers are required, when) is configurable per project and tuned during tailoring;
the factory's position is fixed: **evidence and outputs at every stage**.

## Isolation rules

- One worktree or sandbox per concurrently-running agent. Never two agents in one working directory.
- An agent receives: its task brief, the relevant spec sections, the constitution. Not the whole conversation history.
- Credentials are scoped to the run and removed after. Agents never see secrets they don't need.
- Cleanup is part of done: worktrees removed, branches merged or abandoned explicitly.

## Status duty

Every agent writes a status update (`.factory/status/templates/status-update.md`) when:
- a stage completes
- a blocker appears or clears
- a decision is needed from the human
- work has stalled with no progress (report, don't spin)

Then refresh `.factory/status/STATUS.md` so it reflects the latest state.