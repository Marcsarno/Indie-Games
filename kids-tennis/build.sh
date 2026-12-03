#!/usr/bin/env bash
# Vercel build command: fetch the pinned Godot, export the web build to build/web.
set -euo pipefail
cd "$(dirname "$0")"
GODOT=$(python3 tools/setup_godot.py .cache/godot)
export GODOT
bash tools/export-web.sh
