# N-60 · Maps of land and water

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-02; N-07; E-09; E-15 |
| May run beside | every order of groups A and B after N-07; it changes `geop` of a few records of the slice and no other; it shares `ingest/maps.json` with N-02, and `site/strings/en.json`, `site/check-pages.json` and `site/promises.json` (“Files that several orders write”) |
| Model | Sonnet; Opus for the page |
| Size | the frame `[94.5,-11.5,141.5,6.5]` of `museum.json` with an edge of 2° and 1.5°, zooms 4 to 12: 11,778 tiles of the zooms 4 to 10 in each of two archives, and at most 6,000 of the zooms 11 and 12; about 105 and 191 million bytes. Counted on 27 December 2026: Copernicus 541 files, ESA WorldCover 74, Natural Earth 9, geoBoundaries 3, OpenStreetMap 1 extract of 2,367,359,975 bytes |
| Second reader | yes: a fresh reader looks at the moving map at four places, and uses it by keyboard alone, with a screen reader, with two fingers, without scripts and without the archives |

## Goal

A visitor moves over the islands and the seas between them, finds a place, sees what lies beside it and walks into its page. Whoever has no script, no mouse or a bad line has the same places in the lists and on the still map. No line of a state is drawn.

## Read

- The engine's `contracts/maps.md`, whole: section 2.5 the extract, 3.2 the credits, 4.1 the colours, 5 the borders, **6a the moving map, 6b the way of the archives,** 9 the settings. Where this order and the contract differ, the contract holds.
- The engine's `docs/work-orders/E-15-the-moving-map.md`, its last part: what a museum writes.
- `docs/engineering/03-information-architecture.md`, section 2.31; `docs/engineering/04-design-system.md`, sections 3 and 12 (section 12 has the colours of the land); `docs/engineering/decisions.md`, D9; `docs/engineering/01-concept.md`, section 5.
- The engine's `docs/runbook.md`: steps 4 and 5, and “R2 writes are shared”.

## Inputs

- `$MUSEUM_RAW`: `places/natural-earth/`, `places/admin-divisions/geoBoundaries-IDN-ADM1-all.zip` (34 provinces of 2017, ODbL, made from OpenStreetMap), the Copernicus and WorldCover tiles.
- **The extract of OpenStreetMap:** `/Volumes/LaCie/country-museums/osm/extracts/indonesia.osm.pbf`; its line has `source` “openstreetmap” and `source_id` “planet-261221/indonesia”. Nobody fetches an extract or a planet file.
- **The colours:** `site/map-styles.json`. It is on `main`, and no value is changed.
- **The slice's drawing stays as the still map.** `mapPage` in `site/theme/finding.ts` draws the seven groups with `chart()` of `site/theme/chart.ts` from `site/chart/land.json`, and prints the lists. So no `build-locator.py` is run and no `site/static/map-indonesia.svg` is made. `map.known` of `museum.json` holds the two pairs that the check `positions` reads: it stays.
- **Example:** the settings of the contract, section 9; a pair: `{"shape":"Bali","place":"place/<the record of the province>"}`; a point: `[5.5577,95.3222,"place/banda-aceh","Banda Aceh","sumatra",1,10,null,null]`.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json`, this path and no other; `schema/geo/water.json`; `site/theme/finding.ts` (`mapPage`); `site/theme/pages.ts` (`islandGroupPages`: the sentence on Papua); `site/theme/about.ts` (the licence page); and `site/theme/map-cut.ts` (new: the function that cuts the points into files); `site/scripts/map-address.js` (new); the four properties of `.map-part` in `site/styles/`; the strings `map.…` and `ta.map.…` in `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `ingest/reports/private-lists.json`. The archives are not in git.

## Steps

1. Branch `wo/N-60-maps` from `main`. Count the harvest for the map's sources. Look that E-09 and E-15 are in the pinned engine: `ls .engine/tools/maps/build-basemap.py .engine/site/kit/atlas.ts .engine/tools/maps/release-tiles.mjs`. If one is missing, stop: this order waits for the pin.
2. **Copy the extract to the Mac's own disk, and check its hash there:**

   ```sh
   mkdir -p /Volumes/country-build/work/maps/osm /Volumes/country-build/work/maps/indonesia/tiles
   cp /Volumes/LaCie/country-museums/osm/extracts/indonesia.osm.pbf /Volumes/country-build/work/maps/osm/
   cd /Volumes/country-build/work/maps/osm && grep ' indonesia.osm.pbf$' /Volumes/LaCie/country-museums/osm/extracts/SHA256SUMS | shasum -a 256 -c -
   ```

   Right result: `indonesia.osm.pbf: OK`. The copy is deleted when the archives are accepted.
3. **The settings,** `ingest/maps.json`, which N-02 began with `frame`, `zooms` and `units`. Take `frame` out: then the default holds, the frame of `museum.json` with an edge on which the land fades. Keep `zooms` and `units`. Add:
   - `detail_tiles` 6000;
   - `osm`: `{"path":"/Volumes/country-build/work/maps/osm/indonesia.osm.pbf","sha256":"<the hash of the manifest line>","planet":"2026-12-21"}`;
   - `pairs`: one row for each of the 34 shapes, with the record that N-02 made of that province;
   - `overlays`: `[]`. **No line of a province, a regency or a state can be turned on.** The shapes of the country and of the provinces come from OpenStreetMap, and the contract, section 5, forbids to draw those; they serve one purpose, the test whether a point lies in a unit. Section 2.31 of the architecture lets a visitor turn boundaries on; that stays unbuilt until question 1 of the README is answered and a row of the frames allows a layer from another source;
   - `notes`, three sentences in this order: “This map draws no border.”; “How this land became part of Indonesia is told on its own page, with the account of each side and the documents of the United Nations.”; “On this map East Timor stands with its name of today; the years of Indonesian rule, 1975 to 1999, are told on their own page.” The third one is written only when that page is read (N-51); until then there are two;
   - `no_points`: `[]`. An event is never a point, so no place of an attack or a camp becomes one by it; a place whose page is under a frame may be a point with its name and has no picture (section 2.31).

4. **One known pair for each group.** Before a tile is built, prove that no source has its columns exchanged. The country lies on both sides of the equator, so the names of tiles with N and with S are both there:

   | Group | The pair |
   |---|---|
   | Sumatra | Medan Q5972 north of Palembang Q8131 |
   | Java and Madura | Surabaya Q11462 east of Semarang Q11025 |
   | Kalimantan | Tarakan Q14501 north of Banjarmasin Q14182 |
   | Sulawesi | Manado Q15847 north of Makassar Q14634 |
   | Bali and Nusa Tenggara | Kupang Q14155 east of Denpasar Q11506 |
   | Maluku | Ternate Q19151 north of Ambon Q18970 |
   | Papua | Jayapura Q27860 north of Merauke Q388245 |

5. **The commands, one after the other,** each read to its end before the next:

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out /Volumes/country-build/work/maps/indonesia/tiles
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from /Volumes/country-build/work/maps/indonesia/tiles --out derived/tiles/tiles.json
   ```

   Right result: the first names the files that may be used, with nothing held; the second writes `light-<yyyymmdd>.pmtiles` and `dark-<yyyymmdd>.pmtiles`; the third writes `schema/geo/water.json`, which is ODbL and stands alone; the fourth writes the list with the whole credit line. `$MUSEUM_WORK/report.json` has the tiles and bytes by zoom and the Class A operations. The contract estimates 14 operations to upload both. **Tiles are never uploaded as single files:** that would cost about 39,000 operations for each bucket.
6. **The page.** `mapPage` calls `mapPart(ctx, …)` of the engine's `site/kit/atlas.ts` with these options:

   | Option | Value |
   |---|---|
   | `still` | the drawing of all seven groups by `chart()`, with its text for people who do not see it |
   | `lists` | what `mapPage` prints today: the seven sections, each with its own still drawing, its numbered places and those without a sure position, and “Seas and straits” |
   | `groups` | the seven rows of `schema/areas.json`, in their order: `id` is the slug, `label` the label |
   | `cut` | the function of `site/theme/map-cut.ts` |
   | `address` | `map-address.js` |

   `part` goes into `<main>`, `scripts` to the end of `<body>`, `styles` into the head. The museum writes no index and no file of points itself: the kit writes `/map/index.json` and the files.

   **The sentence on Papua** stands once on `/map/`. `notes` of `ingest/maps.json` are plain texts, and the kit prints them without a link. So the paragraph with `t('ta.map.papua')` at the end of `mapPage` goes when the notes print the same sentence. From the day on which `topic/papua-since-1962` has a page (N-51), `mapPage` prints the way to it itself, as a line of its own below the part of the map: a link whose words are the title of that page. The note stays as it is.
7. **The sentence on Papua, on the page of its island group.** `islandGroupPages` in `site/theme/pages.ts` prints `<p class="note">${t('ta.map.papua')}</p>` under the still drawing when `group` is `papua`, and on no other group. When `topic/papua-since-1962` has a page, the sentence is a link to it. Should an overlay ever be allowed here: `frame` has one exact form, and the tools stop at any other: `05-editorial-frames.md, section 2`, and behind it, when one row is meant, a comma and the first cell of that row, letter for letter.

7a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `papua` | “Papua since 1962” | 102 |
     | `east-timor` | “East Timor, 1975 to 2002” | 1 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   Counted on 27 December 2026: 747 scans pass the rule of the maker; 103 of them wait for a land and none for its date. A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

8. **The licences of the map's own programs.** The moving map carries Leaflet, PMTiles and fflate, and the engine puts their licences into the site at `/assets/vendor/licences.txt` (E-15, step 9). The page `/about/licences/` links to that file: in `site/theme/about.ts`, `page('licences', …)`, after the list of the classes, one line with the string `ta.about.licences.map`, new in `site/strings/en.json`: “The programs of the moving map and their licences”.
9. **The cut,** `site/theme/map-cut.ts`, a pure function with its test. For a record of the class `place` or `monument` with an area: `group` is the slug of its area; `step` is 1 for importance 1, 2 for importance 2 and 3, 3 for the rest; `rank`, where the higher number gets its name and its larger point first, is 80 for importance 1, 60 for 2, 40 for 3 and 20 for the rest, plus 5 for a monument; `file` is `<group>` for the step 2 and `<group>-<class>` for the step 3. A record without an area gives `null`: it stands in the lists. No file may be above 100,000 bytes, about 1,000 places: the kit stops and names the file. Then the class `place` of that group is cut once more, by the kind, `<group>-place-<kind>`. Java and Madura, Sumatra and Sulawesi will need it.
10. **Only a sure position is a point.** The kit takes the records with `geop` `exact` and without the flags `rough-position`, `doubtful-position` and `snapped`. The moving map draws no open ring and no other sign for a rough position: such a place stands in the lists, with the words that the slice has for it. Islands and provinces have `centroid`: they stand in the lists too. A town or a building of `ingest/selected/first.json` without `geop` gets `"geop":"exact"` in its row, and the import runs again.
11. **The address.** The view is `#<zoom>/<lat>/<lon>`. The slice links to `/map/#sumatra`: `site/scripts/map-address.js` reads that form, `readAddress(hash, index)` gives `{ group: 'sumatra' }` for a group of the index and `null` for anything else. No address of the map has a `?`.
12. **Words and look.** The strings `map.label`, `map.none`, `map.off`, `map.credit` and the others of the contract, section 6a, in the voice of this museum; the string `ta.map.sources` names the four sources of the land, and the address of the planet file is copied from `source_url` of the manifest line. In the sheet of the museum the four properties of `.map-part`: `--map-text`, `--map-face`, `--map-size` (12 px or more), `--map-room`. The controls are at least 44 px.
13. **What the site promises.** In `site/promises.json`: `"atlas": false` becomes `"atlas": { "page": "/map/", "index": "/map/index.json" }`; the last sentence of `about`, “The museum has no moving map yet, so it promises no atlas.”, goes. `search` names `/search/index.json` alone today; if `/search/map.json` stands there on the day, take it out. The family `map` is in `site/check-pages.json` already; add the entry of the filled part to `scripted`, as the engine's `fixture/site/check-pages.json` has it: `"fills": "map"`, `"service": "map"`, a page with a view, for example `/map/#8/5.5577/95.3222`.
14. Look at `/map/`, a place, a route and an island group at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/N-60-looks.md`: page, width, theme, scripts, the note is seen where Papua is in view, and last what was found.
15. **The second reader** opens the built site with the archives beside it, and writes `docs/work-orders/proof/N-60-reader.md`, 30 rows: place or way, zoom, theme, what is seen, and last “right” or the fault.
   - 24 rows: four places at the zooms 6, 9 and 12 in both themes. A great river: the Musi at Palembang. A mountain: Merapi, north of Yogyakarta. A town: Makassar. A place where a line is disputed or painful: Jayapura, beside the border with Papua New Guinea. Right is: no line of a border, no name in the picture, no seam between two tiles, no place of the lists in the sea.
   - 6 rows: the page by keyboard alone; with a screen reader; with two fingers on a phone or its simulator; without scripts; without the archives, when the still map stays and the page says `map.off`; and the three notes and the whole credit line on a narrow screen.

16. Repair, build, and run `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/indonesia/tiles`: it compares the files with the list and prints the commands for the founder. **It uploads nothing, and neither do you.** Copy its output into the pull request.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- The picture of the land has no border, no road, no point and no name. Names come from the records, with those of seas and straits first; neighbours have their plain names.
- No military place, no camp and no place of an attack gets a point.
- No arrow, no route of a war fleet, no area of a “sphere of influence”, also not for Majapahit or Srivijaya.
- A point under a frame has a name and no picture.
- The page has at most 75,000 bytes of scripts, compressed. Nothing is asked of another host.
- Old maps are objects, not layers.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw a coast differently by more than a kilometre;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;
- an input is held or missing by the word of `inputs.ts`;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py lies N-60` | seven pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 2 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;d=json.load(open('ingest/maps.json'));print(len(d['pairs']),len(d['overlays']),d['notes'][0])"` | `34 0 This map draws no border.` |
| `python3 -I -c "import json;a=json.load(open('derived/tiles/tiles.json'));print([x['name'][:5] for x in a['archives']],bool(a['credit']))"` | `['dark-', 'light'] True` |
| `node .engine/bin/museum.ts check:built map weight fills`, after the build | passes: the still map, the first note, the whole credit, no file of points above 100,000 bytes, at most 75,000 bytes of scripts |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: the list of the archives is in the commit, because `atlas` promises it |
| `grep -c "How this land became part of Indonesia" dist/map/index.html dist/island/papua/index.html` | 1 or more in each |
| `grep -o "How this land became part of Indonesia" dist/map/index.html` piped to `wc -l` | 1: the sentence is not printed twice |
| `grep -c 'href="/assets/vendor/licences.txt"' dist/about/licences/index.html`, and `ls dist/assets/vendor/licences.txt` | 1, and the file is there |
| `grep -c '/map/?' -r dist --include=index.html` piped to `grep -v ':0$'` | prints nothing: no address of the map has a `?` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-60-looks.md 48`, and the same for `N-60-reader.md 30` | 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles, bytes and operations; the bytes of the largest file of points; how many places are no point, by reason, as numbers. **For the founder:** the output of `release-tiles.mjs`; the founder attaches the two archives to the release `media-packs`, and then starts the workflow Media (the engine's `docs/runbook.md`, steps 4 and 5; `contracts/maps.md`, section 6b). A file on a public release is public at once.
