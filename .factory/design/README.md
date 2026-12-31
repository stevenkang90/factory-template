# Design contract

How UI gets designed, stored, approved, and verified. Applies to any change that
adds or alters user-visible UI. Tool suggestions: [TOOLING.md](TOOLING.md).

## Any tool, one interface

The factory does not depend on a design tool. A tool qualifies if it can put
two things in the design folder: a **source** file and **PNG renders** named as
below. Gates, verification and baselines read only those and `manifest.json`.
Each project picks its tool in `AGENTS.md`, and can change it later.

**The repo is the record.** Design with any tool, but what gets approved is what
is committed under `designs/`. A link to a cloud canvas is a working file, not
an approved design: it can change after approval and agents may not reach it.

## Layout

```
designs/
├── DESIGN.md                 # design system: colours, type, spacing, components
└── <WI-NNN>-<slug>/
    ├── manifest.json         # platforms, states, themes, approval
    ├── mockup.html           # source (.sketch, .pen, export bundle, ...)
    ├── notes.md              # optional: decisions, rejected options, links
    └── renders/              # <platform>-<state>[-dark].png
```

## manifest.json

| Field | Meaning |
|---|---|
| `id`, `title` | Work item and screen or flow |
| `status` | `draft`, `approved`, or `superseded` |
| `revision` | Goes up by one for every change to an approved design |
| `approvedBy`, `approvedOn` | Filled by the human's decision, never by an agent's own judgment |
| `source` | Source file in this folder |
| `platforms` | `web`, `mobile`, or both |
| `states` | At least `default`; add `empty`, `loading`, `error`, `offline` as they apply |
| `themes` | `light`, `dark`, or both |

Every platform × state × theme has a render. **Both web and mobile are designed
unless the spec says the product ships on only one.** For a web-only product,
`mobile` still means the narrow browser layout unless the spec rules it out.

## Commands

```bash
npm ci --prefix .factory/design                     # once
npx --prefix .factory/design playwright install chromium
node .factory/design/render.mjs designs/<folder>    # render HTML mockups to PNG
node .factory/design/render.mjs --check             # all folders complete and current
```

An HTML mockup reads `?platform=&state=&theme=` and, once drawn, sets
`document.documentElement.dataset.rendered = "<platform>-<state>-<theme>"`.
It loads nothing from the network. `designs/_example/` shows the shape.

For any other source, export the PNGs into `renders/` with the same names, then:

```bash
node .factory/design/render.mjs --stamp designs/<folder>
```

`--check` fails if the source changes afterwards. Stamp only right after an
export: the stamp trusts that the PNGs match. If the tool keeps its files in the
cloud and offers no download, use a `notes.md` link as `source`; staleness then
cannot be detected, so say so at approval.

## Approval

1. The designer opens a PR (or commits on the work branch) with `status: draft`.
2. The human reviews the renders in GitHub and approves, or asks for changes.
3. Only then: set `status: approved`, `approvedBy`, `approvedOn`.

Changing an approved design bumps `revision`, returns it to `draft`, and needs
approval again. Implementation never edits `designs/`.

## Mockups and baselines are different images

| | Mockup render | Snapshot baseline |
|---|---|---|
| Shows | What we intend to build | What the built app draws |
| Made by | Designer, from the mockup | Test tool, from the real code |
| Lives in | `designs/*/renders/` | The test tool's own folder |
| Used for | Design-fidelity check (judged side by side) | Regression (compared by pixels) |

**Do not pixel-compare the app with a mockup.** Fonts, platform controls and real
data differ, so it fails constantly or needs a tolerance so loose it proves nothing.

The chain is: approved mockup → verifier judges the built screen against it →
reviewer and human accept the first baseline → the baseline guards every later
change.

## Baselines

- One per state that the mockup shows, on each platform that ships.
- Record them in one pinned environment (same OS image, device, fonts), normally CI.
- A changed baseline is a UI change: the PR says why, and a human looks at the
  before and after. Never re-record just to turn a test green.
