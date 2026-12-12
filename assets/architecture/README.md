# Parametric Architecture Kit

## Principles
Extend the existing parametric walls, floors, automatic sliding doors and ramps rather than replacing them. Preserve their approved appearance and gameplay behavior. Separate geometry, architectural style, branding and lighting. Each architectural style defines its own materials and colours; there are no independent colour palettes or palette shaders.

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

## Materials, branding and markings
Architectural styles define their own materials and colours. Base textures must not contain text, numbers, logos, symbols or coloured markings. Branding, logos, signage and safety markings are separate, placeable elements that can be added per location or faction. A dedicated signage library is not required yet. Do not bake faction colours into reusable geometry.

## Signage & Branding
The same neutral architecture represents different locations and organisations through separately placed elements. They are never part of the base textures and do not use colour palettes, accent masks or palette shaders.

| Component | Purpose | Configuration |
|---|---|---|
| Wall Signage | Sector numbers, room names, facility identification | Text, font, font size, text colour, optional backing plate |
| Wall Logo | Organisation logos (e.g. the [OmniX wordmark](../../branding/omnix/omnix-logo.svg)) | Image, width (height follows the image), position |
| Colour Stripe | Organisation or zone colours | Length, height, colour; one continuous strip across several wall elements without gaps |
| Directional Signage | Wayfinding | Text, arrow direction (left, right, up, down), size, colour, optional backing plate |

- Mount signage on the wall face, as children of the wall so it fades with occluding walls.
- Use existing fonts (Orbitron, Rajdhani, Inter) and approved brand colours. OmniX: white wordmark with red X, restrained red stripes, graphite plates. Mining facilities: amber or ochre stripes and signage.
- Keep it simple: this is a proof of concept, not a full signage library.

## Modular industrial wall system
**Status:** Completed and approved. The Industrial style is the reference implementation for the remaining architectural styles.

Industrial walls use a Left–Center–Right panel layout from externally generated source textures (see [asset creation workflow](../../workflows/asset-creation.md)).

- The wall length is divided evenly into wall elements of a configurable width (default 2.5 m). Panel boundaries are never cut off.
- Each element shows the Left and Right panel boundaries at their physical width; the seamless Center repeats horizontally between them. Very narrow elements (below about 1.2 m) compress the boundaries.
- Standard walls are 2.5 m high and 0.4 m thick. Taller walls stack whole panel rows. Low walls (1.0 m) use a dedicated low panel texture.
- Caps, end faces, window reveals, window frames and railings share one trim material. Trim details already present in the source texture are not duplicated as geometry.
- Windows are placed as wall children: the wall receives an actual opening; the window adds a geometric frame and transparent glass.
- Ventilation grilles, service hatches and wall lights are independent, decorative wall attachments. Wall lights have configurable emission, light colour, intensity and range.
- Railings follow the approved [industrial railing reference](./industrial_railing_reference.png): bevelled posts on bolted base plates, a profiled handrail (about 0.10 × 0.065 m) and two intermediate rails. Ramps and platforms use the same design; on ramps the posts stay vertical while the rails follow the slope. Length, height and post spacing are configurable.

### Panel-aware placement
Individual wall panels (wall elements) are the architectural alignment grid.

- Centre windows, wall lights, ventilation grilles, service hatches, signage and logos horizontally within their wall panel by default.
- Centre windows vertically within their panel row. A window must fit entirely inside one panel, without crossing structural panel boundaries or trim; the usable clear width is about the panel width minus 1.06 m (about 1.44 m for a 2.5 m panel). Use wider wall elements when wider windows are required (for example, a 5 m element for a 3 m window).
- The mounting height of wall attachments stays independently configurable. Default heights: ventilation grilles and service hatches about 0.75 m, wall lights about 2.15 m (centre above the floor).
- Manual placement remains possible in the editor. Wall-mounted components offer a simple “Centre in panel” action; there is no automatic placement or snapping system.
- Continuous colour stripes may intentionally cross panel boundaries.

## Showcase
Extend the [Asset Showcase](../asset-library-showcase.md) with individual modules and a common assembled test room per architectural style, compared under consistent daylight and interior lighting. Use actual production resources. Validate connections, scale, collisions, readability and existing appearance before expanding production.

## Barriers & Partitions
Initial scope:
- Solid Wall: freestanding concrete or metal perimeter walls.
- Glass Partition: transparent framed partitions.
- Railing: safety barriers for platforms, ramps and stairs.
- Security Gate: operable gates in perimeter walls.
- Barricades & Bollards: road barriers and movable obstacles.
- Energy Barrier: reuse existing force fields where suitable.

Reuse existing parametric components where practical. Support configurable length, height, thickness, post spacing and material where applicable, including corners, ends and transitions. Glass transparency and active energy barriers must remain visually readable. Solid walls block movement and sight; transparent barriers block movement without obscuring sight. Projectile blocking remains open. Use the materials of the respective architectural style.

Security Fence and Room Divider are deferred and excluded from initial scope.

Extend the architecture showcase with exterior walls, gates and barriers and interior glass partitions. Demonstrate railings and energy barriers as well.
