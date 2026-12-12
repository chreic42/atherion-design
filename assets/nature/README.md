# Environment Objects

## Scope
Reuse existing environment assets before creating new ones. Prioritize static rock geometry for Albedo; defer vegetation and animated assets until needed.

| Asset | Target variants | Priority |
| --- | ---: | --- |
| Small rocks | 3 | P1 |
| Rubble clusters | 3 | P1 |
| Medium rocks | 3 | P0 |
| Large boulders | 3 | P0 |
| Cliff segments | 3 | P0 |
| Landmark rock formations | 2 | P1 |
| Vegetation | As needed | P2 |

The 17 rock variants are an initial total-library target, not a requirement to create 17 new models. Inventory existing assets first. Use rotation, scaling and combinations for variety.

Separate geometry from material where practical. Candidate materials: sandstone (Albedo), dark rock (mines), ice (Europa), granite (Earth). Vegetation candidates: grass tufts, shrubs, trees and palms. Planet-specific vegetation requires narrative and environment approval.

Small decorative objects should not obstruct movement. Larger rocks and cliffs should provide clear natural obstacles and route boundaries. Preserve the approved stylized low-poly appearance.

## Showcase
Display individual assets and a composed natural landscape sample. Use production resources and demonstrate scale, material variants, combinations and collision behavior.

## Status

### WP4.1 — Extract existing natural assets (completed and approved)
The existing Albedo natural assets are available as reusable, editor-editable scenes in `assets/components/nature/`, with meshes in `assets/components/nature/meshes/` and shared materials in `assets/materials/nature_*.tres`. They are demonstrated individually and in a composed landscape in the Asset Showcase. The Albedo campaign scene remains unchanged and keeps its embedded copies.

| Asset | Variants | Collision |
| --- | ---: | --- |
| Small rocks (`rock_small_01`–`05`) | 5 | Convex |
| Medium rocks (`rock_medium_01`–`03`) | 3 | Convex |
| Large rock / landmark candidate (`rock_large_01`) | 1 | Convex |
| Pebble clusters (`pebble_cluster_01`–`03`) | 3 | None |
| Rubble strips (`rubble_strip_01`–`02`) | 2 | None |
| Palms (`palm_01`–`05`) | 5 | Trunk only |
| Scrub (`scrub_01`) | 1 | None |

The textured sandstone is consolidated into the shared `nature_sandstone` material. Small and medium rocks, pebbles, palms, scrub and the sandstone material are approved as-is.

### WP4.2 — Rock formations (planned)
Requires visual design references from the PO before implementation.
- Improve the large rock geometry and replace its flat colour material with textured sandstone.
- Arrange rubble in more natural, irregular groups.
- Add large boulders, landmark rock formations, modular cliff walls and rock slopes.

## Existing inventory
Initial repository filename candidates (not a verified model inventory):
- `assets/textures/world/albedo_decor_sandstone_albedo.png`
- `assets/textures/world/albedo_decor_sandstone_normal.png`
- `assets/textures/world/albedo_decor_sandstone_roughness.png`
- `assets/textures/world/albedo_palm_bark_albedo.png`
- `assets/textures/world/albedo_palm_bark_normal.png`
- `assets/textures/world/albedo_palm_bark_roughness.png`
- `assets/textures/world/albedo_palm_dry_leaf_albedo.png`
- `assets/textures/world/albedo_palm_dry_leaf_normal.png`
- `assets/textures/world/albedo_palm_dry_leaf_roughness.png`
- `assets/textures/world/albedo_palm_leaf_albedo.png`
- `assets/textures/world/albedo_palm_leaf_normal.png`
- `assets/textures/world/albedo_palm_leaf_roughness.png`
- `concept/albedo_desert_decor_atlas_original.png`
- `tools/ui_showcase/backgrounds/desert_cliff.jpg`
- `world/generation/prepare_desert_decor_textures.py`
Inspect procedural geometry and existing level scenes before commissioning new assets.
