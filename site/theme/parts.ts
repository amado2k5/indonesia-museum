// The small parts that many pages of Tanah Air share: a strip of a pile, the names under a title, the facts, the
// sources, the line that says where a record is moored, and the last block "By water and by land".
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, country } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { cites, figureParts, name, sourceLine, thumb } from '#engine/site/kit/parts.ts';
import { rowOf, type Part, type RecordView, type Row, type RowOpts, type SourceRow } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, join, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

/** The address of the pile of each class: also `classIndex` of the museum. */
export const PILE_CLASSES = ['place', 'object', 'monument', 'work', 'person', 'state', 'group', 'event', 'holder', 'source', 'route', 'topic'] as const;
export const classIndex = (): Record<string, string> => ({
  ...Object.fromEntries(PILE_CLASSES.map((c) => [c, `/pile/${c}/`])), period: '/voyage/', area: '/island/', story: '/pile/story/',
});

export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);
/** A record as a link, or as its name alone when it has no page. */
export const linked = (store: Store, r: R): Raw => (hasPage(store, r) ? h`<a href="${r.url}">${r.label}</a>` : h`${r.label}`);
export const pluralOf = (store: Store, cls: string): string => capital(store.schema.classes[cls]?.plural ?? cls);

// ---- Strips -----------------------------------------------------------------------------------------------------

/**
 * One record as a strip: its name, its names in other scripts, its kind and years, one line, and a small picture. A record
 * without a page has no link. The line break before the one line ends the line for a reader without styles; the styles hide it.
 */
export function strip(store: Store, row: Row, extra: Raw | '' = ''): Raw {
  const meta = join([row.kind ? capital(row.kind) : '', row.where, row.when, row.doubt], ' · ');
  return h`<li class="strip">${row.thumb ? thumb(store, row.r, 400) : ''}<span class="strip-text">${row.url ? h`<a class="strip-name" href="${row.url}">${row.label}</a>` : h`<span class="strip-name">${row.label}</span>`}${
    row.names.length ? h` <span class="strip-names">${join(row.names.map((n) => name(n.text, n.lang)), ' · ')}</span>` : ''}${meta.s ? h` <span class="strip-meta">${meta}</span>` : ''}${row.desc ? h`<br><span class="strip-line">${row.desc}</span>` : ''}${extra}</span></li>`;
}
/** A pile of strips, or the sentence that says that the museum holds nothing here yet. */
export const pile = (store: Store, rows: readonly Row[]): Raw => (rows.length ? h`<ul class="pile">${rows.map((r) => strip(store, r))}</ul>` : h`<p class="none">${t('list.empty')}</p>`);
export const pileOf = (store: Store, list: readonly R[], o: RowOpts = {}): Raw => pile(store, list.map((r) => rowOf(store, r, o)));

/** A strip that is a link of the museum's own and no record: a voyage with its years, a pile, a page. */
export const plainStrip = (href: string | undefined, label: string, meta = '', line = '', extra: Raw | '' = ''): Raw =>
  h`<li class="strip"><span class="strip-text">${href ? h`<a class="strip-name" href="${href}">${label}</a>` : h`<span class="strip-name">${label}</span>`}${meta ? h` <span class="strip-meta">${meta}</span>` : ''}${line ? h`<br><span class="strip-line">${line}</span>` : ''}${extra}</span></li>`;

/** The mark of the harbour or the island that the visitor is in: turmeric with an indigo edge, and always the words. */
export const hereMark = (): Raw => h`<span class="here">${t('ta.here')}</span>`;

// ---- The head of a record's page --------------------------------------------------------------------------------

/** The names under the title: the scripts of the islands first, then Arabic letters, then Indonesian, then the others. */
export function nameLine(v: RecordView): Raw | '' {
  const rank = (lang: string): number => (['ace', 'jv', 'su', 'ban', 'bug', 'mak', 'min', 'bbc'].includes(lang) ? 0 : ['ar', 'ms-Arab', 'jv-Arab'].includes(lang) ? 1 : lang === 'id' || lang === 'ms' ? 2 : 3);
  // The names in Latin letters stand here too: an Acehnese or Indonesian name is a name of the place itself.
  const seen = new Set<string>([v.title]);
  const rows = v.names.filter((n) => !['variant', 'old', 'romanised'].includes(n.type ?? '') && !seen.has(n.text) && seen.add(n.text))
    .map((n, i) => ({ n, i })).sort((a, b) => rank(a.n.lang) - rank(b.n.lang) || a.i - b.i).map((x) => x.n);
  if (!rows.length) return '';
  return h`<p class="forms">${join(rows.map((n) => h`<span class="form">${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''} <span class="forms-lang">${n.langName}</span>${cites(n.note)}</span>`), raw(' <span class="forms-dot" aria-hidden="true">·</span> '))}</p>`;
}

const part = (p: Part): Raw => h`${p.href ? h`<a href="${p.href}"${p.external ? raw(' rel="external"') : ''}>${p.text}</a>` : p.text}${cites(p.note)}`;

/** "At a glance": the dates with the Hijri year beside them, the facts, the position. `skip` leaves out facts that stand elsewhere on the page. */
export function glance(v: RecordView, skip: readonly string[] = []): Raw | '' {
  const line = (label: string, value: Raw | string) => h`<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const list = [
    ...v.dates.map((d) => line(d.label, h`${d.text}${d.hijri ? h` <span class="m-derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` (${d.calendar})` : ''}${d.remark ? h` <span class="m-derived">${d.remark}</span>` : ''}${cites(d.note)}`)),
    ...v.facts.filter((f) => !skip.includes(f.key)).map((f) => line(f.label, join(f.parts.map(part), '; '))),
    ...(v.position ? [line(t('rec.coords'), h`${v.position.text}${v.position.doubt ? h` <span class="m-derived">${v.position.doubt}</span>` : ''}${cites(v.position.note)}`)] : []),
  ];
  return list.length ? h`<section class="block" aria-labelledby="h-glance"><h2 id="h-glance">${t('rec.atAGlance')}</h2><dl class="glance">${list}</dl></section>` : '';
}

/** Every form of the name, with its language and who uses it. */
export function namesBlock(v: RecordView): Raw | '' {
  if (!v.names.length) return '';
  return h`<section class="block" aria-labelledby="h-names"><h2 id="h-names">${t('rec.names')}</h2><ul class="names">${v.names.map((n) => h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)} <span class="names-of">${join([n.langName, n.typeName ?? '', n.by ? t('ta.names.by', n.by) : ''], ', ')}</span></li>`)}</ul></section>`;
}

/** The pictures of a record, each with its caption, its maker or holder and its licence. */
export function pictures(store: Store, v: RecordView): Raw | '' {
  const one = (id: string, lead: boolean): Raw | '' => {
    const p = figureParts(store, id, { lead, of: v.r });
    if (!p) return '';
    if (p.state === 'withheld') return p.notice;
    // This museum shows no picture of human remains: the import takes none in, and a picture behind a notice is not laid out.
    if (p.state === 'veiled') return '';
    return h`<figure class="m-fig${lead ? ' m-lead' : ''}">${p.image ? h`<a href="${p.full!}">${p.image}</a>` : ''}${p.player ?? ''}<figcaption><span class="m-cap">${p.caption}</span> ${p.creditLine}</figcaption></figure>`;
  };
  const all = [...(v.pictures.lead ? [one(v.pictures.lead, true)] : []), ...v.pictures.more.map((id) => one(id, false))].filter(Boolean);
  return all.length ? h`${all}` : '';
}

// ---- Sources and citation ---------------------------------------------------------------------------------------

export function sourcesBlock(list: SourceRow[], citeName: string, url: string, intro = t('rec.sources.intro')): Raw {
  return h`<section class="block sources-block" aria-labelledby="h-sources"><h2 id="h-sources">${t('rec.sources')}</h2><p class="note">${intro}</p><ol class="sources">${list.map(sourceLine)}</ol>
<h3 id="h-cite">${t('rec.cite')}</h3><p class="cite-line">“${citeName}${/[.!?]$/.test(citeName) ? '' : '.'}” <cite>${config().title}</cite>. ${origin()}${url} <a href="/about/cite/">${t('rec.cite.how')}</a>.</p></section>`;
}

// ---- Where a record is moored, and the ways on ------------------------------------------------------------------

const areaRecord = (store: Store, r: R): R | undefined => (r.area ? store.byId.get(r.area) : undefined);
const voyageRecord = (store: Store, r: R): R | undefined => (r.chapter ? store.byId.get(r.chapter) : undefined);

/** "Moored at:" the lands that hold the record, the widest first; a record that stands in a voyage alone says "On the voyage:". */
export function mooring(store: Store, v: RecordView, o: { water?: boolean; abroad?: string } = {}): Raw | '' {
  const { r } = v;
  if (o.water) return h`<p class="moored"><span class="moored-word">${t('ta.onTheWater')}</span></p>`;
  const lands = [areaRecord(store, r), ...v.within].filter((x): x is R => Boolean(x) && hasPage(store, x!));
  if (lands.length) {
    return h`<nav class="moored" aria-label="${t('ta.moored.label')}"><span class="moored-word">${o.abroad ?? t('ta.moored')}</span> <ol>${lands.map((x) => h`<li><a href="${x.url}">${x.label}</a></li>`)}</ol></nav>`;
  }
  const voyage = voyageRecord(store, r);
  return voyage ? h`<nav class="moored" aria-label="${t('ta.moored.label')}"><span class="moored-word">${t('ta.onTheVoyage')}</span> <ol><li><a href="${voyage.url}">${voyage.label}</a></li></ol></nav>` : '';
}

/**
 * The last block of a record's page: 1 "Sail on" to its voyage, 2 "Go ashore" to its land, 3 the list it lies in with the
 * names before and after it. A record with neither voyage nor land has the third line and the way back to the chart.
 */
export function byWaterAndLand(store: Store, v: RecordView, o: { sail?: Raw; ashore?: Raw; more?: (Raw | '')[] } = {}): Raw {
  const { r } = v;
  const voyage = voyageRecord(store, r);
  const land = [...v.within].reverse().find((x) => hasPage(store, x)) ?? areaRecord(store, r);
  const index = classIndex()[r.cls];
  const seen = (x: R | undefined) => (x && hasPage(store, x) ? x : undefined);
  const before = seen(v.way?.prev ?? v.earlier);
  const after = seen(v.way?.next ?? v.later);
  const list = index ? h`<li><span class="move">${t('ta.move.list')}</span> <a href="${v.way?.up.url ?? index}">${v.way?.up.label ?? pluralOf(store, r.cls)}</a>${before ? h` <span class="move-near">${t('ta.move.before')} <a href="${before.url}">${before.label}</a></span>` : ''}${after ? h` <span class="move-near">${t('ta.move.after')} <a href="${after.url}">${after.label}</a></span>` : ''}</li>` : '';
  const sail = o.sail ?? (voyage ? h`<li><span class="move">${t('ta.move.sail')}</span> <a href="${voyage.url}">${voyage.label}</a></li>` : '');
  const ashore = o.ashore ?? (land && land !== r ? h`<li><span class="move">${t('ta.move.ashore')}</span> <a href="${land.url}">${land.label}</a></li>` : '');
  const home = !sail && !ashore ? h`<li><a href="/">${t('ta.move.chart')}</a></li>` : '';
  return h`<nav class="ways" aria-labelledby="h-ways"><h2 id="h-ways">${t('ta.ways')}</h2><ul>${sail}${ashore}${o.more ?? ''}${list}${home}</ul></nav>`;
}

/** The line that ties a thing or a person from elsewhere to the country. */
export const tieLine = (v: RecordView): Raw | '' => (v.tie ? h`<p class="tie">${t('rec.tie', country().name)} ${v.tie}</p>` : '');

/** A file of the museum's own lists in schema/. */
export const ownSchema = <T>(file: string): T => JSON.parse(readFileSync(path(ROOT, 'schema', `${file}.json`), 'utf8')) as T;
