# Parametric Architecture Kit

## Principles
Extend the existing parametric walls, floors, automatic sliding doors and ramps rather than replacing them. Preserve their approved appearance and gameplay behavior. Separate geometry, architectural style, palette, branding, wear and lighting.

## Architectural styles
| Style | Direction |
| --- | --- |
| Industrial | Robust, functional, heavy technical components; existing appearance is the baseline |
| Laboratory | Clean, precise technical surfaces and glass |
| Residential | Warm, quiet, functional civilian architecture |
| Space Station | Refined technical surfaces and integrated lighting |

## Modules
Reuse walls, floors, automatic doors and ramps. Extend the kit with open passages, windows, railings, stairs, roofs/ceilings and supports as needed. Low walls and platforms should reuse existing parametric components where suitable. Share geometry across styles where practical; allow distinct geometry when the style requires it.

Retain the existing 1 m layout grid and variable dimensions. The approved interior defaults below supersede the historical wall and door dimensions. Floor thickness remains 0.45 m as an existing reference.

## Approved interior dimensions
| Element | Default |
| --- | --- |
| Wall height | 2.5 m |
| Wall thickness | 0.4 m |
| Door height including frame | Matches wall height |
| Door depth | 0.28 m |

| Door variant | Clear opening | Frame width |
| --- | --- | --- |
| Narrow (minimum) | 1.8 m | 2.0 m |
| Standard (default) | 2.5 m | 2.7 m |
| Wide | 4.0 m | 4.2 m |

Door width and height remain independently configurable. Larger dimensions are allowed for special rooms and industrial halls. Use one door per ordinary room connection. These defaults were visually reviewed in the interior demo with the unified 42-degree gameplay camera. Occluding walls fade to 10% opacity. Preserve the existing fade transition and opacity settings for other objects and units.

## Palette system
Follow [environment design](../../branding/environment-design.md). Architectural styles and palettes are independent. Support primary, secondary, structural, accent, emissive and metal material roles where applicable. Neutral/Albedo, OmniX, Unbound, High Security and Neutral/Cool are candidate palettes; exact values remain open except established brand colors. Keep wear, dirt, lighting and signage independent. Do not bake faction colors into reusable geometry.

## Showcase
Extend the [Asset Showcase](../asset-library-showcase.md) with individual modules and a common assembled test room. Allow switching architectural style and palette independently, and compare under consistent lighting. Use actual production resources. Validate connections, scale, collisions, readability and existing appearance before expanding production.

## Barriers & Partitions
Initial scope:
- Solid Wall: freestanding concrete or metal perimeter walls.
- Glass Partition: transparent framed partitions.
- Railing: safety barriers for platforms, ramps and stairs.
- Security Gate: operable gates in perimeter walls.
- Barricades & Bollards: road barriers and movable obstacles.
- Energy Barrier: reuse existing force fields where suitable.

Reuse existing parametric components where practical. Support configurable length, height, thickness, post spacing and material where applicable, including corners, ends and transitions. Glass transparency and active energy barriers must remain visually readable. Solid walls block movement and sight; transparent barriers block movement without obscuring sight. Projectile blocking remains open. Apply independent style and palette selection where suitable.

Security Fence and Room Divider are deferred and excluded from initial scope.

Extend the architecture showcase with exterior walls, gates and barriers and interior glass partitions. Demonstrate railings and energy barriers as well.
