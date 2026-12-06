---
name: packaging-3d
description: Create editable 3D packaging and gift-box mockups from supplied artwork with the local Blender runtime, including UV placement, paper and foil materials, studio lighting, renders and GLB export. Use for 3D包装、丝巾礼盒、包装样机、产品摄影渲染 or editable packaging models; not merely image generation or manufacturing-ready dielines.
---

# 3D Packaging Design — Blender / Codex

## Local runtime

- Workspace: `C:/Users/27338/Documents/Codex/packaging-studio`.
- Blender: `C:/Users/27338/Documents/Codex/packaging-studio/software/blender-4.5.14-windows-x64/blender.exe` (4.5 LTS).
- Helper Python: `C:/Users/27338/Documents/Codex/packaging-studio/.venv/Scripts/python.exe`.
- Launcher: `C:/Users/27338/Documents/Codex/packaging-studio/Open-Blender.cmd`.
- Prefer the configured `blender` MCP tools when available. Inspect actual tool names; upstream Claude-specific declarations are not Codex tools or permissions. MCP code uses a fresh Python namespace each call; keep persistent state in named Blender objects.
- If MCP is absent in this chat, use inspected task-scoped Python scripts with `blender.exe --background --factory-startup --python-exit-code 1 --python <script.py>`. This proves background execution, not MCP connection. To edit an existing file use `--background <existing.blend>` rather than resetting it.
- Read `references/local-runtime.md` before launching or debugging the bridge. Do not install a second runtime, change system Python or enable cloud providers by default.

## Task and source fidelity

Distinguish brief/prompt-only, raster concept-only, and real 3D model plus renders. Prompt-only requests do not authorize production. Installation tests use neutral disposable objects, never the user's artwork or final design.

Inspect references and identify the original artwork separately from composition/material references. A multi-panel presentation board is not a measured dieline. Map only relevant panels or motifs; do not paste the whole collage, frames, shadows or unrelated small text onto every box face. Preserve the user's original artwork rather than substituting a generated approximation.

For scarf gift boxes, establish box dimensions, folded product size, lid/base or drawer/book-box construction, brand text and requested views. Ask for missing inputs that materially change construction. For authorized dimension-free concepts, label chosen measurements provisional. Do not claim production readiness.

Load only relevant guides under `references/upstream/<domain>/GUIDE.md`:

- `blender-modeling`: geometry and modifiers.
- `blender-uv-texturing`: face artwork, texture/export compatibility.
- `blender-materials`: PBR materials.
- `blender-lighting`, `blender-cameras`: studio composition.
- `blender-rendering`, `blender-export`: previews and handoff.

These MIT community guides were written for Claude Code. Check recipes against Blender 4.5. Use version-correct alpha settings, normals and Principled sockets. Do not apply a generic 2 cm bevel/Subdivision recipe to a paper box: use realistic board thickness, small edge radii and intentional lid seams. Do not union independently opening parts or conceal incorrect construction with intersections.

## Build, inspect, deliver

Model named lid, base, liner, scarf and accessory objects, recording units and dimensions. Keep editable modifiers/materials. Map artwork per face, preserving aspect ratio, orientation and readable text. Deliberately cover front/back/sides. Use separate materials/masks for matte paper, ink and local foil; gold ink is not metallic foil. Preserve original sources and pack copies into deliverables.

For a matching black/white/gold brief, ivory textured paper, matte black print and restrained foil reflections are appropriate. Use neutral studio lighting, large soft area lights and natural product-camera angles. Composition references guide heights/spacing, not copying unrelated palettes/products. Silk should read as folded fabric; if scarf artwork is absent, use a labeled plain placeholder.

Start with small preview renders, inspect them visually, then produce approved final-resolution output. Default to CPU rendering if GPU support is unverified; shared integrated GPU memory is not dedicated VRAM. Check thickness, gaps, joins, intersections, UV stretching, occlusion, framing, text and blown-out foil. Repair demonstrated faults in bounded iterations.

For real 3D requests deliver editable `.blend`, portable `.glb` with embedded/baked textures, and requested renders with verified pixel dimensions. Blender procedural paper/foil shading may not transfer identically to GLB: bake supported maps or disclose differences. Exclude studio props/lights/cameras from product-only export unless requested. Re-open the native file and parse or re-import GLB to verify parts and textures. Report actual test results.

Never label a raster image a 3D model or a concept box a manufacturing-approved dieline. Production cutting files require exact dimensions, thickness, tolerances, bleed/folds/glue areas and supplier validation. Do not upload to GitHub/cloud without task-specific authorization.

