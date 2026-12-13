# Work Package: Asset Library & Showcase

## Goal
Establish a reusable asset library and a development-only, walkable showcase for visual acceptance under gameplay conditions.

## WP1 â€” Showcase foundation
- Accessible from the Developer Menu, with normal player movement and gameplay camera.
- Clearly labeled, extensible sections for terrain and floor materials.
- Approximately 10 Ã— 10 m terrain samples, including representative paths and transitions.
- Switchable daylight and artificial interior lighting.
- Use actual shared game resources, not showcase-only copies.
- Start with existing sand, sand paths and industrial floor tiles; preserve their appearance.
- Keep the showcase independent of campaign progression and saves.

## WP2 â€” Ground and floor materials
Follow the [material catalog](ground-floor-materials.md). Inventory existing resources first, reuse them where suitable and consolidate shared resources without changing their approved appearance. Add missing Act I materials first, then remaining materials. Space station flooring is optional.

## WP3 â€” Parametric architecture kit
Follow the [architecture kit](architecture/README.md). Reuse existing modules and extend the showcase with individual modules and an assembled test room. Architectural styles define their own materials and colours; branding and markings are separate placeable elements. Start with the Industrial style (modular Leftâ€“Centerâ€“Right walls, windows, wall attachments and railings from external source textures), then expand to Laboratory, Residential and Space Station as needed. A Signage & Branding row shows the same neutral industrial wall as Neutral Industrial, OmniX Facility and Mining Facility, using separately placed logos, signs, directional signs and colour stripes with panel-aware placement.

**Status:** Industrial Architecture Kit completed and approved (walls, low walls, windows, wall attachments, railings, ramps, platforms, doors, passages, signage and branding). Laboratory, Residential and Space Station styles remain planned.

## Acceptance
- Existing materials retain their visual appearance in gameplay.
- Each completed material is reusable in levels and visible in the showcase.
- Terrain samples demonstrate their path variants and appropriate transitions.
- Scale, tiling, readability and lighting can be inspected with the gameplay camera.
- Provide gameplay screenshots for PO review.
- New categories can be added without redesigning the showcase.

## Out of scope
Animated models, new bosses, full level redesign, production of props beyond the architecture kit. Exact technical implementation is delegated to development.

## WP4 â€” Environment objects
**Status:** Completed and approved. The kit includes the extracted Albedo assets, large boulders, landmark formations, rubble clusters, natural ascending and descending cliffs, and rock slopes. The walkable Albedo, Europa and Earth showcase landscapes demonstrate Sandstone Light, Sandstone Red, Ice and Grey Rock with matching ground materials.

Use the [environment object kit](nature/README.md) in campaign levels. The documented limitations are accepted; refine terrain transitions during campaign level design rather than extending WP4. Additional vegetation is deferred until needed.

## WP5 â€” Essential props
Follow the [Early Access essential props scope](industrial/essential-props.md). Reuse existing props, prioritize loot containers and lighting, and demonstrate the assets and lighting states in the showcase. Defer extensive decorative libraries.

**Status:** WP5 is completed and approved. The accepted limitations are recorded
in the [essential props scope](industrial/essential-props.md#wp5-completion).

WP5.1 (Loot & Cargo Containers) is completed and approved in the separate
`scenes/showcase_props.tscn`: small cargo crate, large cargo container, equipment
case, and the loot container in closed (cyan lit) and open (unlit) states.
The approved industrial concepts/material references drive the reusable kit.
Old placeholder samples are removed. The original Asset Showcase and campaign
scenes stay unchanged. No loot distribution or inventory integration is included.

WP5.2 (Terminals & Technical Equipment) is completed and approved in the
`TechnicalEquipment` bay: standing and wall terminals, generator and electrical
cabinet, with Inspector accents (red, ochre, petrol, grey), cyan displays and
configurable status lights. It is visual only.

WP5.3 (Lighting) is completed and approved in the `LightingSamples`
bay. It contains wall, ceiling, floodlight and signal fixtures with Inspector
accents, independent light colour, intensity, range, on/off state, optional
shadows, beam angles and steady/blink/pulse modes. It also includes a dark
mining example.

## WP6 â€” Building assemblies
Follow the [building assembly scope](architecture/building-assemblies.md). Create four low-effort reusable templates for Acts Iâ€“III using shared architecture and essential props. Showcase the templates and representative cross-act variations, without requiring every combination.

**Status:** WP6.0, WP6.1 and WP6.2 are completed and approved. The separate `scenes/showcase_buildings.tscn` shows the Habitat (6 x 8 m), Workshop (10 x 12 m), Storage (8 x 12 m) and Technical Building (6 x 6 m), the three access modes (Closed, Accessible with local smooth roof fade, Separate Instance) and the four dungeon entrance examples. The Props Showcase and campaign scenes are unchanged; the Asset Showcase branding stripes now render as painted surfaces. See [implementation status](architecture/building-assemblies.md#wp6-implementation-status).

**WP6.1 / WP6.0:** all four buildings follow the approved [Industrial Outpost exterior](architecture/exterior_buildings_reference.png) of the Workshop prototype: cladding, straight 2.5 m vertical walls, a roof assembly that fades as one unit to exactly 0 or 1 (chamfered profiled roof and trim, upper walls, upper frames, ceiling light housings), and bevelled anthracite structural frames whose legs fade with their wall. Painted is the standard Colour Stripe appearance. See [WP6.1](architecture/building-assemblies.md#wp61-industrial-outpost-exterior).

**WP6.2 (completed and approved):** three reusable dungeon entrances (Industrial, Mining, Natural Cave) that integrate into cliff formations and prepare static or procedural dungeon transitions through the BuildingEntrance trigger. The Buildings Showcase shows the Industrial and Mining entrances in sandstone and the Natural Cave in grey rock and ice. See [WP6.2](architecture/building-assemblies.md#wp62-dungeon-entrances).

## WP7 â€” Industrial environment
**Status:** completed and approved (foundation, structural columns and beams, service floor, industrial pipes and background lights, demonstrated beneath the assembled industrial room in the Asset Showcase).

Surround the playable dungeon areas with a lightweight industrial environment that provides spatial depth and architectural context. Use the approved [industrial environment reference](industrial/industrial_environment_reference.png) as the maximum level of detail; a simpler implementation is preferred. Follow the [level design guidelines](../guidelines/level-design.md).

- Two levels only: the **Gameplay Level** (0 m) and the **Service Level** (initially âˆ’4 m, configurable depth).
- One coherent environment per dungeon instead of isolated backgrounds for individual rooms. The lower floor continues beyond the playable area.
- Visual detail, contrast and lighting stay subordinate to the playable area. Keep a clear separation between playable and non-playable space, and never obstruct the gameplay camera or combat readability.
- Simple reusable components: foundation beneath playable floors, rectangular structural columns, horizontal and diagonal structural beams, a darker service floor based on the industrial floor, industrial pipes with occasional connection rings, and subdued warm background lights based on the wall lights.
- Sparse supports and occasional large pipes. Reuse existing assets and materials; no new textures. Inaccessible environment components need no collision.
- Demonstrated beneath and around the assembled industrial room in the Asset Showcase, under daylight and artificial lighting, with the 42-degree gameplay camera.

Out of scope: new textures, additional underground levels, machinery, tanks, complex pipe networks, service catwalks and additional railings, animations, particles, fog and atmospheric effects, procedural environment generation and campaign scene migration. Keep the environment static and editor-visible.

## Asset Library completion
**Status:** the initial Asset Library (WP1–WP7) is completed and approved. The final review confirmed that buildings, dungeon entrances, architecture, props, rocks, cliffs and lighting are reusable PackedScene assets without showcase or campaign dependencies, and that all three showcases preserve clean asset references, so source changes propagate while intentional Inspector settings remain.

Deferred to later campaign work (tracked in GitHub):
- #140 Albedo level: instance the reusable nature assets instead of flattened copies (Albedo redesign).
- #141 Level generator: save components as PackedScene instances (before further procedural dungeon development).
- #142 Walker Bay: replace inline primitives with reusable assets (Transfer Facility redesign).
- #143 Demo scenes: use instances for doors, props and spawn points (when next modified).

Accepted limitations: WP5 prop scenes embed their generated meshes, so identical sub-meshes are duplicated per asset scene; the shared automatic door has hidden coplanar end faces that are never visible.
