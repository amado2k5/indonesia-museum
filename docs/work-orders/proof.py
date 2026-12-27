#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words [600-900] <text> …      words of each text, without its head, headings, citations and directives; with limits: which text is outside
  cited [10/4] <text> …         citations, and the number of different sources; with limits: the least of each
  views [core=300-600] [account=100-200] [page=400-700] <text> …
                                words of the agreed core and of each `:: view`; the longest account against the shortest.
                                One account may be the sentence of the gap instead; two accounts need a source.
                                The length of an account and the proportion of 1.5 are an aim: they print WARNING and are no fault
  parts <story> …               words (at most 120) and citations of each leaf, and the stops without a record
  road <text or list>           the distance in km between one stop and the next, from the positions of the records
  accounts <order>              the rows of docs/work-orders/accounts.md of that order: no text, outside the form (120 to 300 words, 3 citations,
                                2 sources), or no page in dist/
  accounts all                  the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>                 the Q numbers under "must have a page" in that order: each record has its page in dist/, or a row in QUESTIONS.md
                                with its id; numbers without a record are counted, not listed, and are no fault
  lies <order>                  the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]              the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
                                with texts after n: n rows for each text that goes in (a page that waits is not counted)
  base                          the lists of N-01: voyages, holders, sources, states.json, caution.json, the own files
  contested                     the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures                      pictures that wait (waiting.mjs and the Commons queue); a row of QUESTIONS.md excuses one; the rows of ingest/alt.json
  lines                         ingest/unit-lines.json: 7 groups by 11 voyages, each a line with its source, "none", or a row in
                                QUESTIONS.md in the form `papua period/republic`
  stories                       docs/work-orders/stories.json: 30 candidates, 19 taken; their stops, voyages and groups
  voyages N-04                  the Q numbers of step "The voyage of a person" of that order: is the record in the voyage that the step names
  harbours <order>              the row of schema/voyages.json for the voyage of that order: places, reasons, sources, the source of the order;
                                a row of QUESTIONS.md with the id of the voyage excuses fewer than 3
  sources                       the framed pages, from the tables "Each account and its document" of the orders and from accounts-found.md of N-09b:
                                which needed account is not in hand, which page would wait, before and after; the faults of accounts-found.md
  sources fifth                 the rows 1, 6, 11 ... of accounts-found.md, and whether the reader of N-09b has answered each
  twins                         records that share one Wikidata number
It ends with 1 when something is missing.
"""
import collections
import glob
import hashlib
import json
import math
import os
import re
import subprocess
import sys

CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')
GAP = 'The museum has found no published text of'


def text(path):
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def limits(args, form):
    """Takes a first word such as 600-900 or 10/4 from the list of files."""
    m = re.fullmatch(form, args[0]) if args else None
    files = args[1:] if m else args
    if not files:
        sys.exit('no text is named')
    return [int(x) for x in m.groups()] if m else None, files


def asked():
    """What stands in QUESTIONS.md: an id or a number there has its question and is no fault."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        return set(re.findall(r'Q\d+|[a-z]+/[a-z0-9-]+', f.read()))


def records():
    out = {}
    for path in sorted(glob.glob('data/*/*.jsonl')):
        if os.path.basename(path).startswith('._'):
            continue
        with open(path, encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r = json.loads(line)
                    out[r['id']] = r
    return out


def page(r):
    cls, slug = r['id'].split('/', 1)
    if cls == 'period':
        cls = 'voyage'
    elif cls == 'area':
        cls = 'island'
    elif cls == 'place' and r.get('kind') == 'island':
        cls = 'island'
        if slug in {a['id'].split('/')[1] for a in load('schema/areas.json')['areas']}:
            slug += '-island'
    elif cls == 'topic' and r.get('kind') == 'script':
        cls = 'script'
    return os.path.exists(f'dist/{cls}/{slug}/index.html')


def order_file(order):
    found = glob.glob(f'docs/work-orders/{order}-*.md')
    if len(found) != 1:
        sys.exit(f'no order {order}')
    with open(found[0], encoding='utf-8') as f:
        return f.read()


def rows(path):
    """The rows of the first table of a file, as lists of cells."""
    out = []
    with open(path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('|'):
                out.append([c.strip() for c in line.strip().strip('|').split('|')] if not line.rstrip().endswith('||')
                           else [c.strip() for c in line.strip()[1:-1].split('|')])
            elif out:
                break
    if len(out) < 2:
        sys.exit(f'no table in {path}')
    return out[2:]


def targets(r, *predicates):
    return [e[1] for e in r.get('rel', []) if e[0] in predicates]


def ages():
    with open('schema/periods.json', encoding='utf-8') as f:
        return json.load(f)['chapters']


def age(r, chapters):
    given = targets(r, 'in_period')
    if given:
        return given[0]
    y = (r.get('start') or r.get('end') or {}).get('y')
    if y is None:
        return None
    here = [c for c in chapters if c['start'] <= y and (c['end'] is None or y < c['end'])]
    return min(here, key=lambda c: (c['end'] or 9999) - c['start'])['id'] if here else None


def land(r, recs, depth=0):
    given = targets(r, 'in_area')
    if given or depth > 3:
        return given[0] if given else None
    for t in targets(r, 'located_in', 'part_of', 'found_at', 'made_in', 'occurred_at', 'buried_in', 'died_in', 'born_in'):
        got = land(recs[t], recs, depth + 1) if t in recs else None
        if got:
            return got
    return None


def km(a, b):
    (p, q), (s, t) = ([math.radians(x) for x in v] for v in (a, b))
    h = math.sin((s - p) / 2) ** 2 + math.cos(p) * math.cos(s) * math.sin((t - q) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def c_words(args):
    least, files = limits(args, r'(\d+)-(\d+)')
    bad = False
    for f in files:
        n = words(text(f))
        wrong = n == 0 or bool(least) and not least[0] <= n <= least[1]
        bad |= wrong
        print(n, f, 'OUTSIDE' if wrong else '', sep='\t')
    return bad


def c_cited(args):
    least, files = limits(args, r'(\d+)/(\d+)')
    least, bad = least or [1, 1], False
    for f in files:
        got = CITE.findall(text(f))
        wrong = len(got) < least[0] or len(set(got)) < least[1]
        bad |= wrong
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, 'TOO FEW' if wrong else '', sep='\t')
    return bad


def c_views(args):
    size, files = {'core': (300, 600), 'account': (100, 200), 'page': None}, []
    for a in args:
        m = re.fullmatch(r'(core|account|page)=(\d+)-(\d+)', a)
        if m:
            size[m[1]] = (int(m[2]), int(m[3]))
        else:
            files.append(a)
    if not files:
        sys.exit('no text is named')
    if size['page'] and not any(a.startswith('core=') for a in args):
        size['core'] = None
    bad = False

    def out(n, kind):
        return '' if not size[kind] or size[kind][0] <= n <= size[kind][1] else f'OUTSIDE {size[kind][0]} to {size[kind][1]}'
    for f in files:
        # A view ends at the next `:: view` or at its `:: end`. What stands before the first view is the core.
        core, views, here = [], [], None
        for line in text(f).split('\n'):
            head = re.match(r':: view (.+)$', line)
            if head:
                here = []
                views.append((head[1].strip(), here))
            elif re.match(r':: end\s*$', line):
                here = None
            elif here is not None:
                here.append(line)
            elif not views:
                core.append(line)
        n = words('\n'.join(core))
        say, sizes, gaps = [(n, 'agreed core', out(n, 'core'))], [], 0
        for label, lines in views:
            body = '\n'.join(lines)
            if body.strip().startswith(GAP) and not CITE.search(body):
                gaps += 1
                say.append((words(body), label, 'WARNING: a stated gap' if gaps == 1 else 'A SECOND GAP: the page waits'))
                continue
            sizes.append(words(body))
            wrong = 'NO CITATION' if not CITE.search(body) else out(words(body), 'account').replace('OUTSIDE', 'WARNING: outside')
            say.append((words(body), label, wrong))
        whole = words(text(f))
        say.append((whole, 'the whole page', out(whole, 'page')))
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        say.append((f'{ratio:.2f}', 'longest against shortest', 'WARNING: more than 1.5' if ratio > 1.5 else ''))
        say.append((len(sizes), 'accounts with a source', 'FEWER THAN 2' if len(sizes) < 2 else ''))
        print(f)
        for row in say:
            print('', *row, sep='\t')
            bad |= bool(row[2]) and not row[2].startswith('WARNING')
    return bad


def c_parts(files):
    recs, bad = records(), False
    for f in files:
        body = text(f)
        parts = re.split(r'(?m)^## (.+)$', body)
        print(f'{words(body)}\tthe whole\t{f}')
        for title, part in zip(parts[1::2], parts[2::2]):
            ids = [i.strip() for x in re.findall(r'(?m)^:: (?:place|period|see|picture) (.+)$', part) for i in x.split(',')]
            lost = [i for i in ids if i not in recs]
            n = len(CITE.findall(part))
            long = words(part) > 120
            bad |= bool(lost) or n == 0 or long or ':: place' not in part
            print(f'{words(part)}\t{title}\t{n} citations' + (f'\tno record: {", ".join(lost)}' if lost else '') + ('\tMORE THAN 120' if long else ''))
        print(f'{len(parts) // 2}\tleaves')
    return bad


def c_road(files):
    recs, bad = records(), False
    for f in files:
        with open(f, encoding='utf-8') as h:
            raw = h.read()
        if f.endswith('.json'):
            lists = {r['id']: r.get('stops', []) for r in json.loads(raw)['records']}
        else:
            lists = {f: re.findall(r'(?m)^:: place (\S+)', raw)}
        for name, stops in lists.items():
            bare = f.endswith('.json') and any(not isinstance(s, dict) or 's' not in s for s in stops)
            bad |= len(stops) < 3 or bare
            print(name, f'{len(stops)} stops', 'a stop without its source (s)' if bare else '', sep='\t')
            last = None
            for s in stops:
                i = s.get('id') if isinstance(s, dict) else s
                geo = recs.get(i, {}).get('geo') or (s.get('geo') if isinstance(s, dict) else None)
                say = i or s.get('t')
                print(f'  {km(last, geo):.1f} km' if last and geo else '  -', say, '' if geo else '(no position)', sep='\t')
                last = geo or last
    return bad


def c_accounts(args):
    if args == ['all']:
        return all_accounts()
    if not args:
        sys.exit('name an order, or "all"')
    recs, bad, mine = records(), 0, []
    for r in rows('docs/work-orders/accounts.md'):
        if r[-1] == args[0]:
            mine.append(r[0].strip('`'))
    for i in mine:
        f = f'content/en/{i}.md'
        if not os.path.exists(f):
            say = 'no text'
        else:
            body = text(f)
            got = CITE.findall(body)
            say = ', '.join(x for x in (
                f'{words(body)} words' if not 120 <= words(body) <= 300 else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '' if page(recs[i]) else 'no page in dist/') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(mine)} accounts of {args[0]}, {bad} missing or outside the form')
    return bad or not mine


def all_accounts():
    listed = [(r[0].strip('`'), r[-1]) for r in rows('docs/work-orders/accounts.md')]
    orders = {os.path.basename(f).split('-')[1] for f in glob.glob('docs/work-orders/N-*.md')}
    twice = [i for i, n in collections.Counter(i for i, _ in listed).items() if n > 1]
    unknown = [r for r in listed if r[1].removeprefix('N-') not in orders]
    for o, n in sorted(collections.Counter(o for _, o in listed).items()):
        print(n, o, sep='\t')
    ids = {i for i, _ in listed}
    print('without a row, of the first rank:', *sorted(i for i, r in records().items() if r.get('imp') == 1 and i not in ids))
    print(f'{len(listed)} rows; twice: {twice}; unknown order: {unknown}')
    return twice or unknown or not listed


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def c_base(_):
    bad = []
    chapters = ages()
    if [c['n'] for c in chapters] != list(range(1, 12)):
        bad.append('the voyages are not 1 to 11')
    # Voyage 7 begins while 6 still runs, and 8 while 7 does: the routes overlapped.
    for a, b in zip(chapters, chapters[1:]):
        if a.get('end') is None or (b['start'] != a['end'] and (a['n'], b['start']) not in ((6, 1267), (7, 1511), (8, 1800))):
            bad.append(f'voyage {b["n"]} does not follow voyage {a["n"]}')
    if 'end' not in chapters[-1] or chapters[-1]['end'] is not None:
        bad.append('the last voyage needs "end": null')
    bad += [f'voyage {c["n"]} has no line' for c in chapters if not c.get('long')]
    known = {s['id']: s for s in load('schema/sources.json')['sources']}
    for i, s in known.items():
        bad += [f'{i}: no {k}' for k in ('kind', 'label', 'desc', 'lic', 'publisher', 'url') if not str(s.get(k, '')).strip()]
    holders = load('schema/holders.json')['holders']
    if len(holders) < 15 or len(known) < 30:
        bad.append(f'{len(holders)} holders and {len(known)} sources; at least 15 and 30 are asked')
    bad += [f'{h["id"]}: no source {h["source"]}' for h in holders if h['source'] not in known]
    states, caution = load('schema/states.json'), load('schema/caution.json')
    bad += [f'states.json lacks {k}' for k in ('line', 'dynasties', 'eras', 'others', 'out') if not isinstance(states.get(k), list)]
    bad += [f'caution.json: {k}' for k in ('person_desc', 'person_occupation', 'event_desc') if caution.get(k) != '(?!)']
    own = os.environ.get('MUSEUM_OWN_RAW', '/Volumes/country-build/work/indonesia/own')
    good = total = 0
    with open('ingest/own-manifest.jsonl', encoding='utf-8') as f:
        for line in f:
            if line.strip():
                r, total = json.loads(line), total + 1
                path = os.path.join(own, r['local_path'])
                if os.path.exists(path):
                    with open(path, 'rb') as g:
                        good += hashlib.sha256(g.read()).hexdigest() == r['sha256']
    if good != total:
        bad.append('own files are missing or differ')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} voyages, {len(holders)} holders, {len(known)} sources, {good} of {total} own files, {len(bad)} faults')
    return bad


def by_item():
    out = collections.defaultdict(list)
    for r in records().values():
        q = r.get('ext', {}).get('wikidata')
        if q and not r['id'].startswith('media/'):
            out[str(q)].append(r)
    return out


def c_voyages(args):
    step = order_file(args[0]).split('**The voyage of a person', 1)[1]
    by, chapters, wrong, none, n = by_item(), ages(), 0, 0, 0
    for target, line in re.findall(r'- To `(period/[a-z-]+)`:(.+)', step.split('\n## ')[0]):
        for q in dict.fromkeys(re.findall(r'\bQ\d+\b', line)):
            n += 1
            for r in by.get(q, []):
                if r['id'].split('/')[0] != 'place' and age(r, chapters) != target:
                    wrong += 1
                    print(q, r['id'], age(r, chapters) or 'no voyage', 'and not', target, sep='\t')
            none += q not in by
    print(f'{n} numbers, {wrong} records in another voyage, {none} without a record')
    return wrong or not n


def c_harbours(args):
    body = order_file(args[0])
    name = re.search(r'`(period/[a-z-]+)`', body)
    if not name:
        sys.exit(f'{args[0]} names no voyage')
    recs, known = records(), {s['id'] for s in load('schema/sources.json')['sources']}
    known |= {i for i in recs if i.startswith('source/')}
    got = load('schema/voyages.json')['voyages'].get(name[1])
    few = name[1] in asked()
    if not got:
        print(f'no harbours of {name[1]}' + (', and a row in QUESTIONS.md' if few else ''))
        return not few
    bad = []
    for h in got['harbours']:
        i = h.get('place', '-')
        bad += [f'{i}: no record'] if i not in recs else []
        bad += [f'{i}: no reason'] if not str(h.get('why', '')).strip() else []
        bad += [f'{i}: no source'] if h.get('src', {}).get('id') not in known else []
    order = got.get('order', {})
    if not str(order.get('says', '')).strip() or order.get('src', {}).get('id') not in known:
        bad.append('the order of the harbours has no sentence or no source')
    if len(got['harbours']) < 3 and not few:
        bad.append(f'{len(got["harbours"])} harbours, and 3 are asked')
    print(*bad, sep='\n') if bad else None
    print(name[1], f'{len(got["harbours"])} harbours', f'{len(bad)} faults', sep='\t')
    return bad


def c_twins(_):
    twice = {q: [r['id'] for r in rs] for q, rs in by_item().items() if len(rs) > 1}
    for q, ids in twice.items():
        print(q, *ids, sep='\t')
    print(f'{len(twice)} numbers that two records carry')
    return twice


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    print(f'{len(want)} rows, {sum(q not in by for q in want)} without a record, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    got = subprocess.run(['node', 'docs/work-orders/waiting.mjs'], capture_output=True, text=True)
    if got.returncode:
        sys.exit('docs/work-orders/waiting.mjs did not run: ' + next((x for x in got.stderr.splitlines() if 'Error' in x), 'no message'))
    waiting = [line.split('\t')[0] for line in got.stdout.splitlines() if line]
    queue = 'ingest/reports/commons-queue.jsonl'
    if os.path.exists(queue):
        seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
        with open(queue, encoding='utf-8') as f:
            waiting += [i for i in (json.loads(line)['id'] for line in f if line.strip()) if i not in seen]
    waiting = list(dict.fromkeys(waiting))
    excused = asked()
    left = [i for i in waiting if i not in excused]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r)]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(waiting)} waiting, {len(left)} of them without a row in QUESTIONS.md; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want = []
    for line in steps.splitlines():
        if 'must have a page' in line:
            want += re.findall(r'\bQ\d+\b', line.split('must have a page', 1)[1])
    excused = asked()
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    lost = told = none = 0
    for q in dict.fromkeys(want):
        r = by.get(q)
        if not r:
            none += 1
        elif not page(r):
            has = r['id'] in excused or q in excused
            told, lost = told + has, lost + (not has)
            print(q, r['id'], 'no page in dist/' + (', and a row in QUESTIONS.md' if has else ''), sep='\t')
    print(f'{len(set(want))} names; {none} have no record; {lost} records without a page and without a row in QUESTIONS.md, {told} with a row')
    return lost or not want


def c_lies(args):
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    pairs = re.findall(r'(Q\d+)\W+(north|east) of\W[^|\n]*?(Q\d+)', order_file(args[0]))
    bad = not pairs
    for a, way, b in pairs:
        axis = 0 if way == 'north' else 1
        ra, rb = by.get(a), by.get(b)
        if not (ra and rb and ra.get('geo') and rb.get('geo')):
            say = 'no record or no position'
        else:
            say = 'right' if ra['geo'][axis] > rb['geo'][axis] else 'WRONG'
        bad |= say != 'right'
        print(ra['id'] if ra else a, f'{way} of', rb['id'] if rb else b, say, sep='\t')
    return bad


def c_table(args):
    got = rows(args[0])
    openrows = [r for r in got if not r[-1]]
    for r in openrows:
        print('open:', *r[:3], sep='\t')
    print(f'{len(got)} rows, {len(openrows)} open')
    return bool(openrows) or len(got) < int(args[1] if len(args) > 1 else 0) * max(1, len(args[2:]))


def c_lines(_):
    units = [u['unit'] for u in load('schema/admin.json')['units']]
    chapters = [c['id'] for c in ages()]
    known = {r for r in records() if r.startswith('source/')}
    got = load('ingest/unit-lines.json')['lines']
    bad, told, none, open_ = [f'unknown group {u}' for u in got if u not in units], 0, 0, 0
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        asks = f.read()
    for u in units:
        bad += [f'{u}: unknown voyage {c}' for c in got.get(u, {}) if c not in chapters]
        for c in chapters:
            x = got.get(u, {}).get(c)
            if x == {'none': True}:
                none += 1
            elif not x and re.search(rf'(?<![\w-]){re.escape(u)} {re.escape(c)}(?![\w-])', asks):
                open_ += 1
            elif not x or not str(x.get('line', '')).strip():
                bad.append(f'{u} {c}: nothing')
            else:
                told += 1
                bad += [f'{u} {c}: {len(x["line"])} signs'] if len(x['line']) > 200 else []
                bad += [f'{u} {c}: no source {x.get("src")}'] if x.get('src') not in known else []
                bad += [f'{u} {c}: no place in the source ("at")'] if not str(x.get('at', '')).strip() else []
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} groups by {len(chapters)} voyages: {told} lines, {none} "none", {open_} with a row in QUESTIONS.md, {len(bad)} faults')
    return bad


def c_stories(_):
    with open('docs/work-orders/stories.json', encoding='utf-8') as f:
        listed = json.load(f)['stories']
    recs, chapters, bad = records(), ages(), False
    seen = {True: (collections.Counter(), collections.Counter(), collections.Counter()),
            False: (collections.Counter(), collections.Counter(), collections.Counter())}
    for s in listed:
        lost = [i for i in s['stops'] if i not in recs]
        here = [recs[i] for i in s['stops'] if i in recs]
        lands = [x for x in (land(r, recs) for r in here) if x]
        most = collections.Counter(lands).most_common(1)
        home = most[0][0] if most and most[0][1] * 2 > len(s['stops']) else None
        full = sum(len(r.get('src', [])) > 1 for r in here)
        for chosen in {False, s.get('taken') is not None}:
            a, l, h = seen[chosen]
            a.update({x for x in (age(r, chapters) for r in here) if x})
            l.update(set(lands))
            h.update([home] if home else [])
        if lost or not 4 <= len(s['stops']) <= 8:
            bad = True
            print(s['title'], f'{len(s["stops"])} stops', 'no record: ' + ', '.join(lost) if lost else '', sep='\t')
        else:
            print(s.get('taken', '-'), s['title'], home or 'no one group', f'{full} of {len(here)} full', sep='\t')
    # The slice's story is chosen from the start.
    first = [recs[i] for i in re.findall(r'(?m)^:: place (\S+)', text('content/en/story/three-things-from-aceh.md')) if i in recs]
    a, l, h = seen[True]
    a.update({x for x in (age(r, chapters) for r in first) if x})
    l.update({x for x in (land(r, recs) for r in first) if x})
    h.update(['area/sumatra'])
    taken = sorted(s['taken'] for s in listed if s.get('taken') is not None)
    faults = [] if len(listed) == 30 else [f'{len(listed)} candidates, and 30 are asked']
    if taken != list(range(1, 20)):
        faults.append(f'{len(taken)} are taken, and the numbers 1 to 19 are asked')
    every = [x['id'] for x in load('schema/areas.json')['areas']]
    for chosen, name, most in ((False, 'the candidates', 10), (True, "the chosen and the slice's story", 6)):
        a, l, h = seen[chosen]
        faults += [f'{name}: no stop in voyage {c["n"]}' for c in chapters if not a[c['id']]]
        faults += [f'{name}: {k} is touched {l[k]} times, and 2 are asked' for k in every if l[k] < 2]
        faults += [f'{name}: {n} lie in {k}, and {most} is the most' for k, n in h.items() if n > most]
        print(f'{name}: voyages', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: groups touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: lie in', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(h.items())))
    print(*faults, sep='\n') if faults else None
    return bad or faults


FOUND, READER = 'docs/work-orders/accounts-found.md', 'docs/work-orders/proof/N-09b-reader.md'
HEAD = '| Page | Label | Needed or wished |'
CLOSED = re.compile(r'whc\.unesco\.org|[/.]un\.org|undocs\.org|persee\.fr|hal\.science|escholarship\.org|mofa\.go\.jp')


def same(label):
    """The two academic labels are one account."""
    return 'Academic' if label.startswith('Academic ') else label


def cells(line):
    return [c.strip() for c in line.strip()[1:-1].split('|')]


def framed_pages():
    """page -> its order and its accounts: the labels of each (one account may offer several), needed or not, in hand or not."""
    out = {}
    for path in sorted(glob.glob('docs/work-orders/N-*.md')):
        inside = False
        with open(path, encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line.startswith(HEAD + ' The document | On '):
                    inside = True
                elif not line.startswith('|'):
                    inside = False
                elif inside and not line.startswith('|---'):
                    page, label, need, _, where = cells(line)
                    p = out.setdefault(page.strip('`'), {'order': re.match(r'N-\d\d[a-z]?', os.path.basename(path))[0], 'accounts': []})
                    p['accounts'].append(({same(x) for x in re.findall(r'`([^`]+)`', label)} or {label}, need == 'needed',
                                          where.startswith(('harvest', 'opened', 'in the museum'))))
    return out


def state(p, extra):
    """The needed accounts that are not in hand, and: full, one gap, or waits ("A framed page", step 4)."""
    hand = [a for a in p['accounts'] if a[2] or a[0] & extra]
    gaps = [a[0] for a in p['accounts'] if a[1] and a not in hand]
    return gaps, 'waits' if len(gaps) > 1 or len(hand) < 2 else 'one gap' if gaps else 'full'


def found_tables():
    """The rows of the two tables of accounts-found.md, by their head."""
    out, now = {9: [], 5: []}, None
    if os.path.exists(FOUND):
        with open(FOUND, encoding='utf-8') as f:
            for line in f:
                if line.startswith(HEAD):
                    now = len(cells(line))
                elif not line.startswith('|'):
                    now = None
                elif now in out and not line.startswith('|---'):
                    out[now].append(cells(line))
    return out[9], out[5]


def c_sources(args):
    found, lost = found_tables()
    bad = []
    if args[:1] == ['fifth']:
        read = {r[0]: r for r in rows(READER)} if os.path.exists(READER) else {}
        for n in range(1, len(found) + 1, 5):
            row, answer = found[n - 1], read.get(str(n))
            print(n, row[0], row[1], row[4] if len(row) > 4 else '', answer[-1] if answer else 'not read', sep='\t')
            if not answer or not answer[-1]:
                bad.append(f'row {n} has no answer of the reader')
        if not found:
            bad.append(f'{FOUND} has no row')
        print(*bad or ['no fault'], sep='\n')
        return bad
    pages = framed_pages()
    extra, asked_for = collections.defaultdict(set), collections.defaultdict(set)
    for kind, n, tab in (('found', 9, found), ('not found', 5, lost)):
        for i, r in enumerate(tab, 1):
            page, label = r[0].strip('`'), same(r[1].strip('`')) if len(r) > 1 else ''
            if len(r) != n or not all(r):
                bad.append(f'{kind}, row {i}: {len(r)} cells, or an empty one; {n} are asked')
            elif page not in pages or not any(label in a[0] for a in pages[page]['accounts']):
                bad.append(f'{kind}, row {i}: no such page or label in the orders')
            elif not re.fullmatch(r'\d{4}-\d\d-\d\d', r[-1]) or r[2] not in ('needed', 'wished'):
                bad.append(f'{kind}, row {i}: the day, or needed or wished')
            elif n == 9 and CLOSED.search(r[4]):
                bad.append(f'{kind}, row {i}: its address is on a closed host')
            else:
                asked_for[page].add(label)
                if n == 9:
                    extra[page].add(label)
    count, todo = {'before': collections.Counter(), 'after': collections.Counter()}, 0
    for page, p in pages.items():
        gaps, was = state(p, set())
        left, now = state(p, extra[page])
        count['before'][was] += 1
        count['after'][now] += 1
        todo += len(gaps)
        if left or now == 'waits':
            print(p['order'], page, now, '; '.join(' or '.join(sorted(x)) for x in left) or 'only one account in hand', sep='\t')
        bad += [f'{page}: no row for {" or ".join(sorted(x))}' for x in gaps if not x & asked_for[page]]
        if was == 'waits' and not gaps and not asked_for[page]:
            bad.append(f'{page}: no row for a second account')
    if not os.path.exists(FOUND):
        bad = [f'{FOUND} is not there yet: N-09b writes it']
    print(*bad or ['no fault'], sep='\n')
    for when, c in count.items():
        print(f'{when}: {len(pages)} pages; {c["full"]} have every needed account in hand; {c["one gap"]} go on with one gap; {c["waits"]} would wait')
    print(f'{todo} needed accounts to look for; {len(found)} rows found, {len(lost)} not found')
    return bad


def goes_in(args):
    """The arguments without the texts of pages that wait: a text that is not there, and whose id has a row in QUESTIONS.md."""
    left = []
    for a in args:
        m = re.fullmatch(r'content/[a-z]{2}/([a-z-]+/[^/]+)\.md', a)
        if m and not os.path.exists(a):
            with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
                waits = re.search(r'(?<![\w/-])' + re.escape(m[1]) + r'(?![\w-])', f.read())
            if waits:
                print(f'waits, with a row in QUESTIONS.md: {m[1]}')
                continue
        left.append(a)
    if any(a.endswith('.md') and a.startswith('content/') for a in args) and not any(a.startswith('content/') for a in left):
        print('every page of this order waits')
        sys.exit(0)
    return left


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    try:
        failed = COMMANDS[sys.argv[1]](goes_in(sys.argv[2:]))
    except FileNotFoundError as e:
        sys.exit(f'the file {e.filename} is not there')
    except json.JSONDecodeError as e:
        sys.exit(f'a file is no JSON: {e}')
    except KeyError as e:
        sys.exit(f'a list lacks the key {e}: see its shape in the order that writes it')
    except IndexError:
        sys.exit(f'the command "{sys.argv[1]}" needs one more word: run proof.py without words to see its form')
    sys.exit(1 if failed else 0)
