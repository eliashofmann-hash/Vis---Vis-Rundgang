#!/bin/bash
cd -- "$(dirname -- "$0")" || exit 1
printf '\nvis-à-vis · 3D-Rundgang Stand 60\n'
if [ -x /usr/bin/ruby ]; then
  exec /usr/bin/ruby ./start_server.rb
elif command -v python3 >/dev/null 2>&1 && [ -d /Library/Developer/CommandLineTools ]; then
  exec python3 ./start_server.py
else
  open ./index.html
  printf '\nindex.html wurde direkt geöffnet. Kein Server wurde installiert.\n'
fi
