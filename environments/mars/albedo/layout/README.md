# Albedo C3 layout v0.3

[Planning JSON](Albedo_C3_Layout_v03.json) · [Visual reference](Albedo_C3_Layout_v03.png) · [Editable planning SVG](Albedo_C3_Layout_v03.svg)

[Implemented orthographic layout](Albedo_C3_Layout_v03_Implemented.png) — north up, 1800 × 1300 px at 4 px/m; the map origin is at pixel (900, 650). This is a review snapshot, not an editable layout source.

The original planning files record the one-time import, not the live layout. Keep subsequent placement and Bézier edits in the game repository: `scenes/parts/albedo_c3_entrances.tscn`, `albedo_c3_locations.tscn`, and `albedo_c3_roads.tscn`. For a terrain rebuild, use the authored scene parts and regenerate the road mask; do not run the original JSON import again.

## PO acceptance

**Accepted on 2026-12-22** as the baseline for further gameplay development: the implemented terrain, layout, road network, building placements and integrated gates. The PO approved the industrial gate reuse for Mining Dungeon I and II and the implementation adjustments below. The [implemented orthographic layout](Albedo_C3_Layout_v03_Implemented.png) reflects the accepted state.

The G01 campaign link (WP2), the story placement (WP3) and the encounters (WP4) below were accepted by the PO on 2026-12-23 and released with Aetherion v0.3.0 – Albedo.

## Approved implementation adjustments

The 450 × 325 m terrain keeps its 1:20 scale and source crop. Coordinates below are map-local metres from the crop centre, X east and Z south; the game rotates this frame by 45° about Y. Positions refer to asset pivots, not the gate thresholds. Headings are global Godot yaw, rounded to the nearest degree.

| Gate | Implemented map X, Z | Planned → implemented yaw |
|---|---:|---:|
| G01 | −160.9, −116.8 | 80° → 69° |
| G02 | −17.7, −141.6 | 45° → 53° |
| G03 | −201.0, −50.9 | 135° → 128° |
| G04 | −106.5, −40.3 | 45° → 32° |
| G05 | 152.9, −71.4 | 0° → −4° |
| G06 | 125.6, −32.9 | 100° → 99° |
| G07 | −56.0, −2.9 | 85° → 68° |
| G08 | 50.2, 6.9 | 10° → 27° |
| G09 | −202.8, 73.3 | 135° → 127° |
| G10 | −136.4, 75.7 | 45° → 57° |
| G11 | 148.4, 44.5 | 45° → 57° |
| G12 | 185.5, 66.8 | −45° → −11° |

- Gate pivots were fitted to the actual cliff foot and joined to the original frames with level aprons. Road ends were shifted to the fitted thresholds (about 3–11 m). G05 retains a short bend into the gate. Minor outer-cliff slices at G09/G12 remain as deferred improvements.
- B01–B04 sit north of the village road, facing the open plaza. B05 moved about 2.6 m to fit the cliff; its entrance faces south to the upper road. All five are existing, unscaled assets. Workshop is not a Fabricator replacement.
- All 20 authored routes remain. S02's western crater approach moved about 5 m south to avoid a steep sliver; the crater crossing and northern bypass are both retained. The movement boundaries now follow the cliff foot and leave gate and building approaches open.
- At acceptance all 12 gates were closed and inactive. The Mining I/II industrial frames are an approved reuse; no standalone mining gate exists. The eight future entrances are unassigned.
- The Fabricator canopy, equipment and character are missing, as are the planned communications dish and antenna. No replacement assets or narrative roles were added.

## v0.3 campaign link (G01)

G01 Manufacturing Facility is linked to the playable Transfer Facility exit. Players arrive on its apron facing the overworld; after the first arrival the gate leads back to the Transfer Facility. The gate placement, terrain, roads and buildings are unchanged. G02–G12 stay closed and inactive; no dungeon destinations were added. See [Act I](../../../../lore/campaign/act-1-mars.md#v03-campaign-link-transfer-facility--g01). The planning JSON's `"interaction"` value for G01 records the original import and is not updated.

## v0.3 story placement (WP3)

The game's `scenes/parts/albedo_c3_story.tscn` part holds the editable story placements: Johann on the central plaza, Hannes near the workshop, Willi near the residential buildings, the outpost access terminal (existing wall terminal prop) and the trigger areas for the outpost, the settlement and the G09 Mining Complex I approach. Terrain, roads, buildings and gates are unchanged; G09 stays closed. See [Act I](../../../../lore/campaign/act-1-mars.md#v03-story-progression-wp3).

## v0.3 encounters (WP4)

The game's `scenes/parts/albedo_c3_encounters.tscn` part holds 42 editable encounters with 245 individually placed robots in nine region folders. Each folder holds the encounter markers with their spawn markers and optional patrol waypoints. The [encounter overview](Albedo_C3_Encounters_v03.png) is an orthographic review snapshot, north up, showing the implemented spawns, patrol routes and IDs. It is not an editable source. Terrain, roads, buildings and gates are unchanged, and the Mining Settlement stays enemy-free. See [Act I](../../../../lore/campaign/act-1-mars.md#v03-overworld-encounters-wp4).

## Deferred improvements

Known limitations accepted with v0.3. The game repository's `docs/development-status.md` tracks them in detail.

- Natural cliff integration of buildings B01–B05, replacing the rectangular building recesses.
- Local cliff artifacts, particularly around G09 and G12.
- Additional large-scale terrain material variation. An alternative shader variation is kept unapplied in the game repository for future evaluation.
- Missing Fabricator and communications dish and antenna assets.
- Godot exit-time resource cleanup warnings.
- Outstanding regression test limitations, including the open two-computer network playtest.
