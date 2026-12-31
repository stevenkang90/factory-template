# AI-first design and snapshot tooling

Checked late December 2026. Claude Design, Figma limits and the Stitch SDK were
read from vendor pages; much of the rest comes from third-party write-ups.
Prices and limits move: confirm on the vendor's site before committing.

## Making designs

These are options, not requirements: see "Any tool, one interface" in
[README.md](README.md). For anything but HTML, export then `--stamp`.

| Tool | Use it for | How it reaches the repo | Watch out for |
|---|---|---|---|
| **HTML mockups by your coding agent** (default) | Web and mobile screens, no new account | Already files; `render.mjs` makes the PNGs | Mobile is an approximation, not native controls |
| [pen.dev](https://docs.pencil.dev/for-developers/pen-cli) (formerly Pencil) | Visual editing by hand and by agent (MCP) | `.pen` file in git; CLI exports PNG | Young product, not open source, needs Node 22.19+ |
| [Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design) | Exploring with your design system; `/design` in Claude Code, hand-off back to it | Export PNGs into `renders/`, keep the ZIP export as `source` | Shares your Claude usage limits; on all plans including Free; no MCP server since the standalone app closed (14 Dec 2026) |
| [Sketch](https://www.sketch.com/docs/mcp-server/) | Designing by hand on a Mac, with agents via its local MCP server | Commit the `.sketch` file; name artboards `web-default` etc. and run [`sketchtool export artboards`](https://developer.sketch.com/cli/export-assets) | Paid (30-day trial, no free plan); macOS only; MCP needs the app running, not the App Store build |
| [Google Stitch](https://stitch.withgoogle.com) | Generating variations; agents can drive it through its [MCP server and SDK](https://github.com/google-labs-code/stitch-sdk) | Save its HTML and screenshots into the design folder | Needs an API key; SDK is not an officially supported Google product; price and limits unconfirmed |
| [Figma MCP](https://github.com/figma/mcp-server-guide) | If a designer or team already works in Figma | Export PNGs into `renders/`, link the frame in `notes.md` | Free plan: agents cannot write to the canvas, and reads are capped (about 20 a month) |

Suggested setup: start with the default. Add pen.dev if you want to push pixels
yourself. Use Sketch or Figma if you prefer a hand-design tool; treat Stitch and Claude
Design as sketchpads.

## Snapshot and visual verification

| Stack | Baseline tool |
|---|---|
| Web (any server, including htmx) | [Playwright `toHaveScreenshot`](https://playwright.dev/docs/test-snapshots), run in a pinned Docker image |
| Android / Jetpack Compose | [Roborazzi](https://github.com/takahirom/roborazzi) or [Paparazzi](https://github.com/cashapp/paparazzi) (pick one) |
| iOS / SwiftUI | [swift-snapshot-testing](https://github.com/pointfreeco/swift-snapshot-testing) |
| Running app on simulator or emulator, incl. React Native and Flutter journeys | [Maestro `assertScreenshot`](https://docs.maestro.dev/reference/commands-available/assertscreenshot) |
| Flutter widgets | Built-in golden tests (`matchesGoldenFile`) |

Maestro's default passes at a 95% match, which can hide a real change. Raise
`thresholdPercentage` for screens that matter.
