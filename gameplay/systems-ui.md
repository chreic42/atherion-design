# Systems UI

![Systems and HUD concept](./systems-ui.png)

The preview is illustrative. Attribute values, firmware names and slot counts are not balancing requirements. Configuration, upgrades, fusion and salvage are available only through the appropriate NPC services.

The approved Systems concept replaces the classical character equipment overview and skill tree. Use the existing dark petrol sci-fi visual language.

A central robot model is surrounded by four hardware cards (Head, Torso, Legs, Weapon) connected visually to the relevant body regions. All components, hardware levels, installed chips, free and locked sockets, and active firmware are visible simultaneously. Show character level, XP and aggregate attributes. Chip rarity colors and detailed tooltips communicate effects. Locked sockets show required hardware level; upgrade indicators are informational. Firmware has a distinct wide slot.

## Modes

| Mode | Purpose |
| --- | --- |
| Systems | Read-only overview anywhere in the world. |
| Fabricator | Hardware upgrades, costs and resulting base attribute preview. |
| System Configuration | Engineer: install, remove and replace compatible chips; register and switch firmware; chip fusion. |

Reuse the body overview across modes. The engineer adds access to inventory chips and the digital firmware library, highlights compatibility and previews attribute deltas. Exact editor layout remains open.

Inventory remains a separate loot and resource screen. Remove skill-point indicators and skill-tree navigation; show newly unlocked abilities on level-up. Exact key bindings remain open.

The original Systems visual direction was approved in chat; its six-component preview is superseded by the four-component layout. Remove Mana/Energy and excluded attributes from the HUD and Systems view. The Systems reference image is included above. The engineer configuration layout is approved below; the fabricator layout remains open.

## Engineer — System Configuration

![System Configuration concept](./system-configuration-ui.png)

Reuse the petrol visual language and robot overview. Display character attributes and green/red attribute deltas on the left, the robot in the center, all four hardware cards in a vertical column next to the robot, and available items on the right.

- Main tabs: Configuration and Chip Fusion.
- Right panel tabs: Chips and Firmware. Chips use an inventory grid; registered firmware uses a library list.
- Selecting a chip or firmware slot automatically switches the right panel to the corresponding mode. Highlight compatible items and relevant slots; dim incompatible items.
- Install, replace and remove chips by drag and drop. Select and activate compatible firmware from the library.
- Configuration changes are free and take effect immediately without an Apply button. Show attribute deltas during preview and briefly after changes.
- Multiple build presets are deferred to [#120](https://github.com/chreic42/aetherion/issues/120).

The preview illustrates layout only; example values, item icons and slot counts are not balancing requirements. Chip Fusion details remain open.
