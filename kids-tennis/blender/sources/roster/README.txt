MINI SPORTS CLUB | MINA + BARNABY POLISHED

This is a new revision. The previously delivered source files are unchanged.
Mina: a continuous jersey shell and smooth arms, softer smile and hairline.
Barnaby: continuous paw/leg and wrist/arm meshes, smoother head and muzzle.
The accepted uniforms, colors, proportions, poses and racket pivots were kept.

Each character has an editable .blend, a detailed .glb and a lighter court
.glb. The court GLBs have two mesh objects apiece (body and independently
pivoted racket), with multiple material surfaces per mesh. Both sets were
imported and instantiated in Godot 4.7.2 headless. No rig, animations or
phone performance testing are included.

Rebuild: PLAYER=Mina blender -b -t 8 --python build_roster_polished.py -- /path/to/output
Replace Mina with Barnaby for the second character.
Court export: blender -b /path/to/Mina.blend --python export_roster_court_lite.py
