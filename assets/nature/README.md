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
