# Fabricator UI

![Fabricator concept](./fabricator-ui.png)

Hannes provides a single interface without Sell/Salvage tabs. Reuse the Inventory UI layout and petrol visual language: item type and rarity filters on the left, 48-slot backpack grid in the center, selected item details and sale/salvage previews on the right. Show credits and hardware condition in the header.

## Actions

- Sell: sell the selected eligible item.
- Salvage: salvage the selected eligible item.
- Sell All: sell all eligible items matching the active filters.
- Salvage All: salvage all eligible items matching the active filters.
- Repair All: repair hardware; show repair cost on the header button.

Show affected item counts on bulk action buttons and preview proceeds before actions. Disable unavailable actions. Exclude quest items, installed chips and registered firmware. Hardware upgrades are handled by the engineer.

The preview illustrates layout only. Prices, materials, salvage yields and item values are examples. Stackable materials belong in the Materials tab of Inventory, not the backpack. Exact salvage probabilities and repair costs remain open.
