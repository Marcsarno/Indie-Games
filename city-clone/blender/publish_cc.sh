#!/usr/bin/env bash
# Copy the last export (blender/out) into viewer/worlds/<world>. Meshopt-compressed like the coconut world. Usage: publish_cc.sh [cc|arcade]
set -e; cd "$(dirname "$0")"; N=${1:-cc}; W=../viewer/worlds/$N; mkdir -p $W
npx -y @gltf-transform/cli@4.5.1 meshopt --quantize-position 16 out/${N}_scene.glb $W/scene.glb > /dev/null
cp out/colliders_$N.json $W/colliders.json; cp out/props_$N.json $W/props.json; cp out/cars_$N.json $W/cars.json; cp out/world_$N.json $W/world.json
ls -la $W | awk '{print $5, $9}'
