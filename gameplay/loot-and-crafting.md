# Loot and crafting

Credits and Scrap are the only general economy resources. Scrap is a single stackable material without quality tiers. Enemies and containers may drop credits, Scrap, healing kits, chips and firmware; quest items are awarded where appropriate. No random weapons, armor, damaged hardware or electronic assemblies as separate inventory items. Permanent hardware remains part of the character.

## Drop and pickup rules

- Roll each eligible loot category independently per recipient. Credits and Scrap may both drop, either may drop, or neither may drop. Chips, firmware and healing kits also have independent chances where eligible. Explicit quest and targeted rewards retain their defined guarantees.
- Ordinary enemies primarily provide credits and Scrap, with occasional chips. Elites favor chips and firmware; minibosses and act bosses may provide targeted special rewards. Exact probabilities, amounts and yields remain open for balancing.
- Chips require manual left-click pickup on the item or loot label within eligible range. Preserve automatic collection of other existing loot and pickup feedback.
- Credits and Scrap enter their balances without backpack slots. Healing kits enter the charge store only if capacity permits. Each uninstalled chip occupies one of 24 backpack slots; leave it on the ground if full. Firmware automatically unlocks in the unlimited digital Firmware Library without consuming a slot. Exclude already unlocked modules from the recipient's firmware loot pool; skip the firmware drop if no eligible module remains. Quest items use a separate unlimited store.
- Sell eligible physical items for credits or salvage them into Scrap at KAI-7. Exclude installed chips, all firmware and quest items. Preserve maximum-rarity filtering and atomic bulk actions. Firmware has no rarity and is never a Fabricator item.

## Chip upgrades

Generation and revision fusion each consume two matching chips and Scrap at a merchant. Increase only the selected axis by one; preserve the primary chip's installed firmware and all unlocked library entries. Direct higher-generation drops mitigate exponential fusion requirements. Exact Scrap costs remain open. Credits fund firmware and existing merchant services; whether acquisition, installation or both incur a fee remains open. No hybrid fusion or random rerolls. All natural drops start at Rev I; higher generations can drop directly. Preinstalled simple firmware on eligible drops is an optional playtest decision.

Inventory contains 24 backpack slots and six equipment sockets. Scrap and quest items are stored separately. See [Equipment system](equipment-system.md).

## v0.2 personal loot

Loot rolls are individual, with the same probabilities and quality in solo and co-op. Only the recipient sees and collects personal loot. The host validates generation, proximity, capacity, pickup and expiry; prevent duplicate grants. Uncollected loot expires after 300 seconds by default (F10-configurable); quest items are exempt. Instance unload removes ordinary uncollected loot; preserve protected progression items. Individual Reboot does not remove loot. No dropping, sharing or trading in v0.2.

The accepted v0.2 equipment prototype supersedes the former WP8 chip model. Merchant upgrades and library redesign remain v0.4 scope.
