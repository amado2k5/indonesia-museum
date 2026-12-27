// Writes the small files that stand at the root of the site, from site/design.json and museum.json, so that no colour
// is typed twice:
//
//   node tools/static.mjs            site/static/favicon.svg
//   node tools/static.mjs --drawn    also site/static/apple-touch-icon.png (180 × 180) and site/static/share.jpg
//                                    (1200 × 630, the card of the museum). These two are drawn by a browser of the
//                                    engine's Playwright with the museum's own typefaces, so run it when no other job
//                                    uses a browser.
//
// The mark of the museum is one strip with its binding dot. The card shows the name on a strip, and a line of five
// harbours of which one is in turmeric (docs/engineering/04-design-system.md). The museum has no web manifest: the
// engine's check `head` allows no element in the head that its kit does not write.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STATIC = join(ROOT, 'site', 'static');
const design = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8'));
const museum = JSON.parse(readFileSync(join(ROOT, 'museum.json'), 'utf8'));
const light = design.themes.light.tokens;

/** The mark: an indigo leaf, a strip of cotton across it, and the binding dot at the left end of the strip. */
const mark = (size, corner = design.radius.control) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}"><rect width="64" height="64" rx="${corner}" fill="${light.ink}"/><rect x="9" y="22" width="46" height="20" rx="10" fill="${light.ground}"/><circle cx="20" cy="32" r="4.5" fill="${light.ink}"/></svg>\n`;

mkdirSync(STATIC, { recursive: true });
writeFileSync(join(STATIC, 'favicon.svg'), mark(64));
console.log('site/static/favicon.svg');

if (process.argv.includes('--drawn')) {
  const { chromium } = createRequire(join(ROOT, '.engine', 'package.json'))('playwright');
  // The faces go into the page itself: a page that a browser is handed as text may not read a file of the disk.
  const font = (file) => `data:font/woff2;base64,${readFileSync(join(ROOT, 'site', 'fonts', file)).toString('base64')}`;
  const r = design.radius.panel * 2;
  // Five harbours on one line; the fourth is the one the visitor is in.
  const harbours = [0, 1, 2, 3, 4].map((i) => `<span class="h${i === 3 ? ' here' : ''}"></span>`).join('');
  const card = `<!doctype html><html lang="${museum.lang}"><meta charset="utf-8"><style>
@font-face { font-family: "${design.faces.reading}"; font-weight: 700; src: url(${font('literata-latin-700-normal.woff2')}) format("woff2"); }
@font-face { font-family: "${design.faces.interface}"; font-weight: 400; src: url(${font('plus-jakarta-sans-latin-400-normal.woff2')}) format("woff2"); }
html, body { margin: 0; }
body { width: 1200px; height: 630px; background: ${light.ground}; color: ${light.ink}; display: grid; align-content: center; gap: 56px; padding: 0 90px; box-sizing: border-box; }
.strip { position: relative; background: ${light.ground2}; border-radius: ${r}px; padding: 44px 60px 48px 120px; }
.strip::before { content: ""; position: absolute; left: 56px; top: 104px; width: 24px; height: 24px; border-radius: 50%; background: ${light.ground}; }
.name { font: 700 104px/1.1 "${design.faces.reading}", serif; letter-spacing: -0.01em; }
.line { font: 400 34px/1.35 "${design.faces.interface}", sans-serif; color: ${light.ink2}; margin-top: 14px; }
.route { position: relative; display: flex; justify-content: space-between; padding: 0 120px; }
.route::before { content: ""; position: absolute; left: 130px; right: 130px; top: 50%; border-top: 4px dashed ${light.second}; }
.h { position: relative; width: 34px; height: 34px; border-radius: 50%; background: ${light.ink}; }
.h.here { background: ${light.accent}; border: 5px solid ${light.accentEdge}; width: 40px; height: 40px; margin: -8px; }
</style><body><div class="strip"><div class="name">${museum.title}</div><div class="line">${museum.tagline}</div></div><div class="route">${harbours}</div></body></html>`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.setContent(card, { waitUntil: 'load' });
    await page.evaluate(async (faces) => { await Promise.all(faces.map((f) => document.fonts.load(f))); await document.fonts.ready; }, [`700 104px "${design.faces.reading}"`, `400 34px "${design.faces.interface}"`]);
    if (!await page.evaluate((faces) => faces.every((f) => document.fonts.check(f)), [`700 104px "${design.faces.reading}"`, `400 34px "${design.faces.interface}"`])) throw new Error('the faces of the museum did not load into the card');
    await page.screenshot({ path: join(STATIC, 'share.jpg'), type: 'jpeg', quality: 86 });
    await page.setViewportSize({ width: 180, height: 180 });
    await page.setContent(`<!doctype html><style>html, body { margin: 0; } svg { display: block; }</style>${mark(180, 0)}`, { waitUntil: 'load' });
    await page.screenshot({ path: join(STATIC, 'apple-touch-icon.png'), type: 'png' });
  } finally { await browser.close(); }
  console.log('site/static/apple-touch-icon.png, site/static/share.jpg');
}
