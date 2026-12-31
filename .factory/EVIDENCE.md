# Evidence contract

Work moves between stages as **handoffs**, and every handoff carries evidence.
A stage is not done when it *feels* done — it is done when the evidence the next
stage requires exists and is linked. **No evidence, no handoff.**

How tests are built is flexible. What the factory guarantees is that each change
arrives with evidence at the right tiers, for every stage.

## Stage handoffs

| From → To | Stage produces | Evidence carried in the handoff |
|---|---|---|
| Intake → Design | Normalized work item | Acceptance criteria confirmed; platforms named |
| Design → Plan | `designs/<WI>-<slug>/` | **Approved manifest**, a render per platform × state × theme, `render.mjs --check` passing |
| Plan → Build | `specs/plan.md` + task briefs | Human-approved plan; per task: required **test tiers**, evidence expectations, **design link** for UI tasks |
| Build → Verify | Code + tests + completion report | Test output per required tier, lint/typecheck clean; for UI: **local run with stub data** + screenshots per state |
| Verify → Review | Verification report | Pass/fail **per acceptance criterion** with artifacts (logs, screenshots, recordings); test-tier results |
| Review → Ship | Verdict + findings | Verdict per scope; findings cited to evidence; design-fidelity check for UI |
| Ship → Report | Shipped change | Release record; links to every artifact above; `STATUS.md` current |

Evidence lives with the work:

- **Task level**: the completion report inside the task brief (`.factory/templates/task.md`).
- **Verification level**: reports + artifacts under `.factory/evidence/<work-item>/`.
- **Review level**: verdict + findings recorded per scope, linked from the status update.
- **Summary level**: every artifact is referenced from a status update
  (`.factory/status/updates/`), so a human can trace any claim → artifact in one hop.

## UI work: designs up front

Any change that adds or alters user-visible UI must satisfy
(`.factory/design/README.md` has the full contract):

1. **Designs are committed under `designs/`** for web and mobile (or the one the
   spec ships), covering each state. A cloud link alone is not a design.
2. **A human approves the design** before the task enters a build wave.
3. The implementer builds **to the design**, not to invention.
4. The verifier shows **approved render and built screen side by side** per
   platform and state, and lists any differences. The reviewer confirms them.
5. **Snapshot baselines come from the built app**, never from the mockup. Once
   accepted they guard against regressions.

If no design exists, the factory **drafts one and asks for approval**. It does
not build unapproved UI.

## Testing policy (configurable)

The tailoring agent configures tiers in `AGENTS.md` (Commands) and tunes the
defaults here. The planner assigns tiers per task; the implementer produces
evidence per tier; the verifier and reviewer check the policy was followed.

| Tier | Question it answers | Typical tools | When required |
|---|---|---|---|
| **Unit** | Is the logic correct in isolation? | jest/vitest, XCTest, JUnit | Always, for non-trivial logic |
| **Integration** | Do modules, stores, and services work together? | testing-library, harnesses against real stores/DB | Data flows, persistence, sync, navigation |
| **Component / snapshot** | Does the UI render correctly and stay stable? | Playwright screenshots, Roborazzi/Paparazzi, swift-snapshot-testing (`.factory/design/TOOLING.md`) | Every state shown in an approved design; shared components |
| **E2E** | Does the real user journey work on the real target? | **Maestro**, Detox, XCUITest/Espresso | Critical journeys named in the spec; run at verify |

Rules:

- Every task brief names its **required tiers** and the commands to run them.
- A **missing tier, or an assertion that proves nothing, is a review FAIL** — not a suggestion.
- E2E is expensive: reserve it for journeys that matter. Don't E2E everything.
- Snapshot tests guard stability, not correctness — pair them with behavior assertions.
- **Flaky tests are defects**: fix or quarantine with a tracked issue. Never ignore.
- Prefer fewer, meaningful assertions over broad coverage theater.

## Local runs & stub data

Frontend work is verified **by running the app locally** — not by reading the diff.

- Run the app on its target (simulator/device/browser) using the commands in `AGENTS.md`.
- Use **stub/fixture/mock data — never production data**. Fixtures live in the repo
  (e.g. `__fixtures__/`, `mocks/`) and cover happy path, empty, loading, and error states.
- Every UI state that matters gets a **stub state that can be rendered and screenshotted**
  (empty, loading, error, offline where relevant).
- Evidence per acceptance criterion: screenshot/recording, naming the stub state used.
- If a journey needs a backend that isn't ready, stub it at the service boundary and
  say so in the evidence — the contract with the real backend gets verified later.

## Rules for agents

- Cite evidence for every completion claim — test output, artifact path, verdict.
- Evidence you can't produce is work not done. Report it, don't wave it through.
- Never fabricate or reuse stale artifacts. Evidence is dated and from the branch under test.