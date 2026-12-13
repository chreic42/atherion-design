# Asset Standards

Build reusable modular objects for authored levels and procedural dungeons. Separate geometry, material variants and gameplay placement. Define dimensions in meters, pivots, connection points, collision requirements and reference images. Agree grid sizes and module dimensions before production. Keep silhouettes readable from the gameplay camera.

Start with the [ground and floor material library](../assets/ground-floor-materials.md) and [Asset Showcase](../assets/asset-library-showcase.md), then validate a small industrial modular kit before expanding. Technical budgets and export conventions remain open.

## Reference by Default — Copy only by Exception

- Instantiate reusable assets and nested components from their original PackedScenes. Do not flatten or duplicate them by default.
- Share materials, textures, meshes and scripts where appropriate.
- Use Inspector properties and targeted overrides for instance-specific configuration. Avoid redundant overrides that pin source defaults, scripts or groups.
- Keep shared resources immutable during instance-specific changes; isolate mutable material and visibility state per instance as needed.
- Preserve references in authored scenes and generated scenes, including scenes persisted by development-time tools and showcase builders.
- Ensure source asset improvements propagate to existing instances unless an intentional override applies. Document justified exceptions to reference-based reuse.
