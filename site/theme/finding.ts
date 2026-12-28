// The pages that a script fills: the finding page, the passage between two records, and the map. Each works without a
// script through the lists that stand on it, and every part that a script fills has three states with their own words.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { rowOf } from '#engine/site/kit/views.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, byName, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { chart, chartGroups, isOnChart } from './chart.ts';
import { pile, pluralOf, slugOf, strip } from './parts.ts';
import { block, claim, total } from './pages.ts';
import { pileClasses } from './piles.ts';
import { leaf } from './shell.ts';

const WATER = ['sea', 'strait', 'bay', 'gulf'];

/** The piles as links: the way of a visitor without a script. */
const pileLinks = (store: Store): Raw => h`<ul class="pile">${pileClasses(store).map((c) => h`<li class="strip"><span class="strip-text"><a class="strip-name" href="/pile/${c}/">${pluralOf(store, c)}</a></span></li>`)}</ul>`;

/** The words that a script writes, handed to it in the page: no script holds a word of its own. */
const words = (keys: readonly string[]): string => JSON.stringify(Object.fromEntries(keys.map((k) => [k, t(`ta.fill.${k}`)])));

// The field has no `name`: without a script the form sends no typed word to the host, and the lists on the page lead on.
export function searchPage(ctx: Ctx): void {
  const { store } = ctx;
  const body = h`<div class="leaf leaf-find"><div class="leaf-head"><h1>${t('ta.find')}</h1><p class="lede">${t('ta.search.line')}</p></div>
<form class="find find-page" action="/search/" role="search" data-find><label for="q">${t('ta.find')}</label><input id="q" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('ta.find.button')}</button></form>
<noscript><p class="notice">${t('ta.search.noscript')}</p></noscript>
<details class="find-az"><summary>${t('ta.search.az')}</summary>${pileLinks(store)}</details>
<div class="fill" id="names" data-fills="names" role="status" data-words="${words(['names.one', 'names.many', 'names.none', 'names.away', 'names.short', 'names.awayLink', 'names.similar'])}"><p>${t('ta.fill.names.short')}</p></div>
<div class="fill" id="texts" data-fills="texts" role="status" data-words="${words(['texts.some', 'texts.none', 'texts.away'])}"></div></div>`;
  ctx.page('/search/', leaf(store, { url: '/search/', title: t('ta.find'), desc: t('ta.search.desc'), scripts: ['/assets/search.js'] }, body), { family: 'search' });
}

/** derived/graph-plan.json, as `museum graph:plan` writes it: `nodes` is the number of records that the graph holds. */
type GraphPlan = { nodes?: number };

export function passagePage(ctx: Ctx): void {
  const { store } = ctx;
  const file = path(ROOT, 'derived', 'graph-plan.json');
  const plan = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) as GraphPlan : undefined;
  const loaded = plan?.nodes;
  const end = (key: 'from' | 'to') => h`<div class="end"><label for="end-${key}">${t(`ta.passage.${key}.label`)}</label><input id="end-${key}" type="search" autocomplete="off" spellcheck="false" data-end="${key}"><div class="fill fill-ends" id="ends-${key}" data-fills="passage-ends" role="status"></div></div>`;
  const body = h`<div class="leaf leaf-passage"><div class="leaf-head"><h1>${t('ta.passage.title')}</h1><p class="lede">${t('ta.passage.line')}</p></div>
<noscript><p class="notice">${t('ta.passage.noscript')}</p></noscript>
<form class="passage-form" data-passage data-ties="${JSON.stringify(Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, [p.out, p.in]])))}" data-words="${words(['ends.some', 'ends.none', 'ends.away', 'passage.found', 'passage.one', 'passage.none', 'passage.away', 'passage.same'])}">${end('from')}${end('to')}<button type="submit">${t('ta.passage.button')}</button></form>
<div class="fill" id="passage" data-fills="passage" role="status"></div>
${loaded !== undefined ? h`<p class="note">${t('ta.passage.holds.a')} ${num(loaded)} ${t('ta.passage.holds.b')} ${claim('records', total(store))} ${t('ta.passage.holds.c')}</p>` : ''}
<section class="block" aria-labelledby="h-start"><h2 id="h-start">${t('ta.passage.start')}</h2>${pileLinks(store)}</section></div>`;
  ctx.page('/passage/', leaf(store, { url: '/passage/', title: t('ta.passage.title'), desc: t('ta.passage.line'), scripts: ['/assets/passage.js'] }, body), { family: 'passage' });
}

/** The map: seven still maps, one for each island group, with the places of the group as a list. No script, no tile. */
export function mapPage(ctx: Ctx): void {
  const { store } = ctx;
  const places = (store.byClass.get('place') ?? []).filter((r) => !WATER.includes(r.kind));
  const waters = (store.byClass.get('place') ?? []).filter((r) => WATER.includes(r.kind)).sort(byImportance).slice(0, 35).sort(byName);
  const groups = store.areas.map((a) => {
    const group = slugOf(a.id);
    const own = places.filter((r) => r.area === a.id).sort(byImportance).slice(0, 35).sort(byName);
    const shown: R[] = own.filter((r) => r.geop !== 'centroid' && isOnChart(r.geo));
    return h`<section class="block map-group" id="${group}" aria-labelledby="h-m-${group}"><h2 id="h-m-${group}">${a.label}</h2>
${chartGroups().includes(group) ? h`<div class="still">${chart({ groups: [group], view: group, marks: shown.map((r, i) => ({ geo: r.geo!, n: i + 1 })) })}</div>` : ''}
${shown.length ? h`<ol class="pile numbered">${shown.map((r) => strip(store, rowOf(store, r)))}</ol>` : ''}
${own.length > shown.length ? h`<h3>${t('ta.map.unplaced')}</h3>${pile(store, own.filter((r) => !shown.includes(r)).map((r) => rowOf(store, r)))}` : ''}${own.length ? '' : h`<p class="none">${t('list.empty')}</p>`}
<p class="more"><a href="${store.byId.get(a.id)?.url ?? `/island/${group}/`}">${a.label}</a></p></section>`;
  });
  const body = h`<div class="leaf leaf-map"><div class="leaf-head"><h1>${t('ta.map.title')}</h1><p class="lede">${t('ta.map.line')}</p></div>
<section class="block" aria-labelledby="h-groups"><h2 id="h-groups">${t('ta.map.groups')}</h2><ol class="pile numbered">${store.areas.map((a) => h`<li class="strip"><span class="strip-text"><a class="strip-name" href="#${slugOf(a.id)}">${a.label}</a></span></li>`)}</ol></section>
${groups}
${pileLinks(store)}
${block('waters', t('ta.islands.waters'), waters.length ? pile(store, waters.map((r) => rowOf(store, r))) : '')}
<p class="note">${t('ta.map.sources')}</p><p class="note">${t('ta.map.papua')}</p></div>`;
  ctx.page('/map/', leaf(store, { url: '/map/', title: t('ta.map.title'), desc: t('ta.map.desc'), part: 'islands' }, body), { family: 'map' });
}
