#!/bin/sh
# Makes "Gravetide guide.pdf", or with "<pages>gear" "Gravetide gear list" just the gear parts. Give the page number of each part, separated by commas, for the contents list.
cd "$(dirname "$0")"; D=$(mktemp -d); U="file://$(python3 -c 'import urllib.parse,os;print(urllib.parse.quote(os.getcwd()))')/guide.html#$1"
perl -e 'alarm 45; exec @ARGV' "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$D" --allow-file-access-from-files --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/${2:-Gravetide guide}.pdf" "$U" >/dev/null 2>&1; ls -la *.pdf
