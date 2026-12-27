// Tanah Air, the museum of Indonesia: what the engine asks of a museum. The pages are written by the modules in
// site/theme/; the design is in site/design.json, and every colour and size of the styles comes from it.
import type { Museum } from '#engine/site/kit/museum.ts';
import type { R } from '#engine/site/lib/store.ts';
import { aboutPages } from './theme/about.ts';
import { mapPage, passagePage, searchPage } from './theme/finding.ts';
import { homePage, islandGroupPages, landingPages, notFound, storyPages, voyagePages } from './theme/pages.ts';
import { classIndex, ownSchema } from './theme/parts.ts';
import { pilePages } from './theme/piles.ts';
import { recordPage } from './theme/record.ts';
import { LOOK } from './theme/shell.ts';

const slug = (r: R): string => r.id.slice(r.id.indexOf('/') + 1);
/** The island groups: an island with the slug of a group adds "-island" (docs/engineering/03-information-architecture.md, section 1). */
const GROUPS = new Set(ownSchema<{ areas: { id: string }[] }>('areas').areas.map((a) => a.id.slice(5)));

/** The classes whose records have a page under their class, in the order in which the pages are written. */
const RECORD_CLASSES = ['place', 'state', 'person', 'group', 'monument', 'object', 'work', 'event', 'holder', 'source', 'route', 'topic'] as const;

const museum: Museum = {
  styles: { sheet: ['tokens.css', 'fonts.css', 'fallback.css', 'base.css', 'shell.css', 'leaf.css', 'parts.css'] },
  firstFonts: LOOK.firstFonts,
  engineScripts: ['theme.js', 'search-keys.js', 'search-text.js'],
  themeColour: LOOK.themeColour,
  classIndex: classIndex(),
  // The structures of the museum's own (site/design.json, `standsFor`): a voyage is a period, an island group is an
  // area, an island is a place of the kind island, an aksara is a subject of the kind script.
  standsFor: {
    period: (r) => `/voyage/${slug(r)}/`,
    area: (r) => `/island/${slug(r)}/`,
    place: (r) => (r.kind === 'island' ? `/island/${slug(r)}${GROUPS.has(slug(r)) ? '-island' : ''}/` : null),
    topic: (r) => (r.kind === 'script' ? `/script/${slug(r)}/` : null),
  },
  pages(ctx) {
    homePage(ctx);
    landingPages(ctx);
    voyagePages(ctx);
    islandGroupPages(ctx);
    for (const cls of RECORD_CLASSES) for (const r of ctx.records(cls)) recordPage(ctx, r);
    storyPages(ctx);
    pilePages(ctx);
    searchPage(ctx);
    passagePage(ctx);
    mapPage(ctx);
    aboutPages(ctx);
    notFound(ctx);
  },
};

export default museum;
