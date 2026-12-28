#!/usr/bin/env node
// Render HTML mockups to PNG, or check that every design folder is complete.
// Works with any design tool: HTML is rendered here, others export then --stamp.
//   node .factory/design/render.mjs <design-folder>...
//   node .factory/design/render.mjs --stamp <design-folder>...   (after a manual export)
//   node .factory/design/render.mjs --check [design-folder...]
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const VIEWPORTS = {
  web: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const THEMES = ['light', 'dark'];
const STATUSES = ['draft', 'approved', 'superseded'];

const args = process.argv.slice(2);
const check = args.includes('--check');
const stamping = args.includes('--stamp');
let folders = args.filter((a) => a !== '--check' && a !== '--stamp');
if (!folders.length && check && existsSync('designs')) {
  folders = readdirSync('designs', { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => join('designs', e.name));
}
if ((!folders.length && !check) || (check && stamping)) {
  console.error('usage: render.mjs <design-folder>... | --stamp <design-folder>... | --check [design-folder...]');
  process.exit(2);
}

const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

function load(folder) {
  const m = JSON.parse(readFileSync(join(folder, 'manifest.json'), 'utf8'));
  for (const key of ['platforms', 'states', 'themes']) {
    if (!Array.isArray(m[key]) || !m[key].length) throw new Error(`"${key}" must be a non-empty list`);
  }
  for (const p of m.platforms) if (!VIEWPORTS[p]) throw new Error(`unknown platform "${p}"`);
  for (const t of m.themes) if (!THEMES.includes(t)) throw new Error(`unknown theme "${t}"`);
  if (!STATUSES.includes(m.status)) throw new Error(`status must be one of ${STATUSES.join(', ')}`);
  if (m.status === 'approved' && !(m.approvedBy && m.approvedOn)) {
    throw new Error('approved designs need approvedBy and approvedOn');
  }
  if (!m.source || !existsSync(join(folder, m.source))) throw new Error('source file is missing');
  const shots = m.platforms.flatMap((platform) =>
    m.states.flatMap((state) =>
      m.themes.map((theme) => ({
        platform, state, theme,
        file: `${platform}-${state}${theme === 'dark' ? '-dark' : ''}.png`,
      }))));
  return { m, shots, isHtml: m.source.endsWith('.html') };
}

function requireRenders(folder, shots) {
  const missing = shots.filter((s) => !existsSync(join(folder, 'renders', s.file))).map((s) => s.file);
  if (missing.length) throw new Error(`missing renders: ${missing.join(', ')}`);
}

// The stamp records which source the renders came from, whatever tool made them.
function stamp(folder) {
  const { m, shots } = load(folder);
  requireRenders(folder, shots);
  writeFileSync(join(folder, 'renders', 'source.sha256'), `${sha(join(folder, m.source))}\n`);
}

function verify(folder) {
  const { m, shots } = load(folder);
  requireRenders(folder, shots);
  const file = join(folder, 'renders', 'source.sha256');
  if (!existsSync(file) || readFileSync(file, 'utf8').trim() !== sha(join(folder, m.source))) {
    throw new Error('renders are stale or unstamped: render again, or export again and --stamp');
  }
}

async function render(browser, folder) {
  const { m, shots, isHtml } = load(folder);
  if (!isHtml) throw new Error(`${m.source} is not HTML: export its PNGs into renders/, then --stamp`);
  const out = join(folder, 'renders');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const { platform, state, theme, file } of shots) {
    const context = await browser.newContext({ ...VIEWPORTS[platform], colorScheme: theme, reducedMotion: 'reduce' });
    await context.route(/^https?:/, (route) => route.abort());
    const page = await context.newPage();
    const url = pathToFileURL(resolve(folder, m.source));
    url.search = new URLSearchParams({ platform, state, theme }).toString();
    await page.goto(url.href);
    const key = `${platform}-${state}-${theme}`;
    await page
      .waitForFunction((k) => document.documentElement.dataset.rendered === k, key, { timeout: 5000 })
      .catch(() => { throw new Error(`mockup did not draw "${key}" (see data-rendered in the design README)`); });
    await page.screenshot({ path: join(out, file), fullPage: true, animations: 'disabled' });
    await context.close();
  }
  stamp(folder);
}

const browser = check || stamping ? null : await (await import('playwright')).chromium.launch();
let failed = 0;
for (const folder of folders) {
  try {
    if (check) verify(folder);
    else if (stamping) stamp(folder);
    else await render(browser, folder);
    console.log(`ok   ${folder}`);
  } catch (error) {
    failed++;
    console.error(`FAIL ${folder}: ${error.message}`);
  }
}
await browser?.close();
process.exit(failed ? 1 : 0);
