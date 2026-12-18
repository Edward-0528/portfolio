#!/bin/sh
# Renders resume/resume.html to public/Edward-Granados-Resume.pdf (one US Letter page) with headless Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw \
  --virtual-time-budget=3000 --print-to-pdf="public/Edward-Granados-Resume.pdf" "file://$PWD/resume/resume.html"
