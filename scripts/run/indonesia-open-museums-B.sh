#!/bin/bash
# Indonesia museums helper (26 Dec 2026), chain B: the Walters (CC0 dump copied from a neighbour), the Penn Museum (Iraq's
# copy of the CC BY 4.0 CSV, read-only, never fetched again) and the Art Institute of Chicago now; then, once Syria's chain B
# (pid 4358: its Rijksmuseum, Mia, Wellcome and Cleveland runs) has ended, the Rijksmuseum (metadata only), Mia, Wellcome and
# Cleveland, so only one job is on each host. Then the image check.
# Resume: cd /Volumes/LaCie/indonesia-museum-raw && nohup scripts/run/indonesia-open-museums-B.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/indonesia-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
L=logs/open-museums-chains.log
echo "B start $(date -u)" >> $L
HARVEST_MANIFEST=walters python3 -u scripts/seed_from_neighbours.py indonesia walters >> logs/walters.log 2>&1
HARVEST_MANIFEST=walters python3 -u scripts/museums.py indonesia walters >> logs/walters.log 2>&1
HARVEST_MANIFEST=penn PENN_CSV=/Volumes/LaCie/iraq-museum-raw/museums/penn/Penn_Museum_Collections_Data.csv python3 -u scripts/museums.py indonesia penn >> logs/penn.log 2>&1
HARVEST_MANIFEST=aic python3 -u scripts/museums.py indonesia aic >> logs/aic.log 2>&1
echo "B waits for Syria chain B 4358 $(date -u)" >> $L
while kill -0 4358 2>/dev/null; do sleep 60; done
while pgrep -f "[r]ijksmuseum.py|[w]ellcome.py|[c]leveland.py|[m]ia.py" > /dev/null; do sleep 60; done
HARVEST_MANIFEST=rijksmuseum python3 -u scripts/rijksmuseum.py indonesia >> logs/rijksmuseum.log 2>&1
HARVEST_MANIFEST=mia python3 -u scripts/mia.py indonesia >> logs/mia.log 2>&1
HARVEST_MANIFEST=wellcome python3 -u scripts/wellcome.py indonesia >> logs/wellcome.log 2>&1
HARVEST_MANIFEST=cleveland python3 -u scripts/cleveland.py --country indonesia --images all >> logs/cleveland.log 2>&1
python3 -u scripts/check_images.py cleveland wellcome mia >> logs/check-images.log 2>&1
echo "B done $(date -u)" >> $L
