# Level schema v1 — initial overworld subset

All horizontal coordinates are [x,z] in meters, north is negative Z. Rectangles use center positions and [width,depth]; rotation is degrees about Godot +Y. Elevations are absolute relative to level origin. Terrain polygons express design regions, not a finished heightfield; slope interpolation remains unspecified.

Roads use explicit centerline points; optional from/to reference location IDs. Moving a location does not implicitly rewrite roads: update affected endpoints explicitly. Ground and terrain polygons are independent layers. Stable IDs are unique across all object collections in a level.

JSON Schema checks structure. Semantic validation must additionally check unique IDs, references, bounds and polygon validity. The renderer must preserve explicit geometry and stable layer order. This initial subset does not yet describe dungeon rooms or procedural generator parameters. Do not treat schema acceptance as production readiness.

Schema and renderer evolution must preserve existing authored layouts; no automatic regeneration of unrelated objects.

## Required next schema extension
Before implementing the renderer, extend the schema to express gameplay camera reference, terrain elevations, object heights, boundary segments and playable bounds. Both top and isometric views must use the same authored geometry. Exact camera parameters and terrain interpolation remain open. The existing JSON schema has not yet been extended for these fields.
