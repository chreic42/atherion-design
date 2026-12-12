# Asset Creation Workflow

1. ChatGPT creates visual concepts; PO approves the design.
2. Specify reusable assets, dimensions, material coverage and reference views.
3. ChatGPT or specialist tools create visual source assets. Copilot handles parametric geometry, technical processing and Godot integration.
4. Review gameplay previews in the development-only [Asset Showcase](../assets/asset-library-showcase.md) before approval.

Approved external textures are the visual source of truth. Do not replace them with simplified procedural approximations. Keep production assets in the game repository.

## Texture handover

- Preserve original PNG files in `concept/textures/<set>/<set>_original.png`; include `brief.md` with provenance, prompt, date and physical coverage. Optional external normal, height, ORM and mask maps use the same prefix.
- Production maps use `assets/textures/world/`; shared materials use `assets/materials/`.
- Default production resolution is 1024 square; use asset-specific aspect ratios where appropriate. Source images are flat, orthographic, without baked lighting, text or logos, and tileable on required edges.
- Extend the existing `prepare_facility_textures.py` pipeline. Preserve source appearance; derive normal and roughness approximately where external maps are unavailable. Use scalar metallic where appropriate. Validate alignment, dimensions and required seams.
- Use lossless import, disable automatic 3D recompression, enable mipmaps and use OpenGL normal convention. Document reproducible processing in `TEXTURE_GENERATION.md`.
- Prepare neutral base textures and distinct accent regions/masks for independently selectable palettes. Do not create a separate albedo per palette by default. Palette shader integration is deferred to WP3.3.

## Industrial wall pilot

| Set | Source aspect | Production size | Coverage | Repeat |
| --- | --- | --- | --- | --- |
| industrial_wall_panel | 1:1 | 1024x1024 | Two vertical panels across 2.5 m, nominal height 2.4 m | Both axes; seams at horizontal 0%, 50%, 100% |
| industrial_wall_trim | 1:1 | 1024x1024 | 1x1 m | Both axes |
| industrial_wall_panel_low | 3:2 | 768x512 | 1.2x0.8 m | Horizontal |

Use fitted local face UVs with complete panels and separate base/top trim geometry. Reuse trim material for caps and ends. Preserve existing campaign materials and geometry. Validate standard and taller walls, short and long runs, low walls, and assembled room in daylight and artificial lighting. Review texture fidelity, seams, distortion and mipmaps before acceptance. Resolve unfinished WP3.1 changes and the failing level generator test during integration.
