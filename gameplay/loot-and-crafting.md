# Loot and crafting

Credits and Scrap are the only general economy resources. Scrap is a single stackable material without quality tiers. Enemies and containers may drop credits, Scrap, healing kits, chips and firmware; quest items are awarded where appropriate. No random weapons, armor, damaged hardware or electronic assemblies as separate inventory items. Permanent hardware remains part of the character.

## Drop and pickup rules

- Roll each eligible loot category independently per recipient. Credits and Scrap may both drop, either may drop, or neither may drop. Chips, firmware and healing kits also have independent chances where eligible. Explicit quest and targeted rewards retain their defined guarantees.
- Ordinary enemies primarily provide credits and Scrap, with occasional chips. Elites favor chips and firmware; minibosses and act bosses may provide targeted special rewards. Exact probabilities, amounts and yields remain open for balancing.
- Automatically collect eligible loot when a living owner approaches within 1.5 m (initial F10-configurable radius). No interaction click or confirmation. Provide brief pickup feedback.
- Credits and Scrap enter their balances without backpack slots. Healing kits enter the charge store only if capacity permits. Each uninstalled chip occupies one of 24 backpack slots; leave it on the ground if full. Firmware automatically unlocks in the unlimited digital Firmware Library without consuming a slot. Exclude already unlocked modules from the recipient's firmware loot pool; skip the firmware drop if no eligible module remains. Quest items use a separate unlimited store.
- Sell eligible physical items for credits or salvage them into Scrap at KAI-7. Exclude installed chips, all firmware and quest items. Preserve maximum-rarity filtering and atomic bulk actions. Firmware has no rarity and is never a Fabricator item.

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


Firmware may be recovered from special enemies, bosses or their components and automatically unlocked in the character's digital library. See [Firmware](firmware.md) for acquisition sources and duplicate handling. Exact drop rates remain open.

Inventory retains a backpack for uninstalled chips. Scrap and quest items are stored separately. No classical equipment paperdoll in inventory.

## v0.2 personal loot

Loot rolls are individual, with the same probabilities and quality in solo and co-op. Only the recipient sees and collects personal loot. The host validates generation, proximity, capacity, pickup and expiry; prevent duplicate grants. Uncollected loot expires after 300 seconds by default (F10-configurable); quest items are exempt. Instance unload removes ordinary uncollected loot; preserve protected progression items. Individual Reboot does not remove loot. No dropping, sharing or trading in v0.2.

WP8 implements the new loot foundation, automatic collection, Scrap and chip drops, persistence and Fabricator transactions. Firmware acquisition infrastructure must follow this model; functional firmware, chip installation/fusion and hardware upgrades remain v0.4 scope. Do not expand WP8 into the full progression system.
