# Work Package: Asset Library & Showcase

## Goal
Establish a reusable asset library and a development-only, walkable showcase for visual acceptance under gameplay conditions.

## WP1 — Showcase foundation
- Accessible from the Developer Menu, with normal player movement and gameplay camera.
- Clearly labeled, extensible sections for terrain and floor materials.
- Approximately 10 × 10 m terrain samples, including representative paths and transitions.
- Switchable daylight and artificial interior lighting.
- Use actual shared game resources, not showcase-only copies.
- Start with existing sand, sand paths and industrial floor tiles; preserve their appearance.
- Keep the showcase independent of campaign progression and saves.

## WP2 — Ground and floor materials
Follow the [material catalog](ground-floor-materials.md). Inventory existing resources first, reuse them where suitable and consolidate shared resources without changing their approved appearance. Add missing Act I materials first, then remaining materials. Space station flooring is optional.

## WP3 — Parametric architecture kit
Follow the [architecture kit](architecture/README.md). Reuse existing modules and extend the showcase with individual modules and an assembled test room. Architectural styles define their own materials and colours; branding and markings are separate placeable elements. Start with the Industrial style (modular Left–Center–Right walls, windows, wall attachments and railings from external source textures), then expand to Laboratory, Residential and Space Station as needed. A Signage & Branding row shows the same neutral industrial wall as Neutral Industrial, OmniX Facility and Mining Facility, using separately placed logos, signs, directional signs and colour stripes with panel-aware placement.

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

## WP4 — Environment objects
Follow the [environment object kit](nature/README.md). Inventory and reuse existing assets, prioritize Albedo rock geometry, and add individual samples plus a composed landscape to the showcase. Verify visual consistency and collision behavior. Vegetation is deferred until needed.

## WP5 — Essential props
Follow the [Early Access essential props scope](industrial/essential-props.md). Reuse existing props, prioritize loot containers and lighting, and demonstrate the assets and lighting states in the showcase. Defer extensive decorative libraries.

## WP6 — Building assemblies
Follow the [building assembly scope](architecture/building-assemblies.md). Create four low-effort reusable templates for Acts I–III using shared architecture and essential props. Showcase the templates and representative cross-act variations, without requiring every combination.

## WP7 — Industrial environment & depth
Create one manually authored industrial test room in the showcase to evaluate visual continuation beyond playable space. Follow the [level design guidelines](../guidelines/level-design.md) and the Transfer Facility concept reference (image pending).

- Elevated playable floor with visible foundation and a lower, non-playable technical environment.
- Simple reusable supports, pipes and platforms; reuse existing assets where suitable.
- Subdued surrounding geometry, atmospheric lighting and clear separation of playable space.
- Evaluate with the proposed 42-degree gameplay camera and provide screenshots for PO review.
- Preserve visibility of players, enemies, doors and adjacent routes.

This is a visual prototype, not a production environment kit. Defer automated placement, extensive decorative assets and campaign-wide rollout until visual acceptance. Keep the scene static and editor-visible.
