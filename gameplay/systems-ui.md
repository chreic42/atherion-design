# Systems UI

![Systems and HUD concept](./systems-ui.png)

The preview is illustrative. Attribute values, firmware names and slot counts are not balancing requirements. Configuration, upgrades, fusion and salvage are available only through the appropriate NPC services.

The approved Systems concept replaces the classical character equipment overview and skill tree. Use the existing dark petrol sci-fi visual language.

A central robot model is surrounded by four hardware cards (Head, Torso, Legs, Weapon) connected visually to the relevant body regions. All components, hardware levels, installed chips, free and locked sockets, and active firmware are visible simultaneously. Show character level, XP and aggregate attributes. Chip rarity colors and detailed tooltips communicate effects. Locked sockets show required hardware level; upgrade indicators are informational. Firmware has a distinct wide slot.

## Modes

| Mode | Purpose |
| --- | --- |
| Systems | Read-only overview anywhere in the world. |
| Fabricator | Hannes: selling, salvage and repairs. |
| System Configuration | Engineer: install, remove and replace compatible chips; register and switch firmware; hardware upgrades; chip fusion. |

Reuse the body overview for Systems, Configuration and Hardware Upgrades only. The engineer adds access to inventory chips and the digital firmware library, highlights compatibility and previews attribute deltas. The editor layout is defined below.

Inventory remains a separate loot and resource screen. Remove skill-point indicators and skill-tree navigation; show newly unlocked abilities on level-up. Exact key bindings remain open.

The original Systems visual direction was approved in chat; its six-component preview is superseded by the four-component layout. Remove Mana/Energy and excluded attributes from the HUD and Systems view. The Systems reference image is included above. The engineer configuration layout is approved below; the fabricator layout is defined in [Fabricator UI](fabricator-ui.md).

## Engineer — System Configuration

![System Configuration concept](./system-configuration-ui.png)

Reuse the petrol visual language and robot overview. Display character attributes and green/red attribute deltas on the left, the robot in the center, all four hardware cards in a vertical column next to the robot, and available items on the right.

- Main tabs: Configuration, Hardware Upgrades and Chip Fusion.
- Right panel tabs: Chips and Firmware. Chips use an inventory grid; registered firmware uses a library list.
- Selecting a chip or firmware slot automatically switches the right panel to the corresponding mode. Highlight compatible items and relevant slots; dim incompatible items.
- Install, replace and remove chips by drag and drop. Select and activate compatible firmware from the library.
- Configuration changes are free and take effect immediately without an Apply button. Show attribute deltas during preview and briefly after changes.
- Multiple build presets are deferred to [#120](https://github.com/chreic42/aetherion/issues/120).

The preview predates the addition of the Hardware Upgrades tab; the three-tab specification takes precedence. The preview illustrates layout only; example values, item icons and slot counts are not balancing requirements. Chip Fusion is defined below.

## Engineer — Hardware Upgrades

![Hardware Upgrades concept](./hardware-upgrades-ui.png)

The preview illustrates layout only. Energy, Cooling and Critical Damage shown in the image are not supported character attributes; use the six defined attributes from [Progression](progression.md). Example costs, materials and upgrade values are not balancing requirements.

Reuse the Configuration layout with character attributes on the left, the robot and four hardware cards in the center, and upgrade details on the right. Selecting a component shows its current and next hardware level, base attribute changes, newly unlocked chip sockets (if applicable), credit and material costs, and Upgrade +1 and Upgrade Max actions with cumulative cost and resulting level preview. Hardware upgrades are capped by character level and preserve installed chips and firmware. Costs and progression curves are defined in [Balancing](balancing.md); detailed visual refinements remain open.

## Hannes — Fabricator

Hannes uses a single tabless interface with Sell, Sell All, Salvage, Salvage All and Repair All. See [Fabricator UI](fabricator-ui.md). Hardware upgrades are exclusively handled by the engineer. Buying items remains an optional future extension.

## Engineer — Chip Fusion

![Chip Fusion concept](./chip-fusion-ui.png)

The preview is illustrative; fusion values, rarity and costs are not fixed. The right panel shows chips only; omit the Firmware tab shown in the concept.

The third engineer tab uses a dedicated layout without the robot model. Left: Upgrade Fusion / Hybrid Fusion mode selection. Center: input sockets, output socket, deterministic result preview, credit cost and Fuse action. Right: available chip inventory with rarity filtering and compatibility highlighting. See [Loot and crafting](loot-and-crafting.md) for fusion rules. Exact visual layout remains open.
