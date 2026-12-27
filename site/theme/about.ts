// The pages about the museum: who speaks here, from what, and on which terms. Their words stand in
// site/strings/en.json; every figure comes from the data.
import { config, family } from '#engine/tools/lib/config.mjs';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { editionDay } from '#engine/site/lib/edition.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataFiles, dataTermsLine, licenceOf, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { citedName } from '#engine/site/lib/titles.ts';
import { byImportance, byName, type R, type Store } from '#engine/site/lib/store.ts';
import { hasString, t } from '#engine/site/lib/strings.ts';
import { linked, pileOf, plainStrip, pluralOf, slugOf } from './parts.ts';
import { block, claim, cut, total, ways, way } from './pages.ts';
import { GIVE, PARENT_COSTS, PARENT_VOLUNTEER } from './give.ts';
import { DESIGN, emblem, HELP, leaf, mailLink } from './shell.ts';

export const ABOUT = ['', 'volunteer', 'donate', 'method', 'sources', 'licences', 'cite', 'data', 'api', 'accessibility', 'privacy', 'last-leaf'] as const;
const titleOf = (key: string): string => (key ? t(`about.${key}.title`) : t('about.title'));
const urlOf = (key: string): string => (key ? `/about/${key}/` : '/about/');

/** The paragraphs of a page: the strings `ta.about.<page>.1`, `.2` and so on. */
function paragraphs(key: string, fill: Record<number, (text: string) => Raw> = {}): Raw[] {
  const out: Raw[] = [];
  for (let i = 1; hasString(`ta.about.${key || 'home'}.${i}`); i++) {
    const text = t(`ta.about.${key || 'home'}.${i}`);
    out.push(h`<p>${fill[i] ? fill[i]!(text) : text}</p>`);
  }
  return out;
}

const licenceLink = (l: { label: string; url?: string } | undefined): Raw | '' => (l ? (l.url ? h`<a href="${l.url}" rel="external license">${l.label}</a>` : h`${l.label}`) : '');

const faces = (): string[] => [...new Set([DESIGN.faces.reading, DESIGN.faces.interface, ...DESIGN.faces.arabic])];

/** The heading, the words and the address of the block for letters, on About, Volunteer and Donate. */
const letters = (key: string): Raw | '' => block('write', t(`ta.${key}.write`), h`<p>${t(`ta.${key}.write.line`)}</p><p class="mail-line">${mailLink()}</p>`);
/** A way to help as a strip, with one line about it. */
const helpStrip = (key: (typeof HELP)[number]['key']): Raw => {
  const x = HELP.find((y) => y.key === key)!;
  return h`<li class="strip"><span class="strip-text"><a class="strip-name" href="${x.href}"${x.href.startsWith('/') ? '' : raw(' rel="external"')}>${t(`ta.help.${key}`)}</a> <span class="strip-line">${t(`ta.help.${key}.line`)}</span></span></li>`;
};
const external = (href: string, label: string): Raw => h`<a href="${href}" rel="external">${label}</a>`;

/** What the museum lacks today, read from its records: nothing here is typed, so a block goes when its gap is closed. */
function lacks(store: Store): Raw {
  const places = store.byClass.get('place') ?? [];
  const waters = places.filter((r) => ['sea', 'strait', 'bay', 'gulf'].includes(r.kind)).sort(byName);
  const unnamed = places.filter((r) => !(r.names ?? []).length && hasPage(store, r)).sort(byName);
  const scripts = (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'script');
  const held = (id: string): number => (store.inArea.get(id) ?? []).filter((r) => r.cls !== 'media').length;
  return h`${block('groups', t('ta.volunteer.groups'), h`<p>${t('ta.volunteer.groups.line')}</p><ol class="pile numbered">${store.areas.map((a) => {
    const n = held(a.id);
    return plainStrip(store.byId.get(a.id)?.url ?? `/island/${slugOf(a.id)}/`, a.label, '', '', h` <span class="strip-meta">${n ? cut(t(n === 1 ? 'ta.volunteer.held.one' : 'ta.volunteer.held'), claim(`all:area:${slugOf(a.id)}`, n)) : t('ta.nothing.short')}</span>`);
  })}</ol>`)}
${block('waters', t('ta.volunteer.waters'), h`<p>${t('ta.volunteer.waters.line')}</p>${pileOf(store, waters)}`)}
${block('letters', t('ta.volunteer.letters'), h`${scripts.length ? '' : h`<p>${t('ta.volunteer.scripts.none')}</p>`}${unnamed.length ? h`<p>${t('ta.volunteer.unnamed')} ${unnamed.map((r, i) => h`${i ? ', ' : ''}${linked(store, r)}`)}.</p>` : ''}`)}`;
}

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const { parent } = family();
  const sources = (store.byClass.get('source') ?? []).filter((s) => ['dataset', 'museum-collection'].includes(s.kind));
  const others = (store.byClass.get('source') ?? []).filter((s) => !sources.includes(s) && s.id !== 'source/indonesia-museum');
  const page = (key: string, body: Raw, fam = 'about', large = false) => {
    const url = urlOf(key);
    const name = titleOf(key);
    const list = h`<nav class="block" aria-labelledby="h-pages"><h2 id="h-pages">${t('ta.about.pages')}</h2><ul class="pile">${ABOUT.map((k) => h`<li class="strip"><span class="strip-text">${k === key ? h`<span class="strip-name">${titleOf(k)}</span>` : h`<a class="strip-name" href="${urlOf(k)}">${titleOf(k)}</a>`}</span></li>`)}</ul></nav>`;
    ctx.page(url, leaf(store, { url, title: name, desc: t(`ta.about.${key || 'home'}.1`).replace(/\{\d\}/g, '').split(/(?<=[.!?])\s/)[0]! }, h`<article class="leaf leaf-about"><div class="leaf-head">${large ? emblem(128, 'emblem-large') : ''}<h1>${name}</h1></div>${body}${list}
${ways([way(t('ta.move.sail'), '/voyage/', t('ta.part.voyages')), way(t('ta.move.ashore'), '/island/', t('ta.part.islands'))])}</article>`), { family: fam });
  };
  const sourceRow = (s: R): Raw => h`<li class="strip"><span class="strip-text">${hasPage(store, s) ? h`<a class="strip-name" href="${s.url}">${s.label}</a>` : h`<span class="strip-name">${s.label}</span>`} <span class="strip-meta">${licenceLink(licenceOf(store, s))}</span>${s.desc ? h` <span class="strip-line">${s.desc}</span>` : ''}</span></li>`;

  const costs = external(PARENT_COSTS, t('ta.donate.costs'));
  page('', h`${paragraphs('', { 2: (x) => cut(x, claim('records', total(store)), external(parent.url, parent.name)) })}${letters('about')}
${block('help', t('ta.about.help'), h`<ul class="pile">${HELP.map((x) => helpStrip(x.key))}</ul>`)}`, 'about', true);
  page('volunteer', h`${paragraphs('volunteer')}${lacks(store)}
${block('tasks', t('ta.volunteer.tasks'), h`<ul class="pile">${['read', 'name', 'source', 'picture', 'program'].map((k) => plainStrip(undefined, t(`ta.volunteer.task.${k}`), '', t(`ta.volunteer.task.${k}.line`), k === 'program' ? h` <span class="strip-line">${external(repositoryUrl(), t('ta.about.data.repo'))}</span>` : ''))}</ul>`)}
${block('know', t('ta.volunteer.know'), h`<p>${t('ta.volunteer.know.1')}</p><p>${t('ta.volunteer.know.2')}</p>`)}${letters('volunteer')}<p>${cut(t('ta.volunteer.parent'), external(PARENT_VOLUNTEER, t('ta.volunteer.parent.link')))}</p>`, 'volunteer', true);
  page('donate', h`${paragraphs('donate', { 3: (x) => cut(x, costs) })}
${block('give', t('ta.donate.ways'), h`<p>${t('ta.donate.ways.line')}</p><ul class="pile">${GIVE.map((g) => h`<li class="strip"><span class="strip-text"><a class="strip-name" href="${g.href}" rel="external">${g.name}</a>${g.when ? h` <span class="strip-meta">${t(`ta.donate.when.${g.when}`)}</span>` : ''}</span></li>`)}</ul>`)}
${block('fair', t('ta.donate.fair'), h`<p>${t('ta.donate.fair.1')}</p><p>${t('ta.donate.fair.2')}</p>`)}
${block('other', t('ta.donate.other'), h`<ul class="pile">${helpStrip('volunteer')}${helpStrip('shop')}</ul>`)}${letters('donate')}`, 'donate', true);
  page('method', h`${paragraphs('method', { 8: (x) => cut(x, mailLink()) })}`, 'method');
  page('sources', h`${paragraphs('sources', { 1: (x) => cut(x, claim('data-sources', sources.length)) })}<ul class="pile">${sources.map(sourceRow)}</ul>${others.length ? h`<h2>${t('ta.about.sources.texts')}</h2><ul class="pile">${others.map(sourceRow)}</ul>` : ''}<p><a href="/about/licences/">${titleOf('licences')}</a></p>`);
  const classes = [...new Set([...store.byId.values()].flatMap((r) => (r.lic ? [r.lic] : [])))].sort();
  page('licences', h`${paragraphs('licences', { 1: (x) => cut(x, textLicence()) })}<p>${dataTermsLine(store)}</p><h2>${t('ta.about.licences.classes')}</h2><ul class="names">${classes.map((c) => h`<li>${licenceLink(store.schema.licences[c])}</li>`)}</ul>`);
  const day = editionDay();
  const example = (r: R | undefined): Raw | '' => (r ? h`<p class="cite-line">“${citedName(store, r)}.” <cite>${title}</cite>, ${day.words}. ${origin()}${r.url}</p>` : '');
  const first = (cls: string): R | undefined => [...(store.byClass.get(cls) ?? [])].filter((r) => hasPage(store, r)).sort(byImportance)[0];
  page('cite', h`${paragraphs('cite', { 2: (x) => cut(x, day.words) })}<h2>${t('ta.about.cite.page')}</h2>${example(first('state') ?? first('place'))}<h2>${t('ta.about.cite.object')}</h2>${example(first('object'))}`);
  page('data', h`${paragraphs('data')}<p>${dataTermsLine(store)}</p><ul class="names">${dataFiles(store).filter((f) => f.ids.size).map((f) => h`<li><a href="/data/${f.name}">${f.name}</a> <span class="names-of">${pluralOf(store, f.cls)}, ${f.licence}</span></li>`)}</ul><p><a href="${repositoryUrl()}" rel="external">${t('ta.about.data.repo')}</a></p>`);
  // The engine writes the words of this page. Each heading keeps the id of the engine: the footer leads to #mcp.
  const api = apiPage(store);
  page('api', h`${paragraphs('api')}${api.intro}${api.sections.map((s) => h`<section class="block" aria-labelledby="${s.id}"><h2 id="${s.id}">${s.title}</h2>${s.body}</section>`)}`);
  page('accessibility', h`${paragraphs('accessibility')}<p><a href="${repositoryUrl()}/issues" rel="external">${t('ta.about.accessibility.report')}</a></p><p>${t('ta.about.accessibility.write')} ${mailLink()}</p>`);
  page('privacy', h`${paragraphs('privacy', { 2: (x) => cut(x, h`<code>/.webmcp/bridge.js</code>`), 3: (x) => cut(x, mailLink()) })}`);
  page('last-leaf', h`${paragraphs('last-leaf', { 1: (x) => cut(x, h`<a href="${parent.url}" rel="external">${parent.name}</a>`) })}<h2>${t('ta.about.last-leaf.faces')}</h2><ul class="names">${faces().map((f) => h`<li>${f} <span class="names-of">${t('ta.about.last-leaf.ofl')}</span></li>`)}</ul>
<h2>${t('ta.about.last-leaf.coasts')}</h2><p>${t('ta.about.last-leaf.coasts.text')}</p>${raw('')}`);
}
