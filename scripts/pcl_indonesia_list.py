"""Build scripts/countries/indonesia-r3-files.json: the public-domain Perry-Castañeda Library (University of Texas) maps of
Indonesia and East Timor, for files.py (26 Dec 2026; modelled on pcl_syria_list.py, which is left unchanged). Pages read
(saved in maps/pcl/_index-pages/ beforehand): maps/indonesia.html, maps/east_timor.html, maps/historical/history_asia.html
and the thirteen U.S. Army Map Service series pages of the archipelago (maps/ams/<series>/). maps.lib.utexas.edu has no
robots.txt (404).

  python3 scripts/pcl_indonesia_list.py
  HARVEST_MANIFEST=pcl python3 scripts/files.py indonesia-r3

Licence classes follow Iraq's and Syria's trust criteria: U.S. government producers (AMS, DMA, NIMA, CIA, the State
Department) are U.S. government works; maps published before 1931 are public domain. Every AMS series sheet takes the
series page's title and dates; many AMS sheets of the 1940s reproduce Dutch Topografische Dienst surveys, noted on each line.
Left out (listed in the report): the 1943 sketch map of a prisoners-of-war camp (author unclear), the 1944 Allied
Geographical Section terrain study (an Allied, largely Australian, body: licence unclear), and every map PCL only links to
on other sites.
"""
import html, json, os, re
ROOT = os.environ.get("MUSEUM_RAW") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = os.path.join(ROOT, "maps/pcl/_index-pages")
BASE = "https://maps.lib.utexas.edu/maps/"
FAQ = ("Public domain (University of Texas Libraries, Perry-Castañeda Library Map Collection FAQ: 'Most of the maps scanned ... are in "
       "the public domain. No permissions are needed to copy them'; this map is not marked as copyrighted; credit 'University of Texas Libraries'). Producer: ")
USGOV = re.compile(r"Central Intelligence Agency|Army Map Service|Defense Mapping Agency|Department of State|National Imagery|\bCIA\b|\bAMS\b|\bDMA\b", re.I)
SKIP = re.compile(r"Prisoners? of War|Allied Geographical Section|zamboanga|mongol", re.I)
rows = []


def add(sid, url, rel, lic):
    url = url.replace("http://", "https://")
    if rel not in {r[3] for r in rows}: rows.append(["pcl-maps", sid, url, rel, lic])


def read(page): return open(os.path.join(PAGES, page), encoding="utf8", errors="replace").read()


# 1. AMS series: every sheet on each page
for page in sorted(p for p in os.listdir(PAGES) if p.startswith("pcl-ams_") and p != "pcl-ams_" and not p.startswith("._")):
    s = read(page); series = page[len("pcl-ams_"):-len(".html")]
    title = html.unescape(re.search(r"<title>([^<]*)", s).group(1)).split(" - ")[0].strip()
    dates = (re.search(r"\b(1[89]\d\d(?:-\d{0,4})?)", re.sub(r"<[^>]+>", " ", s)) or [None, "undated"])[1]
    lic = FAQ + f"U.S. Army Map Service, {title}, {dates} (U.S. government work; many AMS sheets of the 1940s are reproductions of Dutch Topografische Dienst surveys)."
    for h in sorted(set(re.findall(r'href="([^"]+\.(?:jpg|pdf))"', s, re.I))):
        u = h if h.startswith("http") else BASE + f"ams/{series}/" + h
        if "utexas.edu" not in u: continue
        fn = u.rsplit("/", 1)[-1]
        add(f"ams-{series}/{fn}", u, f"maps/pcl/ams-{series}/{fn}", lic)
n_ams = len(rows)
# 2. Country, city, thematic and historical maps
for page, folder in (("pcl-indonesia.html", ""), ("pcl-east_timor.html", ""), ("pcl-historical_history_asia.html", "historical/")):
    s = read(page)
    for m in re.finditer(r'<a [^>]*href="([^"]+\.(?:jpg|pdf|gif))"[^>]*>(.*?)</a>(.{0,220})', s, re.S | re.I):
        h = m.group(1)
        if h.startswith("http") and "utexas.edu" not in h: continue
        u = h if h.startswith("http") else BASE + folder + h
        txt = html.unescape(re.sub(r"<[^>]+>|\s+", " ", m.group(2) + " " + m.group(3))).strip()
        if folder and not re.search(r"indies|java|sumatra|malay|borneo|celebes|east india|indonesia|archipelago|timor|guinea|batavia|soerabaja|commerce|dominions", txt + u, re.I): continue
        if SKIP.search(txt + u): print("left out:", u.rsplit("/", 1)[-1]); continue
        years = [int(y) for y in re.findall(r"\b(1[5-9]\d\d|20[0-2]\d)\b", (txt if re.search(r"Shepherd|Baedeker|Britannica|Bemmelen", txt) else txt.split("  ")[0]) + " " + u)]
        if USGOV.search(txt) and not re.search(r"Baedeker|Shepherd|Britannica|Bemmelen", txt):
            lic = FAQ + txt[:200] + " (U.S. government work)."
        elif years and min(years) < 1931:
            lic = FAQ + txt[:200] + f" Published before 1931 ({min(years)}): public domain."
        else:
            print("not taken (licence unclear):", u.rsplit("/", 1)[-1], "|", txt[:80]); continue
        rel = "maps/pcl/" + ("historical/" if "historical/" in u else "country/") + u.rsplit("/", 1)[-1]
        add(u.split("/maps/", 1)[-1], u, rel, lic)
json.dump(rows, open(os.path.join(ROOT, "scripts/countries/indonesia-r3-files.json"), "w"), ensure_ascii=False, indent=1)
print(len(rows), "rows,", n_ams, "AMS sheets")
