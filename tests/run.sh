#!/bin/sh
# Сценарии, движение и обход экранов, по три одновременно. Путь к Chrome задаёт переменная CHROME.
cd "$(dirname "$0")" || exit 1
printf '%s\n' 'scen.mjs s1' 'scen.mjs s2' 'scen.mjs s2b' 'scen.mjs s3' 'scen.mjs s3b' 'scen.mjs s4' 'scen.mjs s5' 'scen.mjs s6' 'scen.mjs s7' 'scen.mjs s8' 'scen.mjs s9' 'scen.mjs s10' 'scen.mjs s11' \
 'motion.mjs m1' 'motion.mjs m2' 'motion.mjs m3' 'motion.mjs m4' 'crawl.mjs aigul 1440 ru' 'crawl.mjs aigul 390 ky' 'crawl.mjs ermek 1440 en' |
 xargs -P 3 -I{} sh -c 'r=$(node {} 2>&1); c=$?; echo "== {}: $r"; exit $c'
