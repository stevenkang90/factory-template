# Constitution — {{PROJECT_NAME}}

> **This file is the factory's constitution. Every agent reads it first.**
> Tailoring note (delete after tailoring): replace every `{{PLACEHOLDER}}` with real values,
> then adapt the stack-specific sections to the project. See `TAILORING.md`.

## Product

- **Name**: {{PROJECT_NAME}}
- **Summary**: {{ONE_LINE_DESCRIPTION}}
- **Stack**: {{STACK — e.g. React Native + Expo / Flutter / Swift / Kotlin}}
- **Platforms**: {{web / iOS / Android}}
- **Designs**: `designs/` (system: `designs/DESIGN.md`; contract: `.factory/design/README.md`)
- **Design tool**: {{any; default is HTML mockups. Record how to export PNGs. Options: `.factory/design/TOOLING.md`}}
- **Spec**: `specs/spec.md` — source of truth for what we build
- **Intake source**: {{local | github | linear | plane}} (see `.factory/intake/`)

## Commands

> Tailoring note: fill these in so agents run the right verification, not guesses.

- **Install deps**: `{{e.g. npm install / pnpm i}}`
- **Typecheck**: `{{e.g. npx tsc --noEmit}}`
- **Lint**: `{{e.g. npm run lint}}`
- **Unit tests**: `{{e.g. npm test}}`
- **Integration tests**: `{{e.g. npm run test:integration / none yet}}`
- **Component/snapshot tests**: `{{e.g. npm run test:snapshots / Paparazzi / none yet}}`
- **Build (dev)**: `{{e.g. npx expo start / flutter run}}`
- **Render designs**: `node .factory/design/render.mjs designs/<folder>` (check all: `--check`)
- **Update snapshot baselines**: `{{command, and the environment they are recorded in}}`
- **Run on simulator/device**: `{{e.g. xcrun simctl boot ... / adb devices}}`
- **Run locally with stub data**: `{{e.g. EXPO_MOCK_API=1 npx expo start — fixtures in __fixtures__/}}`
- **E2E tests**: `{{e.g. Maestro / Detox / none yet}}`
- **Fixtures / stub data**: `{{where mock data lives, e.g. __fixtures__/, mocks/ — happy, empty, loading, error states}}`

## Non-negotiables

1. **No implementation before an approved spec and plan.** The plan gate is sacred.
2. **UI work requires approved designs before build.** No approved design, no UI code. The factory may draft mockups; only a human approves them (`.factory/design/README.md`).
3. **Every wave ends with green tests and a commit.** No exceptions.
4. **Every stage hands off with evidence.** A stage without its evidence bundle is not done (`.factory/EVIDENCE.md`).
5. **No agent approves its own work.** Review is independent of implementation.
6. **Humans approve**: the spec, the designs, the plan, merges to main, deploys, store releases, and anything irreversible.
7. **Tasks are file-disjoint.** Two agents never edit the same file in the same wave.
8. **Done means verified by running the product** — locally, against stub data — not just compiling.
9. **Bounded loops**: max 3 review cycles per scope, then escalate to a human with evidence.
10. **Every stage transition, blocker, and decision-needed event gets a status update** (`.factory/status/`).

## Definition of done (per change)

- [ ] Acceptance criteria from the task brief are met
- [ ] Tests added/updated and green **for every test tier the brief requires** (unit / integration / snapshot / E2E — see `.factory/EVIDENCE.md`)
- [ ] Lint and typecheck clean
- [ ] For UI: app run locally with stub data; screenshots/recording per acceptance criterion; fidelity to the approved design confirmed on each platform; snapshot baselines added or checked
- [ ] Independent review passed (verdict recorded)
- [ ] Verified by running the app (verifier evidence: logs/screenshots/recordings under `.factory/evidence/`)
- [ ] Status update written and `STATUS.md` refreshed

## Hard rules for agents

- Never merge to main, deploy, or submit to a store. You prepare; the human decides.
- Never touch secrets, credentials, or signing keys. Report if a task needs one.
- When blocked, **report and stop** — do not improvise around the blocker.
- **Verify before acting on any "broken / blocked / missing" claim** — yours or another agent's. Look at the actual file, run the actual check. Agents are most dangerous when they sound most certain.
- Never expand scope beyond the task brief. Adjacent problems get reported, not fixed.
- Every claim of completion cites evidence: test output, review verdict, verification run.

## Escalation — stop and ask the human when

- The spec is ambiguous or self-contradictory
- A UI task has no approved design (after Design) — or the design contradicts the spec
- A task's acceptance criteria can't be met as written
- Review has failed 3 cycles on the same scope
- A change would touch files outside any approved plan
- Cost, security, or data-loss risk is involved
- A "blocker" report can't be verified as real after 2 attempts