# Loot and crafting

Loot consists of credits, materials, damaged hardware, electronic assemblies, chips, firmware and quest items rather than routinely replaced equipment. Enemy loot should reflect its construction.

Salvage converts hardware and electronics into useful materials and may recover functional chips. Direct chip drops remain possible. The initial economy uses Mechanical Parts and Electronic Parts without quality tiers; exact yields remain open. Preserve bulk salvage and rarity filtering to reduce repetitive work.

## Chip fusion

The engineer offers two deterministic fusion modes:

- Upgrade Fusion: combine multiple chips of the same attribute type into a stronger chip.
- Hybrid Fusion: combine two different compatible attributes into one chip with at most two attributes. Individual bonuses are reduced compared with the input chips to balance socket efficiency.

Input chips are consumed, fusion costs credits, and the exact result is previewed before confirmation. No random failures or random output values. Preserve hardware compatibility; hybrid attributes must share a compatible hardware component. Specialized chips remain useful alongside hybrid chips. Upgrade Fusion consumes three chips of identical rarity and attribute (or identical hybrid attribute pair) to produce one chip of the next rarity. Preserve average relative roll quality for each attribute, retaining the 75% hybrid factor when upgrading hybrid chips. Legendary chips cannot be upgraded further. Hybrid Fusion consumes two single-attribute chips of identical rarity with distinct attributes and shared hardware compatibility. The result retains rarity and 75% of each input attribute value. Hybrid chips cannot be hybridized again or separated.

| Input rarity | Upgrade Fusion credits | Hybrid Fusion credits |
| --- | ---: | ---: |
| Common | 100 | 100 |
| Uncommon | 250 | 250 |
| Rare | 500 | 500 |
| Epic | 1000 | 1000 |
| Legendary | — | 2000 |

No additional material costs. Validate costs and socket efficiency through playtests.


Firmware may be recovered from special enemies, bosses or their components and registered in the engineer's digital library. See [Firmware](firmware.md) for acquisition sources and duplicate handling. Exact drop rates remain open.

Inventory retains a backpack for uninstalled chips, unregistered firmware and salvageable parts. Stackable materials and quest items should be separately organized. No classical equipment paperdoll in inventory.

## v0.2 personal loot

Loot rolls are individual, with unchanged solo drop probabilities and quality. Only the recipient sees and collects personal loot. Credits are individual. Host validates generation, pickup and expiry. Uncollected loot expires after 300 seconds by default; quest items are exempt. No dropping, sharing or trading in v0.2. Fabricator bulk actions follow the approved UI and rarity filter.
