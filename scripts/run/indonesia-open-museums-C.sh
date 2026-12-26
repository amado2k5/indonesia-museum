#!/bin/bash
# Indonesia museums helper (26 Dec 2026), chain C: Smithsonian Open Access metadata from its AWS open-data bucket only
# (10 units, word sieve then the Indonesia test); no images (ids.si.edu's robots.txt disallows every agent but search engines).
# Resume: cd /Volumes/LaCie/indonesia-museum-raw && nohup scripts/run/indonesia-open-museums-C.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/indonesia-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
L=logs/open-museums-chains.log
echo "C start $(date -u)" >> $L
while pgrep -f "[s]mithsonian.py" > /dev/null; do sleep 60; done
HARVEST_MANIFEST=smithsonian python3 -u scripts/smithsonian.py indonesia >> logs/smithsonian.log 2>&1
echo "C done $(date -u)" >> $L
