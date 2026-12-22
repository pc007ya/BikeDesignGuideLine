#!/usr/bin/env bash
# 把 src/ 組合成單一 HTML（輸出到 tools/linkage-simulator/index.html，供 BikeDesignGuideLine 模組 10 內嵌）
set -e
cd "$(dirname "$0")/src"
OUT="../index.html"
{ cat head.html body.html
  for f in kin.js wkin.js eval.js app.js pro_kinematics.js library.js wizard.js reverse.js cmp_app.js; do
    echo '<script>'; grep -v "module.exports" "$f"; echo '</script>'
  done
  echo '</body></html>'; } > "$OUT"
echo "built: $OUT"
