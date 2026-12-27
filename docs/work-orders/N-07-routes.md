# N-07 · Sea routes and roads

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-02; E-12 |
| May run beside | N-03 to N-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 9 routes by hand (the list of “Steps”); the engine's contract names three of them, and says that the harvest holds no data of routes for these islands |
| Second reader | no |

## Goal

A visitor can follow a route stop by stop: the spice harbour, the strait, the port of the pilgrims. Each stop has a source that names it on this route.

## Read

- The engine's `contracts/routes.md`, sections 3.4 (stops), 6 (a route by hand) and 9 (settings). Its line 161 speaks of “nine voyages” of Indonesia; there are eleven, and what it says of them holds.
- `docs/engineering/03-information-architecture.md`, section 2.13; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `data/route/` by the import; `site/addresses.lock`; `site/promises.json`: the line `"route": "/route/"` in `families`.
- Not to be touched: places, and `schema/voyages.json`: the harbours of an age belong to N-10 to N-19a. A stop without a record stays a named point.

## Steps

1. Branch `wo/N-07-routes` from `main`. Write `ingest/routes.json` with the defaults of `contracts/routes.md`, section 9, and the list `ingest/selected/routes.json`.
2. Write these nine, each with three stops or more, each stop with the source that names it on this route, in the source's order:

   | `id` | `kind` | The route, and where its stops are read first |
   |---|---|---|
   | `route/spice-trade-of-the-islands` | `sea-route` | Banda, Ambon, Ternate and Makassar to Malacca: Barbosa `dli.ministry.00952`, Pigafetta `firstvoyageround00piga`; the study of spice traces in Maluku, `articles/brin/kapata-11827-9197.pdf` (held) |
   | `route/pilgrim-sea-route-from-the-islands` | `pilgrim-route` | the harbours of the islands to Jeddah: Snouck Hurgronje `mohammedanismlec00hurg` and the Koloniaal Verslag of 1900 and 1909 (their tables of pilgrims by harbour) |
   | `route/sailing-with-the-monsoon` | `sea-route` | Makassar to the north coast of Australia for trepang: `articles/brin/jmb-10389-8045.pdf` (held) |
   | `route/yijing-to-srivijaya` | `sea-route` | Canton to Srivijaya, Malayu and Kedah: Takakusu, `arecordbuddhist00takagoog` |
   | `route/the-indies-run-of-the-company` | `sea-route` | Texel, the Cape and Batavia: the voyages of `datasets/zenodo/ships-before-steam/` (held, `voyage_durations.csv` and `passages.csv`) |
   | `route/ibn-battuta-to-pasai` | `sea-route` | Bengal, Samudra and China: `texts/wikisource/` in French (held), and the Arabic print `voyagestextearab04ibnb` |
   | `route/great-post-road` | `road` | Anyer to Panarukan, Q4201104: Veth `javageographisc00vethgoog` |
   | `route/deli-railway` | `railway` | Medan to Belawan, Q14538294, and its article; the stations in their order |
   | `route/forrest-to-new-guinea` | `sea-route` | Balambangan to Dore Bay, 1774 to 1776: Forrest, `voyagetonewguine00forr` |

3. A path below `articles/`, `datasets/` or `texts/` stands in `$MUSEUM_RAW`. The others are books that are not in the harvest: “A book that is queued” of this folder's README says how their pages are read. A route that cannot be written so waits: name it in the pull request.
4. A line on the map is drawn only where a source has the line. Else the stops are points, and the page gives kilometres “in a straight line”.
5. **Each route carries `tie`,** the sentence that binds it to these islands, with its source in `x.s.tie`, for example “The ships loaded nutmeg at Banda.” A stop alone does not bind it: without `tie`, an area, an age or an edge to a place the route gets no page, and no check says so. One sentence `desc` for each; the account belongs to the order of the group in which its first stop of these islands lies. `in_period` names every voyage in which a source has the route in use.
6. Add the steps to `ingest/order.json`: the importer `routes` and the list `routes`, both of the stage `routes`. The engine fixes the order of the stages: base, places, im, wikidata, objects, media, routes, library. So put them behind the last step of an earlier stage that is there, and before `library`. When the step `media` comes later, it goes in front of `routes`. Import, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name and no distance comes from al-Thurayya.
- What a route carried is named with its source: spices, books, cloth, pilgrims, enslaved people. “Enslaved” is said where the source says it.
- No route of a war fleet of 1621, 1873 or 1942 is made here: those belong to the framed pages.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give the stops of one route in another order: write both, and ask which one the page follows;

## Done when

| Command | Result |
|---|---|
| `wc -l data/route/*.jsonl` | at least 5 and at most 9 records by hand |
| `for r in spice-trade-of-the-islands pilgrim-sea-route-from-the-islands sailing-with-the-monsoon yijing-to-srivijaya the-indies-run-of-the-company ibn-battuta-to-pasai great-post-road deli-railway forrest-to-new-guinea; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only the routes that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each route has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the routes: stops, stops with a record, sources; the routes that wait and the book that each needs.
