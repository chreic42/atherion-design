# Fabricator UI

Hannes provides Sell, Salvage and Repair services. Hardware upgrades belong to the Engineer. Equipment management belongs to Inventory.

## Layout

- Compact centered dialog using the shared UI foundations and components. Fixed width (`layout.dialogWidth`) and height; size and position stay identical across tabs, filters, selections, empty and waiting states.
- Header: title, close button, credits, salvage parts, durability and adjacent Repair all button including cost.
- Durability: cyan above 35%, amber above 20% through 35%, red at or below 20%.
- Two equal-width tabs spanning the full dialog width: Sell and Salvage.
- Left (dominant): shared Inventory backpack component, 24 square 64 px slots with 8 px gap in a 6 × 4 grid, occupied slot count. No pagination.
- Right (narrower action column filling the remaining width): rarity filter, compact single-row proceeds previews and vertically arranged single and bulk action buttons for the active tab.
- Bottom: reserved single-line status area for warnings and host messages; empty when there is nothing to report, never collapsing.
- No paperdoll, equipment actions, weapon slots, character statistics or permanent item details. Use shared item tooltips.

## Actions

- Sell / Sell all: exchange eligible items for credits.
- Salvage / Salvage all: irreversibly convert eligible items into salvage parts.
- Bulk actions apply to all eligible items matching the active filter. Show affected counts and proceeds before execution.
- Repair all: repair hardware; show cost on the header button.
- Disable unavailable actions. Exclude quest items, installed chips and registered firmware.
- Buyback is a possible future extension, not part of the current scope.

Stackable materials belong in the Inventory Materials tab, not the backpack. Exact prices, salvage yields and repair costs remain open.

## Visual reference

![Fabricator layout reference](./fabricator.ui.png)

The image is a layout reference only. Use square slots, restrained glow, 75% surface opacity, compact dimensions and separate compact proceeds previews for single and bulk actions. Omit decorative dividers and placeholder materials. The written specification and design tokens take precedence. Follow [UI foundations](../ui/foundations.md) and [components](../ui/components.md).
