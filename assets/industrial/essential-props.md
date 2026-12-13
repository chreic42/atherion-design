# Essential Props â€” Early Access

Reuse existing props first. Limit new assets to gameplay, quests, orientation, combat layout and recognizable locations.

- Loot Container: interactive loot storage, visually distinct from decorative crates; closed and opened states. Rarity variants remain open.
- Cargo Container: simple crates and cargo containers for layout and obstacles.
- Terminal: quest interactions and access control.
- Technical Equipment: generators and other devices only as required by quests.
- Lighting (P0): wall light, ceiling light, floodlight and signal light. Configurable color, intensity, range and on/off state; optional blinking or flickering.

Mining dungeon: use lighting to support atmosphere and navigation. Emergency lighting before power restoration and regular lighting afterward are a proposed quest presentation.

Defer extensive furniture, laboratory equipment, production machinery, pipe/cable kits and decorative props. Existing assets remain usable. Use the materials of the respective architectural style where appropriate. Showcase the essential assets and lighting states using production resources.

## WP5.1 - Loot & Cargo Containers

**Status:** Completed and approved. Implemented from the approved
[container concept](industrial_containers_reference.png) and
[material reference](industrial_crate_material_reference.png) in the approved
open-plan showcase layout.

The game scene `scenes/showcase_props.tscn` supports standalone F6 launch and
Developer Menu access under World > Playtest > Showcases. It reuses the existing
showcase controller, gameplay runtime, camera, controls and daylight/artificial
lighting switch. The existing Asset Showcase and campaign scenes are unchanged.
Containers and technical-equipment bays are each 22 x 22 m; a
48 x 22 m bay is reserved for lighting. All scenery is saved and editor-visible.

The old placeholders are replaced by reusable production scenes:

- Cargo crate: 0.80 x 0.80 x 0.60 m, steel with yellow guards.
- Cargo container: 2.40 x 1.20 x 1.20 m, reinforced steel, yellow guards and stencil.
- Equipment case: 0.60 x 0.40 x 0.30 m, yellow with dark hardware.
- Loot container: 1.20 x 0.70 x 0.70 m, cyan status elements, hollow lined interior
  and independently previewable closed/open lid states. The cyan emissive
  indicators are lit only while closed, so unopened loot is immediately
  recognizable; opened containers keep the same cyan colour and surface with
  only the emission switched off.

Frames, handles, lids, hinges, locks, guards and fasteners are actual low-poly
geometry (approximately 3.1-3.3k triangles per prop). Shared metal/paint finishes,
markings and emission are separate from geometry. The root Inspector configures
materials and the loot lid state/angle; the lid collider follows the hinge.
Scenes and their collision remain fully editable, without runtime generation.

[industrial_metal_original.png](industrial_metal_original.png) and both design
references are preserved unchanged, also in the game's `concept/` directory.
The existing texture workflow extracts unframed metal and derives seamless
1024px albedo, paint albedo, normal and roughness maps; it does not apply the
reference sheet as a box texture. The game repository's `docs/props-showcase.md`
documents production scenes, regeneration, editor controls, earlier inventory
and focused validation.

No loot distribution, opening interaction, inventory integration or campaign
placement is included.

## WP5.2 - Terminals & Technical Equipment

**Status:** Completed and approved. Implemented from the approved
[technical equipment reference](technical_equipment_reference.png).

Four reusable, editor-editable scenes are presented in the `TechnicalEquipment`
bay of `scenes/showcase_props.tscn`; the WP5.1 section is unchanged:

- Standing terminal: 0.60 x 0.50 x 1.40 m, tilted cyan console and keyboard deck.
- Wall terminal: 0.50 x 0.15 x 0.60 m, wall-mounted with keypad and side vents.
- Generator: 2.00 x 1.20 x 1.20 m, skid, engine block, roll cage, cooling vents.
- Electrical cabinet: 1.00 x 0.50 x 1.80 m, twin louvred doors and warning symbol.

Neutral industrial metal reuses the WP5.1 container materials. Frames, panels,
handles, vents and structural details are actual low-poly geometry
(approximately 1.2-2.6k triangles). Inspector properties set the accent
(OmniX red, mining ochre, research petrol, neutral grey or custom). Displays
use dark petrol glass with bright cyan interface elements (cyan by default,
independent of the accent). Overlapping parts have no coplanar faces, which
prevents Z-fighting. Status-light colour
and on/off state are configurable. Warning symbols, hazard stripes and branding
are separate from the base textures. Collision uses simple boxes.

Visual only: static display graphics, with no interaction, animation, quest
logic, power simulation or multiplayer synchronization. WP5.3 (Lighting) has not started; its visual concepts are approved separately first.
