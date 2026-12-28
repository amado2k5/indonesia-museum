// The design is stated once, in site/design.json. These tests fail when a file that is made from it, or a word that
// repeats it, has moved away from it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { tokensCss } from '../tools/tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const design = JSON.parse(read('site/design.json'));
const strings = JSON.parse(read('site/strings/en.json'));

test('site/styles/tokens.css is what site/design.json says', () => {
  assert.equal(read('site/styles/tokens.css'), tokensCss(design));
});

test('no stylesheet but tokens.css types a colour', () => {
  for (const file of ['base.css', 'shell.css', 'leaf.css', 'parts.css', 'fonts.css']) {
    const css = read(`site/styles/${file}`).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.equal(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(|\bcolor-mix\(/i.test(css), false, `${file} types a colour`);
  }
});

test('the words of the header, the moves, the field and the footer are those of the design', () => {
  assert.deepEqual(['islands', 'voyages', 'things', 'people', 'aksara'].map((k) => strings[`ta.part.${k}`]), design.header);
  assert.deepEqual([strings['ta.move.sail'], strings['ta.move.ashore']], design.moves.map((m) => `${m}:`));
  assert.equal(strings['ta.find'], design.field);
  assert.deepEqual([strings['ta.foot.about'], strings['ta.foot.sources'], strings['ta.foot.data']], design.words.footer);
  assert.ok(design.words.kept.startsWith(strings['ta.kept']));
});

test('the faces of the design are the faces of the font files', () => {
  const fonts = JSON.parse(read('site/fonts/fonts.json'));
  const rows = Array.isArray(fonts) ? fonts : fonts.fonts ?? fonts.files ?? [];
  const families = new Set(rows.map((r) => r.family));
  for (const face of [design.faces.reading, design.faces.interface, ...design.faces.arabic]) assert.ok(families.has(face), `${face} has no file in site/fonts/fonts.json`);
});

test('every stack of faces begins with a face of the museum', () => {
  const css = read('site/styles/tokens.css');
  const fonts = JSON.parse(read('site/fonts/fonts.json'));
  const families = new Set((Array.isArray(fonts) ? fonts : fonts.fonts ?? fonts.files ?? []).map((row) => row.family));
  for (const m of css.matchAll(/--face-[a-z]+: ([^;]+);/g)) {
    const first = /^"([^"]+)"/.exec(m[1])?.[1];
    assert.ok(families.has(first), `The first face in ${m[0]} must have a museum font file`);
  }
  for (const file of ['base.css', 'shell.css', 'leaf.css', 'parts.css']) {
    for (const m of read(`site/styles/${file}`).matchAll(/font-family:\s*([^;]+);/g)) assert.match(m[1], /^var\(--face-/, `${file}: ${m[0]}`);
  }
});
