// Writes site/styles/tokens.css from site/design.json, so that no colour, size, corner or time is typed twice.
//
//   node tools/tokens.mjs           writes the file
//   node tools/tokens.mjs --check   writes nothing; ends with 1 when the file differs from the design
//
// The form of the three sets of colours is the one that the engine's check `contrast` reads: the light theme in the
// first rule `:root`, the dark theme by the device, and the dark theme by the switch.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGET = join(ROOT, 'site', 'styles', 'tokens.css');

/** "onAccent" and "focus_on_accent" as names of CSS: "on-accent", "focus-on-accent". */
const cssName = (key) => key.replace(/_/g, '-').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const trim = (n) => String(Math.round(n * 10000) / 10000);
const half = (n) => Math.round(n * 2) / 2;

export function tokensCss(design) {
  const { themes, type, radius, layout, motion, faces } = design;
  const set = (theme) => Object.entries(themes[theme].tokens).map(([k, v]) => `  --${cssName(k)}: ${v};`).join('\n');
  const rem = (px) => `${trim(px / type.base)}rem`;
  // The steps of the scale, each rounded to half a pixel at the base size, as the design system lists them.
  const steps = [-1, 0, 1, 2, 3, 4, 5].map((n) => `  --step-${n < 0 ? 'small' : n}: ${rem(half(type.base * type.scale ** n))};`).join('\n');
  const space = [4, 8, 12, 16, 24, 32, 48, 64, 96].map((px) => `  --space-${px}: ${rem(px)};`).join('\n');
  // The stand-ins of site/styles/fallback.css, the first that the device has: `more` counts those after the first.
  const stack = (face, generic, more = 0) => [`"${face}"`, `"${face} Fallback"`, ...Array.from({ length: more }, (_, i) => `"${face} Fallback ${i + 2}"`), generic].join(', ');
  const scripts = Object.entries(faces.scripts ?? {}).map(([script, face]) =>
    `  --face-${script}: "${face}", var(--face-reading);`).join('\n');
  const percent = (px) => `${trim((px / 16) * 100)}%`;
  const wide = Object.entries(type.steps).sort(([a], [b]) => Number(a) - Number(b));
  const projector = type.steps['1600'];
  return `/* Made by tools/tokens.mjs from site/design.json. Do not change this file by hand: change the design and run the tool. */
:root {
${set('light')}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${set('dark').replace(/^/gm, '  ')}
  }
}
:root[data-theme="dark"] {
${set('dark')}
}
html {
  --face-reading: ${stack(faces.reading, 'serif', 2)};
  --face-interface: ${stack(faces.interface, 'sans-serif').replace(', ', ', "' + faces.reading + '", ')};
  --face-arabic: ${stack(faces.arabic[0], 'sans-serif', 1)};
${scripts}
${steps}
  --interface-size: ${rem(type.interfaceSize)};
  --leading: ${type.leading};
  --measure: ${type.measure}ch;
  --column: ${layout.column}rem;
  --heading-weight: ${type.headingWeight};
${space}
  --radius-control: ${radius.control}px;
  --radius-panel: ${radius.panel}px;
  --radius-figure: ${radius.figure}px;
  --sail-time: ${motion.sailOn.ms}ms;
  --sail-curve: ${motion.sailOn.easing};
  font-size: ${percent(type.base)};
}
${wide.map(([from, px]) => `@media (min-width: ${from}px) { html { font-size: ${percent(px)}; } }`).join('\n')}
/* A projector of 1280 by 720 pixels: the layout of a laptop with the body size one step up. */
@media (width: 1280px) and (height: 720px) { html { font-size: ${percent(projector)}; } }
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const css = tokensCss(JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8')));
  if (process.argv.includes('--check')) {
    let now = '';
    try { now = readFileSync(TARGET, 'utf8'); } catch { /* The file is not there yet. */ }
    if (now !== css) { console.error('site/styles/tokens.css differs from site/design.json: run `node tools/tokens.mjs`'); process.exit(1); }
    console.log('site/styles/tokens.css is what site/design.json says');
  } else {
    writeFileSync(TARGET, css);
    console.log(`site/styles/tokens.css: ${css.length} bytes`);
  }
}
