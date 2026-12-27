// The piles: every record of the museum from A to Z, by class, by first letter and by kind. They need no script, and
// the address of a record without a page of its own leads to its row here.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, listView, type ListPage } from '#engine/site/kit/views.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { byName, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { PILE_CLASSES, pile, pluralOf } from './parts.ts';
import { claim } from './pages.ts';
import { leaf, type PartKey } from './shell.ts';

const PART: Record<string, PartKey> = { place: 'islands', event: 'voyages', object: 'things', monument: 'things', work: 'things', holder: 'things', person: 'people', state: 'people', group: 'people' };
/** A class shows its whole list on its own page up to this length; a longer one is read by letter. */
const WHOLE = 60;

const pager = (p: ListPage): Raw | '' => (p.pages > 1
  ? h`<nav class="pager" aria-label="${t('list.pages')}"><ul>${p.prev ? h`<li><a rel="prev" href="${p.prev}">${t('list.prev')}</a></li>` : ''}<li>${t('list.page', p.n, p.pages)}</li>${p.next ? h`<li><a rel="next" href="${p.next}">${t('list.next')}</a></li>` : ''}</ul></nav>` : '');

/** The classes that have a pile, in the order of the page. */
export const pileClasses = (store: Store): string[] => PILE_CLASSES.filter((c) => store.schema.classes[c]);

export function pilePages(ctx: Ctx): void {
  const { store } = ctx;
  const classes = pileClasses(store);
  const count = (cls: string): number => (store.byClass.get(cls) ?? []).length;
  const row = (href: string, label: string, n: Raw): Raw => h`<li class="strip"><span class="strip-text"><a class="strip-name" href="${href}">${label}</a> <span class="strip-meta">${n}</span></span></li>`;
  ctx.page('/pile/', leaf(store, { url: '/pile/', title: t('ta.pile.title'), desc: t('ta.pile.line') }, h`<div class="leaf"><div class="leaf-head"><h1>${t('ta.pile.title')}</h1><p class="lede">${t('ta.pile.line')}</p></div>
<ul class="pile">${classes.map((c) => row(`/pile/${c}/`, pluralOf(store, c), claim(`records:${c}`, count(c))))}${row('/pile/story/', pluralOf(store, 'story'), claim('stories', count('story')))}${row('/voyage/', pluralOf(store, 'period'), claim('records:period', count('period')))}${row('/island/', pluralOf(store, 'area'), claim('records:area', count('area')))}</ul></div>`), { family: 'pile' });

  for (const cls of classes) {
    const items = [...(store.byClass.get(cls) ?? [])].sort(byName);
    const base = `/pile/${cls}/`;
    const title = pluralOf(store, cls);
    const part = PART[cls];
    const az = azView(store, { base, items });
    const kinds = new Map<string, R[]>();
    for (const r of items) { const l = kinds.get(r.kind); if (l) l.push(r); else kinds.set(r.kind, [r]); }
    const kindName = (k: string): string => capital(store.schema.kinds[cls]?.[k]?.[1] ?? k.replace(/-/g, ' '));
    const up = h`<p class="moored"><a href="/pile/">${t('ta.pile.title')}</a></p>`;
    ctx.page(base, leaf(store, { url: base, title: t('list.az', title), ...(part ? { part } : {}) }, h`<div class="leaf">${up}<div class="leaf-head"><h1>${t('list.az', title)}</h1><p class="when">${claim(`records:${cls}`, items.length)}</p></div>
${az.letters.length ? h`<nav class="letters" aria-label="${t('list.letters')}"><ul>${az.letters.map((l) => h`<li><a href="${l.url}">${l.letter.toUpperCase()}</a> ${claim(`records:${cls}:letter:${l.letter}`, l.count)}</li>`)}</ul></nav>` : ''}
${kinds.size > 1 ? h`<section class="block" aria-labelledby="h-kinds"><h2 id="h-kinds">${t('ta.pile.kinds')}</h2><ul class="pile">${[...kinds].sort((a, b) => (kindName(a[0]) < kindName(b[0]) ? -1 : 1)).map(([k, l]) => row(`${base}kind/${k}/`, kindName(k), claim(`records:${cls}:kind:${k}`, l.length)))}</ul></section>` : ''}
${items.length <= WHOLE ? h`<section class="block" aria-labelledby="h-all"><h2 id="h-all">${t('ta.pile.all')}</h2>${pile(store, listView(store, { base, items, perPage: WHOLE })[0]!.rows)}</section>` : ''}</div>`), { family: 'pile-class' });
    for (const l of az.letters) for (const p of l.pages) {
      const name = `${title}: ${l.letter.toUpperCase()}${p.pages > 1 ? `, ${t('list.page', p.n, p.pages)}` : ''}`;
      ctx.page(p.url, leaf(store, { url: p.url, title: name, ...(part ? { part } : {}) }, h`<div class="leaf"><p class="moored"><a href="${base}">${t('list.az', title)}</a></p><div class="leaf-head"><h1>${name}</h1></div>${pile(store, p.rows)}${pager(p)}</div>`), { family: 'pile-letter' });
    }
    if (kinds.size > 1) for (const [k, list] of kinds) for (const p of listView(store, { base: `${base}kind/${k}/`, items: list })) {
      const name = `${title}: ${kindName(k)}${p.pages > 1 ? `, ${t('list.page', p.n, p.pages)}` : ''}`;
      ctx.page(p.url, leaf(store, { url: p.url, title: name, ...(part ? { part } : {}) }, h`<div class="leaf"><p class="moored"><a href="${base}">${t('list.az', title)}</a></p><div class="leaf-head"><h1>${name}</h1></div>${pile(store, p.rows)}${pager(p)}</div>`), { family: 'pile-kind' });
    }
  }
}
