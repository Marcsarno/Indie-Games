PENNY • MINI SPORTS CLUB
Static 3D interpretation of concept #5, built and rendered in background Blender.

Penny_Tennis.blend: editable mesh components and a separate presentation stage.
Penny_Tennis.glb: mascot and independent racket pivot only. No cameras, lights,
court, textures or external asset dependencies. Floor is Z=0 in Blender.
The character is unrigged and unanimated. Next work would be attaching the
parts to the shared humanoid rig and validating deformation during a swing.

3340 character triangles + 612 racket triangles = 3952 exported triangles.
Godot 4.7.2 imported the file headlessly and instantiated all 30 mesh parts
and the racket pivot. No browser or physical-phone test was performed.
Separate meshes are retained for editability. Consolidate by palette/material
when building the skinned game version to keep draw calls low.

Rebuild: blender -b -t 8 --python build_penny.py -- /path/to/output
The studio and court renders are Blender previews, not game screenshots.
