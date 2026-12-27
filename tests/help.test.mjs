// The emblem, the ways to help and the address for letters: they stand on every page, because the frame of every page writes them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { load } from '#engine/site/lib/store.ts';
import { raw } from '#engine/site/lib/html.ts';
import { GIVE } from '../site/theme/give.ts';
import { EMAIL, HELP, leaf } from '../site/theme/shell.ts';

const ROOT = join(import.meta.dirname, '..');
const html = leaf(load(), { url: '/x/', title: 'x' }, raw('<p>x</p>'));
const part = (name) => new RegExp(`<${name}\\b[\\s\\S]*?</${name}>`).exec(html)[0];

test('the header and the footer of a page lead to Volunteer, Shop and Donate', () => {
  assert.deepEqual(HELP.map((x) => x.href), ['/about/volunteer/', 'https://shop.islam.museum/', '/about/donate/']);
  for (const name of ['header', 'footer']) for (const { href } of HELP) assert.ok(part(name).includes(`href="${href}"`), `the ${name} has no link to ${href}`);
});

test('the emblem stands before the name of the museum in the header, without words of its own, and in the footer', () => {
  assert.match(part('header'), /<a class="home"[^>]*><img class="emblem" src="\/emblem\.svg" alt=""[^>]*><span>Tanah Air<\/span><\/a>/);
  assert.match(part('footer'), /<img class="emblem" src="\/emblem\.svg" alt=""/);
});

test('the browser tab shows the same drawing as the pages', () => {
  const file = (name) => readFileSync(join(ROOT, 'site', 'static', name), 'utf8');
  assert.equal(file('favicon.svg'), file('emblem.svg'));
});

test('the address for letters is that of this museum', () => {
  assert.equal(EMAIL, 'indonesia@islam.museum');
});

test('the ways to give are the seven of islam.museum, each once and over https', () => {
  assert.deepEqual(GIVE.map((g) => g.name), ['PayPal', 'GoFundMe', 'LaunchGood', 'Buy Me a Coffee', 'Patreon', 'GitHub Sponsors', 'Raisely']);
  assert.equal(new Set(GIVE.map((g) => g.href)).size, 7);
  for (const { href } of GIVE) assert.equal(new URL(href).protocol, 'https:');
});
