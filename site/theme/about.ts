// The pages about the museum: who speaks here, from what, and on which terms. Their words stand in
// site/strings/en.json; every figure comes from the data.
import { config, family } from '#engine/tools/lib/config.mjs';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { editionDay } from '#engine/site/lib/edition.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataFiles, dataTermsLine, licenceOf, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { citedName } from '#engine/site/lib/titles.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { hasString, t } from '#engine/site/lib/strings.ts';
import { pluralOf } from './parts.ts';
import { claim, cut, total, ways, way } from './pages.ts';
import { DESIGN, leaf } from './shell.ts';

export const ABOUT = ['', 'method', 'sources', 'licences', 'cite', 'data', 'accessibility', 'privacy', 'last-leaf'] as const;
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

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const { parent } = family();
  const sources = (store.byClass.get('source') ?? []).filter((s) => ['dataset', 'museum-collection'].includes(s.kind));
  const others = (store.byClass.get('source') ?? []).filter((s) => !sources.includes(s) && s.id !== 'source/indonesia-museum');
  const page = (key: string, body: Raw, fam = 'about') => {
    const url = urlOf(key);
    const name = titleOf(key);
    const list = h`<nav class="block" aria-labelledby="h-pages"><h2 id="h-pages">${t('ta.about.pages')}</h2><ul class="pile">${ABOUT.map((k) => h`<li class="strip"><span class="strip-text">${k === key ? h`<span class="strip-name">${titleOf(k)}</span>` : h`<a class="strip-name" href="${urlOf(k)}">${titleOf(k)}</a>`}</span></li>`)}</ul></nav>`;
    ctx.page(url, leaf(store, { url, title: name, desc: t(`ta.about.${key || 'home'}.1`).replace(/\{\d\}/g, '').split(/(?<=[.!?])\s/)[0]! }, h`<article class="leaf leaf-about"><div class="leaf-head"><h1>${name}</h1></div>${body}${list}
${ways([way(t('ta.move.sail'), '/voyage/', t('ta.part.voyages')), way(t('ta.move.ashore'), '/island/', t('ta.part.islands'))])}</article>`), { family: fam });
  };
  const sourceRow = (s: R): Raw => h`<li class="strip"><span class="strip-text">${hasPage(store, s) ? h`<a class="strip-name" href="${s.url}">${s.label}</a>` : h`<span class="strip-name">${s.label}</span>`} <span class="strip-meta">${licenceLink(licenceOf(store, s))}</span>${s.desc ? h` <span class="strip-line">${s.desc}</span>` : ''}</span></li>`;

  page('', h`${paragraphs('', { 2: (x) => cut(x, claim('records', total(store)), h`<a href="${parent.url}" rel="external">${parent.name}</a>`) })}`);
  page('method', h`${paragraphs('method')}`, 'method');
  page('sources', h`${paragraphs('sources', { 1: (x) => cut(x, claim('data-sources', sources.length)) })}<ul class="pile">${sources.map(sourceRow)}</ul>${others.length ? h`<h2>${t('ta.about.sources.texts')}</h2><ul class="pile">${others.map(sourceRow)}</ul>` : ''}<p><a href="/about/licences/">${titleOf('licences')}</a></p>`);
  const classes = [...new Set([...store.byId.values()].flatMap((r) => (r.lic ? [r.lic] : [])))].sort();
  page('licences', h`${paragraphs('licences', { 1: (x) => cut(x, textLicence()) })}<p>${dataTermsLine(store)}</p><h2>${t('ta.about.licences.classes')}</h2><ul class="names">${classes.map((c) => h`<li>${licenceLink(store.schema.licences[c])}</li>`)}</ul>`);
  const day = editionDay();
  const example = (r: R | undefined): Raw | '' => (r ? h`<p class="cite-line">“${citedName(store, r)}.” <cite>${title}</cite>, ${day.words}. ${origin()}${r.url}</p>` : '');
  const first = (cls: string): R | undefined => [...(store.byClass.get(cls) ?? [])].filter((r) => hasPage(store, r)).sort(byImportance)[0];
  page('cite', h`${paragraphs('cite', { 2: (x) => cut(x, day.words) })}<h2>${t('ta.about.cite.page')}</h2>${example(first('state') ?? first('place'))}<h2>${t('ta.about.cite.object')}</h2>${example(first('object'))}`);
  page('data', h`${paragraphs('data')}<p>${dataTermsLine(store)}</p><ul class="names">${dataFiles(store).filter((f) => f.ids.size).map((f) => h`<li><a href="/data/${f.name}">${f.name}</a> <span class="names-of">${pluralOf(store, f.cls)}, ${f.licence}</span></li>`)}</ul><p><a href="${repositoryUrl()}" rel="external">${t('ta.about.data.repo')}</a></p>`);
  page('accessibility', h`${paragraphs('accessibility')}<p><a href="${repositoryUrl()}/issues" rel="external">${t('ta.about.accessibility.report')}</a></p>`);
  page('privacy', h`${paragraphs('privacy', { 2: (x) => cut(x, h`<code>/.webmcp/bridge.js</code>`) })}`);
  page('last-leaf', h`${paragraphs('last-leaf', { 1: (x) => cut(x, h`<a href="${parent.url}" rel="external">${parent.name}</a>`) })}<h2>${t('ta.about.last-leaf.faces')}</h2><ul class="names">${faces().map((f) => h`<li>${f} <span class="names-of">${t('ta.about.last-leaf.ofl')}</span></li>`)}</ul>
<h2>${t('ta.about.last-leaf.coasts')}</h2><p>${t('ta.about.last-leaf.coasts.text')}</p>${raw('')}`);
}
