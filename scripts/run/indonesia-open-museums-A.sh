#!/bin/bash
# Indonesia museums helper (26 Dec 2026), chain A: the Met. Waits for Syria's Met run (pid 24904) and any other met.py, so
# only one job is on the Met's host; then met.py --country indonesia (83 searches + the 3,135 ids found offline in Egypt's
# CC0 MetObjects.csv), then the image check. No neighbour folder holds an Indonesian Met record, so nothing is seeded.
# Resume: cd /Volumes/LaCie/indonesia-museum-raw && nohup scripts/run/indonesia-open-museums-A.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/indonesia-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
L=logs/open-museums-chains.log
echo "A queued $(date -u)" >> $L
while kill -0 24904 2>/dev/null; do sleep 60; done
while pgrep -f "[m]et.py --country" > /dev/null; do sleep 60; done
echo "A start $(date -u)" >> $L
HARVEST_MANIFEST=met python3 -u scripts/met.py --country indonesia --threads 4 >> logs/met.log 2>&1
python3 -u scripts/check_images.py met >> logs/check-images.log 2>&1
echo "A done $(date -u)" >> $L
