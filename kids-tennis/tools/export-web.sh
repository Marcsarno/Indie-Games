#!/usr/bin/env bash
# Exports the web build to build/web and stamps it with the commit and date.
# Needs Godot 4.7.2 with the web export template installed (tools/setup-godot.sh).
# Set GODOT to the binary if it is not on PATH as `godot`.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf build/web && mkdir -p build/web
GODOT=${GODOT:-godot}
"$GODOT" --headless --path project --import >/dev/null 2>&1 || true
"$GODOT" --headless --path project --export-release "Web" ../build/web/index.html
SHA=${VERCEL_GIT_COMMIT_SHA:-$(git rev-parse HEAD 2>/dev/null || echo dev)}
STAMP="${SHA:0:7} $(date -u +%Y-%m-%d)"
sed -i "s/__BUILD__/$STAMP/" build/web/index.html
# The picture shown when the link is texted or shared (og:image in project/web/shell.html).
cp web/share.jpg build/web/share.jpg
ls -la build/web
