# Level Design — Editor First

These requirements apply to all campaign acts.

- **Editor First:** Godot is the primary level authoring environment. Campaign terrain, roads, architecture, environment objects, props, lighting, encounter placement and dungeon entrances must be visible and editable in the editor.
- **Static by Default:** Albedo, Europa, Earth and the space station, as well as story and quest dungeons, are authored and persisted as static Godot scenes. Their base geometry and authored placements must not require runtime generation.
- **Procedural by Exception:** Runtime layout generation is reserved for explicitly procedural dungeons. Editor previews for those dungeons are optional.
- **Development-time generation:** Tools may generate terrain, distribute objects, assemble buildings or generate dungeon layouts, provided the resulting content is saved as editable scenes.
- **Reusable Assets:** Use shared scenes and parametric components. Their authored geometry must be visible in the editor.
- **Version Controlled:** Persist authored levels and their required resources in the game repository.
- **Separation of Geometry and Gameplay:** Static geometry does not prohibit dynamic enemies, randomized loot, doors, quest state or other runtime gameplay.

Act I's Transfer Facility, Mining Complex, Communications Outpost and Transfer Station are static, editor-visible quest locations.

Organize scenes into understandable groups for terrain, environment, roads, buildings, props, lighting, encounters, locations and navigation as appropriate. Exact node hierarchy and terrain technology are implementation decisions. Terrain3D is not mandated.

## Incremental level design
Follow the [Level Designer specification](../levels/README.md). Static and generated-static campaign layouts remain persistent and editor-visible; procedural runtime layouts are reserved for explicitly procedural content.

## Camera-aware layout and world boundaries
Design for the actual gameplay camera. Keep players, enemies, NPCs and interactable objects visible during normal gameplay. Place tall buildings and rocks preferentially behind or beside playable areas, leaving the foreground open. Existing occluder transparency is a fallback, not a normal layout strategy. For Albedo, terrain should generally rise toward screen top/left and descend toward screen bottom/right. Prefer rising rock walls at rear boundaries and descending cliffs at foreground boundaries. All playable boundaries must prevent unintended traversal; visual terrain may extend beyond them. Verify visibility and navigation in Godot, especially in the settlement and combat areas.

## Visual continuation beyond playable space
The visible world should extend beyond the playable layout. Avoid isolated rooms surrounded by a featureless black void. Use subdued structural foundations, lower service decks, rock masses or adjacent authored spaces as appropriate. Preserve gameplay readability and existing room connections. Non-playable scenery must not imply accessible routes. Prefer reusable dungeon-wide scenery over per-room decoration. The Transfer Facility visual reference is [transfer-facility-environment.png](transfer-facility-environment.png). Industrial dungeons use two levels, a Gameplay Level and a Service Level, as defined in [WP7](../assets/asset-library-showcase.md#wp7--industrial-environment) with the [industrial environment reference](../assets/industrial/industrial_environment_reference.png). Warm-white local lighting, cyan technical accents and dark industrial infrastructure are the target direction. Exact geometry, lighting and detail budgets remain open. Room-based visibility is not required for the initial implementation.

## Reference by Default — Copy only by Exception

Use reusable assets as PackedScene instances rather than flattened or independent copies. This applies to manually authored levels, showcase builders, development-time generators, generated-static layouts and procedural dungeon generation. Persist scene references when saving generated layouts. Preserve intentional instance-specific Inspector overrides while allowing source asset changes to propagate. Copying or flattening reusable assets requires a documented justification. Follow the [Asset Standards](asset-standards.md) for shared resources and instance isolation.
