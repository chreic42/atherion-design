# Equipment system

## Permanent hardware

The player retains permanent equipment components instead of replacing them with random weapons or armor drops. The four permanent components are Head, Torso, Legs and Weapon. Mobility/Boots are merged into Legs; Amulet/Resonance is removed.

Each component has its own hardware level, capped by character level. Upgrades improve base attributes and unlock additional chip sockets at selected milestones. Installed chips and firmware survive upgrades. Deterministic base progression is the preferred direction; initial attribute targets and socket milestones are defined in [Balancing](balancing.md). Per-component linear increases are defined there.

## Chips

Chips are reusable physical items with numerical attributes, quality and potentially randomized values. Stronger chips can replace existing ones; character level alone should not invalidate older chips. Compatibility restricts some chips to specific components. For example, movement speed, dodge cooldown and dodge distance are suitable Legs attributes; armor may be available across multiple components. Initial compatibility is defined below; chips have no item level or level requirement. Initial stacking and rarity ranges are defined in [Balancing](balancing.md).

## Firmware

Each hardware component supports at most one active firmware modification. Firmware changes functionality rather than merely adding numerical bonuses. Collected firmware is automatically unlocked in a permanent digital library, consumes no backpack slots and can be reinstalled. See [Firmware](firmware.md) for the initial roster and acquisition model. Exclusive boss drops, guaranteed rewards and drop rates remain undecided.

## Services

KAI-7 (Fabricator) handles mechanical repairs, selling and salvage. A new hardware/software engineer in Albedo handles hardware upgrades, chip installation, removal, replacement, fusion, firmware configuration. Removed chips return to inventory. Configuration is read-only away from service NPCs. Chip and firmware configuration is free. Hardware upgrade costs are defined in [Balancing](balancing.md), fusion costs in [Loot and crafting](loot-and-crafting.md). Optional reroll mechanics remain open.

## Initial attribute compatibility

| Hardware | Base attributes | Compatible chip attributes |
| --- | --- | --- |
| Head | Armor | Armor, Critical Chance |
| Torso | Armor, Health | Armor, Health, Health Regeneration |
| Legs | Armor | Armor, Movement Speed, Dodge Distance, Dodge cooldown, Stomp cooldown |
| Weapon | Damage | Damage, Critical Chance, Overhead Strike cooldown, Plasma Overload cooldown |

Cooldown modifiers target individual abilities, not a global cooldown stat. Chips modify numerical values; firmware modifies behavior. Initial modifier ranges and stacking limits are defined in [Balancing](balancing.md).
