// The leaf around every page of Tanah Air: the head, the header with the five parts of the museum, the footer. The
// header and the footer are the same on every page; only `aria-current` moves.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

type Design = {
  faces: { reading: string; interface: string; arabic: string[] };
  themes: Record<'light' | 'dark', { ground: string }>;
};
export const DESIGN = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8')) as Design;

/** What the engine asks of the look: the two faces that every page loads first, and the colour of the browser's frame in each theme. */
export const LOOK = {
  firstFonts: [DESIGN.faces.reading, DESIGN.faces.interface],
  themeColour: { dark: DESIGN.themes.dark.ground, light: DESIGN.themes.light.ground },
} as const;

/** The five parts of the museum that the header names, in its order. */
export const PARTS = [
  { key: 'islands', href: '/island/' },
  { key: 'voyages', href: '/voyage/' },
  { key: 'things', href: '/things/' },
  { key: 'people', href: '/people/' },
  { key: 'aksara', href: '/script/' },
] as const;
export type PartKey = (typeof PARTS)[number]['key'];

/** The address for letters to the museum: questions, comments, concerns, outreach and volunteering. */
export const EMAIL = `${config().country.slug}@islam.museum`;
export const mailLink = (): Raw => h`<a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>`;

/** The ways to help that stand on every page: after the parts in the header, in the menu of a phone, and in the footer. */
export const HELP = [
  { key: 'volunteer', href: '/about/volunteer/' },
  { key: 'shop', href: 'https://shop.islam.museum/' },
  { key: 'donate', href: '/about/donate/' },
] as const;
/** `url` marks the page itself in the header; the footer is the same on every page and marks nothing. */
const helpLinks = (url?: string): Raw[] => HELP.map((x) => h`<li><a href="${x.href}"${x.href.startsWith('/') ? current(x.href === url) : raw(' rel="external"')}>${t(`ta.help.${x.key}`)}</a></li>`);

/** The emblem of the museum. The name of the museum always stands beside it as text, so it is decoration and has no words of its own. */
export const emblem = (size: number, cls = 'emblem', late = false): Raw => h`<img class="${cls}" src="/emblem.svg" alt="" width="${size}" height="${size}"${late ? raw(' loading="lazy"') : ''}>`;

/** The part of the museum in which a record stands, for the mark in the header. */
export function partOf(r: Pick<R, 'cls' | 'kind'>): PartKey | undefined {
  if (r.cls === 'place' || r.cls === 'area') return 'islands';
  if (r.cls === 'period' || r.cls === 'event') return 'voyages';
  if (r.cls === 'object' || r.cls === 'work' || r.cls === 'monument' || r.cls === 'holder') return 'things';
  if (r.cls === 'person' || r.cls === 'state' || r.cls === 'group') return 'people';
  if (r.cls === 'topic' && r.kind === 'script') return 'aksara';
  return undefined;
}

export type LeafOpts = HeadOpts & {
  /** The part of the museum that the page belongs to. */
  part?: PartKey;
  /** Scripts of this page, after the script of every page. */
  scripts?: readonly string[];
};

const current = (on: boolean): Raw | '' => (on ? raw(' aria-current="page"') : '');

function header(part: PartKey | undefined, url: string): Raw {
  const { title } = config();
  const links = PARTS.map((p) => h`<li><a href="${p.href}"${current(p.key === part)}>${t(`ta.part.${p.key}`)}</a></li>`);
  return h`<header class="site-head">
<a class="home" href="/" aria-label="${t('site.home', title)}">${emblem(40)}<span>${title}</span></a>
<nav class="parts-wide" aria-label="${t('nav.label')}"><ul>${links}</ul><ul class="help">${helpLinks(url)}</ul></nav>
<form class="find" action="/search/" role="search" data-find><label for="find-top">${t('ta.find')}</label><input id="find-top" type="search" autocomplete="off" spellcheck="false" placeholder="${t('ta.find')}"><button type="submit">${t('ta.find.button')}</button></form>
<a class="find-link" href="/search/">${t('ta.find')}</a>
<details class="parts-small"><summary>${t('nav.label')}</summary><ul>${links}</ul><ul class="help"><li><a class="menu-about" href="/about/"${current(url === '/about/')}>${emblem(28)}<span>${t('ta.foot.about')}</span></a></li>${helpLinks(url)}</ul></details>
</header>`;
}

function footer(store: Store): Raw {
  const { parent, sisters } = family();
  return h`<footer class="site-foot">
${emblem(48, 'emblem', true)}
<nav aria-label="${t('foot.museum')}"><ul><li><a href="/about/">${t('ta.foot.about')}</a></li><li><a href="/about/sources/">${t('ta.foot.sources')}</a></li><li><a href="/about/data/">${t('ta.foot.data')}</a></li>${helpLinks()}</ul></nav>
<nav aria-label="${t('foot.family')}"><ul><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></nav>
<p class="colophon">${t('foot.line', textLicence(), dataTermsLine(store))}</p>
<button type="button" class="switch" data-switch="theme" data-dark="${t('ta.theme.dark')}" data-light="${t('ta.theme.light')}" hidden>${t('switch.theme')}</button>
</footer>`;
}

/** A whole page around the content of `<main>`. */
export function leaf(store: Store, o: LeafOpts, body: Raw): string {
  const { lang } = config();
  const { part, scripts = [], ...headOpts } = o;
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js'], ...headOpts })}
</head>
<body>
<a class="skip" href="#main">${t('site.skip')}</a>
${header(part, o.url)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(store)}
${['/assets/site.js', ...scripts].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}
