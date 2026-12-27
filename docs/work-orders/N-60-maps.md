# N-60 · Maps of land and water

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-02; E-09 |
| May run beside | every order of groups A and B after N-02; it changes no record |
| Model | Sonnet |
| Size | frame `[94.5,-11.5,141.5,6.5]` of `museum.json`, zooms 4 to 12; the number of tiles comes from the plan of the builder. Measured on 27 December 2026: Copernicus 541 files, ESA WorldCover 74, Natural Earth 9, geoBoundaries 3; no line for OpenStreetMap |
| Second reader | no |

## Goal

Every place page shows where it lies on land and by water, and the map shows the islands, the seas and the straits with the museum's places. No line is drawn where states or people disagree.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word; section 9 has the settings.
- `docs/engineering/03-information-architecture.md`, section 2.31; `docs/engineering/04-design-system.md`, the chart and the map; `docs/engineering/decisions.md`, D9; `docs/engineering/01-concept.md`, section 5.
- The engine's `docs/runbook.md`: the tile budget, and “R2 writes are shared”.

## Inputs

- `$MUSEUM_RAW`: `places/natural-earth/`, `places/admin-divisions/geoBoundaries-IDN-ADM1-all.zip` (34 provinces of 2017) and `-ADM2-all.zip`, the Copernicus and WorldCover tiles. The extract of OpenStreetMap has no line: ask for it, and build without that layer until it comes.
- The slice's drawings: `site/theme/chart.ts` draws the seven groups from Natural Earth; `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Bali","place":"place/<the record of the province>"}`.
- **Files that this order writes:** the other keys of `ingest/maps.json`; `schema/geo/water.json`; `derived/tiles/tiles.json`; the seven still maps in `site/static/`; the archives in `derived/tiles/` (not in git).

## Steps

1. Branch `wo/N-60-maps` from `main`. Count the harvest for the map's sources.
2. Add to `ingest/maps.json`, which N-02 began with `frame`, `zooms` and `units`, the keys of `contracts/maps.md`, section 9: `detail_tiles` 6000; `osm` the extract, when it is there; `pairs`, one row for each of the 34 shapes with the record that N-02 made of that province; `overlays` empty; `notes`: the sentence of step 4; `no_points` empty.
3. The outline of the provinces, `schema/geo/units-1.json`, is there: N-02 wrote it. The waters, `schema/geo/water.json`, are made here by `uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"`. Where they come from OpenStreetMap, the file is ODbL and stands alone.
4. **Lines.** The map draws no boundary at first: coasts, rivers, lakes and names alone. A visitor may turn on “provinces, 2017”, with its source and its year, and the sentence that there are 38 provinces today. **No line on the sea and none in Papua, Timor or Borneo between states is drawn** until question 1 of the README is answered. With Papua in view the note stands beside the map as text: “How this land became part of Indonesia is told on its own page, with the account of each side and the documents of the United Nations.” It becomes a link when `topic/papua-since-1962` is read (N-51). On a map with East Timor the frame's own words stand: “the years of Indonesian rule, 1975 to 1999”.
5. Names on the map come from the records, in Latin letters. Seas and straits have their names in the first size. Neighbours have their plain names. A point under a frame has a name and no picture.
6. **One known pair for each group.** Before a tile is built, prove that no source has its columns exchanged:

   | Group | The pair |
   |---|---|
   | Sumatra | Medan Q5972 north of Palembang Q8131 |
   | Java and Madura | Surabaya Q11462 east of Semarang Q11025 |
   | Kalimantan | Tarakan Q14501 north of Banjarmasin Q14182 |
   | Sulawesi | Manado Q15847 north of Makassar Q14634 |
   | Bali and Nusa Tenggara | Kupang Q14155 east of Denpasar Q11506 |
   | Maluku | Ternate Q19151 north of Ambon Q18970 |
   | Papua | Jayapura Q27860 north of Merauke Q388245 |
7. Build in three steps, and read the output of each before the next: `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` names the files that may be used and the credits; `uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out derived/tiles`; `node .engine/tools/maps/tile-list.mjs --from derived/tiles --out derived/tiles/tiles.json`. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the Class A operations of an upload. The contract estimates 19,700 tiles in each of two archives, about 105 and 191 million bytes, and 14 operations to upload both. **Tiles are never uploaded as single files:** that would cost about 39,000 operations for each bucket. Each still map has at most 40,000 bytes.
8. Set the whole credit line on every map, from the layers that were drawn.
9. Look at `/map/`, a place, a route and an island group at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/N-60-looks.md` (page, width, theme, scripts, the note is seen where Papua is in view, and last what was found).

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No military place, no camp and no place of an attack gets a point.
- No arrow, no route of a war fleet, no area of a “sphere of influence”, also not for Majapahit or Srivijaya.
- Old maps are objects, not layers: `overlays` stays empty until a map has a free licence and the ground work has cleared it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw a coast differently by more than a kilometre;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py lies N-60` | seven pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 34 |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more: the words of `contracts/maps.md`, section 3.2, for the layers that were drawn |
| `grep -c "How this land became part of Indonesia" dist/map/index.html dist/island/papua/index.html` | 1 or more in each |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-60-looks.md 48` | 0 open |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles, bytes and operations; the layers that wait for the harvest.
