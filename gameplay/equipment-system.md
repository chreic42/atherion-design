# Equipment system

Six permanent components, each with exactly one chip socket, available from the beginning. No hardware levels or socket unlock progression.

| Component | Shape | Base chip attribute |
| --- | --- | --- |
| Head | Triangle | Armor |
| Torso | Square | Health |
| Arms | Horizontal rectangle | Damage |
| Legs | Vertical rectangle | Armor |
| Core | Hexagon | Health |
| Weapon | Trapezoid | Damage |

Chips are physical, reusable, component-specific items. Each has Generation 1–4 and Revision I–V, with deterministic base values. No Common chips, random rolls, hybrid chips or item level requirements. All drops start at Rev I. Higher generations can drop directly. Generation affects only firmware socket count; revision alone determines the base chip attribute.

Players equip, remove and swap chips directly in Inventory. Empty sockets grant no chip bonus. Generation and revision fusion are deterministic merchant services planned for v0.4. Two chips of identical component, generation and revision plus Scrap produce one chip with the chosen axis increased by one; the other axis remains unchanged. Gen 4 and Rev V are the respective caps. The primary chip retains its installed firmware; the material chip is consumed and its installed firmware is not transferred. Unlocked library entries remain available. No failure chance or additional Credit cost. Direct higher-generation drops mitigate exponential fusion requirements. Exact Scrap costs remain open.

Gen 1/2/3/4 provide 0/1/2/3 firmware sockets respectively. Firmware modifies numerical attributes; software narratively explains automatic level-based ability unlocks. See [Firmware](firmware.md) and [Software](software.md).

KAI-7 provides selling, salvage, repairs, healing kit purchases, fusion and firmware services. Purchasing may be separated later. See [Fabricator UI](fabricator-ui.md). Preserve progression across body transfers; mechanism remains open.

The accepted v0.2 prototype uses geometric icons and F10 revision selection. Early Access uses six reusable 2D chip graphics with transparent backgrounds, orthogonal top-down processor styling, dark metallic housings, gold electrical contacts and subtle circuit traces. Housing silhouettes match the component shapes above. Generation colors and Roman revision labels are dynamic. Inventory, equipment slots and Fabricator reuse the graphics; the gameplay HUD retains simplified geometric symbols. World loot uses a shared pickup effect with generation color and chip graphic, retaining existing mouse pickup behavior. No individual 3D chip models are required. Final HUD design requires approval; fusion and firmware service layouts are approved.

Approved [chip artwork sheet](../ui/icons/items/chip-design.png): top row Head, Arms, Torso; bottom row Legs, Core, Weapon. Prepare six individual transparent 256 × 256 px graphics with separate generation-color masks. Preserve neutral metal and gold contacts; tint only the designated accent areas using existing generation tokens. Overlay Roman revision I–V dynamically in Rajdhani. Validate readability at 64 × 64 px.

Approved chip visuals (#155): generation accents, including emitters, circuit traces and the inner contour, are saturated and clearly visible at slot size; housings, gold contacts and white revision numerals remain neutral, and slot borders are not colored by generation. The UI showcase's Chip icons page renders all six components across Gen 1–4 (6 × 4 grid) and Core Chip Rev I–V separately, using the production slot and chip rendering at the actual inventory slot size.

Approved world loot presentation (#155): dropped chips lie flat on the supporting surface, seen in the gameplay camera's perspective and never as camera-facing billboards. Chip edges align with the world axes, parallel to the floor tile edges, independent of the camera. Chips are 0.38 m across, follow ramp surfaces and have a subtle contact shadow; the revision numeral lies on the chip. Generation-colored loot beams (Gen 2+), readable camera-facing name labels and left-click manual pickup are retained. Labels may overlap a neighboring chip's artwork in dense drop clusters (known limitation).
