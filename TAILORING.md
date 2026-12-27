# Tailoring this factory

Instructions for the agent adapting this template to a real project. Run **once**, at project start.
The output is a ready-to-use factory: filled constitution, stack-aware agent briefs, a real spec, and a configured intake source.

## Inputs you need

| Input | Required? | If missing |
|---|---|---|
| Product spec (doc, paste, or file) | Yes | Interview the human: what is it, who is it for, what must it do? |
| Stack decision | Yes | Propose 2 options with trade-offs; get approval before proceeding |
| Intake source | No | Default to `local` (markdown in `specs/`); note that others can be enabled later |
| Platforms (iOS/Android/both) | Yes | Ask |

## Steps

1. **Capture the spec.** If `specs/spec.md` is still a stub, convert the source document into it using `.factory/templates/spec.md`. Preserve the human's intent; flag gaps as **Open questions** — do not fill them with guesses.
2. **Fill the constitution.** Replace every `{{PLACEHOLDER}}` in `AGENTS.md`, including the Commands section (verify each command actually works in the chosen stack before recording it).
3. **Adapt agent briefs.** Edit `.factory/agents/*.md` where they reference stack specifics: test commands, build commands, and especially the **verifier's** "run the product" procedure (simulator/device commands for mobile). Keep the gate structure and hard rules intact — those are tool-agnostic.
4. **Configure intake.** In `.factory/intake/README.md`, mark the chosen source as active. For `github`/`linear`/`plane`, fill in the project identifiers the adapter asks for. For `plane`, confirm the self-hosted base URL works (see `.factory/intake/adapters/plane.md`).
5. **Record the decision.** Write `docs/decisions/0001-<stack-and-factory-choices>.md` using `.factory/templates/adr.md`.
6. **Initialize status.** Set `.factory/status/STATUS.md` to phase `intake` with the tailoring summary.
7. **Present for approval.** Summarize what you changed and why. **Do not start planning or implementation** — the human approves the tailored factory first.

## Rules for the tailoring agent

- Ask, don't assume, on anything that changes cost, risk, or scope.
- Verify commands you record in `AGENTS.md` by running them.
- Keep templates in `.factory/templates/` generic — project-specific values go in `AGENTS.md`, `specs/`, and adapter configs.
- If the source spec contradicts itself, stop and ask. A wrong spec poisons every downstream wave.

## Checklist

- [ ] `specs/spec.md` reflects the human's intent, open questions flagged
- [ ] `AGENTS.md` fully filled, commands verified
- [ ] Agent briefs adapted (verifier procedure especially)
- [ ] Intake source activated and configured
- [ ] ADR 0001 recorded
- [ ] `STATUS.md` initialized
- [ ] Human has approved