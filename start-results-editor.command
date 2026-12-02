#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo
  echo "  Node.js is needed once to run the LFCL results helper."
  echo "  Download the LTS version from https://nodejs.org , install it, then run this again."
  echo
  (command -v open >/dev/null 2>&1 && open "https://nodejs.org/en/download") || (command -v xdg-open >/dev/null 2>&1 && xdg-open "https://nodejs.org/en/download")
  read -r -p "Press Enter to close..." _
  exit 1
fi
node results-server.js
echo
read -r -p "The results helper has stopped. Press Enter to close..." _
