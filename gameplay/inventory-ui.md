# Inventory UI

![Inventory concept](./inventory-ui.png)

Inventory manages collected items and resources, not equipped hardware. Use the existing dark petrol visual language. No equipment paperdoll.

## Tabs

| Tab | Contents |
| --- | --- |
| Backpack | Uninstalled chips, unregistered firmware, damaged hardware and electronic assemblies. Fixed capacity of 48 slots. |
| Materials | Automatically stacked crafting and upgrade materials; no backpack slots consumed. |
| Quest Items | Quest items; no inventory capacity limit. |

## Layout and interaction

- Item type and rarity filters on the left, inventory grid in the center, selected item details on the right.
- Show occupied and total backpack slots, sorting, rarity-colored item icons in rarity-neutral slots (see the Item Slot component), item attributes, hardware compatibility and sale value.
- Represent chips as electronic ICs and firmware as storage modules.
- Support rearranging and dropping backpack items by drag and drop.
- Chip and firmware configuration is available only at the engineer; salvage only at Hannes.

The preview is illustrative. The backpack has exactly 48 slots, stackable materials belong in the Materials tab, and Damage chips are compatible only with Weapon. Follow the [Equipment system](equipment-system.md) for compatibility. Example values and prices are not balancing requirements.
