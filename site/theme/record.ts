// The page of one record, in the form of its class: a place with the voyages that called there, a thing with its own
// voyage, a state with its rulers, and the quiet page of a framed subject.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, sourceLine } from '#engine/site/kit/parts.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import { chapterYears, listView, recordView, rowOf, sourceRows, type Group, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { readPageReviews, frameOf } from '#engine/site/lib/frames.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import { date, year } from '#engine/site/lib/dates.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { chart, isOnChart } from './chart.ts';
import { byWaterAndLand, classIndex, glance, hereMark, linked, mooring, nameLine, namesBlock, pictures, pile, pileOf, plainStrip, slugOf, sourcesBlock, strip, tieLine } from './parts.ts';
import { leaf, partOf } from './shell.ts';
import { callsAt, harboursOf, type Harbour } from './voyages.ts';

/** The tension cards of a page, by the full id of its record: two records of different classes can share a slug. */
const CARDS = (JSON.parse(readFileSync(join(ROOT, 'site', 'data', 'pages.json'), 'utf8')) as { cards: Record<string, readonly string[]> }).cards;

/** The order of the groups of ties on a page: the places first, then what stands and happened there, then people and things. */
export const GROUP_ORDER = ['units', 'i-places', 'place', 'monument', 'event', 'state', 'person', 'group', 'object', 'work', 'holder', 'topic', 'route'] as const;
const WATER = ['sea', 'strait', 'bay', 'gulf'];

/** The page family of a record, as docs/engineering/03-information-architecture.md names it. */
export function familyOf(r: Pick<R, 'cls' | 'kind'>): string {
  if (r.cls === 'place') return r.kind === 'island' ? 'island' : WATER.includes(r.kind) ? 'sea' : 'place';
  if (r.cls === 'topic') return r.kind === 'script' ? 'script' : 'work';
  return r.cls;
}

const km = (n: number): string => (n < 10 ? n.toFixed(1) : num(Math.round(n)));

/** The groups of ties, each a pile; a group longer than the page shows leads to a list of its own. */
function ties(store: Store, v: RecordView, heading: string, skip: readonly string[] = []): Raw | '' {
  const groups = v.groups.filter((g) => !skip.includes(g.key));
  if (!groups.length) return '';
  return h`<section class="block" aria-labelledby="h-ties"><h2 id="h-ties">${heading}</h2>${groups.map((g) => h`<h3>${g.title}</h3>${pile(store, g.shown.map((x) => rowOf(store, x, { from: v.r.id, cert: g.cert })))}${g.rest ? h`<p class="more"><a href="${g.url}">${t('rec.seeAll', num(g.list.length))}</a></p>` : ''}`)}
<p class="more"><a href="/passage/#q=${v.r.id}&amp;name=${encodeURIComponent(v.r.label)}">${t('ta.passage.from')}</a></p></section>`;
}

const groupOf = (v: RecordView, key: string): Group | undefined => v.groups.find((g) => g.key === key);

// ---- A place ----------------------------------------------------------------------------------------------------

/** "The voyages that called here": one strip for each call, with the harbour before and after it. */
function calls(store: Store, r: R): Raw | '' {
  const list = callsAt(r.id);
  if (!list.length) return '';
  const strips = list.map(({ voyage, at, harbours }) => {
    const rec = store.byId.get(voyage);
    if (!rec || !hasPage(store, rec)) return '';
    const stop = (x: Harbour | undefined) => (x ? store.byId.get(x.place) : undefined);
    const before = stop(harbours[at - 1]);
    const after = stop(harbours[at + 1]);
    const c = store.chapters.find((x) => x.id === voyage);
    return h`<li class="strip call" id="call-${slugOf(voyage)}"><span class="strip-text"><a class="strip-name" href="${rec.url}">${rec.label}</a>${c ? h` <span class="strip-meta">${chapterYears(c)}</span>` : ''} ${hereMark()}
<span class="call-ways">${after ? h`<a class="sail-on" href="${after.url}#call-${slugOf(voyage)}">${t('ta.call.next', after.label)}</a>` : ''}${before ? h` <a href="${before.url}#call-${slugOf(voyage)}">${t('ta.call.before', before.label)}</a>` : ''} <a href="${rec.url}#harbours">${t('ta.call.all', rec.label)}</a></span></span></li>`;
  }).filter(Boolean);
  return strips.length ? h`<section class="block" aria-labelledby="h-calls"><h2 id="h-calls">${t('ta.calls')}</h2><ul class="pile">${strips}</ul></section>` : '';
}

/** "This land, voyage by voyage": what the museum holds for the island group of the place in each voyage. */
function through(v: RecordView): Raw | '' {
  if (!v.through.length || !v.area) return '';
  const group = slugOf(v.area.id);
  return h`<section class="block" aria-labelledby="h-through"><h2 id="h-through">${t('ta.through')}</h2><p class="note">${t('ta.through.note', v.area.label)}</p><ul class="pile">${v.through.map((x) => plainStrip(x.count ? `/voyage/${slugOf(x.chapter.id)}/${group}/` : undefined, x.chapter.label, x.years, x.count ? '' : t('ta.nothing.short')))}</ul></section>`;
}

/** A still map of the island group with the point of the record, and the way to the map. */
function stillMap(v: RecordView): Raw | '' {
  const { r } = v;
  if (!v.area || !isOnChart(r.geo)) return '';
  const group = slugOf(v.area.id);
  return h`<section class="block" aria-labelledby="h-map"><h2 id="h-map">${t('ta.map.still', v.area.label)}</h2><div class="still">${chart({ groups: [group], view: group, marks: [{ geo: r.geo, here: true }] })}</div><p class="more">${hereMark()} <a href="/map/#${group}">${t('ta.map.see')}</a></p></section>`;
}

const near = (store: Store, v: RecordView): Raw | '' => (v.near.length
  ? h`<section class="block" aria-labelledby="h-near"><h2 id="h-near">${t('rec.near')}</h2><ul class="pile">${v.near.map((x) => strip(store, rowOf(store, x.rec, { from: v.r.id }), h` <span class="distance">${t('ta.km.straight', km(x.km))}</span>`))}</ul></section>` : '');

// ---- A thing ----------------------------------------------------------------------------------------------------

/** "In the collection of <holder>, <city>", with the number that the holder gave. */
function keptLine(store: Store, v: RecordView): Raw | '' {
  const id = v.r.rel?.find((e) => e[0] === 'held_by')?.[1];
  const holder = id ? store.byId.get(id) : undefined;
  if (!holder) return '';
  const city = holder.facts?.find((f) => f.k === 'city')?.v;
  const number = v.facts.find((f) => ['accession number', 'inventory number', 'museum number', 'object number'].includes(f.key));
  return h`<p class="kept">${t('ta.kept')} ${linked(store, holder)}${city ? `, ${city}` : ''}${number ? h` <span class="kept-number">${number.label}: ${number.parts[0]!.text}</span>` : ''}</p>`;
}

/** "The thing's own voyage": where it was made, where it was found, how it left, where it is kept, and its return. A stop that no source tells says so. */
function ownVoyage(store: Store, v: RecordView): Raw {
  const { r } = v;
  const at = (pred: string): Raw | '' => {
    const e = r.rel?.find((x) => x[0] === pred);
    const rec = e ? store.byId.get(e[1]) : undefined;
    const s = typeof e?.[2]?.s === 'number' ? e[2].s : undefined;
    const of = s === undefined ? undefined : r.src[s];
    const note = of ? v.sources.find((x) => x.id === of.id && (x.loc ?? '') === (of.loc ?? ''))?.n : undefined;
    return rec ? h`${linked(store, rec)}${cites(note)}` : '';
  };
  const none = h`<span class="untold">${t('ta.thing.untold')}</span>`;
  const credit = v.facts.find((f) => f.key === 'credit line');
  const holder = at('held_by');
  const kept = holder ? h`${holder}${credit ? h`. ${credit.label}: ${credit.parts[0]!.text}${cites(credit.parts[0]!.note)}` : ''}` : '';
  const stops: [string, Raw | ''][] = [
    ['made', at('made_in') || at('minted_at') ? h`${at('made_in') || at('minted_at')}${v.when ? `, ${v.when}` : ''}` : ''],
    ['found', at('found_at')], ['left', ''], ['kept', kept], ['return', ''],
  ];
  return h`<section class="block" aria-labelledby="h-own"><h2 id="h-own">${t('ta.thing.voyage')}</h2><ol class="own-voyage">${stops.map(([key, value]) => h`<li><span class="own-stop">${t(`ta.thing.${key}`)}</span> ${value || none}</li>`)}</ol></section>`;
}

// ---- A state ----------------------------------------------------------------------------------------------------

function stateBlocks(store: Store, v: RecordView): { blocks: Raw; skip: string[] } {
  const { r } = v;
  const voyages = store.chapters.filter((c) => r.start && c.start <= (r.end?.y ?? r.start.y) && (c.end ?? 9999) >= r.start.y);
  const rulers = r.inb.filter((e) => e[0] === 'ruler_of').map((e) => ({ rec: store.byId.get(e[1]), from: e[2]?.from as number | undefined, to: e[2]?.to as number | undefined }))
    .filter((x): x is { rec: R; from: number | undefined; to: number | undefined } => Boolean(x.rec)).sort((a, b) => (a.from ?? 1e9) - (b.from ?? 1e9));
  const seat = groupOf(v, 'i-capital_of-place');
  const before = (r.rel ?? []).filter((e) => e[0] === 'successor_of').map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x));
  const after = r.inb.filter((e) => e[0] === 'successor_of').map((e) => store.byId.get(e[1])).filter((x): x is R => Boolean(x));
  const things = groupOf(v, 'i-under_state-object');
  const monuments = groupOf(v, 'i-under_state-monument');
  const block = (id: string, title: string, body: Raw | ''): Raw | '' => (body ? h`<section class="block" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>` : '');
  const blocks = h`${block('sailed', t('ta.state.voyages'), voyages.length ? h`<ul class="pile">${voyages.map((c) => plainStrip(store.byId.get(c.id)?.url, c.label, chapterYears(c)))}</ul>` : '')}${
    block('seat', t('ta.state.seat'), seat ? pileOf(store, seat.list, { from: r.id }) : '')}${
    block('rulers', t('ta.state.rulers'), rulers.length ? h`<ol class="pile rulers">${rulers.map((x) => strip(store, rowOf(store, x.rec, { from: r.id, lines: { [x.rec.id]: '' } }), x.from !== undefined ? h` <span class="strip-meta">${t('ta.state.ruled', x.to !== undefined && x.to !== x.from ? t('date.range', year(x.from), year(x.to)) : year(x.from))}</span>` : ''))}</ol>` : '')}${
    block('line', t('ta.state.line'), before.length || after.length ? h`<ul class="pile">${before.map((x) => strip(store, rowOf(store, x), h` <span class="strip-meta">${t('ta.state.before')}</span>`))}${after.map((x) => strip(store, rowOf(store, x), h` <span class="strip-meta">${t('ta.state.after')}</span>`))}</ul>` : '')}${
    block('things', t('ta.things'), things ? h`${pileOf(store, things.shown, { from: r.id })}${things.rest ? h`<p class="more"><a href="${things.url}">${t('rec.seeAll', num(things.list.length))}</a></p>` : ''}` : '')}${
    block('monuments', t('ta.monuments'), monuments ? pileOf(store, monuments.shown, { from: r.id }) : '')}`;
  return { blocks, skip: ['i-capital_of-place', 'i-ruler_of-person', 'i-ruler_of', 'o-successor_of', 'i-successor_of-state', 'i-under_state-object', 'i-under_state-monument'] };
}

// ---- The page ---------------------------------------------------------------------------------------------------

export function recordPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = recordView(store, r, { classIndex: classIndex(), near: { km: 50, most: 8 }, groupOrder: GROUP_ORDER });
  if (v.quiet && v.frame) { quietPage(ctx, v); return; }
  const family = familyOf(r);
  const water = family === 'sea';
  const state = r.cls === 'state' ? stateBlocks(store, v) : undefined;
  const abroad = r.cls === 'holder' && r.facts?.some((f) => f.k === 'country' && f.v !== 'Indonesia') ? t('ta.heldAbroad') : undefined;
  const head = h`${mooring(store, v, { water, ...(abroad ? { abroad } : {}) })}
<div class="leaf-head"><p class="kind">${r.cls === 'event' ? capital(store.schema.classes.event!.label) : v.kind}</p><h1>${v.title}</h1>${nameLine(v)}${v.when ? h`<p class="when">${v.when}</p>` : ''}${r.cls === 'object' ? keptLine(store, v) : ''}${v.desc ? h`<p class="lede">${v.desc}</p>` : ''}${tieLine(v)}</div>`;
  const body = h`<article class="leaf leaf-${family}">${head}
${r.cls === 'place' && !water ? calls(store, r) : ''}${pictures(store, v)}${v.account ?? ''}
${r.cls === 'object' ? ownVoyage(store, v) : ''}${glance(v)}${v.remarks.map((x) => h`<p class="m-derived">${x}</p>`)}${namesBlock(v)}
${state?.blocks ?? ''}${ties(store, v, r.cls === 'place' ? t('ta.ties.place') : t('ta.ties'), state?.skip)}${near(store, v)}${r.cls === 'place' && !water ? through(v) : ''}${r.cls === 'place' || r.cls === 'monument' || r.cls === 'holder' ? stillMap(v) : ''}
${v.ids.length ? h`<section class="block" aria-labelledby="h-ids"><h2 id="h-ids">${t('rec.ids')}</h2><ul class="ids">${v.ids.map((x) => h`<li>${x.label}: <a href="${x.href}" rel="external">${x.text}</a></li>`)}</ul></section>` : ''}
${v.credits.map((c) => h`<p class="credit">${c.text}${c.source ? h` <a href="${c.source.url}">${c.source.label}</a>` : ''}</p>`)}
${sourcesBlock(v.sources, v.citeName, r.url)}
${byWaterAndLand(store, v)}</article>`;
  const part = partOf(r);
  ctx.page(r.url, leaf(store, { url: r.url, title: v.fullTitle, desc: v.description, jsonLd: v.jsonLd, ...(v.card ? { card: v.card } : {}), ...(part ? { part } : {}) }, body), { family });
  // The list of a group of ties that is longer than the page shows.
  for (const g of v.groups) if (g.rest) {
    for (const p of listView(store, { base: g.url, items: g.list, from: r.id, cert: g.cert })) {
      const title = `${v.title}: ${g.title}${p.pages > 1 ? `, ${t('list.page', p.n, p.pages)}` : ''}`;
      ctx.page(p.url, leaf(store, { url: p.url, title, ...(part ? { part } : {}) }, h`<article class="leaf"><p class="moored"><a href="${r.url}">${r.label}</a></p><h1>${v.title}: ${g.title}</h1>${pile(store, p.rows)}${p.next ? h`<p class="more"><a rel="next" href="${p.next}">${t('list.next')}</a></p>` : ''}${p.prev ? h`<p class="more"><a rel="prev" href="${p.prev}">${t('list.prev')}</a></p>` : ''}</article>`), { family: 'list' });
    }
  }
}

// ---- The quiet page ---------------------------------------------------------------------------------------------

/** The sources of one block, directly under it, each with the number it has in the whole page. A source that an earlier block has listed is named by its number alone. */
function blockSources(rows: SourceRow[], numbers: readonly number[], listed: Set<number>): Raw | '' {
  const own = [...new Set(numbers)].sort((a, b) => a - b).map((n) => rows.find((x) => x.n === n)).filter((x): x is SourceRow => Boolean(x));
  const fresh = own.filter((x) => !listed.has(x.n));
  const again = own.filter((x) => listed.has(x.n));
  for (const x of fresh) listed.add(x.n);
  if (!own.length) return '';
  return h`<div class="its-sources"><p class="its-sources-word">${t('rec.sources')}</p>${fresh.length ? h`<ol>${fresh.map((x) => raw(sourceLine(x).s.replace('<li id=', `<li value="${x.n}" id=`)))}</ol>` : ''}${
    again.length ? h`<p class="note">${t('ta.quiet.above')} ${again.map((x, i) => h`${i ? ', ' : ''}<a href="#src-${x.n}">${x.n}</a>`)}</p>` : ''}</div>`;
}
const notesIn = (html: string): number[] => [...html.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1]));
const firstSentence = (html: string): string => (/^(.*?[.!?])(?:\s|$)/.exec(html.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())?.[1] ?? '').trim();

/**
 * The page of a subject under an editorial frame (docs/engineering/03-information-architecture.md, section 2.25). Its
 * blocks stand in a fixed order, and it has no picture, no mark in turmeric and no block "By water and by land". The
 * build makes it only when a second reader has read it as it is.
 */
function quietPage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const { r } = v;
  const frame = v.frame!;
  const quiet = v.quiet!;
  // The cards of this page, numbered with the sources of the page.
  const notes = new Notes();
  for (const s of v.sources) notes.add({ id: s.id, ...(s.loc ? { loc: s.loc } : {}), ...(s.href ? { url: s.href } : {}) });
  const cards = (CARDS[r.id] ?? []).flatMap((slug) => tensionView(slug, notes) ?? []);
  const rows = sourceRows(store, notes);
  const listed = new Set<number>();
  const place = (r.rel ?? []).filter((e) => e[0] === 'occurred_at').map((e) => store.byId.get(e[1])).find((x): x is R => Boolean(x));
  const review = readPageReviews().entries.find((e) => e.id === r.id);
  const words = frameOf(r.id)?.left_to_others ?? [];
  // The sources of the date and the place of the record stand with the agreed core: no account and no card owns them.
  const elsewhere = new Set([...frame.accounts.list.flatMap((a) => a.notes), ...notesIn(frame.after?.s ?? ''), ...cards.flatMap((c) => c.readings.list.flatMap((x) => x.notes))]);
  const core = blockSources(rows, [...notesIn(frame.core.text.s), ...rows.map((x) => x.n).filter((n) => !elsewhere.has(n))], listed);
  const accounts = frame.accounts.list.map((a, i) => h`<section class="account" aria-labelledby="h-account-${i + 1}"><h3 id="h-account-${i + 1}">${a.label}</h3>${a.text}${blockSources(rows, a.notes, listed)}</section>`);
  const gaps = frame.after ? h`<section class="account" aria-labelledby="h-gaps"><h3 id="h-gaps">${t('ta.quiet.gaps')}</h3>${frame.after}${blockSources(rows, notesIn(frame.after.s), listed)}</section>` : '';
  const cardBlocks = cards.map((c) => h`<section class="account" id="t-${c.slug}"><h3>${c.question}</h3><p><span class="own-stop">${c.agreed.title}</span> ${c.agreed.text}</p><p><span class="own-stop">${c.open.title}</span> ${c.open.text}</p><h4>${c.readings.title}</h4><dl class="readings">${c.readings.list.map((x) => h`<div><dt>${x.label}</dt><dd>${x.says}${cites(...x.notes)}</dd></div>`)}</dl>${blockSources(rows, c.readings.list.flatMap((x) => x.notes), listed)}</section>`);
  const day = (d: string) => date({ y: Number(d.slice(0, 4)), m: Number(d.slice(5, 7)), d: Number(d.slice(8, 10)), p: 'day' });
  const body = h`<article class="leaf leaf-quiet" data-tone="${quiet.tone}">
<p class="moored"><span class="moored-word">${t('ta.quiet.where')}</span> <a href="${quiet.wayOut.href}">${quiet.wayOut.label}</a> <span aria-hidden="true">·</span> <a href="/about/cite/">${t('foot.cite')}</a></p>
<div class="leaf-head"><p class="kind">${capital(store.schema.classes[r.cls]!.label)}</p><h1>${v.title}</h1>${v.when ? h`<p class="when">${v.when}</p>` : ''}${place ? h`<p class="when">${linked(store, place)}</p>` : ''}</div>
<section class="quiet-block" aria-labelledby="h-core"><h2 id="h-core">${frame.core.title}</h2>${frame.core.text}${core}</section>
<section class="quiet-block" aria-labelledby="h-accounts"><h2 id="h-accounts">${frame.accounts.title}</h2><p class="note">${quiet.order} ${quiet.verdict}</p>
${accounts}${gaps}
${review ? h`<p class="note">${t('ta.quiet.read', review.second.reader, day(review.second.date))}</p>` : ''}${frame.written}</section>
${cardBlocks.length ? h`<section class="quiet-block" aria-labelledby="h-tensions"><h2 id="h-tensions">${t('tension.title')}</h2>${cardBlocks}</section>` : ''}
${words.length ? h`<section class="quiet-block" aria-labelledby="h-words"><h2 id="h-words">${t('ta.quiet.words')}</h2><p>${t('ta.quiet.words.text')}</p><ul class="words">${words.map((w) => h`<li>“${w}”</li>`)}</ul></section>` : ''}
<p class="way-out">${quiet.wayOut.text} <a href="${quiet.wayOut.href}">${quiet.wayOut.label}</a></p></article>`;
  ctx.page(r.url, leaf(store, { url: r.url, title: v.fullTitle, desc: firstSentence(frame.core.text.s) || v.description, jsonLd: v.jsonLd, part: 'voyages' }, body), {
    family: 'quiet',
  });
}
