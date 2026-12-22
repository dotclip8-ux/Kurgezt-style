#!/bin/bash
# fast check before any render: syntax of every file + names declared twice (all files share one page)
cd "$(dirname "$0")/.."; bad=0
for f in core/*.js rigs/*.js sets/*.js fx/*.js scenes/*.js compositor/timeline.js templates/t_*.js; do [ -f "$f" ] || continue; e=$(node --check "$f" 2>&1 | grep -E "^/|Error" | cut -c1-200); [ -n "$e" ] && { echo "$e"; bad=1; }; done
d=$(cat core/*.js rigs/*.js sets/*.js fx/*.js scenes/*.js compositor/timeline.js templates/t_*.js 2>/dev/null | grep -oE "^(const|let) [A-Za-z0-9_\$]+" | awk '{print $2}' | sort | uniq -d); [ -n "$d" ] && { echo "declared twice: $d"; bad=1; }
[ $bad = 0 ] && echo "check ok"; exit $bad
