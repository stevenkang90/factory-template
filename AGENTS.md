# Constitution — {{PROJECT_NAME}}

> **This file is the factory's constitution. Every agent reads it first.**
> Tailoring note (delete after tailoring): replace every `{{PLACEHOLDER}}` with real values,
> then adapt the stack-specific sections to the project. See `TAILORING.md`.

## Product

- **Name**: {{PROJECT_NAME}}
- **Summary**: {{ONE_LINE_DESCRIPTION}}
- **Stack**: {{STACK — e.g. React Native + Expo / Flutter / Swift / Kotlin}}
- **Platforms**: {{iOS / Android / both}}
- **Spec**: `specs/spec.md` — source of truth for what we build
- **Intake source**: {{local | github | linear | plane}} (see `.factory/intake/`)

## Commands

> Tailoring note: fill these in so agents run the right verification, not guesses.

- **Install deps**: `{{e.g. npm install / pnpm i}}`
- **Typecheck**: `{{e.g. npx tsc --noEmit}}`
- **Lint**: `{{e.g. npm run lint}}`
- **Unit tests**: `{{e.g. npm test}}`
- **Build (dev)**: `{{e.g. npx expo start / flutter run}}`
- **Run on simulator/device**: `{{e.g. xcrun simctl boot ... / adb devices}}`
- **E2E tests**: `{{e.g. Maestro / Detox / none yet}}`

## Non-negotiables

1. **No implementation before an approved spec and plan.** The plan gate is sacred.
2. **Every wave ends with green tests and a commit.** No exceptions.
3. **No agent approves its own work.** Review is independent of implementation.
4. **Humans approve**: the spec, the plan, merges to main, deploys, store releases, and anything irreversible.
5. **Tasks are file-disjoint.** Two agents never edit the same file in the same wave.
6. **Done means verified by running the product**, not just compiling.
7. **Bounded loops**: max 3 review cycles per scope, then escalate to a human with evidence.
8. **Every stage transition, blocker, and decision-needed event gets a status update** (`.factory/status/`).

## Definition of done (per change)

- [ ] Acceptance criteria from the task brief are met
- [ ] Tests added/updated and green
- [ ] Lint and typecheck clean
- [ ] Independent review passed (verdict recorded)
- [ ] Verified by running the app (verifier evidence: logs/screenshots/recordings)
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
- A task's acceptance criteria can't be met as written
- Review has failed 3 cycles on the same scope
- A change would touch files outside any approved plan
- Cost, security, or data-loss risk is involved
- A "blocker" report can't be verified as real after 2 attempts