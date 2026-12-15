# Fabricator UI

KAI-7 is the central merchant for trade, salvage, repairs, healing kits, chip fusion and firmware. Purchasing may move to separate merchants later. Equipment management belongs to Inventory.

## Layout

- Compact centered dialog using the shared UI foundations and components. Fixed width (`layout.dialogWidth`) and height; size and position stay identical across tabs, filters, selections, empty and waiting states.
- Header: 32 px icon and title (8 px gap, `layout.titleIconGap`) in the left dialog shoulder, standard square IconButton with a 24 px close icon centered in the right shoulder. Shoulder width follows button size plus twice the dialog padding; shoulder geometry and equal heights stay unchanged. No status or actions in the title area.
- Status row below the title: credits balance and Scrap balance on the left, both as unsigned Resource Amounts (16 px resource icon right of the amount, 4 px gap, no `Parts` suffix); durability (Status Indicator: 16 px icon on the left, 4 px gap, semantic warning colors) and the adjacent Repair all button on the right (shared Standard button style). Repair all shows the total repair cost as a right-aligned trailing negative credits Resource Amount (for example `Repair all   −320`), consistent with the Sell buttons; without damage it shows only its label.
- Durability: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Shared tab control with left-aligned Trade & Salvage, Fusion and Firmware tabs; the selected tab and the content page form one surface.
- Left (dominant): shared Inventory backpack component, 24 square 64 px slots with 8 px gap in a 6 × 4 grid, occupied slot count. No pagination.
- Right (narrower action column filling the remaining width): Maximum rarity filter at the top and vertically arranged single and bulk action buttons for Trade & Salvage at the bottom. Expected proceeds are shown as trailing values inside these buttons (signed Resource Amounts: `+` credits with the stacked-coins icon, `+` Scrap with the microchip icon, no `Parts` suffix); no separate proceeds panels. Sell, Sell all, Salvage and Salvage all all use the Standard button variant with equal visual priority; the Fabricator has no Primary action. Sell actions and the Sell tab use the stacked-coins icon at control size and control color; Salvage actions keep the recycling icon.
- No paperdoll, equipment actions, weapon slots, character statistics or permanent item details. Use shared item tooltips.

## Actions

- Sell / Sell all: exchange eligible items for credits.
- Salvage / Salvage all: irreversibly convert eligible items into Scrap.
- Bulk actions apply atomically to all eligible items matching the active filter. Salvage all requires confirmation with count, Scrap yield and irreversible removal; cancellation changes nothing. Show affected counts and proceeds (inside the action buttons) before execution.
- Repair all: repair hardware; show the cost as a negative trailing credits Resource Amount on the status row button.
- Disable unavailable actions. Exclude quest items, installed chips and all firmware.
- Buyback is a possible future extension, not part of the current scope.

## Maximum rarity filter

- Labelled "Maximum rarity". Existing filter remains unchanged in the prototype. Final chip filter uses Gen 1–4 (Uncommon through Legendary); Common is not a chip generation.
- A selected rarity includes all items up to and including that rarity (for example Rare includes Common, Uncommon and Rare). All rarities and Legendary therefore include every item.
- Identical filter semantics for Sell and Salvage actions; the filter persists when switching tabs.
- Items above the selected rarity are shown as unavailable in the backpack and cannot be selected; a selection that no longer matches is cleared.
- Bulk actions only affect eligible items matching the filter. The item counts and transaction amounts in the action buttons reflect the filtered items only.

Scrap is a single stackable resource in the Inventory Materials tab, not the backpack. Firmware belongs exclusively to the digital Firmware Library and never appears in Trade & Salvage filters or transactions. Exact prices, salvage yields and repair costs remain open.

## Fusion tab

- Retain the shared dialog, status row and 6 × 4 backpack. Replace the right action column with two chip slots labelled Primary Chip and Material Chip, and two upgrade actions.
- Manually select both chips by drag and drop from the backpack. Only matching component, generation and revision are valid. Selection alone does not consume items.
- Begin the action column with a short instruction; do not repeat the tab name as a heading. Use standard text color for both upgrade headings; reserve rarity colors for chip generations.
- Show Generation Upgrade with generation and firmware socket change, and Revision Upgrade with revision and base attribute change. Each Standard Fuse button contains its Scrap cost as a trailing negative Resource Amount using the shared Scrap icon, consistent with Repair all.
- Execute directly without an additional confirmation. Disable unavailable actions, including caps, missing or incompatible chips and insufficient Scrap. Do not display concrete upgrade values without a valid input pair.
- Replace the primary chip in its backpack position and consume the material chip atomically. Preserve primary firmware and library unlocks. Follow [Equipment system](equipment-system.md).
- No automatic material selection, batch fusion or extra filters. Use existing geometric chip icons, Arabic generation numbers, Roman revisions and English labels. No permanent details panel.
- Firmware is a separate approved service; preserve existing merchant services.

![Approved fusion layout](chip-fusion-ui.png)

The preview is a layout reference only: retain exactly 24 slots (6 × 4), existing geometric icons and the correct Scrap symbol. Omit the preview's repeated heading, colored upgrade headings and separate cost labels. Example costs are not final. Shared tokens and written rules take precedence.

## Firmware tab

- Keep the shared dialog, status row and tabs. Show six equipped chip slots vertically beside the existing 6 × 4 backpack. Select either an equipped or backpack chip by clicking; no equipment changes in this tab.
- Right column: selected chip icon, name, generation and revision, followed by its firmware sockets and the six-module library.
- Automatically select the first empty socket, or the first socket if all are occupied. Clicking another socket selects it; clearly highlight the selected socket. Show installed module and bonus or empty state. Remove installed firmware using the socket's X action.
- Each library row shows module name, bonus and a Standard Install or Unlock button with trailing negative Credits Resource Amount. Unlock purchases library access; installation is a separate action. Replacing occupied firmware charges only the new installation.
- Disable unavailable or unaffordable actions. Gen 1 chips have no sockets and cannot receive firmware. Unlock remains a library purchase independent of socket availability.
- Preserve existing geometric icons, shared components and tokens. No firmware drag and drop, extra shop dialog or Primary action.

![Approved firmware layout](firmware-ui.png)

The preview is a layout reference: retain 24 backpack slots (6 × 4), use the Credits stacked-coins icon for firmware prices, and enable affordable Unlock actions. Example prices are provisional. Written rules and shared tokens take precedence.

## References

The written specification and design tokens take precedence. Follow [UI foundations](../ui/foundations.md) and [components](../ui/components.md).
