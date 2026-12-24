#!/usr/bin/env bash
# Build both resume PDFs from resume-en.html and resume-fa.html with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
for lang in en fa; do
  google-chrome --headless --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="Mohammad_Gholampour_Resume_${lang^^}.pdf" "file://$PWD/resume-$lang.html"
done
