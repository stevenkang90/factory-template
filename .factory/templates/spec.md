# Product spec — {{PROJECT_NAME}}

> The source of truth for what we build. Code that disagrees with this file is
> a bug. Keep it current: when the spec changes, the change is intentional and
> recorded (see Change log), and affected plans/tasks are re-cut.

## Summary

{{One paragraph: what the product is, who it's for, the core value.}}

## Users & contexts

{{Who uses it, in what situations. For a mobile app: when/where is it used — commuting, offline, one-handed, etc. These contexts drive non-functional requirements.}}

## Platforms & stack

- **Platforms**: {{iOS / Android / both}}
- **Stack**: {{e.g. React Native + Expo, Flutter, native Swift/Kotlin}}
- **Backend/services**: {{or "none — local-only"}}

## Features

> One section per feature. Acceptance criteria must be checkable by running
> something — a test, a user journey, a measured behavior.

### F1 — {{Feature name}}

**What**: {{what it does, for whom}}

**Platforms**: {{web / mobile / both / no UI}}

**Design**: {{`designs/<WI>-<slug>/` once approved; existing sketches or links welcome before that}}

**Acceptance criteria**:
- [ ] {{checkable criterion}}
- [ ] {{checkable criterion}}

**Out of scope**: {{what this feature explicitly does not include}}

### F2 — {{Feature name}}

...

## Non-functional requirements

{{Performance, offline behavior, data/privacy, accessibility, battery, etc.
Each must be measurable: "cold start < 2s on a 3-year-old mid-range device",
not "fast".}}

## Data & privacy

{{What data is stored, where, sync behavior, what leaves the device, third parties.}}

## Open questions

> Gaps in this spec. The factory bounces here — it does not guess.

- [ ] {{question — who must answer}}

## Change log

| Date | Change | Why | Approved by |
|---|---|---|---|
| {{date}} | {{initial spec}} | {{from <source doc>}} | {{human}} |