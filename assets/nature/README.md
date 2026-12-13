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

The textured sandstone is consolidated into the shared `nature_sandstone` material. Small and medium rocks, pebbles, palms, scrub and the sandstone material are approved as-is. The original large rock and the rubble strips were replaced in WP4.2.

### WP4.2 — Rock formations & parametric cliffs (completed and approved)
Visual reference: [sandstone_formations_reference.png](sandstone_formations_reference.png).

#### Approved requirements
- **Large boulders:** replace `rock_large_01`; three distinct variants with irregular silhouettes, natural fracture surfaces and visible geological structure; approximately 4–6 m wide and 2–3 m high.
- **Rock formations:** two distinct landmark formations of layered sandstone with natural silhouettes; approximately 8–12 m wide and 4–7 m high.
- **Parametric cliff wall:** reusable path-based component with an editable path and arbitrary corner angles, configurable height, depth and slope profile (vertical cliffs to natural embankments), deterministic seeded variation, configurable roughness, optional tapered start and end, replaceable rock material and appropriate collision. The complete geometry is visible in the Godot editor and updates when its parameters or path change. No visible segment transitions; recognizable geological layers and irregular fracture surfaces. Paths are authored in the editor; the component rebuilds their geometry deterministically at load.
- **Materials and visual quality:** keep geometry and materials independently reusable; stylized, moderately low-poly appearance; no spherical rock shapes, oversized triangles or flat untextured materials.
- **Sandstone strata material (refinement):** use the approved external source `concept/sandstone_strata_original.png` (preserved unchanged) for seamless albedo, normal and roughness maps prepared with the existing texture workflow. Reduce baked lighting and shadow contrast, preserve the sediment layers and weathered structure, keep a warm, light ochre and beige appearance consistent with Albedo and a matte, non-metallic finish. Apply it to all large boulders, landmark formations, cliff walls and rock slopes with consistent scale and horizontal sediment orientation; reduce the reddish layer tints so they do not overpower the texture.
- **Rubble:** arrange the existing rubble into natural, irregular groups.
- **Natural cliff refinement:** the stacked-block cliff appearance was not approved. Cliffs become a continuous, naturally eroded rock mass with an irregular upper silhouette, naturally varying depth, broad irregular fracture surfaces, protrusions and recesses, occasional cracks instead of regular joints, subtle geometric layers (the texture carries the sediment), natural ground transitions and irregular tapered ends. Height and depth are nominal dimensions. Path component, editor updates, seed and slope profile are preserved. No custom shaders, no excessive detail. A single ~20 m prototype (nominal height 6 m, curved path) is reviewed first; the remaining cliff and slope variants follow after its approval.
- **Natural cliff refinement 2:** the first prototype still read as an extruded curved wall. Add more pronounced height variation, massive protrusions and recessed sections, a few uneven terraces (without stacked blocks), less uniform and more naturally fractured ends, a varying ground transition and selective existing small rocks and rubble at the base. Large boulders and landmark formations serve as references for the angular geometry. Remains low-poly, parametric and deterministic; no new textures, materials or shaders. A longer irregular formation demonstrates use as a natural world boundary.
- **Sandstone materials:** two interchangeable materials reusing the same texture maps — *Sandstone Light* (the approved material) and *Sandstone Red* (a warmer, moderately reddish ochre between the original reddish material and Sandstone Light).
- No further new textures without PO approval; no additional vegetation.

#### Implementation
| Asset | Variants | Approx. size (W × H × D) | Collision |
| --- | ---: | --- | --- |
| Large boulders (`rock_large_01`–`03`) | 3 | 4.9–5.9 × 2.4–2.9 × 3.2–4.1 m | Convex hull per piece |
| Landmark formations (`rock_formation_01`–`02`) | 2 | 11.3–11.9 × 6.4–6.6 × 7.9–8.5 m | Convex hull per tier |
| Rubble clusters (`rubble_cluster_01`–`03`) | 3 | 1.5–5 m spread | None |
| Cliff wall / rock slope (`cliff_wall.tscn`) | Parametric | Path length × height × depth | Concave, pointer pass-through |

- Shared geometry (`SandstoneGeometry.cs`) generates horizontal strata with undulating boundaries, vertical fracture columns, undercut layers, bevelled ledges and stepped crests from a seed.
- `nature_sandstone_strata` uses the dedicated strata maps `assets/textures/world/nature_sandstone_strata_{albedo,normal,roughness}.png` (2048 px, lossless with mipmaps), prepared by `world/generation/prepare_sandstone_strata_textures.py` from the external source. The 2:1 source is stacked over a copy shifted by half its width into a seamless 4 × 4 m tile, so one uniform world-triplanar scale keeps sediment horizontal on every face without stretching. Light gradients and deep shadows are reduced and the colour is matched to the Albedo sand palette; normal and roughness are derived with the shared facility pipeline (roughness ≈ 0.75–0.9, non-metallic). Vertex colours only add near-neutral brightness per layer and darken undercuts; they no longer tint the hue.
- Boulders, formations and rubble clusters are baked offline (`world/generation/BuildSandstoneRocks.cs`) into separate mesh resources and scenes.
- The cliff wall (`CliffWall`, a `Path3D`) regenerates its mesh and collision deterministically in the editor and at load whenever the path or a parameter changes; the scene stores only the path and parameters. Rock slopes are cliff walls with a lower `SlopeAngle` (presets: gentle 2 m / 28°, medium 3.5 m / 40°, steep 5 m / 52°).
- Asset Showcase: boulders, landmark formations, rubble clusters, straight, wide, curved, 90° corner and tapered cliff walls, gentle/medium/steep rock slopes and an assembled rock landscape. The WP4.1 landscape now uses a rubble cluster.
- **Natural cliff style (approved, now the only style):** the continuous eroded rock mass with massive angular protrusions and recesses, pronounced crest variation and saddles, up to two uneven terraces that widen and vanish along the path, a talus foot alternating with steep bases and ends that break off in irregular fracture steps. The showcase row *Natural Cliff Prototype* shows the same 20.5 m curved formation (seed 31, nominal height 6 m) with `nature_sandstone_strata.tres` (Sandstone Light) and `nature_sandstone_strata_red.tres` (Sandstone Red); *Natural Cliff Boundary* shows a 63.7 m irregular boundary formation (seed 41, nominal height 7 m). Each has a `BaseDebris` group of existing small/medium rocks and rubble clusters. About 380 triangles for the 20 m prototype and 1,070 for the boundary; flat-shaded facets, no custom shaders.

#### Limitations
- Inner corners and tight curves can fold when a leg or radius is shorter than the rock depth (`height / tan(slope) + depth`), particularly near large protrusions.
- Rock slopes are obstacles, not walkable ramps. Slopes with a small depth can look like wedge-shaped ridges.
- The strata texture repeats every 4 m horizontally (offset vertically every 2 m); on long cliffs the repeat is faintly recognizable.
- World-triplanar projection shows the sediment pattern on horizontal top faces as directional streaks.
- Cliff geometry is generated at load from its parameters (deterministic) instead of being stored in the scene.
- Base rubble is placed as separate scene instances next to the cliff, not generated by the component; debris does not follow later path edits automatically.
- Small rocks keep their approved WP4.1 collision, so base debris can block movement directly in front of the cliff.

### WP4 completion — Natural default, descending cliffs and additional materials (completed and approved)

Sandstone Light, Sandstone Red, Ice and Grey Rock are approved. Keep the current natural ascending and descending cliff geometry. The limitations in both sections are accepted; refine terrain transitions when designing campaign levels rather than extending WP4.

#### Requirements
- **Natural cliffs by default:** the approved Natural style is the only cliff style; all cliff, slope and rock landscape samples use it. Path, height, depth, seed and slope configuration are preserved. The rejected Layered (stacked-block) style was removed: the Natural style covers vertical cliffs, embankments and slopes, so Layered offered no further practical value.
- **Ascending and descending cliffs:** ascending cliffs rise above the playable terrain; descending cliffs extend below it, connect naturally to the upper playable surface with irregular edges and keep players inside the playable area without visible barriers. Editor-visible, deterministic, configurable dimensions. Descending cliffs are intended mainly for foreground and right-hand screen boundaries so the gameplay area stays visible.
- **Additional nature materials:** prepare seamless albedo, normal and roughness maps from the preserved sources [ice_rock_original.png](ice_rock_original.png), [ice_ground_original.png](ice_ground_original.png), [grey_rock_original.png](grey_rock_original.png) and [grey_rock_ground_original.png](grey_rock_ground_original.png) with the existing texture workflow and standard Godot materials. Four interchangeable rock materials (Sandstone Light, Sandstone Red, Ice and Grey Rock) must work on small rocks, rubble, medium rocks, boulders, landmark formations, cliffs and rock slopes without sandstone vertex-colour tints. Ice and Grey Rock ground materials use an appropriate scale and subdued detail for readability. Ice remains opaque with subtle reflections.
- **Showcase:** landscape samples for Albedo (Sandstone Light and Red), Europa (Ice) and Earth (Grey Rock), each with matching ground, small rocks and rubble, large boulders, ascending and descending cliffs, plus a walkable elevated terrain with descending cliffs along the foreground and right-hand screen boundaries. Reuse existing geometry; no per-material mesh duplicates.

#### Implementation
- `CliffWall.Direction` selects `Ascending` (default) or `Descending`. For descending cliffs the path marks the upper edge of the playable ground; the natural face drops at least `Height` below it, the lip stands slightly proud of the ground and moves in and out with the rock masses, and a low rock rim covers the ground edge, which stays 0.7 m inside the path. An invisible edge blocker 0.35 m behind the lip keeps characters on the upper ground; descending cliffs are not camera occluders. Defaults are tuned for the Natural style (slope 82°, back slope 70°, depth 3 m, roughness 0.7, facet spacing 1.6 m).
- Materials: `nature_ice_rock` (roughness 0.45 for subtle reflections, opaque), `nature_grey_rock`, `ground_ice` and `ground_grey_rock`, all world-triplanar `StandardMaterial3D`; rocks use a 4 m tile, grounds about 6.7 m with weaker normals. The 1024 px maps are generated by `world/generation/prepare_nature_textures.py` in the game repository, which reuses the strata seam blending and the facility map derivation. Ice and Grey Rock ignore vertex colours.
- Rock scenes expose a `Material` property (`NatureRock` on rock roots, `NatureCluster` on pebble and rubble clusters) that overrides all their meshes; `CliffWall.Material` does the same. Meshes are shared across materials.
- Asset Showcase rows *Landscape / Albedo*, *Europa* and *Earth* (48 × 48 m each): a 4.5 m walkable plateau with descending cliffs along its foreground, left and right edges, a ramp with a descending side, an ascending back cliff, a landmark formation, boulders, medium and small rocks, rubble and pebbles on the plateau and lower ground. Albedo uses Sandstone Light for the descending edge and small debris and Sandstone Red for the back cliff, boulders and landmark.

#### Limitations
- The invisible edge blocker is on collision layer 1, so projectiles and other layer-1 queries can hit it just above a descending lip.
- Descending cliffs ignore the tapers; their path ends should meet another cliff or rock mass.
- Upper ground surfaces are authored separately (the showcase uses box slabs) and must stay 0.7 m inside a descending path.
- The three landscapes share one layout (seeds and materials differ) to allow a direct material comparison.
- Ice and Grey Rock maps repeat every 4 m on rocks and about 6.7 m on the ground.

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
