# Aetherion Level Designer v1

The design repository stores incremental, machine-readable level designs in YAML. JSON Schema validates the definitions; deterministic SVG plans provide a reviewable visual representation. Godot remains the actual level editor.

## Conventions

- Meters; Godot-compatible X/Z horizontal and Y vertical axes. Overworld origin at its center. Rotation in degrees.
- Stable unique object IDs within each level.
- Explicit positions, dimensions and properties; independently visible layers.
- Identical input and renderer version produce identical SVG output.
- Change only selected objects and necessary dependencies. Do not regenerate unrelated geometry or overwrite manual Godot edits.
- Version approved definitions and generated plans in Git.
- YAML specifies design intent; Godot scenes own concrete production geometry. No automatic bidirectional synchronization is required.

## Creation modes

- static: authored persistent layout, including campaign worlds and the initial escape from the Transfer Facility.
- generated_static: optional development-time generation followed by saving and editing the resulting layout; no automatic regeneration.
- procedural: runtime-generated optional dungeons; reproducible with identical seed, generator version and inputs.

All modes share assets and gameplay components where practical. Quest dungeons must be fully visible and editable in Godot.

## Initial scope

Define schema and validation, deterministic SVG renderer, independent layer visibility and Copilot handoff. Layers: terrain, ground, roads, environment, architecture, props, encounters, gameplay and annotations. Extend the model incrementally as real level designs require it. Full graphical HTML editing and external 3D preview are out of scope initially.

The schema and renderer are not yet implemented. First target designs: Albedo overworld and Transfer Facility.

## Required views
Top View and Isometric View are equally required deterministic projections of the same YAML definition. Isometric View must match the actual gameplay camera orientation and represent terrain elevations and object heights. Preserve stable geometry and IDs across both views. Camera parameters must be verified against the game before implementation.

## Gameplay camera reference
Use [camera profiles](camera-profiles.yaml) for perspective previews. Distinguish whole-level overview from exact gameplay framing at a selectable player anchor. Screen top/left correspond generally to negative X; screen bottom/right to positive X. Verify local occlusion in gameplay.
