#!/usr/bin/env python3
"""Draws the land of the chart of Tanah Air.

The chart of the home page, the still maps and the chart of a voyage are one drawing: the coasts of the seven island
groups, much simplified, on a grid of whole numbers. This tool makes that drawing from Natural Earth (public domain)
as the harvest holds it, and writes site/chart/land.json. The original files stay in the harvest; only the drawing,
a few kilobytes, is in the repository.

    python3 -I tools/chart.py [--raw /Volumes/LaCie/indonesia-museum-raw]

Python standard library only. It reads two files of the harvest and writes one file of the museum.

The island group of each province is the museum's own choice (docs/engineering/01-concept.md, section 5): the table
GROUPS below says which province of ISO 3166-2 lies in which group.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import struct
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROVINCES = 'places/natural-earth/ne_10m_admin_1_states_provinces.zip'
COUNTRIES = 'places/natural-earth/ne_10m_admin_0_countries.zip'

# Which province lies in which island group. A province that is not here stops the tool.
GROUPS = {
    'sumatra': 'AC SU SB RI JA SS BE LA BB KR',
    'java-and-madura': 'JK JB JT YO JI BT',
    'kalimantan': 'KB KT KS KI KU',
    'sulawesi': 'SA ST SG SN GO SR',
    'bali-and-nusa-tenggara': 'BA NB NT',
    'maluku': 'MA MU',
    'papua': 'PA PB PE PS PT PD',
}
GROUP_OF = {f'ID-{code}': group for group, codes in GROUPS.items() for code in codes.split()}

PER_DEGREE = 20        # the grid: twenty steps to one degree
TOLERANCE = 0.045      # how far, in degrees, the drawn coast may leave the coast of the source
SMALLEST = 0.012       # an island smaller than this, in square degrees, is not drawn
AROUND_SMALLEST = 0.05


def read_shapes(zip_path: Path):
    """Every polygon of a shapefile inside a zip: (the fields of its row, its rings)."""
    with zipfile.ZipFile(zip_path) as z:
        names = z.namelist()
        shp = z.read(next(n for n in names if n.lower().endswith('.shp')))
        dbf = z.read(next(n for n in names if n.lower().endswith('.dbf')))
    # The table.
    count, header, width = struct.unpack('<IHH', dbf[4:12])
    fields = []
    at = 32
    while dbf[at] != 0x0D:
        name = dbf[at:at + 11].split(b'\0')[0].decode('ascii').lower()
        fields.append((name, dbf[at + 16]))
        at += 32
    rows = []
    for i in range(count):
        rec = dbf[header + i * width: header + (i + 1) * width]
        pos = 1
        row = {}
        for name, length in fields:
            row[name] = rec[pos:pos + length].decode('utf-8', 'replace').strip(' \x00')
            pos += length
        rows.append(row)
    # The shapes, in the order of the table.
    out = []
    at = 100
    i = 0
    while at < len(shp):
        _number, words = struct.unpack('>II', shp[at:at + 8])
        body = shp[at + 8: at + 8 + words * 2]
        at += 8 + words * 2
        kind = struct.unpack('<i', body[:4])[0]
        rings = []
        if kind in (5, 15, 25):
            parts, points = struct.unpack('<ii', body[36:44])
            starts = list(struct.unpack(f'<{parts}i', body[44:44 + 4 * parts])) + [points]
            base = 44 + 4 * parts
            xy = struct.unpack(f'<{points * 2}d', body[base:base + 16 * points])
            for p in range(parts):
                rings.append([(xy[2 * k], xy[2 * k + 1]) for k in range(starts[p], starts[p + 1])])
        out.append((rows[i], rings))
        i += 1
    return out


def area(ring) -> float:
    """The signed area in square degrees: below zero for a ring that runs clockwise, which is an outer ring in a shapefile."""
    s = 0.0
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        s += x1 * y2 - x2 * y1
    return s / 2


def clip(ring, frame):
    """The part of a ring inside the frame (Sutherland and Hodgman)."""
    w, s, e, n = frame
    edges = [
        (lambda p: p[0] >= w, lambda a, b: (w, a[1] + (b[1] - a[1]) * (w - a[0]) / (b[0] - a[0]))),
        (lambda p: p[0] <= e, lambda a, b: (e, a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]))),
        (lambda p: p[1] >= s, lambda a, b: (a[0] + (b[0] - a[0]) * (s - a[1]) / (b[1] - a[1]), s)),
        (lambda p: p[1] <= n, lambda a, b: (a[0] + (b[0] - a[0]) * (n - a[1]) / (b[1] - a[1]), n)),
    ]
    pts = ring[:-1] if ring and ring[0] == ring[-1] else ring[:]
    for inside, cut in edges:
        if not pts:
            break
        out = []
        prev = pts[-1]
        for p in pts:
            if inside(p):
                if not inside(prev):
                    out.append(cut(prev, p))
                out.append(p)
            elif inside(prev):
                out.append(cut(prev, p))
            prev = p
        pts = out
    return pts


def simplify(pts, tol):
    """Douglas and Peucker, without recursion."""
    if len(pts) < 4:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        (x1, y1), (x2, y2) = pts[a], pts[b]
        dx, dy = x2 - x1, y2 - y1
        length = (dx * dx + dy * dy) ** 0.5
        far, at = 0.0, -1
        for i in range(a + 1, b):
            x, y = pts[i]
            d = abs(dy * (x - x1) - dx * (y - y1)) / length if length else ((x - x1) ** 2 + (y - y1) ** 2) ** 0.5
            if d > far:
                far, at = d, i
        if far > tol and at > 0:
            keep[at] = True
            stack.append((a, at))
            stack.append((at, b))
    return [p for p, k in zip(pts, keep) if k]


def drawn(rings, frame, smallest):
    """The rings as lists of grid points, the largest first."""
    w, _s, _e, n = frame
    out = []
    for ring in rings:
        if area(ring) > 0:  # a lake
            continue
        pts = clip(ring, frame)
        if len(pts) < 3 or abs(area(pts)) < smallest:
            continue
        # The ring is cut at its two points that lie farthest apart, so that a closed line can be simplified.
        far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
        first = simplify(pts[:far + 1], TOLERANCE)
        second = simplify(pts[far:] + [pts[0]], TOLERANCE)
        line = first[:-1] + second[:-1]
        grid = []
        for x, y in line:
            g = (round((x - w) * PER_DEGREE), round((n - y) * PER_DEGREE))
            if not grid or grid[-1] != g:
                grid.append(g)
        if len(grid) > 1 and grid[0] == grid[-1]:
            grid.pop()
        if len(set(grid)) >= 3:
            out.append((abs(area(pts)), grid))
    out.sort(key=lambda t: -t[0])
    return [g for _a, g in out]


def path(rings) -> str:
    parts = []
    for ring in rings:
        x0, y0 = ring[0]
        d = [f'M{x0} {y0}l']
        px, py = x0, y0
        steps = []
        for x, y in ring[1:]:
            steps.append(f'{x - px} {y - py}')
            px, py = x, y
        parts.append(d[0] + ' '.join(steps) + 'z')
    return ''.join(parts)


def box(rings):
    xs = [x for r in rings for x, _y in r]
    ys = [y for r in rings for _x, y in r]
    return [min(xs), min(ys), max(xs), max(ys)]


def sha256(file: Path) -> str:
    h = hashlib.sha256()
    with open(file, 'rb') as f:
        for block in iter(lambda: f.read(1 << 20), b''):
            h.update(block)
    return h.hexdigest()


def main() -> int:
    ap = argparse.ArgumentParser(description='Draws the land of the chart.')
    ap.add_argument('--raw', type=Path, default=Path('/Volumes/LaCie/indonesia-museum-raw'))
    args = ap.parse_args()
    frame = json.loads((ROOT / 'museum.json').read_text('utf8'))['map']['frame']
    w, s, e, n = frame

    groups: dict[str, list] = {g: [] for g in GROUPS}
    unknown = set()
    for row, rings in read_shapes(args.raw / PROVINCES):
        if row.get('iso_a2') != 'ID' and row.get('adm0_a3') != 'IDN':
            continue
        code = row.get('iso_3166_2', '')
        group = GROUP_OF.get(code)
        if not group:
            unknown.add(f"{code} ({row.get('name', '')})")
            continue
        groups[group].extend(rings)
    if unknown:
        print('Provinces of Indonesia that the table GROUPS does not place: ' + ', '.join(sorted(unknown)), file=sys.stderr)
        return 1

    around = []
    for row, rings in read_shapes(args.raw / COUNTRIES):
        if row.get('adm0_a3') == 'IDN':
            continue
        for ring in rings:
            xs = [p[0] for p in ring]
            ys = [p[1] for p in ring]
            if max(xs) < w or min(xs) > e or max(ys) < s or min(ys) > n:
                continue
            around.append(ring)

    out_groups = {}
    boxes = {}
    for g, rings in groups.items():
        made = drawn(rings, frame, SMALLEST)
        if not made:
            print(f'No land was drawn for the group {g}', file=sys.stderr)
            return 1
        out_groups[g] = path(made)
        boxes[g] = box(made)
    out = {
        'about': 'The land of the chart of Tanah Air: the coasts of the seven island groups and of the lands around them, much simplified, on a grid of whole numbers. Made by tools/chart.py from Natural Earth, which is in the public domain. A drawing, not a map to measure on: islands smaller than about 150 square kilometres are not drawn.',
        'source': {
            'name': 'Natural Earth, 1:10m: the provinces of Indonesia (admin 1) and the countries around it (admin 0)',
            'licence': 'Public domain',
            'files': [{'line': f, 'sha256': sha256(args.raw / f)} for f in (PROVINCES, COUNTRIES)],
        },
        'frame': frame,
        'per_degree': PER_DEGREE,
        'size': [round((e - w) * PER_DEGREE), round((n - s) * PER_DEGREE)],
        'groups': out_groups,
        'boxes': boxes,
        'around': path(drawn(around, frame, AROUND_SMALLEST)),
    }
    target = ROOT / 'site' / 'chart' / 'land.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', 'utf8')
    print(f'{target.relative_to(ROOT)}: {target.stat().st_size} bytes; ' + ', '.join(f'{g} {len(p)}' for g, p in out_groups.items()) + f'; around {len(out["around"])}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
