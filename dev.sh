#!/usr/bin/env bash
#
# Start the LOCAL test server so you can preview changes before deploying.
# Usage:  ./dev.sh
#
# Opens the site at http://localhost:3000 with hot-reload (it updates as you
# save files). Press Ctrl+C to stop. This is local only — nobody else sees it.

set -euo pipefail
cd "$(dirname "$0")"

# Install dependencies the first time (or after they change).
if [ ! -d node_modules ]; then
  echo "First run — installing dependencies (one-time, may take a minute)..."
  npm install
fi

echo ""
echo "Starting local test server..."
echo "  -> Open http://localhost:3000 in your browser"
echo "  -> Press Ctrl+C here to stop"
echo ""

npm run dev
