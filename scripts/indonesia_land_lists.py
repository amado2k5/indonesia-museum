"""Build scripts/countries/indonesia-r4-files.json (NOAA GHCN-Daily for Indonesia's stations, the WorldCover grid) and
indonesia-r4-big.json (Copernicus DEM GLO-30 and ESA WorldCover 2021 tiles over Indonesia), 26 Dec 2026; modelled on
syria_land_lists.py. Tiles are kept when they touch Indonesia's outline (geoBoundaries IDN ADM0, 0.05 degree buffer)
inside the box [94.9, -11.1, 141.1, 6.1]; a DEM tile is listed only when the open bucket answers a HEAD request for it
(sea tiles do not exist). GHCN: www.ncei.noaa.gov disallows /data* in robots.txt, so only /pub/ paths are used; the
station list must already be in land/climate/ghcnd/ghcnd-stations.txt (copied or fetched by files.py first).

  uv run --with shapely python scripts/indonesia_land_lists.py
  HARVEST_MANIFEST=land python3 scripts/files.py indonesia-r4
  HARVEST_MANIFEST=land-big python3 scripts/big_files.py indonesia-r4-big
"""
import json, os, subprocess, zipfile
from shapely.geometry import shape, box
from shapely.ops import unary_union
ROOT = os.environ.get("MUSEUM_RAW") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
z = zipfile.ZipFile(os.path.join(ROOT, "places/admin-divisions/geoBoundaries-IDN-ADM0-all.zip"))
gj = [n for n in z.namelist() if n.endswith(".geojson") and not os.path.basename(n).startswith("._")]
gj = [n for n in gj if "simplified" in n] or gj
IDN = unary_union([shape(f["geometry"]) for f in json.loads(z.read(gj[0]))["features"]]).buffer(0.05)
DEM_LIC = ("Copernicus DEM GLO-30 licence (free of charge, worldwide, any use incl. commercial and derivatives; required credit: '© DLR e.V. 2010-2014 "
           "and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved'); copy on the AWS Open Data Registry bucket copernicus-dem-30m")
WC_LIC = "CC BY 4.0 (ESA WorldCover 10 m 2021 v200, © ESA WorldCover project / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium)"
GH = "Public domain (U.S. government work, NOAA National Centers for Environmental Information; GHCN, cite Menne et al. 2012 / GHCNm v4)"
UA = "islam.museum research (https://islam.museum)"
big, dem = [], []
for lat in range(-12, 7):
    for lon in range(94, 142):
        if not box(lon, lat, lon + 1, lat + 1).intersects(IDN): continue
        ns = f"N{lat:02d}" if lat >= 0 else f"S{-lat:02d}"
        name = f"Copernicus_DSM_COG_10_{ns}_00_E{lon:03d}_00_DEM"
        url = f"https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif"
        code = subprocess.run(["curl", "-sI", "-o", "/dev/null", "-w", "%{http_code}", "-A", UA, url], capture_output=True, text=True).stdout
        if code != "200": print("no DEM tile", name, code); continue
        dem.append(["copernicus-dem-glo30", name, url, f"land/copernicus-dem-glo30/{name}.tif", DEM_LIC])
wc = []
for lat in range(-12, 7, 3):
    for lon in range(93, 142, 3):
        if not box(lon, lat, lon + 3, lat + 3).intersects(IDN): continue
        ns = f"N{lat:02d}" if lat >= 0 else f"S{-lat:02d}"
        name = f"ESA_WorldCover_10m_2021_v200_{ns}E{lon:03d}_Map"
        url = f"https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/{name}.tif"
        code = subprocess.run(["curl", "-sI", "-o", "/dev/null", "-w", "%{http_code}", "-A", UA, url], capture_output=True, text=True).stdout
        if code != "200": print("no WorldCover tile", name, code); continue
        wc.append(["esa-worldcover", name, url, f"land/esa-worldcover-2021/{name}.tif", WC_LIC])
big = dem + wc
json.dump(big, open(os.path.join(ROOT, "scripts/countries/indonesia-r4-big.json"), "w"), indent=1, ensure_ascii=False)
print(len(dem), "DEM tiles,", len(wc), "WorldCover tiles")
small = [["noaa-ghcn", "ghcnd-stations", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-stations.txt", "land/climate/ghcnd/ghcnd-stations.txt", GH],
         ["noaa-ghcn", "ghcnd-inventory", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-inventory.txt", "land/climate/ghcnd/ghcnd-inventory.txt", GH],
         ["noaa-ghcn", "ghcnd-readme", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt", "land/climate/ghcnd/readme.txt", GH]]
st = os.path.join(ROOT, "land/climate/ghcnd/ghcnd-stations.txt")
n = 0
if os.path.exists(st):
    for line in open(st, encoding="utf8", errors="replace"):
        sid = line[:11]
        if sid.startswith("ID"):
            small.append(["noaa-ghcn", sid, f"https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/{sid}.dly", f"land/climate/ghcnd/{sid}.dly", GH + "; " + line[41:71].strip()]); n += 1
else:
    print("station list not on disk yet: rerun after files.py has fetched it")
small += [["noaa-ghcn", "ghcnm-v4-tavg-qcf", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/ghcnm.tavg.latest.qcf.tar.gz", "land/climate/ghcnm-v4/ghcnm.tavg.latest.qcf.tar.gz", GH + "; GHCN-Monthly v4, global file (Indonesia's stations have ids ID...)"],
          ["noaa-ghcn", "ghcnm-v4-readme", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/readme.txt", "land/climate/ghcnm-v4/readme.txt", GH],
          ["noaa-ghcn", "ghcnm-v4-countries", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/ghcnm-countries.txt", "land/climate/ghcnm-v4/ghcnm-countries.txt", GH],
          ["esa-worldcover", "worldcover-grid", "https://esa-worldcover.s3.eu-central-1.amazonaws.com/esa_worldcover_grid.geojson", "land/esa-worldcover-2021/esa_worldcover_grid.geojson", WC_LIC]]
json.dump(small, open(os.path.join(ROOT, "scripts/countries/indonesia-r4-files.json"), "w"), indent=1, ensure_ascii=False)
print(len(small), "small rows,", n, "GHCN-Daily stations")
