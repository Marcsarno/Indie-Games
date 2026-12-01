#!/usr/bin/env bash
set -e; cd "$(dirname "$0")/.."
(cd plan/v10 && python3 layout_v10.py | tail -1)
(cd blender && WORLD=arcade NORENDER=1 timeout 900 blender -b --python scripts/cc_scene.py 2>&1 | grep -E "Error|Traceback|EXPORTED|arc sites|extra houses [0-9]|T done|ramps [0-9]" | tail -8)
WORLD=arcade python3 plan/v7/cc_graph.py | tail -1; bash blender/publish_cc.sh arcade | tail -6 | tr '\n' ' '; echo; python3 .work/roadcheck2.py arcade
