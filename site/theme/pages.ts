// The pages of Tanah Air that are no page of one record: the chart (home), the five parts that the header names, a
// voyage with its harbours, an island group, a picture story, and the page for a wrong address.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, figureParts, name, sourceLine } from '#engine/site/kit/parts.ts';
import { areaView, chapterView, chapterYears, crossingView, distance, rowOf, sourceRows, type ClassGroup, type SourceRow } from '#engine/site/kit/views.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { date, year } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel, scriptOfText } from '#engine/site/lib/labels.ts';
import { leavesOf } from '#engine/site/lib/leaves.ts';
import { Notes, prose } from '#engine/site/lib/prose.ts';
import { byImportance, byName, type Area, type R, type Store } from '#engine/site/lib/store.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { chart, chartGroups, isOnChart, type Mark } from './chart.ts';
import { classIndex, hereMark, linked, pile, pileOf, plainStrip, pluralOf, slugOf, strip } from './parts.ts';
import { GROUP_ORDER } from './record.ts';
import { leaf, type PartKey } from './shell.ts';
import { harboursOf, voyageOf, type Cite } from './voyages.ts';

const WATER = ['sea', 'strait', 'bay', 'gulf'];
const MOST = 12;

export const block = (id: string, title: string, body: Raw | ''): Raw | '' => (body ? h`<section class="block" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>` : '');
/** A figure of the museum about itself, as the data gives it. */
export const claim = (key: string, n: number): Raw => h`<span data-claim="${key}">${num(n)}</span>`;
const of = (store: Store, cls: string): R[] => store.byClass.get(cls) ?? [];
const km = (n: number): string => (n < 10 ? n.toFixed(1) : num(Math.round(n)));
const areaUrl = (store: Store, a: Area): string => store.byId.get(a.id)?.url ?? `/island/${slugOf(a.id)}/`;
const voyageUrl = (store: Store, id: string): string => store.byId.get(id)?.url ?? `/voyage/${slugOf(id)}/`;
const total = (store: Store): number => [...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0);

/** The first records of a class, and the way to all of them. */
function firstOf(store: Store, cls: string, list: readonly R[] = of(store, cls)): Raw | '' {
  if (!list.length) return '';
  const shown = [...list].sort(byImportance).slice(0, MOST);
  return h`${pileOf(store, shown)}<p class="more"><a href="${classIndex()[cls]!}">${cut(t('ta.seeAll'), claim(`records:${cls}`, of(store, cls).length), pluralOf(store, cls).toLowerCase())}</a></p>`;
}
/** A string that holds a figure in an element of its own: the string is cut at its places. */
function cut(text: string, ...parts: (Raw | string)[]): Raw { return h`${text.split(/\{(\d)\}/).map((x, i) => (i % 2 ? parts[Number(x)] ?? '' : x))}`; }

/** The numbers of further sources after those of a record, so that the numbers run through the page. */
function withMore(store: Store, base: readonly SourceRow[]): { rows: SourceRow[]; note(c: Cite): number } {
  const rows = [...base];
  return {
    rows,
    note(c) {
      const hit = rows.find((x) => x.id === c.id && (x.loc ?? '') === (c.loc ?? ''));
      if (hit) return hit.n;
      const rec = store.byId.get(c.id);
        const row: SourceRow = { n: rows.length + 1, id: c.id, label: rec?.label ?? c.id, ...(rec && hasPage(store, rec) ? { url: rec.url } : {}), ...(c.loc ? { loc: c.loc } : {}), ...(c.url ? { href: c.url } : {}) };
      rows.push(row);
      return row.n;
    },
  };
}
const sourceList = (rows: readonly SourceRow[], intro: string): Raw | '' => (rows.length
  ? h`<section class="block sources-block" aria-labelledby="h-sources"><h2 id="h-sources">${t('rec.sources')}</h2><p class="note">${intro}</p><ol class="sources">${rows.map(sourceLine)}</ol></section>` : '');

const ways = (lines: (Raw | '')[]): Raw => h`<nav class="ways" aria-labelledby="h-ways"><h2 id="h-ways">${t('ta.ways')}</h2><ul>${lines}</ul></nav>`;
const way = (word: string, href: string, label: string): Raw => h`<li><span class="move">${word}</span> <a href="${href}">${label}</a></li>`;

// ---- The chart: the home page -----------------------------------------------------------------------------------

export function homePage(ctx: Ctx): void {
  const { store } = ctx;
  const { title, tagline } = config();
  const stories = of(store, 'story');
  const groups = store.areas.map((a) => slugOf(a.id));
  const body = h`<div class="leaf leaf-home"><div class="leaf-head"><h1>${title}</h1><p class="lede">${tagline}</p></div>
<form class="find find-home" action="/search/" role="search" data-find><label for="find-home">${t('ta.find')}</label><input id="find-home" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('ta.find.button')}</button></form>
<section class="block" aria-labelledby="h-chart"><h2 id="h-chart">${t('ta.home.chart')}</h2><p class="note">${t('ta.home.chart.note')}</p><div class="chart-frame">${chart({ numbered: groups.filter((g) => chartGroups().includes(g)) })}</div>
<ol class="pile numbered">${store.areas.map((a) => plainStrip(areaUrl(store, a), a.label, '', String(a.note ?? '')))}</ol></section>
<section class="block" aria-labelledby="h-voyages"><h2 id="h-voyages">${t('ta.part.voyages')}</h2><p class="note">${t('ta.voyages.line')}</p><ol class="pile">${store.chapters.map((c) => plainStrip(voyageUrl(store, c.id), c.label, chapterYears(c), c.long))}</ol></section>
${block('stories', t('ta.home.stories'), stories.length ? h`${pileOf(store, [...stories].sort(byName).slice(0, 3))}<p class="more"><a href="/pile/story/">${t('ta.home.stories.all')}</a></p>` : '')}
<section class="block" aria-labelledby="h-holds"><h2 id="h-holds">${t('ta.home.holds')}</h2><p>${cut(t('ta.home.holds.line'), claim('records', total(store)), claim('data-sources', of(store, 'source').filter((s) => ['dataset', 'museum-collection'].includes(s.kind)).length))}</p>
<ul class="pile"><li class="strip"><span class="strip-text"><a class="strip-name" href="/pile/">${t('ta.pile.title')}</a> <span class="strip-line">${t('ta.pile.line')}</span></span></li><li class="strip"><span class="strip-text"><a class="strip-name" href="/map/">${t('ta.map.title')}</a> <span class="strip-line">${t('ta.map.desc')}</span></span></li></ul></section></div>`;
  ctx.page('/', leaf(store, { url: '/', title }, body), { family: 'home' });
}

// ---- The five parts that the header names -----------------------------------------------------------------------

const islandsOf = (store: Store, a: Area): R[] => of(store, 'place').filter((r) => r.kind === 'island' && r.area === a.id).sort(byName);

export function landingPages(ctx: Ctx): void {
  const { store } = ctx;
  const landing = (key: PartKey, url: string, body: Raw) => {
    const title = t(`ta.part.${key}`);
    ctx.page(url, leaf(store, { url, title, desc: t(`ta.${key}.desc`), part: key }, h`<div class="leaf leaf-landing"><div class="leaf-head"><h1>${title}</h1><p class="lede">${t(`ta.${key}.line`)}</p></div>${body}</div>`), { family: key });
  };
  const waters = of(store, 'place').filter((r) => WATER.includes(r.kind)).sort(byName);
  landing('islands', '/island/', h`<div class="chart-frame">${chart({ numbered: store.areas.map((a) => slugOf(a.id)) })}</div>
<ol class="pile numbered">${store.areas.map((a) => {
    const islands = islandsOf(store, a);
    return plainStrip(areaUrl(store, a), a.label, '', String(a.note ?? ''), islands.length ? h` <span class="strip-line">${t('ta.islands.of')} ${islands.map((x, i) => h`${i ? ', ' : ''}${linked(store, x)}`)}</span>` : '');
  })}</ol>
${block('waters', t('ta.islands.waters'), waters.length ? pileOf(store, waters) : '')}
<p class="more"><a href="/map/">${t('ta.islands.map')}</a> <span aria-hidden="true">·</span> <a href="/pile/place/">${t('ta.islands.all')}</a></p>`);
  landing('voyages', '/voyage/', h`<ol class="pile">${store.chapters.map((c) => plainStrip(voyageUrl(store, c.id), c.label, chapterYears(c), c.long))}</ol>`);
  landing('things', '/things/', h`${block('objects', t('ta.things.objects'), firstOf(store, 'object'))}${block('works', t('ta.things.works'), firstOf(store, 'work'))}${block('monuments', t('ta.things.monuments'), firstOf(store, 'monument'))}${block('holders', t('ta.things.holders'), firstOf(store, 'holder'))}`);
  landing('people', '/people/', h`<p class="note">${t('ta.people.order')}</p>${block('groups', t('ta.people.groups'), firstOf(store, 'group'))}${block('states', t('ta.people.states'), firstOf(store, 'state'))}${block('persons', t('ta.people.persons'), firstOf(store, 'person'))}`);
  const scripts = of(store, 'topic').filter((r) => r.kind === 'script').sort(byName);
  // The records that carry a name in Arabic letters: Arabic, Jawi and Pegon.
  const inArabic = [...store.byId.values()].filter((r) => r.cls !== 'media' && r.cls !== 'source' && hasPage(store, r) && (r.names ?? []).some((n) => scriptOfText(n.t)?.id === 'arab')).sort(byName).slice(0, MOST);
  landing('aksara', '/script/', h`${pile(store, scripts.map((r) => rowOf(store, r)))}
${block('arabic', t('ta.aksara.arabic'), inArabic.length ? h`<p class="note">${t('ta.aksara.arabic.note')}</p><ul class="pile">${inArabic.map((r) => {
    const n = (r.names ?? []).find((x) => scriptOfText(x.t)?.id === 'arab')!;
    return strip(store, { ...rowOf(store, r), names: [{ text: n.t, lang: n.lang }], desc: '' });
  })}</ul>` : '')}`);
}

// ---- A voyage ---------------------------------------------------------------------------------------------------

const classBlocks = (store: Store, groups: readonly ClassGroup[], wanted: readonly [string, string][]): Raw[] => wanted.flatMap(([cls, title]) => {
  const g = groups.find((x) => x.cls === cls);
  if (!g) return [];
  return [h`<section class="block" aria-labelledby="h-c-${cls}"><h2 id="h-c-${cls}">${title}</h2>${pile(store, g.rows.slice(0, MOST))}${g.list.length > MOST ? h`<p class="more"><a href="${classIndex()[cls]!}">${t('rec.seeAll', num(g.list.length))}</a></p>` : ''}</section>`];
});

export function voyagePages(ctx: Ctx): void {
  const { store } = ctx;
  for (const c of store.chapters) {
    const v = chapterView(store, c, { classIndex: classIndex(), groupOrder: GROUP_ORDER });
    const url = voyageUrl(store, c.id);
    const more = withMore(store, v.record?.sources ?? []);
    const harbours = harboursOf(c.id).map((x) => ({ ...x, rec: store.byId.get(x.place) })).filter((x): x is typeof x & { rec: R } => Boolean(x.rec));
    const order = voyageOf(c.id)?.order;
    const marks: Mark[] = harbours.filter((x) => isOnChart(x.rec.geo)).map((x, i) => ({ geo: x.rec.geo!, n: i + 1, id: x.rec.slug }));
    const line = harbours.map((x, i) => {
      const before = harbours[i - 1];
      const far = before?.rec.geo && x.rec.geo ? (x.days ? t('ta.voyage.days', x.days) : t('ta.km.straight', km(distance(before.rec.geo, x.rec.geo)))) : '';
      return h`<li class="strip harbour" data-harbour="${x.rec.slug}"><span class="strip-text">${hasPage(store, x.rec) ? h`<a class="strip-name" href="${x.rec.url}#call-${slugOf(c.id)}">${x.rec.label}</a>` : h`<span class="strip-name">${x.rec.label}</span>`}${
        far ? h` <span class="distance">${before ? t('ta.voyage.from', before.rec.label) : ''} ${far}${x.days ? cites(more.note(x.src)) : ''}</span>` : ''} <span class="strip-line">${x.why}${cites(more.note(x.src))}</span>${x.carried ? h` <span class="strip-line">${t('ta.voyage.carried')} ${x.carried}</span>` : ''}</span></li>`;
    });
    const harbourBlock = h`<section class="block harbours" id="harbours" aria-labelledby="h-harbours"><h2 id="h-harbours">${t('ta.voyage.harbours')}</h2>${harbours.length
      ? h`<div class="voyage-line">${marks.length ? h`<div class="chart-frame voyage-chart">${chart({ marks, route: true, view: 'marks' })}</div>` : ''}<div><ol class="pile numbered">${line}</ol><p class="in-view" data-in-view data-words="${JSON.stringify({ some: t('ta.inview.some'), none: t('ta.inview.none'), off: t('ta.inview.off') })}" hidden></p>${order ? h`<p class="note">${order.says}${cites(more.note(order.src))}</p>` : ''}</div></div>`
      : h`<p class="none">${t('ta.voyage.none')}</p>`}</section>`;
    // Who ruled the harbours: the states that had their seat in one of them, with the rulers of the years of the voyage.
    const states = [...new Set(harbours.flatMap((x) => (x.rec.rel ?? []).filter((e) => e[0] === 'capital_of').map((e) => store.byId.get(e[1])).filter((s): s is R => Boolean(s))))];
    const ruled = states.length ? h`<ul class="pile">${states.map((s) => {
      const rulers = s.inb.filter((e) => e[0] === 'ruler_of').map((e) => ({ rec: store.byId.get(e[1]), from: e[2]?.from as number | undefined, to: e[2]?.to as number | undefined }))
        .filter((x): x is { rec: R; from: number | undefined; to: number | undefined } => Boolean(x.rec) && (x.from === undefined || (x.from <= (c.end ?? 9999) && (x.to ?? x.from) >= c.start))).sort((a, b) => (a.from ?? 1e9) - (b.from ?? 1e9));
      return strip(store, rowOf(store, s), rulers.length ? h` <span class="strip-line">${t('ta.voyage.rulers')} ${rulers.map((x, i) => h`${i ? '; ' : ''}${linked(store, x.rec)}${x.from !== undefined ? ` (${x.to !== undefined && x.to !== x.from ? t('date.range', year(x.from), year(x.to)) : year(x.from)})` : ''}`)}</span>` : '');
    })}</ul>` : '';
    const along = v.areas.filter((x) => x.count > 0);
    const first = harbours[0]?.rec.area ? store.areas.find((a) => a.id === harbours[0]!.rec.area) : undefined;
    const body = h`<article class="leaf leaf-voyage"><div class="leaf-head"><p class="kind">${t('ta.voyage.kind')}</p><h1>${c.label}</h1><p class="when">${v.years}</p><p class="lede">${c.long}</p></div>
${harbourBlock}${v.record?.account ?? ''}${block('ruled', t('ta.voyage.ruled'), ruled)}
${classBlocks(store, v.groups, [['event', t('ta.voyage.happened')], ['object', t('ta.things')], ['monument', t('ta.things.monuments')], ['person', t('ta.people.persons')], ['work', t('ta.things.works')]])}
${block('along', t('ta.voyage.along'), along.length ? h`<ul class="pile">${along.map((x) => plainStrip(`${url}${slugOf(x.area.id)}/`, x.area.label, '', ''))}</ul>` : '')}
${c.src.start?.note || c.src.end?.note ? h`<p class="note">${c.src.start?.note ?? ''} ${c.src.end?.note ?? ''}</p>` : ''}
${sourceList(more.rows, t('ta.voyage.sources'))}
${ways([v.later ? way(t('ta.move.sail'), voyageUrl(store, v.later.id), v.later.label) : '', v.earlier ? way(t('ta.voyage.before'), voyageUrl(store, v.earlier.id), v.earlier.label) : '', first ? way(t('ta.move.ashore'), areaUrl(store, first), first.label) : way(t('ta.move.ashore'), '/island/', t('ta.part.islands'))])}</article>`;
    ctx.page(url, leaf(store, { url, title: c.label, desc: c.long, part: 'voyages', ...(v.record ? { jsonLd: v.record.jsonLd } : {}), ...(harbours.length ? { scripts: ['/assets/voyage.js'] } : {}) }, body), {
      family: 'voyage', ...(v.record?.account ? { text: { title: c.label, kind: t('ta.voyage.kind'), parts: [{ id: '', heading: '', html: v.record.account.s }] } } : {}),
    });
    // The voyage along one island group.
    for (const x of along) {
      const cv = crossingView(store, x.area, c, { groupOrder: GROUP_ORDER });
      const at = `${url}${slugOf(x.area.id)}/`;
      const title = t('ta.cross.title', c.label, x.area.label);
      ctx.page(at, leaf(store, { url: at, title, desc: t('ta.cross.desc', c.label, x.area.label), part: 'voyages' }, h`<article class="leaf"><nav class="moored" aria-label="${t('ta.moored.label')}"><span class="moored-word">${t('ta.onTheVoyage')}</span> <ol><li><a href="${url}">${c.label}</a></li><li><a href="${areaUrl(store, x.area)}">${x.area.label}</a></li></ol></nav>
<div class="leaf-head"><h1>${title}</h1><p class="when">${cv.years}</p></div>${cv.groups.map((g) => h`<section class="block" aria-labelledby="h-c-${g.cls}"><h2 id="h-c-${g.cls}">${g.label}</h2>${pileOf(store, g.list)}</section>`)}
${ways([way(t('ta.move.sail'), url, c.label), way(t('ta.move.ashore'), areaUrl(store, x.area), x.area.label)])}</article>`), { family: 'voyage-group' });
    }
  }
}

// ---- An island group --------------------------------------------------------------------------------------------

export function islandGroupPages(ctx: Ctx): void {
  const { store } = ctx;
  for (const a of store.areas) {
    const v = areaView(store, a, { classIndex: classIndex(), groupOrder: GROUP_ORDER });
    const url = areaUrl(store, a);
    const group = slugOf(a.id);
    const islands = islandsOf(store, a);
    const marks: Mark[] = (store.inArea.get(a.id) ?? []).filter((r) => r.cls === 'place' && r.geop !== 'centroid' && isOnChart(r.geo)).slice(0, 40).map((r) => ({ geo: r.geo! }));
    const later = v.after;
    const first = store.chapters[0];
    const body = h`<article class="leaf leaf-island-group"><div class="leaf-head"><p class="kind">${capital(store.schema.classes.area!.label)}</p><h1>${a.label}</h1>${a.note ? h`<p class="lede">${String(a.note)}</p>` : ''}</div>
${chartGroups().includes(group) ? h`<div class="still">${chart({ groups: [group], view: group, marks })}</div>` : ''}
<section class="block" aria-labelledby="h-islands"><h2 id="h-islands">${t('ta.group.islands')}</h2>${pile(store, islands.map((r) => rowOf(store, r)))}</section>
<section class="block" aria-labelledby="h-through"><h2 id="h-through">${t('ta.group.voyages')}</h2><ol class="pile">${v.chapters.map((x) => plainStrip(x.count ? `${voyageUrl(store, x.chapter.id)}${group}/` : undefined, x.chapter.label, x.years, x.count ? '' : t('ta.nothing.short')))}</ol></section>
${v.groups.map((g) => h`<section class="block" aria-labelledby="h-c-${g.cls}"><h2 id="h-c-${g.cls}">${g.label}</h2>${pile(store, g.rows.slice(0, MOST))}${g.list.length > MOST ? h`<p class="more"><a href="${classIndex()[g.cls]!}">${t('rec.seeAll', num(g.list.length))}</a></p>` : ''}</section>`)}
<p class="more"><a href="/map/#${group}">${t('ta.map.see')}</a></p>
${ways([later ? way(t('ta.move.sail'), areaUrl(store, later), later.label) : first ? way(t('ta.move.sail'), voyageUrl(store, first.id), first.label) : '', v.before ? way(t('ta.group.before'), areaUrl(store, v.before), v.before.label) : '', way(t('ta.move.list'), '/island/', t('ta.part.islands'))])}</article>`;
    ctx.page(url, leaf(store, { url, title: a.label, desc: String(a.note ?? ''), part: 'islands', ...(v.record ? { jsonLd: v.record.jsonLd } : {}) }, body), { family: 'island-group' });
  }
}

// ---- A picture story --------------------------------------------------------------------------------------------

function storyPage(ctx: Ctx, story: Story, r: R): void {
  const { store } = ctx;
  const notes = new Notes();
  const file = path(ROOT, story.file.replace(/\.md$/, '.cites.json'));
  const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
  const intro = prose(story.intro, notes, 1, leaves);
  const texts = [{ id: '', heading: '', html: intro.s }];
  const seen = (id: string | undefined): R | undefined => { const x = id ? store.byId.get(id) : undefined; return x && hasPage(store, x) ? x : undefined; };
  const parts = story.parts.map((p, i) => {
    const text = p.text ? prose(p.text, notes, 2, leaves) : raw('');
    texts.push({ id: `s-${p.n}`, heading: p.title, html: text.s });
    const fig = p.picture ? figureParts(store, p.picture, { lead: i === 0 }) : undefined;
    const on = [...new Set([p.place, ...p.see])].map(seen).filter((x): x is R => Boolean(x));
    const next = story.parts[i + 1];
    const nextPlace = seen(next?.place);
    const last = i === story.parts.length - 1;
    const land = seen(seen(p.place)?.area) ?? seen(story.parts.map((x) => seen(x.place)?.area).find(Boolean));
    const voyage = seen(p.period);
    return h`<section class="story-leaf" id="s-${p.n}" aria-labelledby="h-s-${p.n}"><h2 id="h-s-${p.n}">${p.title}</h2>
${fig && fig.state === 'shown' && fig.image ? h`<figure class="m-fig">${fig.image}<figcaption><span class="m-cap">${fig.caption}</span> ${fig.creditLine}</figcaption></figure>` : ''}${text}
${on.length ? h`<h3>${t('ta.story.on')}</h3><ul class="pile">${on.map((x) => strip(store, { ...rowOf(store, x), thumb: false }))}</ul>` : ''}
<p class="leaf-ways">${next ? h`<a class="sail-on" href="#s-${next.n}">${t('ta.story.next', nextPlace?.label ?? next.title)}</a>` : ''}${last ? h`${land ? h`<span class="move">${t('ta.move.ashore')}</span> <a href="${land.url}">${land.label}</a> ` : ''}${voyage ? h`<span class="move">${t('ta.move.sail')}</span> <a href="${voyage.url}">${voyage.label}</a>` : ''}` : ''}</p></section>`;
  });
  const card = cardOf(store, r);
  const kind = capital(kindLabel(store, r));
  ctx.page(r.url, leaf(store, { url: r.url, title: story.title, desc: story.line, ...(card ? { card } : {}) }, h`<article class="leaf leaf-story"><p class="moored"><a href="/pile/story/">${t('ta.home.stories')}</a></p>
<div class="leaf-head"><p class="kind">${kind}</p><h1>${story.title}</h1><p class="lede">${story.line}</p></div>${intro}${parts}
<p class="m-written">${t('story.written', story.front.by, date(story.front.written))}</p>${sourceList(sourceRows(store, notes), t('story.sources.intro'))}</article>`), { family: 'story', text: { title: story.title, kind, parts: texts } });
}

export function storyPages(ctx: Ctx): void {
  const { store } = ctx;
  const list = [...of(store, 'story')].sort(byName);
  ctx.page('/pile/story/', leaf(store, { url: '/pile/story/', title: t('ta.home.stories'), desc: t('ta.stories.desc') }, h`<div class="leaf"><p class="moored"><a href="/pile/">${t('ta.pile.title')}</a></p><div class="leaf-head"><h1>${t('ta.home.stories')}</h1><p class="lede">${t('ta.stories.desc')}</p></div>${pileOf(store, list)}</div>`), { family: 'pile-class' });
  for (const r of list) { const s = store.stories.get(r.slug); if (s) storyPage(ctx, s, r); }
}

// ---- The page for a wrong address -------------------------------------------------------------------------------

export function notFound(ctx: Ctx): void {
  ctx.notFound(leaf(ctx.store, { url: '/404.html', title: t('notfound.title'), index: false }, h`<div class="leaf"><div class="leaf-head"><h1>${t('notfound.title')}</h1><p class="lede">${t('notfound.text')}</p></div>
<ul class="pile"><li class="strip"><span class="strip-text"><a class="strip-name" href="/pile/">${t('ta.pile.title')}</a></span></li><li class="strip"><span class="strip-text"><a class="strip-name" href="/search/">${t('ta.find')}</a></span></li><li class="strip"><span class="strip-text"><a class="strip-name" href="/">${t('ta.move.chart')}</a></span></li></ul></div>`));
}

export { cut, hereMark, name, total, withMore, sourceList, ways, way };
