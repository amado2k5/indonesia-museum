# N-62 · The passage service and its limits

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it writes no file that they share but `docs/work-orders/STATE.md` |
| Model | Haiku |
| Size | the number of records after N-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000). `min_nodes` 19 in `museum.json` is the floor of the slice, whose plan has 24 nodes; N-71 sets the floors |
| Second reader | no |

## Goal

The ties of the museum fit into the graph database with room to spare, and “A passage between two” finds a way between the things that a visitor picks.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.30.
- `schema/graph.json`, `floors` in `museum.json`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`. The slice's own plan: run it on `main` first, and note the number.
- **Example** of a row of the table of step 4: `| place/banda-aceh | object/rijksmuseum-kog-mp-1-4359 | Banda Aceh, state of Aceh, Taj ul-Alam, the coin | 3 | true, each step has a source |`.
- Record classes: none is changed. Not to be touched: the database. This order writes no node.

## Steps

1. Branch `wo/N-62-graph` from `main`. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`. Write down nodes, relations and the largest classes.
2. If a number is above 85%: leave out of the projection first the villages without a relation of their own beyond `in_area`, then the works without a page, through `schema/graph.json`. Plan again.
3. Write the planned numbers into `docs/work-orders/STATE.md` as the proposal for `floors.min_nodes`: 80% of the planned nodes, rounded down to a thousand, and never below the number that `museum.json` has. `museum.json` is not changed here: N-71 sets the floors.
4. Choose twelve pairs that a visitor would think far apart, of different voyages and groups, with a path of three to six steps. No pair has a page under a frame at an end, and no step leads through one. Read each path aloud: every step is a true sentence with a source. One row for each pair in `docs/work-orders/proof/N-62-pairs.md`: the two ids, the path as `/passage/` prints it, its steps, and last “true, each step has a source”. The page `/passage/` prints no chosen pairs: the table is a proof, and nothing goes to the site.
5. Check, build, look at `/passage/` with and without scripts, and at “Find a passage from here” on a record: a quiet page does not have it.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.
- A relation that a frame governs (who conquered, who belongs to whom) is not a step of a chosen pair.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after both cuts of step 2;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep N-62 docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal for `floors.min_nodes` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-62-pairs.md 12` | 12 rows, 0 open; each path was read from the built site |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: nodes and relations by class.
