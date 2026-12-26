# Indonesia ground work: open data, maps, land and modern Indonesia

Helper report, 26 December 2026 (data-and-maps helper of indonesia.islam.museum). Template: Syria's
`syria-data-maps-report.md`. Folder: `/Volumes/LaCie/indonesia-museum-raw` (`MUSEUM_RAW` set to it for every run).
Nothing was committed, pushed or deployed. No OCR was started. Syria's, Iraq's, Turkey's, Morocco's and Egypt's folders
were only read: their manifests, to copy files after checking size and SHA-256.

The figures below were read from the manifests at about 14:05 UTC. Jobs still running are listed in section 9.

## 1. Totals per manifest

| Manifest | Files | Size | Copied from a neighbour | Licence classes |
|---|---|---|---|---|
| `hdx` | 84 (19 datasets) | 1,300 MB | 0 | cc-by 72 (CC BY-IGO included), odbl 6, cc-by-sa 4, cc0 2 |
| `files` | 82 | 189 MB | 10 (Iraq: Natural Earth, Unicode) | official 24, ofl 22, unicode 20, pd 9, cc-by 3, odbl 2, read-only 2 |
| `law` | 2 | 2.9 MB | 0 | official 1, read-only 1 |
| `un` | 2 (lists) | small | 0 | read-only 2 |
| `frus` | 762 (744 TOCs, 17 volumes, selection) | 126 MB | 744 TOCs (Syria) | cc0 |
| `land` | 122 so far | 142 MB | 3 (Iraq: GHCN station list, inventory, readme) | us-gov 119, pd 2, cc-by 1 |
| `land-big` | 416 of 492 (running) | 8.1 GB so far | 0 | copernicus; ESA WorldCover (CC BY 4.0) comes next |
| `pcl` | 776 of 777 | 3,405 MB | 0 | us-gov 766, pd 10 |
| `usgs` | running | | 0 | pd |
| `commons-maps` | queued | | | |

## 2. Gazetteer and coordinates

**Inputs fetched.**
- OCHA COD-AB Indonesia (`places/hdx/cod-ab-idn/`), CC BY-IGO. Source: BPS Statistics Indonesia, 2020 units.
  - Polygons for admin levels 0–4.
  - The admin points file holds 81,912 desa and kelurahan points (level 4), each with its BPS code.
  - The workbook holds 34 provinces, 522 regencies and cities, and 7,069 kecamatan.
- HOT OpenStreetMap populated places (ODbL): 196,070 features, of which 117,183 are named and usable. They carry the
  same BPS codes as adm1–3.
- Who's On First Indonesia (CC BY).
- ITOS capital cities. The HDX licence is "other-pd-nr" (public domain, no restrictions).
- Timor-Leste's COD-AB (CC BY-IGO), for East Timor up to 2002.
- geoBoundaries IDN:
  - ADM0 and ADM1: ODbL (OSM and Wambacher, 2017).
  - ADM2: CC BY 3.0 IGO (BPS, WFP and OCHA ROAP, 2020).
  - There is **no ADM3 on geoBoundaries** (the API answers "not found"). The kecamatan polygons come from COD-AB.
- Natural Earth 10 m layers: admin 0 and 1, populated places, rivers, coast, land, minor islands, reefs. Public domain.

**The join.**
- `scripts/gazetteer_join.py` has a new `"indonesia"` entry in `CFG`. The Iraq and Syria paths are unchanged.
- Admin units are keyed by BPS code. Wikidata's P131 chain is resolved top-down: provinces (class Q5098), then
  regencies and cities, then kecamatan. Indonesian unit words are stripped before matching: Provinsi, Kabupaten,
  Kota, Kecamatan, Desa, Kelurahan, Nagari, Gampong, and others.
- Each place's labels in Indonesian, English, Javanese, Sundanese, Malay, Minangkabau, Balinese, Banjar, Acehnese,
  Buginese, Madurese and Dutch, plus its aliases, are matched against two sources, in order:
  1. the COD-AB desa and kelurahan points (CC BY-IGO);
  2. HOT OSM (ODbL).
- Matching happens only inside the deepest resolved unit. A match must be unique, or all hits must lie within 2 km of
  each other. The point must fall inside the unit's COD-AB polygon (3 km tolerance). The polygons are streamed with
  ijson and simplified by 0.005°, because the files are 470 MB.
- Kabupaten X and Kota X share one normalised name. When both exist, the unit counts as ambiguous and the place falls
  back to its parent unit. The rule stays strict.
- Loader test (`logs/indonesia-loader-test.log`):
  - 81,912 desa points and 7,625 units loaded.
  - 117,061 of the 117,183 HOT places fall in a known unit.
  - The 7,625 polygons load in 33 s.
- **The join itself has not been run.** The lead's gazetteer waits on the Wikidata chain (pid 58975), which was at
  195,000 of 716,103 items at 14:00 UTC. The exact command is in section 9.

## 3. Maps and land

**PCL (Perry-Castañeda Library, UT Austin).** 776 maps from the new `scripts/pcl_indonesia_list.py`
(`indonesia-r3-files.json`). The index pages are kept in `maps/pcl/_index-pages/`.
- 747 U.S. Army Map Service (AMS) sheets from 13 series:
  - Java & Madura (211 sheets, 1942–) and the Java & Madura 1:100,000 series
  - Indonesia (1954–)
  - Sumatra, and Sumatra 1:750,000
  - Borneo, Borneo 1:250,000, Southeastern Borneo, and Southeastern Borneo 1:100,000
  - Celebes
  - New Guinea, and New Guinea 1:500,000
  - East Indies 1:1,000,000
- CIA country, relief and administrative maps (1983–2016).
- State Department city maps: Medan and Jakarta.
- AMS Djakarta 1954 and 1959, and DMA TPC and ONC portions: Aceh, Ceram and Ambon, Kalimantan.
- East Timor: CIA 2002–03, ONC N-13 (1989), JOG Baucau (1999), the AMS Timor strategic map of 1943, and Dili.
- Historical maps:
  - Batavia and Soerabaja, 1897 (van Bemmelen and Hoover)
  - Baedeker *Indien*, 1914: Garoet, Soerabaja, Tengger, and the overview map
  - Shepherd's *Historical Atlas*: medieval commerce of Asia, Portuguese dominions 1498–1580, European dominions since 1801
  - Asia 1892 (Britannica)
- Licences: AMS, DMA, CIA and the State Department are U.S. government works; the historical maps were published before
  1931. Many AMS sheets of the 1940s reproduce Dutch Topografische Dienst surveys; every line says so.
- Left out:
  - The 1943 sketch map of the Tan Toey prisoner-of-war camp (author unclear).
  - The 1944 Allied Geographical Section terrain study of the Tanimbar Islands (an Allied, largely Australian, body;
    licence unclear).
  - Three CIA 1972 thematic maps whose producer line was not on the page.
  - All maps PCL only links to on other sites.
  - One 404: `timor_leste_sm_2016.gif`.

**Copernicus DEM GLO-30.**
- 419 tiles touch Indonesia's outline (geoBoundaries ADM0 with a 0.05° buffer, inside [94.9, −11.1, 141.1, 6.1]). Each
  was confirmed by a HEAD request; sea tiles do not exist.
- About 8.1 GB were on disk at 14:00, and the run continues (section 9).
- New script: `scripts/indonesia_land_lists.py`.

**ESA WorldCover 2021.** 73 tiles of 3° (CC BY 4.0) and the grid. These come after the DEM in the same job.

**NOAA NCEI** (U.S. government works):
- GHCN-Daily for all **104 Indonesian stations (ID…)**, plus GHCNm v4.
- The NCEI hazard tables for Indonesia, as JSON:
  - 136 Holocene volcano locations (with GVP numbers)
  - 209 significant eruptions
  - 269 tsunami events
  - 427 significant earthquakes
- Queued: the 2,177 runups of the 2004 tsunami (NCEI event 2439, 11 pages).
- `www.ngdc.noaa.gov` asks for a 60 s crawl delay, which is now in `files.py`. `/hazel/` is allowed.

**USGS.**
- Catalogue CSVs from ComCat for the box, 1900 to 26 December 2026: M≥6 (1,524 events) and M≥5 (14,167 events).
- The products of eight events are being fetched: Sumatra–Andaman 2004, Nias–Simeulue 2005, Yogyakarta 2006 (Prambanan
  damaged), Pangandaran 2006, Padang 2009, Lombok 2018, Palu 2018 and Flores 2026. They were added to `usgs.py` as
  `EVENTS["indonesia"]`.

**Other land layers from HDX:**
- HydroATLAS basins, rivers and lakes (CC BY).
- BMKG's model of potential coastal inundation (CC BY).
- GHSL built-up surface and population (CC BY).
- WorldPop 2015–2030 at 1 km (16 GeoTIFFs, CC BY). The 100 m set (2.7 GB) was not taken: `hdx.py` now takes an optional
  file-name regex.
- Kontur population, latest edition only (CC BY).

**Smithsonian Global Volcanism Program: link-only.** volcano.si.edu's robots.txt disallows ClaudeBot by name (and says
ai-train=no). Following the brief, it was not harvested, including its webservices host. NOAA's tables stand in for it.

**Old maps.**
- **Library of Congress**: every API call got a Cloudflare challenge (403), which was not bypassed. Link-only.
- **Leiden (KITLV)**: browse and search run under `/search`, which robots.txt disallows. There is no OAI-PMH endpoint
  (404), and the library is moving its 560,000 objects into its catalogue during 2026. Link-only; revisit after the move.
- **David Rumsey**: CC BY-NC-SA, so listed, not downloaded.
- **Wikimedia Commons**: 14 map categories (old maps of Indonesia, Java, Sumatra, Borneo, Sulawesi, Maluku, Bali, Lombok,
  Timor, New Guinea, Jakarta and Aceh; maps of the Dutch East Indies; maps of the history of Indonesia) in
  `scripts/countries/indonesia-maps-commons.json`. They are queued behind every Commons job and run with commons.py's
  Indonesia screens (section 9).
- All of these are in `sources-raw/indonesia-data-link-only.json`.

**Axis order of each place file:**
- **lon/lat**: every GeoJSON (COD-AB, HOT, geoBoundaries, ESA grid), the Natural Earth and WOF shapefiles, and the
  GeoTIFF and GeoPackage rasters and layers (EPSG:4326). Kontur's GeoPackage uses its own CRS (H3 hexagons; not checked).
- **named fields**: the NCEI JSON (`latitude`, `longitude`), the USGS CSV (`latitude`, `longitude` columns) and the
  joined gazetteer (`lat`, `lon`).
- **lat then lon**: GHCN `ghcnd-stations.txt` (fixed width).
- Units are as each source states them: NCEI and USGS give depth in km and magnitudes with their type; elevations are in
  m. Dates are Gregorian (CE), and USGS times are UTC.

## 4. Research and modern data (HDX, World Bank)

- **World Bank** WDI, all indicators: Indonesia, and Timor-Leste for East Timor up to 2002 (CC BY 4.0).
- **UN agencies**: UNDP HDRO (human development); UNESCO UIS (education); UNHCR (forcibly displaced and stateless
  people, figures only); IDMC displacement updates. All CC BY-IGO.
- **U.S. Census Bureau** subnational population tables (CC BY).
- **Languages**: CLEAR Global's language use by admin 0, 1 and 2 (CC BY-SA).
- **Disasters**:
  - The UNDRR disaster inventory (CC BY).
  - The GLIDE event list (CC BY-IGO). It includes the 2004 tsunami under its GLIDE number.
- Left out:
  - The `hdx-other` sets: COD-PS, the other WorldPop sets, WDPA, EM-DAT, GAR15, IOM DTM, and UNOSAT's Kalimantan mining
    sets.
  - HOT buildings and roads (very large).
  - UCDP and ACLED: conflict-event lists that name armed actors, so left out under the hard block; ACLED is also
    `hdx-other`.
  - The Insecurity Insight news-brief sets (events about private people).
  - BPS: robots.txt gets a Cloudflare challenge (403). The WebAPI needs a registered account and a key, which would be
    the founder's account; it was not registered. **Link-only** (lead's note).

## 5. Modern Indonesia

**Copyright law (checked against the text).** Law No. 28 of 2014 on Copyright, from WIPO Lex ID064, in the Indonesian
original and the English translation (`modern/law/copyright/`). It entered into force on 16 October 2014.
- **Art. 42**: there is no copyright in:
  - (a) the results of open meetings of State institutions;
  - (b) laws and regulations;
  - (c) State speeches or speeches of government officials;
  - (d) court decisions;
  - (e) scriptures or religious symbols.
- **Art. 43(b)**: publication or reproduction by or on behalf of the government is not an infringement, unless stated
  to be protected.
- **Art. 58**:
  - Books, speeches, art, maps and batik: the author's life plus 70 years, from 1 January after the author's death.
  - Works of a legal entity: 50 years from first publication (58(3)).
- **Art. 59**: photographs, films, databases, translations and compilations: 50 years from publication. Applied art: 25
  years.
- **Art. 60**:
  - Traditional cultural expressions held by the State: indefinitely.
  - Anonymous works held by the State: 50 years.
- This answers the survey's open check: Articles 42, 43 and 58–60 were checked against WIPO Lex. Article 38 was not
  read here.

**Constitutional and founding texts** (`modern/law/constitutions/`, `modern/founding-texts/`).
- Each was taken from Indonesian Wikisource at a fixed revision, as raw wikitext plus the rendered page. The rendered
  page carries the transcluded, proofread pages of the amendments. The oldid is in each manifest line.
- Texts taken:
  - UUD 1945: the original of 18 August 1945 and its elucidation, and Amendments I–IV (1999–2002)
  - the RIS Constitution of 1949
  - the provisional constitution (UUDS) of 1950
  - the decree of 5 July 1959
  - the Proclamation of 17 August 1945
  - the Jakarta Charter of 22 June 1945
  - the speech of 1 June 1945 ("Lahirnya Pancasila")
- Legal status comes from Art. 42, not from Wikisource:
  - The laws and the decree: 42(b).
  - The Proclamation: 42(c).
  - The Jakarta Charter: 42(a), *assumed*; the founder should confirm.
  - **The 1 June 1945 speech is kept read-only.** The BPUPK met in closed session under the occupation, so whether
    42(a) or (c) covers it is unclear. Sukarno died in 1970, so life plus 70 years runs to 2040.

**FRUS.**
- `PATTERNS["indonesia"]` was added to `frus.py`, with the Indonesia screen on every TOC head.
- Years 1941–1980. The brief said 1945–1976; the war years and the Carter volume were kept for the occupation and East
  Timor. The war-years volumes did not match any head, so the selection starts in 1945.
- **17 volumes selected, 0 dropped** (110 MB), fetched at commit e971439bc9:
  - 1945 v5 and v6; 1946 v8; 1947 v6; 1948 v6; 1949 v7 part 1; 1950 v6; 1951 v6 part 1
  - 1952–54 v12 part 2; 1955–57 v21 and v22; 1958–60 v17; 1961–63 v23
  - 1964–68 v26 (Indonesia, 1965–66)
  - 1969–76 v20 and ve12 ("Indonesia and the East Timor Crisis")
  - 1977–80 v22
- The 744 TOCs were copied from Syria's folder.

**UN documents** (`modern/un/indonesia-un-read-and-cite.json`; read and cite, nothing republished).
- 30 Security Council resolutions concerning Indonesia and Timor-Leste, found through Wikipedia categories at recorded
  revisions. 15 are up to 2002 and in scope:
  - 86 (1950), admission to the UN
  - 384 (1975) and 389 (1976)
  - 1236, 1246, 1257, 1262, 1264 and 1272 (1999): UNAMET, INTERFET and UNTAET
  - 1319, 1338, 1392 and 1410 (2000–02)
  - 1414 (2002)
  - 1438 (2002), on the Bali bombings: to be told as the event and its victims only
- The later resolutions are kept as reference only.
- Other documents, each with the Wikipedia revision that cites it:
  - the 5 May 1999 agreements on the popular consultation
  - UNAMET's page and a UN Archives record
  - UNTAET's background, chronology and newsletter
  - **the Helsinki MoU of 15 August 2005** (the Aceh Monitoring Mission's PDF and its web-archive copy). It is link-only:
    it is not plainly a "law or regulation" under Art. 42, and archive.org is busy.
  - the East-West Center study of the Aceh peace process
  - **Chega!** (CAVR, 2005): link-only, and its photographs of victims are never downloaded
  - for the 2004 tsunami: UNEP, OCHA's TEC funding report, FAO GIEWS and WFP
- **api.reliefweb.int disallows every agent** in robots.txt, so the ReliefWeb API was not used. The tsunami is covered by
  GLIDE (HDX), the NCEI tsunami tables and runups, USGS, and the UN list.

## 6. robots.txt by host

| Host | What its robots.txt or response said, and what was done |
|---|---|
| geoboundaries.org | Allows all. Downloads used its snapshot links, not GitHub. |
| github.com | Disallows `/*/raw/` and `/*/releases/download/` for all agents, ClaudeBot's group included. Not used: fonts came from raw.githubusercontent.com (no robots.txt), and Noto Serif Makasar, which exists only as a GitHub release, is link-only. Syria's `syria-files.json` used `github.com/.../raw/` URLs: a lesson for the next lists. |
| api.github.com | No robots.txt. Used for listings. |
| naciscdn.org | Answers AccessDenied (S3); copied from Iraq. |
| api.worldbank.org | No robots.txt. |
| www.unicode.org | Allowed. |
| id.wikisource.org, en.wikipedia.org | API allowed. |
| www.wipo.int | `/wipolex` allowed. The PDFs are on signed wipolex-res links. |
| data.humdata.org | 202 with an empty body (CKAN API, as before). |
| maps.lib.utexas.edu | No robots.txt. |
| copernicus-dem-30m and esa-worldcover (S3) | Public buckets. |
| www.ncei.noaa.gov | `/data*` disallowed, so only `/pub/` was used. |
| www.ngdc.noaa.gov | 60 s crawl delay, honoured; `/hazel/` allowed. |
| earthquake.usgs.gov | No robots.txt. |
| volcano.si.edu | **Disallows ClaudeBot by name**: link-only. |
| api.reliefweb.int | Disallows all: not used. |
| www.loc.gov | Cloudflare challenge: link-only. |
| digitalcollections.universiteitleiden.nl | 10 s crawl delay, `/search` disallowed: link-only. |
| www.bps.go.id, peraturan.bpk.go.id | Cloudflare challenge or 403: not used. |
| jdih.setneg.go.id | Allows all (not needed). |

## 7. Refused, and hard-block counts

Counts only, never names.

- **New `scripts/indonesia_screen.py`**: Iraq's screen plus the Indonesian names and spellings of listed groups and
  their affiliates. Ambiguous acronyms are not matched alone (MIT the university, for example).
  - Non-matches kept: Marj Dabiq, the generic "Islamic state", and Darul Islam / Negara Islam Indonesia, which are not
    on the list.
  - **Judgment call:** the two youth militias of 1944–49 are kept when written with their Indonesian
    context. They were youth militias of the Indonesian Revolution and have nothing to do with a listed organisation of a
    similar name. That name alone still trips the screen. The lead may want to confirm this in the decision ledger.
- **Hits:**
  - HDX candidates: 0.
  - FRUS TOCs: 0 volumes dropped.
  - UN rows: 0 dropped.
  - A re-screen of 50 of my text outputs found 0 hits: the HDX metadata, NCEI tables, GLIDE, CLEAR, the constitutions,
    the UN and link lists, the FRUS selection, and the file lists.
  - The large OSM layers were not screened line by line.
- **Refused for other reasons:** UCDP and ACLED (they name armed actors); the Insecurity Insight sets (privacy); the
  `hdx-other` sets; WorldPop 100 m (size); the two PCL items of unclear licence; GVP, LoC, Leiden and BPS (robots.txt or
  challenges); the ReliefWeb API.

## 8. What needs the founder

- **ODbL share-alike.** These are under ODbL, and so is any coordinate the join takes from HOT:
  - geoBoundaries ADM0 and ADM1
  - HOT populated and cultural places

  Keep them as a separate ODbL layer, or use only the COD-AB (CC BY-IGO) and Wikidata (CC0) coordinates. This is the
  same choice as for Syria.
- **CC BY-IGO** (OCHA COD-AB, UN agency data) needs attribution. Confirm.
- **Official texts under Art. 42.** Confirm that the museum may rely on Art. 42(b) and (c) for the UUD 1945, its
  amendments, the RIS 1949 and UUDS 1950 constitutions, the 1959 decree and the Proclamation. Decide on the **Jakarta
  Charter** (42(a), assumed) and on **Lahirnya Pancasila** (kept read-only).
- **The youth militias of 1944–49 as a non-match** in the screen (section 7).
- **BPS WebAPI**: it needs an account and a key in the founder's name, if wanted.
- **By hand in a browser, if wanted**: LoC maps (challenge), Noto Serif Makasar (GitHub release), the Helsinki MoU PDF
  (archive.org busy), and Leiden's KITLV maps after the move.
- **AuraDB and the secrets before the Fable run** (standing reminder).

## 9. Running jobs and resume commands

All are run from `/Volumes/LaCie/indonesia-museum-raw` with `export MUSEUM_RAW=$PWD`. Every script skips what its
manifest already holds, so rerunning a command resumes it.

| Job | Log | Resume |
|---|---|---|
| Copernicus DEM (419 tiles), then ESA WorldCover (73 tiles, roughly 5–15 GB more) | `logs/indonesia-land-big.log` | `HARVEST_MANIFEST=land-big nohup python3 -u scripts/big_files.py indonesia-r4-big >> logs/indonesia-land-big.log 2>&1 &` |
| Queue B: GHCN and NCEI are done; the USGS products of 8 events are running | `logs/indonesia-data-queue-b.log` | `nohup logs/run-indonesia-data-queue-b.sh > logs/indonesia-data-queue-b.log 2>&1 &` |
| Queue C: the 2004 tsunami runups (11 pages, 60 s apart), after queue B | `logs/indonesia-data-queue-c.log` | `nohup logs/run-indonesia-data-queue-c.sh > logs/indonesia-data-queue-c.log 2>&1 &` |
| Commons map categories, waiting on pids 1752, 94338, 88869 and 4367 and on any other commons.py | `logs/indonesia-maps-commons.log` | `nohup logs/run-indonesia-maps-commons.sh > logs/indonesia-maps-commons.log 2>&1 &` |

**Gazetteer join (not started; it waits on the lead's gazetteer).** Run it once `logs/gazetteer.log` says
`gazetteer-done`:

```
cd /Volumes/LaCie/indonesia-museum-raw && while kill -0 58979 2>/dev/null; do sleep 60; done && \
MUSEUM_RAW=$PWD uv run --with openpyxl --with pyshp --with shapely --with ijson python scripts/gazetteer_join.py indonesia \
  > logs/indonesia-gazetteer-join.log 2>&1
```

It writes `index/gazetteer/indonesia-coordinates-joined.jsonl` and its summary, and caches Wikidata labels in
`wikidata/queries/indonesia-gazetteer-join.json`. The `-coordinates-joined` file has named `lat` and `lon` fields.

**Finished:** HDX, files, law, UN lists, FRUS, PCL, the GHCN and NCEI tables, the USGS catalogue, and the loader test.

**Cleanup:** the `._*` files beside every file of my finished manifests and beside my own scripts, lists and logs are
being removed by a one-off Python job (pid 96917, still running at hand-back on the slow exFAT drive; it touches nothing
else and needs no resume). Not yet removed: those beside the files of the running jobs (`land/copernicus-dem-glo30`,
`land/esa-worldcover-2021`, `modern/usgs`, `land/hazards/ncei`). Remove them the same way, beside the files in the
`land-big`, `usgs`, `land` and `commons-maps` manifests only, when those jobs end.

## 10. Trust criteria

Iraq's and Syria's are reused; new ones are marked.

- PCL: U.S. government producers are U.S. government works, and maps published before 1931 are public domain.
  - New: an AMS sheet that reproduces a Dutch survey is taken as a U.S. government work, and the line names the
    reproduction.
  - New: a PCL map whose producer is not stated next to its link is not taken.
- New: Indonesian official texts take their status from Law 28/2014 Art. 42, as read in WIPO Lex's text, not from
  Wikisource's templates. A text whose fit to Art. 42 is unclear is kept read-only.
- A UN document symbol is used only when a recorded Wikipedia revision cites it. Years are read from the article's
  "adopted … on <date>" sentence.
- New: where a host's robots.txt names ClaudeBot, a different host of the same organisation (GVP's webservices) is
  treated the same way.
- New: when a dataset offers the same layer at two resolutions and the finer one is over 2 GB in all, only the coarser
  one is taken (WorldPop: 1 km kept, 100 m listed).
- An item is dropped when its description, not only its title, names a blocked organisation.

## 11. Scripts changed or added

- **Added:**
  - `scripts/indonesia_screen.py`
  - `scripts/indonesia_land_lists.py`
  - `scripts/pcl_indonesia_list.py`
- **New lists:**
  - In `scripts/countries/`: `indonesia-files.json`, `indonesia-hdx.txt`, `indonesia-r2-files.json` (FRUS),
    `indonesia-r3-files.json` (PCL), `indonesia-r4-files.json`, `indonesia-r4-big.json`, `indonesia-r5-files.json`
    (GHCN, NCEI, USGS catalogue), `indonesia-r6-files.json` (2004 runups) and `indonesia-maps-commons.json`.
  - Also `sources-raw/indonesia-data-link-only.json`.
  - Runners in `logs/`: `run-indonesia-{frus,data-queue-b,data-queue-c,maps-commons,loader-test}.sh`.
- **Changed.** Additions only; no other country's entry was changed:
  - `hdx.py`: an optional 4th column, a file-name regex.
  - `files.py`: crawl delays for www.ngdc.noaa.gov and Leiden.
  - `frus.py`: `PATTERNS["indonesia"]`, `YEARS["indonesia"]` and the Indonesia screen.
  - `usgs.py`: `EVENTS["indonesia"]`.
  - `commons.py`: an optional `COMMONS_SETS` env var to name another set file.
  - `gazetteer_join.py`: `CFG["indonesia"]`, the Indonesian name rules, country-dependent Wikidata languages, and the
    COD-AB and HOT loaders and streamed polygons for Indonesia.
