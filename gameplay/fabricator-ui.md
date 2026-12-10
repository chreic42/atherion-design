# Fabricator UI

Hannes provides Sell, Salvage and Repair services. Hardware upgrades belong to the Engineer. Equipment management belongs to Inventory.

## Layout

- Compact centered dialog using the shared UI foundations and components. Fixed width (`layout.dialogWidth`) and height; size and position stay identical across tabs, filters, selections, empty and waiting states.
- Header: 32 px icon and title (16 px gap) in the left dialog shoulder, standard square IconButton with a 24 px close icon centered in the right shoulder. Shoulder width follows button size plus twice the dialog padding; shoulder geometry and equal heights stay unchanged. No status or actions in the title area.
- Status row below the title: credits balance and salvage parts balance on the left, both as unsigned Resource Amounts (16 px resource icon right of the amount, 4 px gap, no `Parts` suffix); durability (Status Indicator: 16 px icon on the left, 4 px gap, semantic warning colors) and the adjacent Repair all button on the right (shared Standard button style). Repair all shows the total repair cost as a right-aligned trailing negative credits Resource Amount (for example `Repair all   −320`), consistent with the Sell buttons; without damage it shows only its label.
- Durability: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Shared tab control with left-aligned Sell and Salvage tabs; the selected tab and the content page form one surface.
- Left (dominant): shared Inventory backpack component, 24 square 64 px slots with 8 px gap in a 6 × 4 grid, occupied slot count. No pagination.
- Right (narrower action column filling the remaining width): Maximum rarity filter at the top and vertically arranged single and bulk action buttons for the active tab at the bottom. Expected proceeds are shown as trailing values inside these buttons (signed Resource Amounts: `+` credits with the stacked-coins icon, `+` salvage parts with the microchip icon, no `Parts` suffix); no separate proceeds panels. Sell, Sell all, Salvage and Salvage all all use the Standard button variant with equal visual priority; the Fabricator has no Primary action. Sell actions and the Sell tab use the stacked-coins icon at control size and control color; Salvage actions keep the recycling icon.
- Bottom of the page: reserved single-line status area for warnings and host messages; empty when there is nothing to report, never collapsing.
- No paperdoll, equipment actions, weapon slots, character statistics or permanent item details. Use shared item tooltips.

## Actions

- Sell / Sell all: exchange eligible items for credits.
- Salvage / Salvage all: irreversibly convert eligible items into salvage parts.
- Bulk actions apply to all eligible items matching the active filter. Show affected counts and proceeds (inside the action buttons) before execution.
- Repair all: repair hardware; show the cost as a negative trailing credits Resource Amount on the status row button.
- Disable unavailable actions. Exclude quest items, installed chips and registered firmware.
- Buyback is a possible future extension, not part of the current scope.

## Maximum rarity filter

- Labelled "Maximum rarity". Options: All rarities (default), Common, Uncommon, Rare, Epic, Legendary.
- A selected rarity includes all items up to and including that rarity (for example Rare includes Common, Uncommon and Rare). All rarities and Legendary therefore include every item.
- Identical semantics on the Sell and Salvage tabs; the filter persists when switching tabs.
- Items above the selected rarity are shown as unavailable in the backpack and cannot be selected; a selection that no longer matches is cleared.
- Bulk actions only affect eligible items matching the filter. The item counts and transaction amounts in the action buttons reflect the filtered items only.

Stackable materials belong in the Inventory Materials tab, not the backpack. Exact prices, salvage yields and repair costs remain open.

## Visual reference

![Fabricator layout reference](./fabricator.ui.png)

The image is a layout reference only and predates the dialog shoulders, page tabs and in-button proceeds. Use square slots, restrained glow, 85% dialog background opacity, compact dimensions and proceeds as trailing values of the single and bulk action buttons. Omit decorative dividers and placeholder materials. The written specification and design tokens take precedence. Follow [UI foundations](../ui/foundations.md) and [components](../ui/components.md).
