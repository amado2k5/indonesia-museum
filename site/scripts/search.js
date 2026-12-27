// The finding page. It looks a typed name up in the small files of names that the build wrote, and the typed words in
// the texts of the museum. Nothing that is typed leaves the browser. Each of the two parts has three states with
// their own words: an answer, an answer with nothing, and files that did not load.
import { answer, askedIn, idKeys, idUrl, scriptOf } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';

const root = document.documentElement;
const names = document.getElementById('names');
const texts = document.getElementById('texts');
const field = document.getElementById('q');
const W = { ...JSON.parse(names.dataset.words), ...JSON.parse(texts.dataset.words) };
const MOST = 30;

const say = (text, ...args) => text.replace(/\{(\d)\}/g, (_m, i) => String(args[Number(i)] ?? ''));
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== '') e.setAttribute(k, v);
  e.append(...kids);
  return e;
}
const files = new Map();
function getJson(url) {
  if (!files.has(url)) files.set(url, fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  return files.get(url);
}

/** The names: `null` when the files did not load. */
async function findNames(q) {
  const index = await getJson('/search/index.json');
  if (!index) return null;
  const found = await answer(q, index, getJson, await getJson('/search/guides.json'));
  const byNumber = [];
  for (const key of idKeys(q)) for (const [url, label, hint] of (await getJson(idUrl(key)))?.[key] ?? []) byNumber.push({ url, label, name: label, hint });
  const have = new Set(byNumber.map((x) => x.url));
  return { hits: [...byNumber, ...found.hits.filter((x) => !have.has(x.url))], loose: found.loose ?? [] };
}
/** The passages of the texts: `null` when the files did not load. */
async function findTexts(q) {
  const index = await getJson('/search/text/index.json');
  if (!index) return null;
  const got = await textLookup(q, index, getJson);
  const shown = await Promise.all(got.hits.slice(0, 8).map(async (n) => (await getJson(passageUrl(n, index.per)))?.p[n % index.per]));
  return { total: got.hits.length, terms: got.terms, passages: shown.filter(Boolean) };
}

function nameStrip(x) {
  const other = x.name && x.name !== x.label ? scriptOf(x.name) : null;
  return el('li', { class: 'strip' }, el('span', { class: 'strip-text' },
    el('a', { class: 'strip-name', href: x.url }, x.label), ' ', el('span', { class: 'strip-meta' }, x.hint ?? ''),
    ...(other ? [el('span', { class: 'strip-names', lang: other.lang, dir: other.dir }, x.name)] : [])));
}
function showNames(q, found) {
  if (!found) {
    names.replaceChildren(el('p', {}, W['names.away'], ' ', el('a', { href: '/pile/place/' }, W['names.awayLink'])));
    return false;
  }
  const { hits, loose } = found;
  if (hits.length) {
    names.replaceChildren(el('p', {}, hits.length === 1 ? say(W['names.one'], q) : say(W['names.many'], hits.length, q)), el('ul', { class: 'pile' }, ...hits.slice(0, MOST).map(nameStrip)));
    return true;
  }
  names.replaceChildren(el('p', {}, say(W['names.none'], q)), ...(loose.length ? [el('p', {}, W['names.similar']), el('ul', { class: 'pile' }, ...loose.slice(0, MOST).map(nameStrip))] : []));
  return loose.length > 0;
}
function showTexts(found) {
  if (!found) { texts.replaceChildren(el('p', {}, W['texts.away'])); return false; }
  if (!found.passages.length) { texts.replaceChildren(el('p', {}, W['texts.none'])); return false; }
  texts.replaceChildren(el('p', {}, say(W['texts.some'], found.total)), el('ul', { class: 'pile' }, ...found.passages.map(([url, title, kind, heading, text]) =>
    el('li', { class: 'strip' }, el('span', { class: 'strip-text' }, el('a', { class: 'strip-name', href: url }, heading ? `${title}: ${heading}` : title), ' ', el('span', { class: 'strip-meta' }, kind),
      el('span', { class: 'strip-line passage-text' }, ...snippet(text, found.terms).map(([piece, hit]) => (hit ? el('mark', {}, piece) : piece))))))));
  return true;
}

let last = '';
async function asked() {
  const q = (askedIn(location.hash).get('q') ?? '').trim();
  last = q;
  field.value = q;
  root.removeAttribute('data-answered');
  if (q.length < 2) {
    names.replaceChildren(el('p', {}, W['names.short']));
    texts.replaceChildren();
    root.removeAttribute('data-empty');
    return;
  }
  const [n, x] = await Promise.all([findNames(q), findTexts(q)]);
  // A visitor who typed on meanwhile gets the later answer alone.
  if (q !== last) return;
  const some = [showNames(q, n), showTexts(x)];
  root.toggleAttribute('data-empty', !some.includes(true));
  root.setAttribute('data-answered', '');
}

addEventListener('hashchange', asked);
asked();
