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
- Base textures contain no text, numbers, logos, symbols or coloured markings. Architectural styles define their own materials and colours; there are no palette shaders or general accent masks. Branding, signage and safety markings are separate placeable elements.

## Industrial wall kit

Source images live in `concept/textures/<set>/<set>_original.png` and are processed with `prepare_facility_textures.py --industrial`.

| Set | Production size | Coverage | Use |
| --- | --- | --- | --- |
| industrial_wall_panel | 848x724 atlas | 2.5 m high; Left/Right 0.61 m, seamless Center 1.77 m | Standard and tall wall faces (Left–Center–Right) |
| industrial_wall_panel_low | 1024x724 atlas | 1.0 m high; Left/Right 0.35 m, Center 0.71 m | Low wall faces |
| industrial_wall_trim | 1536x512 | Fitted to the face's short side, repeats lengthwise | Caps, end faces, reveals, window frames, railings |
| industrial_ventilation_grille | 1536x512 | 1.2x0.4 m | Wall attachment |
| industrial_service_hatch | 756x1024 | 0.6x0.81 m, chamfered corners in alpha | Wall attachment |
| industrial_wall_light | 1536x335 plus emission | 1.2x0.26 m | Wall attachment with light |

The Center of each panel atlas is made seamless with short cross-fades inside detail-free sections; the Left and Right boundaries keep their original pixels. Normal and roughness maps are derived from the albedo. Validate element widths of 1, 2.5, 5 and 10 m, standard, tall and low walls, windows, attachments, railings and an assembled room in daylight and artificial lighting. Review texture fidelity, seams, distortion and mipmaps before acceptance. Preserve existing campaign materials and geometry.
