#!/bin/bash
# Indonesia museums helper (26 Dec 2026): Wikimedia Commons for Indonesia (scripts/countries/indonesia-commons.json, 196 sets),
# queued behind the last Commons waiter, Syria's (pid 4367, itself behind Iraq's 88869 and Turkey's 94338), behind any
# commons.py still running (Morocco's 1752 among them), and behind our chains A and C (pids in $1 and $2), so no more than
# three of our Python jobs run at once.
# Resume (commons.py skips files already in its manifest), only once no other commons.py runs:
#   cd /Volumes/LaCie/indonesia-museum-raw && MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw HARVEST_MANIFEST=commons nohup python3 -u scripts/commons.py indonesia >> logs/commons.log 2>&1 &
cd /Volumes/LaCie/indonesia-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
L=logs/open-museums-chains.log
echo "commons queued $(date -u)" >> $L
while kill -0 4367 2>/dev/null; do sleep 60; done
while pgrep -f "[c]ommons.py" > /dev/null; do sleep 60; done
for p in "$1" "$2"; do [ -n "$p" ] && while kill -0 "$p" 2>/dev/null; do sleep 60; done; done
while pgrep -f "[c]ommons.py" > /dev/null; do sleep 60; done
echo "commons start $(date -u)" >> $L
HARVEST_MANIFEST=commons python3 -u scripts/commons.py indonesia >> logs/commons.log 2>&1
python3 -u scripts/check_images.py commons >> logs/check-images.log 2>&1
echo "commons done $(date -u)" >> $L
