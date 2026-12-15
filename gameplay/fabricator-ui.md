# Fabricator UI

KAI-7 is the central merchant for trade, salvage, repairs, healing kits, chip fusion and firmware. Purchasing may move to separate merchants later. Equipment management belongs to Inventory.

## Layout

- Compact centered dialog using the shared UI foundations and components. Fixed width (`layout.dialogWidth`) and height; size and position stay identical across tabs, filters, selections, empty and waiting states.
- Header: 32 px icon and title (8 px gap, `layout.titleIconGap`) in the left dialog shoulder, standard square IconButton with a 24 px close icon centered in the right shoulder. Shoulder width follows button size plus twice the dialog padding; shoulder geometry and equal heights stay unchanged. No status or actions in the title area.
- Status row below the title: credits balance and Scrap balance on the left, both as unsigned Resource Amounts (16 px resource icon right of the amount, 4 px gap, no `Parts` suffix); durability (Status Indicator: 16 px icon on the left, 4 px gap, semantic warning colors) and the adjacent Repair all button on the right (shared Standard button style). Repair all shows the total repair cost as a right-aligned trailing negative credits Resource Amount (for example `Repair all   −320`), consistent with the Sell buttons; without damage it shows only its label.
- Durability: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Shared tab control with left-aligned Trade & Salvage, Fusion and Firmware tabs; the selected tab and the content page form one surface.
- Left (dominant) in Trade & Salvage and Fusion: shared Inventory backpack component, 24 square 64 px slots with 8 px gap in a 6 × 4 grid, occupied slot count. No pagination.
- Right (narrower action column filling the remaining width): Maximum rarity filter at the top and vertically arranged single and bulk action buttons for Trade & Salvage at the bottom. Expected proceeds are shown as trailing values inside these buttons (signed Resource Amounts: `+` credits with the stacked-coins icon, `+` Scrap with the microchip icon, no `Parts` suffix); no separate proceeds panels. Sell, Sell all, Salvage and Salvage all all use the Standard button variant with equal visual priority; the Fabricator has no Primary action. Sell actions and the Sell tab use the stacked-coins icon at control size and control color; Salvage actions keep the recycling icon.
- No paperdoll, equip/unequip actions or character statistics. Use shared item tooltips; the Firmware tab has its own selected-chip details.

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

- Keep the shared dialog, status row and tabs; outer size remains identical across tabs and selections. No backpack in Firmware.
- Left column: six permanent equipment components in a vertical list. Show chip shape in generation color, name, generation, revision and socket occupancy indicators. Empty equipment components use the neutral empty state. Show only actually available sockets (0–3); distinguish occupied and free sockets. Select equipped chips by clicking; no equip/unequip actions.
- Right header: selected chip icon, name, generation and revision on the left; Active Bonuses on the right. Aggregate base and installed firmware bonuses by attribute for this chip only, with up to four distinct attributes. Update immediately after changes. Reserve sufficient header space without resizing the dialog.
- Below header: reserve one row for three equal-width compact firmware sockets at the existing occupied height (46 UI pixels). Empty and occupied sockets have identical dimensions and vertically centered content. Hide unavailable sockets without resizing the remaining sockets or reclaiming the reserved row height. Selecting a chip or socket, installing, replacing and removing firmware must not shift the library. Show installed module and bonus or empty state; integrate removal X into occupied sockets.
- Automatically select the first empty socket, or the first socket if all are occupied. Clicking another socket selects it; clearly highlight selection.
- Firmware Library fills remaining space. Use uniform, borderless row surfaces to distinguish entries without framing the buttons. Vertically center the module name, bonus and button in each row, with consistent column spacing. Keep equal-width right-aligned Standard Install or Unlock buttons with trailing negative Credits Resource Amount. Avoid wrapping attribute names. Use shared scrollbar only when needed; only the library scrolls, while header and sockets remain visible.
- Unlock purchases library access independently of socket availability; installation is separate. Replacement charges only the new installation. Disable unavailable or unaffordable actions, including installation without an equipped chip and valid socket. Gen 1 cannot receive firmware.
- Preserve shared components, tokens and geometric icons. No firmware drag and drop, extra shop dialog or Primary action.

![Approved firmware layout](firmware-ui.png)

The preview is a layout reference: use the fixed socket dimensions and borderless library rows specified above, show only available socket indicators, use correct generation colors and empty states, and show the scrollbar only on overflow. Example prices are provisional. Written rules and shared tokens take precedence.

## References

The written specification and design tokens take precedence. Follow [UI foundations](../ui/foundations.md) and [components](../ui/components.md).
