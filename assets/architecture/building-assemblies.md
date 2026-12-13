# Building Assemblies — Early Access

Keep production effort low. Create four reusable building templates for Acts I–III (Albedo, Europa, Earth), not separate planet-specific building libraries.

| Template | Albedo example | Europa example | Earth example |
| --- | --- | --- | --- |
| Habitat | Mining settlement housing | Personnel accommodation | Residential building |
| Workshop | Repair workshop | Maintenance station | Workshop |
| Storage Building | Material storage | Supply depot | Logistics building |
| Technical Building | Communications station | Research station | Technical facility |

Examples are illustrative, not mandatory campaign locations.

Compose buildings from the [parametric architecture kit](README.md). Support variable dimensions, independent architectural styles, and reuse of essential props. Differentiate locations through materials, lighting, surroundings and signage rather than unique geometry. Start with one reusable template per type.

Only provide accessible interiors where gameplay requires them. Keep furnishings minimal. Small accessible buildings remain in the exterior level, with roofs hidden when needed for gameplay visibility. Larger dungeons remain separate instances. Special facilities can extend these templates where necessary.

Show all four templates in the Asset Showcase and demonstrate reuse across the first three acts. Do not require production of every style/planet combination. Planet-specific extensions and Act IV buildings are deferred until needed.

## WP6 implementation status

**Status:** completed and approved for all four buildings (WP6, WP6.0 and WP6.1). Visual targets: the approved [building assemblies reference](building_assemblies_reference.png) and, from WP6.1, the [exterior buildings reference](exterior_buildings_reference.png).

| Template | Footprint | Vertical walls / eaves |
| --- | --- | --- |
| Habitat | 6 x 8 m | 2.5 m / 2.5 m |
| Workshop | 10 x 12 m | 2.5 m / 3.5 m |
| Storage Building | 8 x 12 m | 2.5 m / 3.5 m |
| Technical Building | 6 x 6 m | 2.5 m / 2.5 m |

- Each template is a reusable, editor-editable scene. It is assembled from existing walls, floors, automatic doors, windows, wall signs, painted colour stripes, WP5.3 lights and WP5.1/WP5.2 props, plus the WP6.1 roof and frame components. Dimensions stay on the architectural components; there is no building generator.
- All four use the WP6.1 Industrial Outpost architecture (see below). The earlier flat roof with parapet, accent corner caps and rooftop equipment is no longer used.
- Accent colours: OmniX Red, Mining Ochre, Research Petrol, Neutral Grey or custom. One Inspector property drives the painted surfaces and the reused props and lights.
- Access modes, independent of type:
  - **Closed:** locked door, hidden interior, roof always visible.
  - **Accessible:** walkable interior; the roof fades smoothly while the local player is inside.
  - **Separate Instance:** roof visible; closed, unlocked door without a walkable interior; the entrance trigger (target scene and spawn configurable in the Inspector) requests a scene transition for the local player only.
- In every mode the roof also fades while it hides the local player from the camera, consistent with the existing wall fade.
- Roof visibility is local to each player in multiplayer and never replicated.
- Interiors stay functional and minimal, with no new furniture.
- Showcase: the templates are shown in a dedicated Buildings Showcase rather than the Asset Showcase. Both existing showcases are unchanged. Cross-act material variations are deferred to campaign level design.
- Deviations from the reference:
  - automatic sliding doors instead of roll-up doors;
  - no skylights, antennas or other rooftop equipment.
- Limitations:
  - the roof shell has no collision;
  - the roof camera fade covers the local player only;
  - Separate Instance provides the prepared entrance as specified, but does not yet load an interior scene. The transition belongs to a later level/instance work package.

## WP6.1 Industrial Outpost exterior

**Status:** completed and approved for all four buildings.
Visual target: the approved [exterior buildings reference](exterior_buildings_reference.png).
Surface sources: [industrial_exterior_wall_original.png](industrial_exterior_wall_original.png)
and [industrial_exterior_roof_original.png](industrial_exterior_roof_original.png).

- New reusable architectural components:
  - exterior walls with weathered metal cladding;
  - end walls with chamfered upper corners;
  - a dark metal roof with longitudinal profiles and 45° chamfered eaves;
  - external structural frames that follow the building silhouette.
- All of them use actual geometry and can be edited in the Inspector.
- Exterior and interior wall surfaces are configured independently. The interior keeps the existing wall kit.
- Frame and roof defaults:
  - profile width 0.35 m, profile depth 0.20 m, profile spacing 2.50 m;
  - chamfer angle 45°, chamfer height 0.60 m, roof thickness 0.20 m.
- Production textures are albedo, normal and roughness for the wall and roof, plus neutral paint maps. The originals are preserved.
- All four buildings use the new exterior, without tiled roofs, accent corner caps or rooftop equipment. The approved Workshop appearance is unchanged. Habitat and Technical Building have 2.5 m eaves, so only the 0.4 m chamfered upper end walls rise above their vertical walls; they carry a smaller building code and one entrance light.
- The access modes, collision, roof fade and local multiplayer visibility are preserved.
- Applied to all four buildings (refined on the Workshop prototype):
  - **Vertical walls:** straight, 2.5 m high, each one full interior wall panel. There are no stacked, shortened or stretched panels, and the walls are separate from the roof structure. The exterior silhouette is unchanged.
  - **Roof assembly:** one visual unit, made up of:
    - the roof surfaces and chamfers;
    - the roof trim (longitudinal profiles and closing faces) and any attachments under the roof;
    - the upper end-wall and side-wall sections with their paint. Their inner faces continue the exterior cladding, so no interior panels are stretched;
    - the upper structural frames;
    - the ceiling light housings.
  - **Roof assembly fade:** all parts use one shared opacity and a synchronized transition. The assembly ends fully visible or fully hidden. The interior lights keep shining. The vertical walls keep their own camera fade, and visibility stays local to each player. The upper walls and ceiling light housings keep their collision.
  - **Entrance:** the automatic door at the kit's standard 2.5 m height (4.2 m wide on Workshop and Storage, 2.7 m on Habitat and Technical Building) and 1.2 x 1.0 m windows centred in the panel row. The building code sits on the west accent panel below 2.5 m. Nothing crosses the 2.5 m split, so nothing disappears with the roof.
  - **Structural frames:** lighter anthracite with the existing industrial metal texture, subtle 45° edge bevels, and unchanged profile dimensions and spacing.
  - **Wall occlusion:** each vertical wall fades as one unit to the existing 10 % occluded opacity: cladding, painted surfaces, windows, signage, trim, wall-mounted lights and the structural frame legs linked to that wall. No opaque structural element remains in front of a faded wall.
  - **Accent changes while faded:** rebuilt parts keep the current roof or wall fade, and the new accent colour shows correctly after recovery.
- Deviations from the reference:
  - accent paint follows each building's accent (Mining Ochre on the Workshop) instead of red;
  - no diagonal hazard stripes;
  - no ridge vents, skylights, antennas, light bar or garage doors (deferred as requested);
  - simple bevelled rectangular frame profiles;
  - the 2.5 m walls use the standard 2.5 m door height. The row-centred windows interrupt the accent band on the east side;
  - Habitat and Technical Building have no upper accent panels.
- Limitations: on 2.5 m eaves the frame legs end about 8 cm below the wall top, where the mitred eave joint belongs to the roof assembly; paint across wall ends is verified in Forward+ only.

## WP6.0 Painted surfaces

**Painted** is the standard appearance of the Colour Stripe component. It represents paint instead of a raised strip:

- configurable colour, opacity, position, width and height;
- no added thickness;
- the underlying seams and weathering stay visible through a neutral paint map tinted with the colour;
- continuous areas across several wall segments;
- compatible with camera-dependent wall fading.

There are no colour-specific textures and no palette system. Existing usages are migrated: all four buildings and the Asset Showcase branding walls render painted stripes. No campaign scene uses the component. Turning Painted off restores the former raised strip.

## WP6.2 Dungeon entrances

**Status:** completed and approved. Visual target: the approved [dungeon entrances reference](dungeon_entrances_reference.png).

Three reusable, editor-editable entrance scenes. They are assembled from existing walls, structural frames, painted surfaces, automatic doors, WP5.3 lights, cliff and rock assets and floor materials. No new textures.

| Entrance | Clear width x height | Walkable depth | Character |
| --- | --- | --- | --- |
| Industrial | 4 x 2.5 m | 4 m vestibule, 0.25 m façade recess | enclosed technical entrance: automatic door, exterior cladding, chamfered head wall, structural frame, painted accent panels, wall lights, short clad vestibule; rock fitted directly to the structural frame |
| Mining | 4 x 3 m | 6 m | open tunnel with chamfered industrial support frames (accent bands) that carry the surrounding rock, natural rock, dirt floor, warm lights |
| Natural Cave | 4 x 3 m | 6 m | irregular cave opening in generated low-poly rock; sandstone, grey rock or ice material |

- All dimensions stay configurable: clear width, clear height, walkable depth, the dark recess behind it, and the size of the rock mass.
- Also configurable in the Inspector:
  - rock and floor materials;
  - rock seed and roughness;
  - pier, head and frame spacing, and the industrial façade recess in metres (default: 0.25 m);
  - accent colour, using the same four accents and custom colour as the buildings;
  - camera-dependent fading (off by default).
- The rock mass and the reused cliff wings integrate into straight cliff formations without visible gaps. The portal face follows the cliff slope. At the industrial and cave portals, existing rubble clusters cover the base joints beside the opening; they are kept clear of the walkable floor. The mining tunnel has no rubble.
- Industrial: the cladding's outer face sits 0.25 m behind the portal by default, with its structural frame in front, similarly to the first mining support frame. Rock fits directly to the frame's outer contour, with slight intersections but no gaps or flared overhang obscuring the façade, door or lights. The configurable recess does not shorten the original 4 m vestibule. The vestibule side walls start at the back face of the façade piers, so no wall face lies flush with the painted façade, the door reveals or the pier tops (avoids z-fighting beside the door).
- Mining: the rock opening follows the outer contour of the support frames and slightly intersects them, so the frames visibly carry the rock. The clear tunnel is unchanged.
- The walkable section has floor, wall, ceiling and end collision. The clear opening stays free.
- From the gameplay camera, every entrance stays fully visible by default: rock mass, wings, ceilings, structural frames and façades do not fade, even while they hide the player inside. A `CameraFade` Inspector option re-enables the standard camera-dependent fading per entrance. Other assets keep their fading.
- **Transition (prepared only):**
  - each entrance carries the existing BuildingEntrance trigger with a target scene and spawn point;
  - a destination kind (static scene or procedural dungeon) and a dungeon seed support future static and procedural dungeons;
  - the request is local to the player who enters;
  - no transition, dungeon generation or campaign integration is implemented yet.
- **Building Showcase:** four examples on one cliff line:
  - the Industrial Entrance in sandstone;
  - the Mining Entrance in sandstone;
  - a Natural Cave Entrance in grey rock;
  - a Natural Cave Entrance in ice.

  They are shown under daylight and artificial lighting. The buildings and the other showcases are unchanged.
- **Deviations from the reference:** no crystals, icicles, mining machinery or decorative props. The industrial entrance is a short vestibule rather than a full facility. The caves use generated low-poly rock.
- **Limitations:**
  - transitions are not implemented;
  - the rock mass has a flat top;
  - automatic wing fitting assumes a straight cliff line;
  - only the industrial entrance has a door.
