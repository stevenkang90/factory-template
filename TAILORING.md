# Tailoring this factory

Instructions for the agent adapting this template to a real project. Run **once**, at project start.
The output is a ready-to-use factory: filled constitution, stack-aware agent briefs, a real spec, and a configured intake source.

## Inputs you need

| Input | Required? | If missing |
|---|---|---|
| Product spec (doc, paste, or file) | Yes | Interview the human: what is it, who is it for, what must it do? |
| Stack decision | Yes | Propose 2 options with trade-offs; get approval before proceeding |
| Design source and approver | Yes if the project has UI | Propose HTML mockups in `designs/` (`.factory/design/TOOLING.md` lists others); ask who approves and whether it ships web, mobile, or both |
| Test stack (tiers & tools) | No | Propose per `.factory/EVIDENCE.md`: unit + integration by default; snapshot/component if there's a UI library; E2E (Maestro/Detox) for critical journeys |
| Stub data approach | No | Propose: fixtures in-repo covering happy/empty/loading/error states; stub at the service boundary |
| Intake source | No | Default to `local` (markdown in `specs/`); note that others can be enabled later |
| Platforms (iOS/Android/both) | Yes | Ask |

## Steps

1. **Capture the spec.** If `specs/spec.md` is still a stub, convert the source document into it using `.factory/templates/spec.md`. Preserve the human's intent; flag gaps as **Open questions** — do not fill them with guesses.
2. **Fill the constitution.** Replace every `{{PLACEHOLDER}}` in `AGENTS.md`, including the Commands section (verify each command actually works in the chosen stack before recording it). Record the test-tier commands, the local-run-with-stub-data command, and where fixtures live.
3. **Configure the evidence & testing policy.** In `.factory/EVIDENCE.md`, tailor the testing policy: pick the tools per tier, set which tiers are required when, and confirm the stub-data conventions match the project. The gate structure stays; the tier/tool choices are the project's.
4. **Set up stub data.** Create the fixture location (e.g. `__fixtures__/`) with at least one happy-path and one error-state fixture, and verify the app runs locally against them using the command you recorded in `AGENTS.md`.
5. **Set up design** (UI projects). Fill `designs/DESIGN.md` from the existing UI or the human's direction, pick the design tool and the snapshot tool per platform, run the render command on `designs/_example`, then delete the example. A project with no UI deletes `designs/`, `.factory/design/`, `.factory/agents/designer.md` and the `designs` job in `.gitlab-ci.yml`.
6. **Adapt agent briefs.** Edit `.factory/agents/*.md` where they reference stack specifics: test commands, build commands, and especially the **verifier's** "run the product" procedure (simulator/device commands for mobile). Keep the gate structure and hard rules intact — those are tool-agnostic.
7. **Configure intake.** In `.factory/intake/README.md`, mark the chosen source as active. For `github`/`linear`/`plane`, fill in the project identifiers the adapter asks for. For `plane`, confirm the self-hosted base URL works (see `.factory/intake/adapters/plane.md`).
8. **Record the decision.** Write `docs/decisions/0001-<stack-and-factory-choices>.md` using `.factory/templates/adr.md` — include the testing-policy and design-source choices.
9. **Initialize status.** Set `.factory/status/STATUS.md` to phase `intake` with the tailoring summary. Keep its fixed headings (`.factory/agents/status-reporter.md`).
10. **Present for approval.** Summarize what you changed and why. **Do not start planning or implementation** — the human approves the tailored factory first.

## Rules for the tailoring agent

- Ask, don't assume, on anything that changes cost, risk, or scope.
- Verify commands you record in `AGENTS.md` by running them.
- Keep templates in `.factory/templates/` generic — project-specific values go in `AGENTS.md`, `specs/`, and adapter configs.
- If the source spec contradicts itself, stop and ask. A wrong spec poisons every downstream wave.

## Checklist

- [ ] `specs/spec.md` reflects the human's intent, open questions flagged
- [ ] `AGENTS.md` fully filled, commands verified (incl. test tiers, local run with stub data)
- [ ] `.factory/EVIDENCE.md` testing policy configured for the stack; design source recorded
- [ ] (UI) `designs/DESIGN.md` filled; render and snapshot tools chosen
- [ ] Stub-data fixtures exist and the app runs locally against them
- [ ] Agent briefs adapted (verifier procedure especially)
- [ ] Intake source activated and configured
- [ ] ADR 0001 recorded
- [ ] `STATUS.md` initialized
- [ ] Human has approved