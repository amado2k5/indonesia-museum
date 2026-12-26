// The drawing of land and water: the chart of the home page, the still maps and the chart of a voyage. One drawing of the
// coasts (site/chart/land.json, made by tools/chart.py from Natural Earth) is cut to the part that a page needs. A
// drawing says nothing that the list beside it does not say, so it is hidden from a screen reader.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';

type Box = [number, number, number, number];
type Land = { frame: Box; per_degree: number; size: [number, number]; groups: Record<string, string>; boxes: Record<string, Box>; around: string };
const LAND = JSON.parse(readFileSync(join(ROOT, 'site', 'chart', 'land.json'), 'utf8')) as Land;

/** A position on the grid of the drawing. */
export function onChart(geo: readonly [number, number]): [number, number] {
  const [w, , , n] = LAND.frame;
  const k = LAND.per_degree;
  return [Math.round((geo[1] - w) * k * 10) / 10, Math.round((n - geo[0]) * k * 10) / 10];
}
/** True for a position inside the frame of the drawing. */
export function isOnChart(geo: readonly [number, number] | undefined): geo is [number, number] {
  if (!geo) return false;
  const [w, s, e, n] = LAND.frame;
  return geo[1] >= w && geo[1] <= e && geo[0] >= s && geo[0] <= n;
}

export type Mark = {
  geo: readonly [number, number];
  /** The number that ties the mark to a row of the list beside the drawing. */
  n?: number;
  /** The harbour or the island that the visitor is in: the one mark in turmeric. */
  here?: boolean;
  /** An id for the script that moves the mark of the harbour in view. */
  id?: string;
};
export type ChartOpts = {
  /** The island groups that are drawn in full; the others stand as lands around. All when absent. */
  groups?: readonly string[];
  /** The part of the drawing that is shown: the box of one group, "marks" for the water and land around the marks, or all. */
  view?: string;
  marks?: readonly Mark[];
  /** A line through the marks in their order: the route of a voyage. */
  route?: boolean;
  /** The number of each group at its middle, for the chart of the home page. */
  numbered?: readonly string[];
  cls?: string;
};

const pad = (b: Box, by: number): Box => [Math.max(0, b[0] - by), Math.max(0, b[1] - by), Math.min(LAND.size[0], b[2] + by), Math.min(LAND.size[1], b[3] + by)];

/** The middle of a group on the drawing, where its number stands. */
function middle(group: string): [number, number] {
  const b = LAND.boxes[group]!;
  return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
}

/** The drawing: the coasts as one SVG that fills its place, and over it the marks and the numbers at the size of the page. */
export function chart(o: ChartOpts = {}): Raw {
  const all = Object.keys(LAND.groups);
  const full = o.groups ?? all;
  let view: Box = [0, 0, LAND.size[0], LAND.size[1]];
  const marks = (o.marks ?? []).map((m) => ({ ...m, at: onChart(m.geo) }));
  if (o.view && LAND.boxes[o.view]) view = pad(LAND.boxes[o.view]!, 14);
  else if (o.view === 'marks' && marks.length) {
    // The route of a voyage: the marks with the water around them, never narrower than a strait can be read.
    const xs = marks.map((m) => m.at[0]);
    const ys = marks.map((m) => m.at[1]);
    const [cx, cy] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
    const w = Math.max(240, Math.max(...xs) - Math.min(...xs) + 110);
    const hh = Math.max(w * 0.56, Math.max(...ys) - Math.min(...ys) + 90);
    const x0 = Math.min(Math.max(0, cx - w / 2), Math.max(0, LAND.size[0] - w));
    const y0 = Math.min(Math.max(0, cy - hh / 2), Math.max(0, LAND.size[1] - hh));
    view = [x0, y0, Math.min(LAND.size[0], x0 + w), Math.min(LAND.size[1], y0 + hh)];
  }
  // A mark outside the part that is shown widens it.
  for (const m of marks) view = [Math.min(view[0], m.at[0] - 12), Math.min(view[1], m.at[1] - 12), Math.max(view[2], m.at[0] + 12), Math.max(view[3], m.at[1] + 12)];
  const [x0, y0, x1, y1] = view;
  const width = Math.round((x1 - x0) * 10) / 10;
  const height = Math.round((y1 - y0) * 10) / 10;
  // The marks and the numbers stand in a second drawing over the first, which has no grid of its own: a place in it is a
  // part of the width and the height, and a size is a size of the page. So a number is as large as the words beside the
  // drawing on a phone and on a wide screen, and the coasts alone grow and shrink.
  const pc = (at: [number, number]): [string, string] => [`${Math.round(((at[0] - x0) / width) * 10000) / 100}%`, `${Math.round(((at[1] - y0) / height) * 10000) / 100}%`];
  const land = all.map((g) => h`<path class="${full.includes(g) ? 'chart-land' : 'chart-around'}" d="${LAND.groups[g]!}"/>`);
  const route = o.route && marks.length > 1 ? h`<polyline class="chart-route" points="${marks.map((m) => m.at.join(',')).join(' ')}"/>` : '';
  const dots = marks.map((m) => { const [x, y] = pc(m.at); return h`<g${m.id ? h` data-mark="${m.id}"` : ''} class="chart-mark${m.n === undefined ? ' chart-dot' : ''}${m.here ? ' chart-here' : ''}"><circle cx="${x}" cy="${y}" r="${m.n === undefined ? 6 : 11}"/>${m.n === undefined ? '' : h`<text x="${x}" y="${y}" dy="0.36em">${m.n}</text>`}</g>`; });
  const numbers = (o.numbered ?? []).map((g, i) => { const [x, y] = pc(middle(g)); return h`<g class="chart-number"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y}" dy="0.36em">${i + 1}</text></g>`; });
  const over = dots.length || numbers.length ? h`<svg class="chart-over" width="100%" height="100%" aria-hidden="true" focusable="false">${numbers}${dots}</svg>` : '';
  return h`<div class="chart-box${o.cls ? ` ${o.cls}` : ''}"><svg class="chart" viewBox="${x0} ${y0} ${width} ${height}" width="${Math.round(width)}" height="${Math.round(height)}" aria-hidden="true" focusable="false"><path class="chart-around" d="${LAND.around}"/>${land}${route}</svg>${over}</div>${raw('')}`;
}

/** The island groups that the drawing knows. */
export const chartGroups = (): string[] => Object.keys(LAND.groups);
